/**
 * mirror-checks.ts — how this repository's mirror check run is told apart from the
 * workflow's own run of the same name.
 *
 * `validate-pull-request.ts` republishes CI's conclusion through the Checks API under
 * each required context's name, because a check derived from a workflow run does not
 * satisfy a ruleset for an agent's pull request (that script's header carries the
 * measurement). The two kinds of check run therefore share a commit AND a name, and
 * two callers need to tell them apart:
 *
 *   - the writer, so it updates the mirror it already wrote instead of adding another
 *     run of that name beside it;
 *   - the handoff check, so it reads the run the ruleset reads — not the workflow's.
 *
 * ## The field that separates them
 *
 * `external_id` is where a producer names its own run. GitHub Actions fills it with
 * the job's UUID; a check run created through `POST /check-runs` carries `""` unless
 * its creator sets one, and the marker below is what this repository sets now.
 *
 * The empty string is accepted read-side because every mirror written before the
 * marker existed carries one, and a commit left stuck by one of those has to be
 * repairable. The cost is that another app could post a check run with no external_id
 * and exactly a required context's name and be adopted as a mirror: the read would
 * count it, and the write would try to update it — which GitHub refuses for a run
 * another app created, so the harm is a warning rather than a changed verdict.
 */
export const MIRROR_EXTERNAL_ID = "atomaton-mirror";

/** The fields of a check run either caller needs to place it. */
export interface IdentifiedCheckRun {
  name: string;
  /** GitHub `status`: queued | in_progress | completed. */
  status: string;
  /** GitHub `conclusion`, null while incomplete. */
  conclusion: string | null;
  /** GitHub's `external_id`: the marker above for a mirror, a job's UUID for Actions. */
  external_id?: string | null;
}

/** Whether `run` is a mirror this repository wrote rather than a workflow's own run. */
export function isMirrorCheckRun(run: IdentifiedCheckRun): boolean {
  const id = (run.external_id ?? "").trim();
  return id === "" || id === MIRROR_EXTERNAL_ID;
}

/** Conclusions that satisfy a required check. Skipped and neutral are not failures. */
const PASSING = new Set(["success", "neutral", "skipped"]);

/** Whether a completed check run's conclusion is one the ruleset accepts. */
export function isPassingCheckRun(run: IdentifiedCheckRun): boolean {
  return run.status === "completed" && PASSING.has((run.conclusion ?? "").toLowerCase());
}
