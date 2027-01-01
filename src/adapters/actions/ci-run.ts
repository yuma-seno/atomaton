/**
 * ci-run.ts -- which CI run answers for a commit, shared by every caller that has to
 * ask: the pull request validation, and the launch gate (`launch_sub_agent` and the
 * machinery that settles it).
 *
 * Pure reads over the Actions run list. Nothing here dispatches (`startCi` is in `dispatch-targets.ts`), waits or exits, so it
 * can sit inside an MCP server as well as a machinery script.
 */
import { ghRead } from "../github/gh.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import type { RunJob } from "../../domain/delivery/unfetched.ts";
import { ciRunJudged, isPassingCheckRun } from "../../domain/delivery/standing-verdict.ts";

export interface RunRef {
  id: number;
  status: string;
  conclusion: string | null;
}

/**
 * Find the dispatched run.
 *
 * `gh workflow run` returns nothing identifying, so the run has to be recognised
 * afterwards. Matching on the HEAD COMMIT rather than the branch is what keeps a
 * human's concurrent push to the same branch from being mistaken for this one: that
 * push produces a different commit.
 *
 * `since` excludes runs that already existed, so a previous validation of the
 * same commit cannot be adopted as this one.
 */
export function pickDispatchedRun(
  runs: {
    id: number;
    status: string;
    conclusion: string | null;
    head_sha: string;
    display_title: string;
    created_at: string;
    event: string;
  }[],
  headSha: string,
  since: string,
): RunRef | undefined {
  const candidates = runs
    .filter((run) => run.event === "workflow_dispatch")
    .filter((run) => aboutHead(run, headSha))
    .filter((run) => run.created_at >= since)
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
  const run = candidates[0];
  return run ? { id: run.id, status: run.status, conclusion: run.conclusion } : undefined;
}

/**
 * Whether a run was dispatched for this pull request head.
 *
 * The head is recorded in one of two places, and both are proof. A dispatch at the
 * pull request's branch ran ON that commit, so `head_sha` names it. A dispatch at the
 * default branch runs on the default branch's head instead and carries the commit
 * under test in its title -- `run-name` reading the `pr_head` input -- because
 * `head_sha` can no longer say which pull request the run is about. The first form is
 * what a repository without the input still produces; neither is a guess.
 *
 * A run that records neither is some other pull request's run of the same workflow,
 * and adopting it would report a stranger's verdict as this one's.
 */
export function aboutHead(run: { head_sha: string; display_title: string }, prHead: string): boolean {
  if (!prHead) return false;
  return run.head_sha === prHead || run.display_title.includes(prHead);
}

/** A CI run as the Actions API reports it, for the question asked of it here. */
export interface CiRun {
  id: number;
  status: string;
  conclusion: string | null;
  head_sha: string;
  /** The run's own title, which a default-branch dispatch writes the head commit into. */
  display_title: string;
  path: string;
  created_at: string;
  /** When the run's latest attempt started: a Re-run moves this, `created_at` stays. */
  run_started_at?: string;
  event: string;
}

/** When the run's latest attempt started, the order "newest" means everywhere CI is read. */
const startedAt = (run: CiRun): string => run.run_started_at ?? run.created_at;

/**
 * The events whose run says something about this commit.
 *
 * `workflow_dispatch` is what this script starts. `pull_request` is what GitHub
 * starts by itself when a person opens or pushes to a pull request -- and a person's
 * `/reviewer` arriving while that run was already green used to dispatch a second
 * run for the same commit, wait for it, and announce "CI is running" on a pull
 * request whose checks were all green (#471). Reading the run GitHub had already
 * finished is the whole fix; the announcement then has no wait left to describe.
 *
 * ## The two runs do not check out the same tree, and that is why this is right
 *
 * A `pull_request` run takes the merge of base and head; a run this script dispatches
 * takes the head branch alone. So a green `pull_request` run is not literally the same
 * test. Two things decide that it is still the verdict to report:
 *
 * - **For an agent's pull request -- the case this script exists for -- it cannot
 *   arise.** GitHub holds the `pull_request` run a bot's pull request triggered at
 *   `action_required`, so it never executes, and `reusableVerdict` excludes that
 *   conclusion by name. Nothing here changes what an agent's validation runs against.
 * - **For a person's pull request, the merge tree is the one a merge produces.** That
 *   run is not held, it executes, and it is the green the person is looking at on the
 *   pull request. Its tree is what merging this pull request yields, so its verdict
 *   answers the question a merge asks at least as well as the head alone -- and the
 *   commit it is tied to is this head, which is the commit the verdict is mirrored
 *   onto.
 */
const VERDICT_EVENTS = new Set(["workflow_dispatch", "pull_request"]);

/**
 * Whether a run concluded a pass, and so may be adopted instead of asking CI again.
 *
 * A pass and nothing else. `findReusableCiRun` says why a failure is not adopted; the
 * other two conclusions excluded here never judged the commit at all:
 *
 * - `cancelled` was superseded rather than judged.
 * - `action_required` never ran -- that is the hold GitHub puts on a bot's pull request.
 */
function reusableVerdict(run: CiRun): boolean {
  return isPassingCheckRun(run);
}

/**
 * Whether a run is worth waiting for rather than duplicating.
 *
 * A run this script dispatched, and nothing else. The asymmetry is deliberate: a
 * verdict can be read off any event, but only a run known to count down is safe to
 * wait on.
 *
 * A `pull_request` run of an agent's pull request is GitHub's hold, and its listed
 * shape is `completed`/`action_required` -- measured on `cd27fe3` of #469, run
 * 42333586737. `reusableVerdict` rejects that conclusion, so it is never read as a
 * verdict.
 * Waiting on it would be right only while that shape holds; if the hold is ever listed
 * as running instead, every agent validation would sit out the full timeout and write a
 * failing check for a commit nothing was wrong with. So a `pull_request` run
 * contributes verdicts only.
 *
 * The cost is a duplicate in one narrow window -- a person pushes and comments
 * `/reviewer` before that push's own run finishes -- and it is the cheaper mistake: a
 * wasted runner and a real wait, against a pull request that could not merge at all.
 */
export function waitable(run: CiRun): boolean {
  return run.status !== "completed" && run.event === "workflow_dispatch";
}

/**
 * A CI run this validation may adopt instead of asking CI again, if one does.
 *
 * CI is dispatched more than once for the same head. `create_pr` starts a
 * validation, `commit_and_push` starts another, a person's `/agent` comment
 * starts a third -- and each of those used to run CI again from scratch. Where the
 * commit already carries a PASS, the second and third runs bought nothing but runner
 * time.
 *
 * ## Only a pass, because a red run may be about something else
 *
 * What CI checks is not this pull request's tree alone: the machinery it runs includes
 * the default branch's own state, so a red run stays red after the default branch is
 * fixed -- and the head does not move when the default branch does, so nothing ever
 * asks the question again. #811 is that shape (a preceding deployment merged after the
 * pull request, validation re-asked, the old failure returned, a person re-ran the job
 * by hand); the pull request it was measured on is in the issue. Adopting a failure is
 * what made it permanent. So a failure is re-asked: the same commit, dispatched again,
 * is a run of a tree that has changed underneath it, and it is the only way a fixed
 * default branch reaches a head that has not moved.
 *
 * ## Which runs are about this head at all
 *
 * "For this head" is `aboutHead`'s question, not a `head_sha` comparison: the runs
 * this script dispatches now run on the default branch and name the commit in their
 * title. Both forms are candidates, because either one is a verdict on this commit.
 *
 * A run still going is worth waiting for rather than duplicating: it is counting down
 * to an answer about this commit, and the wait costs less than a second dispatch. It
 * comes second, so a commit that already passed is not made to wait for a run somebody
 * started afterwards. Among equals the newest wins, because a re-run is the one
 * somebody just asked for.
 */
export function findReusableCiRun(
  runs: CiRun[],
  workflow: string,
  headSha: string,
  /** Take a failed run as the answer too: the sender has already named who starts on red. */
  adoptFailure = false,
): RunRef | undefined {
  const onThisCommit = runs
    .filter((run) => VERDICT_EVENTS.has(run.event))
    .filter((run) => aboutHead(run, headSha))
    .filter((run) => run.path.endsWith(`/${workflow}`));
  const newest = (candidates: CiRun[]): CiRun | undefined =>
    [...candidates].sort((a, b) => (startedAt(a) < startedAt(b) ? 1 : -1))[0];
  // The mirror is judged against the newest run that judged this commit (`merge-signals.ts`,
  // the same ordering and the same title match). A pass older than that run's failure is
  // therefore not adopted: it would write a mirror standing on a pass the latest run
  // contradicts, and the patrol would validate again forever. The failure is re-asked
  // instead, as any failure is, and the run that dispatches becomes the newest.
  const latestJudged = newest(onThisCommit.filter((run) => run.display_title.includes(headSha) && ciRunJudged(run)));
  const failedAt = latestJudged !== undefined && !reusableVerdict(latestJudged) ? startedAt(latestJudged) : "";
  const run =
    newest(onThisCommit.filter((candidate) => reusableVerdict(candidate) && startedAt(candidate) > failedAt)) ??
    newest(onThisCommit.filter(waitable)) ??
    (adoptFailure ? newest(onThisCommit.filter((candidate) => ciRunJudged(candidate))) : undefined);
  return run ? { id: run.id, status: run.status, conclusion: run.conclusion } : undefined;
}


/**
 * Every recent run of one workflow, in ONE read scoped server-side to it.
 *
 * `ghRead`, because this is a read: a blip would otherwise parse as "no runs for this
 * commit", which is the answer that dispatches a duplicate. No `head_sha` filter, because
 * a run dispatched at the default branch carries the commit under test only in its title
 * (`aboutHead`); no event filter, because which events count is `findReusableCiRun`'s call.
 */
export function listCiRuns(repo: string, workflow: string): CiRun[] {
  const listed = ghRead("api", `repos/${repo}/actions/workflows/${workflow}/runs?per_page=100`).stdout;
  const { workflow_runs = [] } = JSON.parse(listed || "{}") as { workflow_runs?: CiRun[] };
  return workflow_runs;
}

/** One run by id; `undefined` when the read did not answer. */
export function readCiRun(repo: string, id: number): CiRun | undefined {
  const read = ghRead("api", `repos/${repo}/actions/runs/${id}`);
  if (read.code) return undefined;
  try {
    return JSON.parse(read.stdout) as CiRun;
  } catch {
    return undefined;
  }
}

/**
 * What the run's verdict job came to, or `undefined` when it has not concluded (or the
 * read did not answer).
 *
 * The job and not the run: CI's last job starts the validation, so the run is still
 * `in_progress` when the answer is already in.
 */
export function readVerdictJob(repo: string, id: number): { conclusion: string } | undefined {
  const read = ghRead(
    "api",
    "--paginate",
    `repos/${repo}/actions/runs/${id}/jobs?per_page=100`,
    "--jq",
    `.jobs[] | select(.name == "${CHECK_JOB_NAME}") | {status, conclusion}`,
  );
  const line = read.code ? "" : (read.stdout.trim().split("\n")[0] ?? "");
  if (!line) return undefined;
  try {
    const job = JSON.parse(line) as { status?: string; conclusion?: string | null };
    return job.status === "completed" ? { conclusion: job.conclusion ?? "" } : undefined;
  } catch {
    return undefined;
  }
}

/** A run's jobs with their steps; empty when the read did not answer. */
export function readRunJobs(repo: string, id: number): RunJob[] {
  const read = ghRead(
    "api",
    "--paginate",
    `repos/${repo}/actions/runs/${id}/jobs?per_page=100`,
    "--jq",
    ".jobs[] | {name, conclusion, steps: [.steps[]? | {name, conclusion}]}",
  );
  if (read.code) return [];
  try {
    return read.stdout
      .split("\n")
      .filter((line) => line.trim() !== "")
      .map((line) => {
        const job = JSON.parse(line) as Omit<RunJob, "steps"> & Partial<Pick<RunJob, "steps">>;
        return { ...job, steps: job.steps ?? [] };
      });
  } catch {
    return [];
  }
}
