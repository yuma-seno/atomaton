/**
 * run-holding.ts — whether a run holds a node, asked of the canonical read (#1051).
 *
 * ## Why not the tree's `running`
 *
 * `runInFlight` answers "should a run be expected here", and it counts a request nobody
 * has picked up yet. A receipt that says "it will stop after its current step and report
 * here when it has" is speaking about a run that is watching the thread — and a run polls
 * for a stop from its own start, so one that has not started yet never sees the tag this
 * sentence promises will reach it.
 *
 * The open claim is that run: `atomaton:took` written at start, with no ending answering
 * it. `adapters/github/thread.ts`'s `openClaimStopState` asks the same question of the
 * same thread for the pull-request path; this asks it of the one canonical read, so a
 * stop's sentence and a stop's judgment cannot come to different answers.
 *
 * ## Why a failed read is `unknown` and not `idle`
 *
 * The read that failed has already said why (`threadStandingOn` logs it), and the answer
 * is carried rather than folded: "nobody could tell" and "nothing is there" are the two
 * answers a person acts on differently, and turning the first into the second is how a
 * receipt tells somebody no run was working on a node while one was.
 */
import type { RunHolding } from "../../../domain/work/work-tree.ts";
import { threadStandingOn } from "./thread-standing.ts";

/** Whether a run holds `number` now, read by this call. */
export function runHoldingOn(source: { repo: string; number: string | number }): RunHolding {
  // The node's closure is not this question's: a run that closed the issue it works is
  // still holding it (`runInFlight` says so too), so reading it would cost a request
  // that could not change the answer.
  const standing = threadStandingOn({ repo: source.repo, number: source.number, nodeClosed: false });
  if (!standing.readable) return "unknown";
  return standing.openClaim !== undefined ? "run" : "idle";
}
