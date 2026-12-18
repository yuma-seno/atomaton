/**
 * base-sync-hold.ts — the record a child leaves when an ancestor branch would not take
 * the base, so its run was held instead of started.
 *
 *   <!-- atomaton:base-sync-hold on=#P agent=<agent> by=<dispatched_by> [pr=N] -->
 *
 * `on` is the ancestor issue whose branch conflicted, `agent` the agent the held run was
 * to be, `by` whoever dispatched it (empty when a person or the machinery did). The step
 * that wakes held children reads this line back, so the writer and the reader are the
 * two functions here and nothing else spells the format.
 *
 * It does not go through `makeCompoundTag`: the form is `key value…` with no `=` after
 * the key. The cost is that `withoutTags` does not strip it from an agent's quoted
 * text, so a reader treats it as a request to re-dispatch the NAMED agent only, which
 * `AGENT_NAME_PATTERN` restricts to a roster-shaped name.
 */
import { AGENT_NAME_PATTERN } from "../../domain/work/agent-name.ts";
import { proseOnly } from "./tags.ts";

export interface BaseSyncHold {
  /** The ancestor issue whose branch conflicted. */
  readonly on: number;
  /** The agent the held run was to run. */
  readonly agent: string;
  /** The agent that dispatched the held run, or empty. */
  readonly by: string;
  /**
   * The pull request the held run was on, when it was a `pr` run: the record sits on the
   * issue that pull request delivers, and the wake restarts the agent on the pull request
   * rather than on the issue. 0 for an issue run.
   */
  readonly pr: number;
}

const HOLD = new RegExp(
  String.raw`<!--\s*atomaton:base-sync-hold on=#(\d+) agent=(${AGENT_NAME_PATTERN}) by=(${AGENT_NAME_PATTERN})?(?:\s+pr=(\d+))?\s*-->`,
  "g",
);

export function writeBaseSyncHold(hold: Omit<BaseSyncHold, "pr"> & { pr?: number }): string {
  return `<!-- atomaton:base-sync-hold on=#${hold.on} agent=${hold.agent} by=${hold.by}${hold.pr ? ` pr=${hold.pr}` : ""} -->`;
}

/**
 * The body without its hold lines: what the waker leaves in place of the comment, which
 * keeps the thread's "waiting" word the gate wrote and drops only what asks for a wake.
 * A hold quoted in fenced code is dropped too; the comments this is applied to are the
 * gate's own, and a reader never counted that copy.
 */
export function withoutBaseSyncHolds(body: string): string {
  return body.replace(HOLD, "").replace(/^[ \t]*\n/, "");
}

/** Every hold a body carries, outside fenced code, oldest first. */
export function readBaseSyncHolds(body: string): BaseSyncHold[] {
  return [...proseOnly(body).matchAll(HOLD)].map((match) => ({
    on: Number(match[1]),
    agent: match[2]!,
    by: match[3] ?? "",
    pr: Number(match[4] ?? 0),
  }));
}
