/**
 * hold-launch.ts -- decides whether `launch_sub_agent` starts its children now or holds
 * the launch for CI, and writes the hold.
 *
 * Children are cut from the head of the parent's branch. Whatever the parent put there is
 * what they inherit, so a red head is the parent's to fix before it hands it down: the
 * launch waits for a green CI run on that commit. It does not wait in this process -- the
 * record is written and the run ends; `entrypoints/machinery/launch-gate.ts` reads the
 * record when CI finishes.
 *
 * Starts now, with nothing written, when:
 *   - the parent has no branch on origin: it added nothing, and the children are cut from
 *     its parent's branch, so there is nothing of its own to test;
 *   - the head already has a green CI run.
 *
 * Every read and write is a dependency, so each branch is testable without GitHub.
 */
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import { findReusableCiRun, type CiRun } from "../../../adapters/actions/ci-run.ts";
import type { CiStart } from "../../../adapters/actions/dispatch-targets.ts";
import { redsCarriedInto, type GateStanding, type LaunchGateRecordFields } from "../../../domain/work/launch-gate.ts";

export interface HoldDeps {
  /** The parent branch's head on origin; `undefined` when the branch does not exist. Throws when unreadable. */
  readonly branchHead: () => string | undefined;
  /** Every recent CI run, newest listing. Called twice: before and after the record is written. */
  readonly runs: () => CiRun[];
  readonly workflow: string;
  /** The newest record on the parent's thread, for the reds a repeated request carries. */
  readonly standing: () => Fresh<NodeRef & { readonly standing: GateStanding | undefined }>;
  /** Writes the record on the parent. Throws when it did not land. */
  readonly writeRecord: (view: Fresh<NodeRef>, record: LaunchGateRecordFields) => void;
  readonly startCi: (sha: string) => CiStart;
  readonly newId: () => string;
}

export type HoldResult =
  | { readonly held: false }
  /** `ciRefusal` is set when the record is written but CI could not be started; the patrol starts it again. */
  | { readonly held: true; readonly sha: string; readonly ciRefusal?: string };

export function holdLaunchForCi(
  tasks: readonly { issue: number; agent: string }[],
  by: string,
  deps: HoldDeps,
): HoldResult {
  const sha = deps.branchHead();
  if (sha === undefined) return { held: false };
  if (findReusableCiRun(deps.runs(), deps.workflow, sha)?.status === "completed") return { held: false };

  const parent = deps.standing();
  const record: LaunchGateRecordFields = {
    id: deps.newId(),
    sha,
    by,
    reds: redsCarriedInto(parent.standing, tasks),
    tasks,
  };
  // The record goes down BEFORE the run list is read again. Written after, a run that
  // finished in between would have ended with no record to find, and nothing would ever
  // settle the launch.
  deps.writeRecord(parent, record);

  // A run still going will find the record. One that finished in the gap may not have, so
  // it is not relied on and CI is asked again.
  //
  // Left as is: a run that already read the thread before the record landed, and is still
  // "going" here, never sees it. The patrol settles that launch once the record is stale
  // (30 minutes). Closing it needs a record that CI-side jobs and this tool agree on
  // atomically; the gap is one job's length wide and the patrol is its backstop.
  const going = findReusableCiRun(deps.runs(), deps.workflow, sha);
  if (going !== undefined && going.status !== "completed") return { held: true, sha };
  const started = deps.startCi(sha);
  return started.started ? { held: true, sha } : { held: true, sha, ciRefusal: started.reason };
}
