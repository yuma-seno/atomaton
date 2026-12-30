#!/usr/bin/env bun
/**
 * unfreeze-tree.ts — apply `!unfreeze`: lift the freeze and start again what it stopped.
 *
 * In this order, each step skipping what is already done, so that typing `!unfreeze` again
 * finishes a lift that failed partway: the commands people typed during the freeze are
 * recorded as not accepted, the mark is written, what a close or merge would have started
 * is judged now, and the runs the freeze stopped are started.
 *
 * Usage:
 *   unfreeze-tree.ts --number N --comment-id ID
 */
import { parseArgs } from "node:util";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { commentOn } from "../../adapters/github/ops/comment.ts";
import { listComments } from "../../adapters/github/comment-list.ts";
import { freezeMarkOn, freezeOnThread } from "../../adapters/github/freeze-gate.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { requestEntryOf } from "../../adapters/github/request-thread.ts";
import { readStartChain } from "../../adapters/github/start-chain.ts";
import { ENDED_TAG, FREEZE_STOP_TAG, FROZEN_COMMAND_TAG, UNFREEZE_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { openClaimOn } from "../../adapters/github/thread.ts";
import { readWorkTree } from "../../adapters/github/work-tree.ts";
import { dispatchRunner } from "../../adapters/actions/dispatch.ts";
import { commandsIn } from "../../domain/work/comment-command.ts";
import { startBlocker } from "../../domain/work/start-blocker.ts";
import { agentAfterUnfreeze } from "../../domain/work/unfreeze.ts";
import type { WorkNode } from "../../domain/work/work-tree.ts";
import { judgeAfterThaw } from "./lib/thaw-events.ts";
import { readRunState } from "../../adapters/github/run-status.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface UnfreezeTreeArgs {
  number: string | number;
  /** The command comment. */
  "comment-id": string | number;
}

export const ref = defineScript<UnfreezeTreeArgs>(import.meta.url);

/**
 * Record as not accepted the `/<agent>` comments people typed on `number` while the freeze
 * held, so that nothing takes them up once it is lifted. They are not removed.
 */
function refuseFrozenCommands(repo: string, number: number, freeze: number, lifted: number): boolean {
  const comments = listComments(repo, number);
  const entries = comments.map(requestEntryOf);
  let refused = true;
  for (const comment of comments) {
    if (comment.id <= freeze || comment.id >= lifted) continue;
    if (actorOfUserType(comment.user?.type) !== "person") continue;
    if (!commandsIn(comment.body ?? "").some((line) => line.command.agent !== "")) continue;
    if (entries.some((entry) => entry.ended?.answers === comment.id || entry.tookAsk === comment.id)) continue;
    const body = [
      ENDED_TAG.write({ verb: "refused", answers: comment.id, run: 0 }),
      FROZEN_COMMAND_TAG.write(comment.id),
      "Atomaton: the command in the comment above was typed while this work was frozen, so it is not accepted. Comment it again to run it.",
    ].join("\n");
    refused = commentOn(repo, number, withLLMContext("exclude", body)) && refused;
  }
  return refused;
}

/**
 * Start again what the freeze stopped on `node`. False when an agent should have been
 * started and was not.
 */
function restart(repo: string, root: number, node: WorkNode, freeze: number): boolean {
  if (node.state !== "open" || startBlocker(readStartChain(repo, node.number), Number.NEGATIVE_INFINITY).kind === "blocked") return true;
  const entries = listComments(repo, node.number).map((comment) => ({
    ...requestEntryOf(comment),
    ...(actorOfUserType(comment.user?.type) === "person" ? {} : { freezeStop: FREEZE_STOP_TAG.readProse(comment.body ?? "") }),
  }));
  const agent = agentAfterUnfreeze(entries, freeze);
  if (agent === undefined) return true;

  // A run stopped before it claimed wrote no ending, and its unanswered ask would refuse
  // the start below.
  const open = openClaimOn(repo, node.number);
  if (open !== undefined && !open.parked) {
    const run = open.run > 0 ? readRunState(repo, open.run) : undefined;
    if (run !== undefined && (!run.read || run.status !== "completed")) {
      console.error(`::warning::run ${open.run} on #${node.number} has not ended yet; comment \`!unfreeze\` on #${root} again once it has.`);
      return false;
    }
    const body = [ENDED_TAG.write({ verb: "stopped", answers: open.ask, run: open.run }), `Atomaton: stopped by the freeze on #${root}.`];
    if (!commentOn(repo, node.number, withLLMContext("exclude", body.join("\n")))) return false;
  }

  const outcome = dispatchRunner({
    resumedByPerson: true,
    context: `\`!unfreeze\` on #${root} reached #${node.number}, where the freeze had stopped the work`,
    agent,
    type: node.kind,
    number: node.number,
    notify: resolveNotify(repo, node.number),
    repo,
  });
  if (outcome !== "dispatched") console.error(`::warning::could not start ${agent} on #${node.number} (${outcome}).`);
  return outcome === "dispatched";
}

/** Say on the frozen issue what a lift left undone; the log alone tells nobody to retry. */
function reportUnfinished(repo: string, root: number, what: string): void {
  const body = `Atomaton: ${what}. Comment \`!unfreeze\` on #${root} again to finish.`;
  if (!commentOn(repo, root, withLLMContext("exclude", body))) console.error(`::error::could not report on #${root}: ${what}`);
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { number: { type: "string" }, "comment-id": { type: "string" } },
  });
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const root = Number(values.number ?? "");
  if (!repo || !Number.isInteger(root) || root <= 0) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo unfreeze-tree.ts --number N --comment-id ID");
    process.exit(2);
  }
  const freeze = freezeMarkOn(repo, root);
  if (freeze === undefined) {
    console.error(`#${root} was never frozen, so there is nothing to lift.`);
    return;
  }
  const lifted = listComments(repo, root).find(
    (comment) => comment.id > freeze && actorOfUserType(comment.user?.type) !== "person" && UNFREEZE_TAG.hasProse(comment.body ?? ""),
  )?.id;

  const { nodes, problems } = readWorkTree(repo, root);
  for (const problem of problems) console.error(`::warning::${problem}`);
  // A freeze of its own further down stays until it is lifted there. The walk lists a
  // parent before its children.
  const inner = new Set<number>();
  for (const node of nodes) {
    if (node.number === root) continue;
    if (inner.has(node.parent ?? root) || freezeOnThread(repo, node.number).kind !== "clear") inner.add(node.number);
  }
  const reached = nodes.filter((node) => !inner.has(node.number));

  for (const node of reached) {
    if (!refuseFrozenCommands(repo, node.number, freeze, lifted ?? Number.POSITIVE_INFINITY)) {
      reportUnfinished(repo, root, `the freeze on #${root} is not lifted, because the commands typed on #${node.number} could not be recorded`);
      process.exit(1);
    }
  }
  if (lifted === undefined) {
    const body = [UNFREEZE_TAG.write("requested"), `Atomaton: #${root} and the work under it is no longer frozen.`];
    if (!commentOn(repo, root, withLLMContext("exclude", body.join("\n")))) {
      reportUnfinished(repo, root, `the freeze on #${root} could not be lifted`);
      process.exit(1);
    }
  }

  // Merges and closes first: what they start is then seen by the restarts.
  const unfinished = new Set(await judgeAfterThaw(repo, root, reached, freeze));
  // Deepest first, so that a node above finds the ones under it already asked for.
  for (const node of [...reached].reverse()) {
    try {
      if (!restart(repo, root, node, freeze)) unfinished.add(node.number);
    } catch (error) {
      console.error(`::warning::#${node.number}: ${(error as Error).message}`);
      unfinished.add(node.number);
    }
  }
  if (unfinished.size === 0 && problems.length === 0) return;
  const left = [
    ...(unfinished.size > 0 ? [`not everything on ${[...unfinished].map((n) => `#${n}`).join(", ")} could be started again`] : []),
    ...(problems.length > 0 ? [`part of the tree under #${root} could not be read`] : []),
  ];
  reportUnfinished(repo, root, `the freeze on #${root} is lifted, but ${left.join(" and ")}`);
  process.exitCode = 1;
}

if (import.meta.main) await main();
