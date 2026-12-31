/**
 * run-holding.ts — whether a run holds a node, asked at the moment a receipt is written
 * (#1051).
 *
 * ## Why not the tree's `running`
 *
 * `running` is the machine's turn, which counts a run that is only coming. A receipt that
 * says "it will stop after its current step and report here when it has" speaks about a run
 * that is watching the thread -- and a run polls for a stop from its own start, so one that
 * has not started yet never sees the tag. Only `on: "run"` is that run.
 *
 * ## Why a failed read is `unknown` and not `idle`
 *
 * "Nobody could tell" and "nothing is there" are the two answers a person acts on
 * differently, and turning the first into the second is how a receipt tells somebody no
 * run was working on a node while one was. So the failure is logged where it happens and
 * carried on as its own answer.
 */
import { restand, type LiveRun } from "../../../adapters/github/node-snapshot.ts";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import type { RunHolding } from "../../../domain/work/work-tree.ts";

/** Whether a run holds `number` now, read by this call. */
export function runHoldingOn(source: {
  repo: string;
  number: string | number;
  liveRun?: LiveRun;
}): Fresh<NodeRef & { readonly holding: RunHolding }> {
  const standing = restand(source.repo, Number(source.number), { liveRun: source.liveRun });
  if (standing.kind === "unreadable") {
    console.error(`::warning::could not read the thread on #${source.number}: ${standing.why}`);
    return { repo: source.repo, number: String(source.number), holding: "unknown", fresh: standing.fresh };
  }
  const holding = standing.turn.holder === "machine" && standing.turn.on === "run" ? "run" : "idle";
  return { repo: source.repo, number: String(source.number), holding, fresh: standing.fresh };
}
