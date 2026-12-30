/**
 * launch-gate.ts -- the decisions behind "CI first, then launch" (`launch_sub_agent`).
 *
 * An atomaton that launches children while its own branch is red hands them the defect.
 * So `launch_sub_agent` writes a record on the parent and ends its run; the last job of
 * any `atomaton-check` run of that commit, and the patrol for runs that never reached
 * it, then call `decideLaunchGate`. Everything here is a function of values handed in,
 * so each branch is testable without a workflow.
 */

export interface LaunchTask {
  readonly issue: number;
  readonly agent: string;
  /** Set for an unfinished child, which is opened again only when it is started. */
  readonly reopenNote?: string;
}

/** A launch waiting for CI, as the parent's thread carries it. */
export interface LaunchGateRecordFields {
  readonly id: string;
  /** The head of `atomaton/issue-<parent>` the children will be cut from. */
  readonly sha: string;
  /** The agent that asked, which a red result starts again. */
  readonly by: string;
  /** Reds this same request has had so far. */
  readonly reds: number;
  readonly tasks: readonly LaunchTask[];
}

export interface LaunchGateDoneFields {
  readonly id: string;
  readonly outcome: "launched" | "red" | "escalated" | "refused" | "no-conclusion" | "stopped";
  readonly reds: number;
}

/** One thread comment, already read for the two tags. */
export interface GateEntry {
  readonly commentId: number;
  /** Written by a person. Such a record or done mark is never read: anyone may comment. */
  readonly isHuman: boolean;
  readonly createdAt?: string;
  readonly record?: LaunchGateRecordFields;
  readonly done?: LaunchGateDoneFields;
}

/** Reds in a row after which a person is asked instead of the atomaton. */
export const LAUNCH_GATE_RED_LIMIT = 3;

export interface GateStanding {
  /** The newest record the machinery wrote. Older ones are replaced by it. */
  readonly record: LaunchGateRecordFields;
  readonly recordedAt: string | undefined;
  /** How it ended, if it has. */
  readonly done: LaunchGateDoneFields | undefined;
}

/** The newest machinery-written record on the thread, with its end if one was written. */
export function gateStanding(entries: readonly GateEntry[]): GateStanding | undefined {
  const trusted = entries.filter((entry) => !entry.isHuman);
  const latest = trusted.findLast((entry) => entry.record !== undefined);
  if (latest?.record === undefined) return undefined;
  const id = latest.record.id;
  const done = trusted.findLast((entry) => entry.done?.id === id)?.done;
  return { record: latest.record, recordedAt: latest.createdAt, done };
}

const taskKey = (tasks: LaunchGateRecordFields["tasks"]): string =>
  tasks.map((task) => `${task.issue}:${task.agent}`).sort().join(",");

/**
 * The reds a new request starts from: the count the previous one ended with when it
 * ended red and this is the same task list, otherwise none. A different plan is a new
 * request, and a person's `!stop`/reply in between does not matter -- only the list does.
 */
export function redsCarriedInto(
  previous: GateStanding | undefined,
  tasks: LaunchGateRecordFields["tasks"],
): number {
  if (previous?.done?.outcome !== "red") return 0;
  return taskKey(previous.record.tasks) === taskKey(tasks) ? previous.done.reds : 0;
}

export type GateAction =
  /** Nothing to do, and why (for the log). */
  | { readonly kind: "ignore"; readonly why: string }
  | { readonly kind: "launch" }
  /** `escalate`: the limit is reached, so a person is asked and no atomaton is started. */
  | { readonly kind: "red"; readonly reds: number; readonly escalate: boolean }
  | { readonly kind: "no-conclusion" };

export interface GateInput {
  readonly standing: GateStanding | undefined;
  /** The commit the CI run judged. */
  readonly runSha: string;
  /** The run's verdict: `success`, `failure`, or anything else for no verdict. */
  readonly conclusion: string;
  /** The parent branch's head now, or undefined when it does not exist / was unreadable. */
  readonly branchHead: string | undefined;
}

/**
 * What a finished CI run means for the launch waiting on its commit.
 *
 * It acts only on the newest, unfinished record whose commit is this run's AND is still
 * the branch head: a replaced record, a processed one, or a head that moved since is not
 * this run's to settle (the patrol re-asks CI for a moved head).
 */
export function decideLaunchGate(input: GateInput): GateAction {
  const { standing, runSha, conclusion, branchHead } = input;
  if (standing === undefined) return { kind: "ignore", why: "no launch is waiting on this thread" };
  if (standing.done !== undefined) return { kind: "ignore", why: "the newest record is already settled" };
  if (standing.record.sha !== runSha) return { kind: "ignore", why: "the newest record is for another commit" };
  if (branchHead !== runSha) return { kind: "ignore", why: "the branch head moved since the record was written" };
  if (conclusion === "success") return { kind: "launch" };
  if (conclusion === "failure") {
    const reds = standing.record.reds + 1;
    return { kind: "red", reds, escalate: reds >= LAUNCH_GATE_RED_LIMIT };
  }
  return { kind: "no-conclusion" };
}

/**
 * The mark a person's `!stop` writes over a launch still waiting for CI, or `undefined`
 * when none waits. Settled "done" so `decideLaunchGate` ignores every later CI result
 * (no child starts, no atomaton restarts) and `heldLaunchTasks` stops counting its tasks.
 */
export function stoppedLaunchDone(standing: GateStanding | undefined): LaunchGateDoneFields | undefined {
  if (standing === undefined || standing.done !== undefined) return undefined;
  return { id: standing.record.id, outcome: "stopped", reds: standing.record.reds };
}
