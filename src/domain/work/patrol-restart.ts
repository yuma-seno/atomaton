/**
 * patrol-restart.ts — whether the patrol restarts a request nothing is taking up, or does
 * not, or tells a person instead.
 *
 * The judgement is separate from the means. Which comment or dispatch starts the run, and
 * which label the wait wears, are the caller's; this decides only restart / leave / person,
 * from facts the caller has read. The facts are the whole input, so the rules are testable
 * without a thread.
 *
 * Whose turn it is (a person's holds the node) is judged before this is reached, because it
 * is cheaper than any read these facts need; it is the first of the "leave" rules below.
 *
 * ## Leave it alone: a person's decision is not undone
 *
 *   - the node is closed;
 *   - a person asked for a stop, or a run ended `stopped`, after the request;
 *   - a later ending gave the turn back to a person, even one that answers another request;
 *   - the newest run for the request succeeded without claiming it or ending it (one that
 *     recorded `left-for-patrol` did not: that request is restarted);
 *   - the newest run for the request was cancelled (a queued run cancelled counts, because
 *     GitHub concludes it `cancelled` too);
 *   - a person commented after the request.
 *
 * ## Tell a person at once, without counting
 *
 *   - the newest runner run for the request ended `startup_failure`: the workflow cannot
 *     start, and the next restart would end the same way.
 *
 * ## Tell a person when the budget is spent
 *
 *   - `PATROL_ATTEMPT_LIMIT` restarts since progress (see `patrolRecords`), or
 *   - the request has hung for `PATROL_STALL_MS` without progress. This is what bounds the
 *     refusals that are not counted: a rate limit is GitHub saying "not now", so it is not
 *     an attempt, and the clock is what stops it being waited on for ever. A
 *     request that reaches it with no restart on record still gets one (`overdue`).
 */

/** How many restarts one stranded request gets before a person is told. */
export const PATROL_ATTEMPT_LIMIT = 3;

/** How long a request may hang, with its restarts refused for reasons that pass, before a person is told. */
export const PATROL_STALL_MS = 6 * 3_600_000;

/** One finished run of a turn workflow, as the run listing reports it. */
export interface EndedRun {
  readonly id?: number;
  /** The workflow's file name. */
  readonly workflow: string;
  /** The node the run's title names; `undefined` when the title is not one this machinery wrote. */
  readonly number: number | undefined;
  readonly createdAt: string;
  /** GitHub's conclusion word; "" when the listing carried none. */
  readonly conclusion: string;
  readonly url: string;
}

/** How the newest run for a request ended, when that is a reason not to restart or to tell a person. */
export interface RunOutcome {
  readonly kind: "cancelled" | "startup-failure" | "succeeded";
  readonly url: string;
}

/**
 * The newest run for `number` created at or after `sinceMs`, read as an outcome.
 *
 * The NEWEST one decides: the runner's concurrency group cancels a queued run when a later
 * one arrives, so an older cancelled run beside a newer one that did not end that way is the
 * group's doing, not a person's. `startup_failure` counts for the runner only; any other
 * workflow's is the entry's, which has its own handling.
 */
export function runOutcomeSince(
  runs: readonly EndedRun[],
  number: number,
  sinceMs: number,
  runnerWorkflow: string,
): RunOutcome | undefined {
  let newest: { run: EndedRun; at: number } | undefined;
  for (const run of runs) {
    if (run.number !== number) continue;
    const at = Date.parse(run.createdAt);
    if (!Number.isFinite(at) || at < sinceMs) continue;
    if (newest === undefined || at > newest.at) newest = { run, at };
  }
  if (newest === undefined) return undefined;
  if (newest.run.conclusion === "success") return { kind: "succeeded", url: newest.run.url };
  if (newest.run.conclusion === "cancelled") return { kind: "cancelled", url: newest.run.url };
  if (newest.run.conclusion === "startup_failure" && newest.run.workflow === runnerWorkflow) {
    return { kind: "startup-failure", url: newest.run.url };
  }
  return undefined;
}

/** The facts a restart is judged on. */
export interface RestartFacts {
  readonly nodeClosed: boolean;
  /** A stop a person asked for was written after the request. */
  readonly stopRequested: boolean;
  /** A run ended `stopped` after the request. */
  readonly endedStopped: boolean;
  /** A `done` or `refused` ending after the request (#1872). */
  readonly handedBackSince: boolean;
  /** A person commented after the request. */
  readonly humanSpokeSince: boolean;
  readonly runOutcome: RunOutcome | undefined;
  /** Restarts counted since progress. */
  readonly attempts: number;
  /** Milliseconds since the request was written; `0` when the thread did not date it. */
  readonly askAgeMs: number;
}

export type LeaveReason = "closed" | "stop-requested" | "stopped" | "handed-back" | "human-commented" | "cancelled" | "succeeded";
export type PersonReason = "startup-failure" | "attempts" | "stalled";

export type RestartDecision =
  /** `overdue`: past the stall limit and never restarted, so one try and then a person. */
  | { readonly action: "restart"; readonly overdue?: true }
  | { readonly action: "leave"; readonly why: LeaveReason }
  | { readonly action: "person"; readonly why: PersonReason; readonly runUrl?: string };

export function restartDecision(facts: RestartFacts): RestartDecision {
  if (facts.nodeClosed) return { action: "leave", why: "closed" };
  if (facts.stopRequested) return { action: "leave", why: "stop-requested" };
  if (facts.endedStopped) return { action: "leave", why: "stopped" };
  if (facts.handedBackSince) return { action: "leave", why: "handed-back" };
  if (facts.humanSpokeSince) return { action: "leave", why: "human-commented" };
  if (facts.runOutcome?.kind === "cancelled") return { action: "leave", why: "cancelled" };
  if (facts.runOutcome?.kind === "succeeded") return { action: "leave", why: "succeeded" };
  if (facts.runOutcome?.kind === "startup-failure") {
    return { action: "person", why: "startup-failure", runUrl: facts.runOutcome.url };
  }
  if (facts.attempts >= PATROL_ATTEMPT_LIMIT) return { action: "person", why: "attempts" };
  // The age alone does not say anything was tried: the pass stands down while the quota is
  // low, and the request ages through it.
  if (facts.askAgeMs >= PATROL_STALL_MS) {
    return facts.attempts === 0 ? { action: "restart", overdue: true } : { action: "person", why: "stalled" };
  }
  return { action: "restart" };
}
