#!/usr/bin/env bun
/**
 * resume-subtree.ts — bring back everything a stop held, not just the node it was
 * typed on.
 *
 * `/stop` reaches the work under the issue a person named, so `/resume` has to reach
 * the same work or the model is only half true: you would stop a chain with one
 * comment and restart it with one comment per node, which is the checklist this was
 * built to remove. See `domain/work/work-tree.ts`.
 *
 * ## What it does not need to remember
 *
 * Nothing. There is no record of what a particular stop covered, and there does not
 * have to be: a node is resumable when it is open, nothing is running on it, and its
 * last run ended on a stop, or a stop ended its last request before a run began. All three are readable from the tree and the thread, so
 * `/resume` asks the same question `/stop` asked rather than replaying an answer.
 *
 * ## Only a node with nothing left under it gets an agent (#2084)
 *
 * A parent's agent is never started while the work under it is unfinished. A node that
 * still waits for something (an open pull request, or a sub-issue `countOpenSiblings`
 * counts) is put back into the parked state instead: the `waiting` record and the
 * in-progress label. The aggregation that already exists wakes it when the last child
 * closes. The question asked is the aggregation's own, so a park and its wake-up cannot
 * disagree, and nothing new is remembered.
 *
 * The record is also what withdraws a stop still standing on that node: without a turn
 * event after it, the stop would refuse the aggregation later.
 *
 * ## The root is not started here
 *
 * The workflow dispatches the node the comment was typed on, through
 * `resolve-resume-agent.ts` and the ordinary dispatch path. This writes `hold=true` when
 * that dispatch must not happen, and starts the descendants.
 *
 * Best-effort in every direction: a descendant that cannot be started is a warning.
 * The run the person asked for is already going, and failing this step would report
 * that none of it happened.
 *
 * ## A thread nobody read is not a thread that says nothing
 *
 * The third condition — how the last run ended — is read one candidate at a time, and
 * that read can fail. "It did not end on a stop" and "its thread could not be read" are
 * different answers, and folding them would report a node as not held on the strength of
 * a read that never happened (#1047). So a failed read is a warning like the others: the
 * node is left alone, and the closing line says what could not be read instead of
 * claiming there was nothing there. `readWorkTree`'s `problems` follow the same rule one
 * level up.
 *
 * Usage:
 *   resume-subtree.ts --number N --ask COMMENT_ID --asked-at ISO [--notify LOGIN]
 */
import { parseArgs } from "node:util";
import { descendants, listNodes, nodesToResume, resumeCandidates, subtree, type WorkNode } from "../../domain/work/work-tree.ts";
import { dispatchRunner } from "../../adapters/actions/dispatch.ts";
import { commentFromView, commentOn } from "../../adapters/github/comments.ts";
import type { Fresh } from "../../adapters/github/fresh.ts";
import { countOpenSiblings } from "../../adapters/github/sibling-check.ts";
import { standingStopAt } from "../../adapters/github/start-chain.ts";
import { withLLMContext } from "../../adapters/github/tags.ts";
import { turnCommentBody } from "../../adapters/github/turn-comment.ts";
import { lastEnding, readWorkTree } from "../../adapters/github/work-tree.ts";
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
  notify: string;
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
      "A child that nothing is running on needs its own `/<agent>`.",
  });
  if (!record(repo, number, view, body)) return false;
  applyTurnLabels("running", restandWear(repo, number));
  return true;
}

/**
 * Withdraw a stop on a node that `!resume` neither parks nor starts an agent on. Nothing
 * else would write a turn after the stop, and it would refuse every later start under the
 * node: those carry no `commandedAt`.
 */
function withdrawStop(repo: string, number: number, view: Fresh<NodeThread> | undefined, ask: number): boolean {
  return record(
    repo,
    number,
    view,
    turnCommentBody({
      ended: "done",
      audience: "person",
      answers: ask,
      run: Number(process.env.GITHUB_RUN_ID ?? 0),
      body: "Atomaton: `!resume` lifted the stop on this node. No agent has run here, so none was started on it.",
    }),
  );
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { number: { type: "string" }, ask: { type: "string" }, "asked-at": { type: "string" }, notify: { type: "string" } },
  });

  const ask = Number(values.ask);
  const askedAt = Date.parse(values["asked-at"] ?? "");
  if (!values.number || !Number.isInteger(ask) || Number.isNaN(askedAt)) {
    console.error("usage: resume-subtree.ts --number N --ask COMMENT_ID --asked-at ISO [--notify LOGIN]");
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

  // The endings come one node at a time, and only for the ones that could still be
  // resumed on structure alone. Asking every node in a large tree how its last run
  // ended would be a request per node for an answer most of them cannot use.
  const candidates = resumeCandidates(descendants(subtree(nodes, root), root));
  const stoppedLast = new Set<number>();
  // A candidate whose thread could not be read is neither resumed nor ruled out: it is
  // named, here and in the closing line, rather than dropped quietly (#1047).
  const unread: WorkNode[] = [];
  for (const node of candidates) {
    const ending = lastEnding(repo, node.number);
    if (!ending.readable) {
      console.error(`::warning::${ending.problem}; whether a stop held #${node.number} is unknown, so it was not resumed.`);
      unread.push(node);
    } else if (ending.ending === "stopped") {
      stoppedLast.add(node.number);
    }
  }

  // Every wait is restored before anything is started: a child that finishes at once
  // finds its parent already waiting, and no stop left on it.
  const starting: WorkNode[] = [];
  const rootWaits = waitsOn(repo, nodes, rootNode);
  writeStepOutput({ hold: !rootWaits.read || rootWaits.waits ? "true" : "false" });
  for (const node of [rootNode, ...nodesToResume(candidates, stoppedLast)]) {
    const state = node === rootNode ? rootWaits : waitsOn(repo, nodes, node);
    if (!state.read) {
      console.error(`::warning::${state.why}; whether #${node.number} still waits is unknown, so it was left alone.`);
    } else if (!state.waits) {
      if (node !== rootNode) starting.push(node);
    } else if (!node.running) {
      // A running node is already held, by a run or by its wait.
      if (!park(repo, node.number, ask)) console.error(`::warning::could not restore the wait on #${node.number}.`);
    }
  }

  // With no agent to resume here, `resolve-resume-agent.ts` dispatches nothing. A thread
  // that could not be read gets the record too: lifting the stop is what the person asked.
  if (rootWaits.read && !rootWaits.waits) {
    const view = threadView(repo, root);
    const ran = view ? mostRecentAgentOn(repo, root, () => view.comments) : "";
    if (!ran && standingStopAt(repo, root, undefined) !== undefined && !withdrawStop(repo, root, view, ask)) {
      console.error(`::warning::could not withdraw the stop on #${root}.`);
    }
  }

  if (starting.length === 0) {
    console.error(
      unread.length === 0
        ? `Nothing under #${root} was waiting to be resumed.`
        : `Nothing under #${root} was seen waiting to be resumed; how the last run on ${listNodes(unread)} ended could not be read.`,
    );
    return;
  }

  const started: number[] = [];
  // Deepest first, so that a node above finds the ones under it already asked for.
  for (const node of starting.reverse()) {
    const agent = mostRecentAgentOn(repo, node.number);
    if (!agent) {
      console.error(`::warning::#${node.number} was stopped but nothing says which agent ran there; skipping.`);
      continue;
    }
    const outcome = dispatchRunner({
      resumedByPerson: true,
      context: `a resume on #${root} reached #${node.number}, which a stop had held`,
      agent,
      type: node.kind,
      number: node.number,
      notify: (values.notify ?? "").trim(),
      repo,
      commandedAt: askedAt,
    });
    if (outcome === "dispatched") started.push(node.number);
    else console.error(`::warning::could not resume ${agent} on #${node.number} (${outcome}).`);
  }

  console.error(
    started.length > 0
      ? `Resumed under #${root}: ${started.map((n) => `#${n}`).join(", ")}`
      : `Nothing under #${root} could be resumed.`,
  );
  if (unread.length > 0) {
    console.error(`How the last run on ${listNodes(unread)} ended could not be read; what a stop held there is unknown.`);
  }
}

if (import.meta.main) main();
