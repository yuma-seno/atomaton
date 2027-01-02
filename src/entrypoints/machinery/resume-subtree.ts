#!/usr/bin/env bun
/**
 * resume-subtree.ts — what `!resume` does before the typed node's agent is started: record
 * the lift of the stop, and decide whether that agent may be started at all.
 *
 * Only the typed node is woken. A sub-issue a `!stop` closed goes on when it is reopened or
 * launched again, and a freeze is lifted for the whole tree by `!unfreeze`.
 *
 * ## A node with unfinished work under it gets no agent (#2084)
 *
 * A node that still waits for something (an open pull request, or a sub-issue
 * `countOpenSiblings` counts) is put back into the parked state instead: the `waiting`
 * record and the in-progress label. The aggregation that already exists wakes it when the
 * last child closes.
 *
 * The workflow dispatches the typed node through `resolve-resume-agent.ts` and the ordinary
 * dispatch path. This writes `hold=true` when that dispatch must not happen.
 *
 * Usage:
 *   resume-subtree.ts --number N --ask COMMENT_ID --asked-at ISO
 */
import { parseArgs } from "node:util";
import type { WorkNode } from "../../domain/work/work-tree.ts";
import { commentFromView, commentOn } from "../../adapters/github/ops/comment.ts";
import { leftFrozen } from "../../adapters/github/freeze-gate.ts";
import type { Fresh } from "../../adapters/github/fresh.ts";
import { countOpenSiblings } from "../../adapters/github/sibling-check.ts";
import { readStartChain } from "../../adapters/github/start-chain.ts";
import { startBlocker } from "../../domain/work/start-blocker.ts";
import { PERSON_ASKED_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { turnCommentBody } from "../../adapters/github/turn-comment.ts";
import { readWorkTree } from "../../adapters/github/work-tree.ts";
import { mostRecentAgentOn } from "./resolve-resume-agent.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { restandThread, restandWear, type NodeThread } from "../../adapters/github/node-snapshot.ts";

export interface ResumeSubtreeArgs {
  number: string | number;
  /** The `!resume` comment: the ask a restored wait is recorded under. */
  ask: string | number;
  "asked-at": string;
}

export const ref = defineScript<ResumeSubtreeArgs>(import.meta.url);

/** Whether a node still waits for work under it, or that this could not be read. */
type Waits = { readonly read: true; readonly waits: boolean } | { readonly read: false; readonly why: string };

function waitsOn(repo: string, nodes: readonly WorkNode[], node: WorkNode): Waits {
  if (node.kind === "pr") return { read: true, waits: false };
  if (nodes.some((child) => child.kind === "pr" && child.parent === node.number && child.state === "open")) {
    return { read: true, waits: true };
  }
  try {
    return { read: true, waits: countOpenSiblings({ repo, parent: node.number }) > 0 };
  } catch (error) {
    return { read: false, why: (error as Error).message };
  }
}

/** The node's thread as a view, or `undefined` when it could not be read. */
function threadView(repo: string, number: number): Fresh<NodeThread> | undefined {
  try {
    return restandThread(repo, number);
  } catch (error) {
    console.error(`::warning::could not read the thread on #${number}: ${(error as Error).message}`);
    return undefined;
  }
}

/** The record is owed even when the thread is unread: the person asked for the stop to be lifted. */
function record(repo: string, number: number, view: Fresh<NodeThread> | undefined, body: string): boolean {
  return view ? commentFromView(view, body).ok : commentOn(repo, number, body);
}

/**
 * Put a node back into waiting on the work under it. No claim goes with the
 * ending: the ending alone holds the node, and a claim beside it is not read.
 * False when the record did not land; the labels are then left as they are.
 */
function park(repo: string, number: number, ask: number): boolean {
  const view = threadView(repo, number);
  const body = turnCommentBody({
    ended: "launched",
    audience: "person",
    agent: view ? mostRecentAgentOn(repo, number, () => view.comments) : "",
    answers: ask,
    run: Number(process.env.GITHUB_RUN_ID ?? 0),
    body:
      "Atomaton: `!resume` did not start an agent here, because the work under this node is not finished. " +
      "This node waits for it again, and its agent is started when the last of it closes. " +
      "A sub-issue that nothing is running on needs its own `/<agent>`, and one that carries its own `!stop` needs `!resume` there.",
  });
  if (!record(repo, number, view, body)) return false;
  applyTurnLabels("running", restandWear(repo, number));
  return true;
}

/**
 * Record the person's `!resume` on the node they typed it on. It lifts the stops typed here
 * or above, and not one typed directly on a node further down.
 */
function liftStop(repo: string, number: number, askedAt: number): boolean {
  return commentOn(
    repo,
    number,
    withLLMContext(
      "exclude",
      `${PERSON_ASKED_TAG.write(askedAt)}\nAtomaton: \`!resume\` lifted the stops typed on this issue or above it, ` +
        "for this issue and the work under it. A `!stop` typed on an issue further down still holds that one.",
    ),
  );
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { number: { type: "string" }, ask: { type: "string" }, "asked-at": { type: "string" } },
  });

  const ask = Number(values.ask);
  const askedAt = Date.parse(values["asked-at"] ?? "");
  if (!values.number || !Number.isInteger(ask) || Number.isNaN(askedAt)) {
    console.error("usage: resume-subtree.ts --number N --ask COMMENT_ID --asked-at ISO");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const root = Number(values.number);
  const { nodes, problems } = readWorkTree(repo, root);
  for (const problem of problems) console.error(`::warning::${problem}`);
  const rootNode = nodes.find((node) => node.number === root);
  if (!rootNode) {
    // Whether work is left under it is unknown, and that does not start an agent.
    writeStepOutput({ hold: "true" });
    commentOn(
      repo,
      root,
      withLLMContext("exclude", "Atomaton: `!resume` could not read this node and the work under it, so nothing was resumed. Comment `!resume` again."),
    );
    return;
  }

  // A frozen node is written nothing.
  if (leftFrozen(repo, root, "resuming")) return;

  // Before anything is started, so that no start under this node meets the stop.
  if (startBlocker(readStartChain(repo, root), Number.NEGATIVE_INFINITY).kind === "blocked" && !liftStop(repo, root, askedAt)) {
    console.error(`::warning::could not lift the stop on #${root}.`);
  }

  const waits = waitsOn(repo, nodes, rootNode);
  if (!waits.read) {
    console.error(`::warning::could not tell whether #${root} still waits on work under it, so it was not started: ${waits.why}`);
  }
  if (waits.read && !waits.waits) return;
  writeStepOutput({ hold: "true" });
  // A running node is already held, by a run or by its wait.
  if (!rootNode.running && !park(repo, root, ask)) console.error(`::warning::could not restore the wait on #${root}.`);
}

if (import.meta.main) main();
