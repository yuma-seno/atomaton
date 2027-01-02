/**
 * patrol-frozen.ts — stop a run that `!freeze` missed: one that claimed while the tree was
 * being read, or whose stop record did not land.
 */
import { mostRecentAgentOn } from "../../../adapters/github/agent-on-issue.ts";
import { commentOn } from "../../../adapters/github/ops/comment.ts";
import { freezeMarkOn, freezeOn, freezeStopBody } from "../../../adapters/github/freeze-gate.ts";
import { readRunState } from "../../../adapters/github/run-status.ts";
import { FREEZE_STOP_TAG } from "../../../adapters/github/tags.ts";

/**
 * True when a live run on a frozen node was told to stop by this call. False leaves the
 * node to the rest of the pass, whose writes each look for a freeze themselves.
 */
export function stopMissedByFreeze(
  repo: string,
  number: number,
  runId: number,
  comments: readonly { readonly body: string }[],
): boolean {
  if (runId <= 0) return false;
  const run = readRunState(repo, runId);
  if (!run.read || run.status === "completed") return false;
  const state = freezeOn(repo, number);
  if (state.kind !== "frozen") return false;
  const freeze = freezeMarkOn(repo, state.node);
  if (freeze === undefined || comments.some((comment) => FREEZE_STOP_TAG.readProse(comment.body)?.freeze === freeze)) {
    return false;
  }
  const agent = mostRecentAgentOn(repo, number);
  return agent !== "" && commentOn(repo, number, freezeStopBody(freeze, agent, state.node));
}
