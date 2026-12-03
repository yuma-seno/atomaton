/**
 * mirror-checks.ts — how this repository's mirror check run is told apart from the
 * workflow's own run of the same name.
 *
 * `validate-pull-request.ts` republishes CI's conclusion through the Checks API under
 * each required context's name, because a check derived from a workflow run does not
 * satisfy a ruleset for an agent's pull request (that script's header carries the
 * measurement). The two kinds of check run therefore share a commit AND a name, and
 * three callers need to tell them apart:
 *
 *   - the writer, so it updates the mirror it already wrote instead of adding another
 *     run of that name beside it;
 *   - the merge read, so a verdict speaks for the run the ruleset reads rather than the
 *     newest run wearing the name;
 *   - the handoff check, for the same reason.
 *
 * ## The field that separates them
 *
 * `external_id` is where a producer names its own run. GitHub Actions fills it with the
 * job's UUID; a check run created through `POST /check-runs` carries `""` unless its
 * creator sets one. `MIRROR_EXTERNAL_ID` is what this repository sets, and matching it
 * is the whole identification: a run without exactly the marker is not a mirror,
 * whatever else it carries.
 *
 * The empty string used to be accepted read-side as well, because every mirror written
 * before the marker existed carries one. That made the identification rest on the
 * writer's manners — an empty string is also what any other app's check run carries, so
 * a stray run of a required name was adopted as a mirror. The creation body now builds
 * the marker in (`mirrorCheckRunBody`), which is what lets the read name nothing else.
 *
 * ## Mirrors written before the marker
 *
 * A commit whose mirror predates the marker carries a run this module no longer
 * recognises. Adopting it is the looseness this module does not have, and moving it is
 * not available either: GitHub refuses a `PATCH` of a run another app created, so an
 * unmarked run is read-only from here. What repairs such a commit is the next push —
 * the new commit gets a marked mirror, and both readers answer from that.
 *
 * The window is the commit in between. The repair write leaves two runs of the name
 * there, the old unmarked one beside the new one, and the direction #807 measured is
 * that a stale failing run can go on being the answer the merge API gives. So a pull
 * request begun before the marker may stay refused until it is pushed again; the window
 * belongs to commits pushed before the marker existed, and closes as pushes replace them.
 *
 * Inside it the two reads can disagree, which matters when a thread is argued from one
 * of them: the merge read builds `staleMirrorChecks` only for a name that has a mirror,
 * so an unmarked red run dispatches nothing from there, while the handoff read asks
 * whether every mirror of a required name passes and a name with none is unsatisfied, so
 * a handoff still starts a validation. The merge API's own reading is a third.
 *
 * ## What the marker does not decide
 *
 * A required context this repository does not mirror is still a context a ruleset asks,
 * so a name with no mirror is answered by the worst of all its runs. That is a read, not
 * an adoption: nothing is written to such a run, and it never becomes a mirror.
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
  return run.external_id === MIRROR_EXTERNAL_ID;
}

/** One check run write's fields, as `gh api -f` takes them: a `key=value` per entry. */
export type CheckRunFields = Record<string, string>;

/**
 * The body of the `POST` that creates a mirror.
 *
 * `external_id` is a field of the body rather than an argument of the builder, which is
 * the point: the read above recognises the marker and nothing else, so a creation
 * without it would be a mirror no later run can find, and there is no argument here that
 * lets a caller leave it out.
 */
export type MirrorCheckRunBody = {
  name: string;
  head_sha: string;
  status: string;
  conclusion: string;
  external_id: typeof MIRROR_EXTERNAL_ID;
};

/** The creation body for one mirror, with the marker a later read identifies it by. */
export function mirrorCheckRunBody(
  name: string,
  headSha: string,
  status: string,
  conclusion: string,
): MirrorCheckRunBody {
  return {
    name,
    head_sha: headSha,
    status,
    conclusion,
    external_id: MIRROR_EXTERNAL_ID,
  };
}

/** Conclusions that satisfy a required check. Skipped and neutral are not failures. */
const PASSING = new Set(["success", "neutral", "skipped"]);

/** Whether a completed check run's conclusion is one the ruleset accepts. */
export function isPassingCheckRun(run: IdentifiedCheckRun): boolean {
  return run.status === "completed" && PASSING.has((run.conclusion ?? "").toLowerCase());
}
