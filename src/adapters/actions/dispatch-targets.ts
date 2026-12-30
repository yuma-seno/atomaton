/**
 * dispatch-targets.ts — the workflows an agent's own actions have to start.
 *
 * One fact, and this is where it is written down: **GitHub starts no workflow run
 * for an event its own token triggered.** An agent opening a pull request fires no
 * `pull_request.opened`; an agent merging fires no `push`; a deployment tagging a
 * release fires no `push` for the tag. Anything that would have chained off those
 * events has to be dispatched explicitly, and `workflow_dispatch` is the documented
 * exception that still runs.
 *
 * Every stand-in for a suppressed event is here, in `dispatch.ts`'s `dispatchRunner`,
 * or in `entrypoints/machinery/validate-pull-request.ts`'s CI dispatch — the three
 * modules allowed to call `dispatchWorkflow` — and each names the event it replaces:
 *
 * | stand-in | the event GitHub did not deliver |
 * |---|---|
 * | `dispatchPrValidation` | `pull_request.opened`, for an agent's pull request |
 * | `dispatchCi` | `push` to a pull request's head branch -- the `workflow_dispatch` that names the head commit, for the one script that still starts the checks without a verdict behind them |
 * | `startCi` | `push` to the parent's branch, for the CI a launch waits on -- never exits, because it runs inside an MCP server |
| `dispatchCd` | `push` to the branch a merge landed on |
 * | `dispatchDeployForPush` | `push`, for the deploy that must not be started by the pushed tree |
 * | `dispatchTagDeploy` | `push` of a tag a deployment created, and the publish that follows |
 * | `dispatchPostMergeAgent` | `pull_request.closed`, when an agent did the merging |
 * | `dispatchMergeQueue` | `check_run.completed`, which GitHub does not deliver for the check runs validation writes with its own token |
 * | `dispatchIssueClosed` | `issues.closed`, which GitHub does not deliver for the close `!close_with_remove_branch` makes |
 * | `dispatchUpdate` | `!upgrade`, and the release the notice just announced |
 * | `dispatchAgentOnFiledIssue` | `issues.opened`, which GitHub does not deliver for an issue `create_root_issue` creates with the run's own token |
 * | `dispatchAgentOnResumedIssue` | `issues.closed`, which GitHub does not deliver to the issue that was waiting on the one just closed |
 * | `dispatchConfigFindingAgent` | `issue_comment.created`, which GitHub does not deliver for the `/agent` comment `report-config-findings.ts` used to post |
 * | `dispatchReturnedPullRequest` | `issue_comment.created`, which GitHub does not deliver for the comment the merge queue gives a pull request back with |
 * | `dispatchRunner` (`dispatch.ts`) | every hand-off from one agent to the next |
 * | CI, in `validate-pull-request.ts` | `pull_request.opened` again — the one stand-in that cannot live here, because it has to recognise the run it started |
 *
 * A pull request closed without merging dispatches nobody: the close is told to a
 * person instead (`notify-pr-rejected.ts`), naming the agent whose branch is still
 * there to resume. It is not in this table, because the table's job is "who starts
 * runs from here" -- and starting runs from a close is what the machinery no
 * longer does.
 *
 * This header said "All four" while there were five, and three more had been
 * written outside it — two of those in a workflow's own bash, so they ran without
 * `dispatchRunner`'s closed-target guard and wrote no ops-log entry, which is the
 * exact failure `dispatch.ts` was written to make impossible. A count that goes
 * stale is the symptom; the fix is not a better count.
 * `tests/contract/dispatch-sites.test.ts` reads the calls rather than the prose:
 * `dispatchWorkflow` takes a `DispatchableWorkflow` (a type only
 * `domain/delivery/shipped-workflows.ts` can mint), `adapters/github/gh.ts` refuses a
 * dispatch argv at the spawn, and the test holds the set of modules that may name one.
 *
 * None of them throws, and each returns whether GitHub accepted it. A dispatch that
 * fails must not fail the action that prompted it — a pull request that exists
 * without its CI started is recoverable, one that was never created is not. Whether
 * a refusal is fatal is the CALLER's to decide, and one caller decides it is:
 * `scripts/dispatch-new-tags.ts` fails its job, because a deployment nobody starts
 * is one nobody notices.
 */
import { dispatchWorkflow, dispatchWorkflowRetrying, ghRead } from "../../adapters/github/gh.ts";
import { logOp } from "../../adapters/runner/ops-log.ts";
import { askingRunId, judgeRun, liveValidationRun, runHasJobs, startedValidationRun } from "../../adapters/github/run-status.ts";
import { listComments, type Comment } from "../../adapters/github/thread.ts";
import {
  DISPATCH_TAG,
  DISPATCHES_TAG,
  HOLD_TAG,
  RESUMED_BY_TAG,
  withLLMContext,
} from "../../adapters/github/tags.ts";
import { commentOn, commentOnWithId } from "../../adapters/github/comments.ts";
import { validationRefusalLines } from "../github/validation-refusal.ts";
import { getDeploySection, getWorkflowName } from "../../adapters/runner/config.ts";
import { dispatchRunner, type DispatchOutcome } from "./dispatch.ts";
import { notifyWorkflowChanges } from "./workflow-change-notice.ts";
import { reportedFromLine, type ReportingRun } from "../../domain/work/filed-issue.ts";
import { mentionPrefix } from "../../domain/work/mention.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { isIssueBranch } from "../../adapters/github/branch-placement.ts";
import { mergeMightDeploy, resolveDeployJobs, type DeployTrigger } from "../../domain/delivery/deploy-jobs.ts";
import { DEFAULT_CD_WORKFLOW, DEFAULT_CI_WORKFLOW, ISSUE_CLOSED_WORKFLOW, PR_VALIDATION_WORKFLOW, UPDATE_WORKFLOW,
  MERGE_QUEUE_WORKFLOW, type DispatchableWorkflow } from "../../domain/delivery/shipped-workflows.ts";
import { heldFromAutoWake } from "../github/awaited-issues.ts";
import { readStartChain } from "../github/start-chain.ts";
import { startBlocker } from "../../domain/work/start-blocker.ts";
import { readTargetState } from "../github/target-state.ts";
import { leftFrozen } from "../github/freeze-gate.ts";

// Every workflow name this module starts is a constant in
// `domain/delivery/shipped-workflows.ts`, not a string here. They were declared here, in
// a module that runs `gh` and reads config.yaml, and re-exported from here to a workflow
// generator and — once `deliverable-integrity.ts` needed them — to a module that must
// stay pure. The names are facts about what this template ships, not about dispatching,
// so they moved to where a pure module can reach them. Being `DispatchableWorkflow`
// there rather than `string` is what makes a name typed at a call site a type error.

function log(message: string): void {
  console.error(`[atomaton-github] ${message}`);
}

/**
 * Run CI on a pull request, and hand it to whoever the pull request names.
 *
 * Validation rather than a reviewer directly: the reviewer used to be dispatched
 * from here and arrived before CI had a verdict, so it either reported that it
 * would wait -- with nothing able to wake it -- or merged without one. Validation
 * runs CI first and dispatches what the result calls for: the agent the pull
 * request names when it passes, the agent that opened it when it does not. See
 * `scripts/validate-pull-request.ts`.
 *
 * Returns whether the dispatch was sent. `create_pr` ends the engineer's session
 * on success, so nothing is left running to notice a failure here: the pull request
 * would sit with no CI, no required check and no agent scheduled, while the tool
 * reported success. The caller keeps the session open instead.
 *
 * ## Which agent names are passed, and which are read
 *
 * It used to send `reviewer=<the caller's argument>` and `engineer=engineer`, and
 * the second was a literal -- so a project that renamed its engineer got a CI
 * failure handed to an agent with no definition, from a workflow nobody was
 * watching. Both names are now read from the pull request itself: the agent its
 * thread asks for, and the `atomaton:origin-agent` tag naming whoever opened it. A
 * pull request that names nobody is left for a person, and told so.
 *
 * The reviewer is read from the pull request's THREAD rather than its body alone,
 * because the body is the oldest entry in its own thread: a person commenting
 * `/reviewer` on a pull request whose body says `/engineer` asked for the reviewer,
 * and reading the body would dispatch the engineer instead. See
 * `latestRequestOn` in `adapters/github/thread.ts`.
 */
export function dispatchPrValidation(
  repo: string,
  prNumber: number,
  branch: string,
  options: {
    askedByPerson?: boolean;
    /** What started this validation — the person's command, the push comment, the parked ending. Not the dispatched run's claim (#1230). */
    ask?: string | number;
    /** The CI run that resumes a validation waiting on it (`ci-wait.ts`). */
    ciRun?: number;
    /**
     * The head commit this validation is for, when the caller knows it (#1318).
     *
     * The dedupe's key: several paths in one run start a validation for the same commit
     * — the push, `create_pr` — and each dispatch cancels the previous
     * run in the workflow's `concurrency` group. Asked with a head, this function reuses
     * the validation already running for it.
     *
     * Named by the callers that READ the head from the pull request or from the commit
     * they just pushed. Two dispatchers deliberately do not name one: `commit_and_push`
     * is the authority for a head that just moved (a live run for the old one should be
     * cancelled, not reused), and the arm behind a parked turn dispatches with the PARK's
     * ask (`runner/loop.ts`'s `arm-checks-wait`, `dispatch-pr-validation.ts`) — the wait it
     * arms is settled by the run it starts, so reusing a validation armed with somebody
     * else's ask would move which run concludes that wait.
     */
    head?: string;
    /** Told GitHub's last refusal when the dispatch did not go through, for a caller that quotes it in its own record. */
    onRefused?: (cause: string) => void;
  } = {},
): boolean {
  // `true` when frozen: there is no refusal for a caller to report or hand to a person.
  if (leftFrozen(repo, prNumber, "validating")) return true;
  // Before the dispatch, and inside a function whose verdict it cannot move: a pull
  // request that edits a workflow is checked against the base branch's definitions, and
  // this is the one entrance every such pull request passes through — a person's and an
  // agent's alike. See `workflow-change-notice.ts`, which never throws and never returns
  // anything for this to read.
  notifyWorkflowChanges(repo, prNumber);
  // Idempotent for one head (#1318). A second dispatch for a commit already being
  // validated starts nothing that reads anything new: `cancel-in-progress` kills the run
  // that was going, and the third path in the same run kills that one. Three runs were
  // started for one push in #1316, and the survivor's verdict was the only thing that
  // differed from a single run. A reuse answers `true` — a validation for this head is
  // on its way, which is what every caller's boolean means.
  if (options.head !== undefined && validationAlreadyRunning(repo, prNumber, options.head)) {
    log(
      `dispatchPrValidation: PR #${prNumber} at ${options.head.slice(0, 7)} is already being validated, ` +
        "so no second run was started",
    );
    return true;
  }
  const context = `dispatchPrValidation: validating PR #${prNumber}`;
  const dispatchArgs = [
    "--repo", repo,
    "-f", `number=${prNumber}`,
    "-f", `branch=${branch}`,
    "-f", `asked_by_person=${options.askedByPerson === true ? "true" : "false"}`,
    // What THIS validation was started for: the person's command, the push comment
    // a re-validation was armed with, the run's own `awaiting-checks` result. It is
    // not the dispatch's ask any more (#1230) — that one is the request the pull
    // request carries, which `validate-pull-request.ts` reads off the thread — but it
    // is still the take-down's (#822) and the label anchor's identity, and empty is a
    // real answer there: a validation armed by `commit_and_push` or by a merge has no
    // person's command to settle, and its request is the thread's: a comment, or the
    // body's `/<agent>` line until the first dispatch that serves it spends it (#1402).
    "-f", `ask=${options.ask ?? ""}`,
    ...(options.ciRun === undefined ? [] : ["-f", `ci_run=${options.ciRun}`]),
  ];
  const startRun = () =>
    dispatchWorkflowRetrying(context, PR_VALIDATION_WORKFLOW, dispatchArgs, {
      log,
      onRefused: ({ attempt, rejection, error }) =>
        logOp("dispatch-validation-attempt", { number: prNumber, head: options.head, attempt, rejection, error }),
    });
  let dispatchedAt = Date.now();
  let result = startRun();
  // An accepted dispatch is not a run with jobs: an outage can leave it queued with none, and
  // the pull request then reads "CI is running" for hours. Look, and start again — bounded.
  for (let relaunch = 0; result.started; relaunch++) {
    const verdict = verifyValidationHasJobs(repo, prNumber, dispatchedAt);
    if (verdict.kind !== "no-jobs") {
      if (verdict.kind !== "ok") logOp("dispatch-validation-unverified", { number: prNumber, head: options.head, ...verdict });
      return true;
    }
    if (relaunch >= MAX_VALIDATION_RELAUNCHES) {
      // Not a refusal and not a success: the run exists and is empty. Said in the ops log and
      // the job log; the patrol's stuck-validation recovery is the next reader.
      logOp("dispatch-validation-no-jobs", { number: prNumber, head: options.head, relaunches: relaunch, runId: verdict.runId });
      log(`${context}: WARN run ${verdict.runId} still has no jobs after ${relaunch} relaunch(es); giving up`);
      return true;
    }
    log(`${context}: run ${verdict.runId} has no jobs (${verdict.why}), starting it again (${relaunch + 1} of ${MAX_VALIDATION_RELAUNCHES})`);
    logOp("dispatch-validation-relaunch", { number: prNumber, head: options.head, relaunch: relaunch + 1, runId: verdict.runId });
    dispatchedAt = Date.now();
    result = startRun();
  }
  options.onRefused?.(result.cause);
  // The refusal goes on the pull request: stderr and the ops log die with the job, and a
  // pull request with no CI run looks like one nobody has got to yet. Once per call, after
  // the retries — callers must not retry around this (`create_pr` used to, and would write
  // one comment per attempt).
  const body = withLLMContext(
    "exclude",
    validationRefusalLines(
      options.head,
      `Atomaton: GitHub refused to start CI for this pull request (${result.rejection}, ${result.attempts} attempt(s)). ` +
        `Started by: ${context}.`,
      result.cause,
    ).join("\n"),
  );
  if (!commentOn(repo, prNumber, body)) {
    log(`${context}: WARN the refusal could not be recorded on the pull request`);
  }
  return false;
}

/** How many times a validation whose run got no jobs is started again. */
const MAX_VALIDATION_RELAUNCHES = 2;
/** How long to wait for a dispatched run to appear and get its jobs, and how often to look. */
const VERIFY_WAIT_VAR = "ATOMATON_DISPATCH_VERIFY_WAIT_MS";
const VERIFY_LOOKS = 4;
const VERIFY_DEFAULT_WAIT_MS = 10_000;
/** Allowance for GitHub's clock against ours when matching a run to the dispatch that made it. */
const CLOCK_SKEW_MS = 5_000;

type JobsVerdict =
  | { kind: "ok" }
  | { kind: "no-jobs"; runId: number; why: string }
  | { kind: "unknown"; why: string };

/**
 * Whether the run a dispatch started has any job, waiting a little for it to appear.
 *
 * Only a run that is seen and is empty (or died at startup) is "no-jobs". A run never found, a
 * listing that did not answer and a jobs read that did not answer are "unknown": none of them
 * is evidence the run is stuck, so none restarts it (a second run cancels the first through
 * the workflow's concurrency group, which would kill a healthy one).
 */
function verifyValidationHasJobs(repo: string, prNumber: number, dispatchedAt: number): JobsVerdict {
  const wait = Number(process.env[VERIFY_WAIT_VAR]);
  // A fake `gh` (the test seam every fake-GitHub setup already sets) answers at once, so no
  // setup has to remember a second variable to avoid sleeping the real wait.
  const fallback = (process.env.ATOMATON_FAKE_GH ?? "").trim() !== "" ? 1 : VERIFY_DEFAULT_WAIT_MS;
  const waitMs = Number.isInteger(wait) && wait > 0 ? wait : fallback;
  let why = "no run for this dispatch was found";
  for (let look = 0; look < VERIFY_LOOKS; look++) {
    Bun.sleepSync(waitMs);
    const found = startedValidationRun(repo, prNumber, dispatchedAt - CLOCK_SKEW_MS);
    if (!found.read) {
      why = `the run listing could not be read: ${found.why}`;
      continue;
    }
    if (found.run === null) continue;
    const { id, status, conclusion, createdAt } = found.run;
    // Age is not the question here (the run is seconds old): threshold 0, and the loop below
    // decides how long an empty queued run is given.
    const verdict = judgeRun({ status, conclusion, createdAt }, () => runHasJobs(repo, id), Date.now(), 0);
    if (verdict.kind === "unknown") return { kind: "unknown", why: `run ${id}: ${verdict.why}` };
    if (verdict.kind === "alive" || !verdict.stranded) return { kind: "ok" };
    why = verdict.why;
    if (status === "queued" && look < VERIFY_LOOKS - 1) {
      why = "no jobs yet";
      continue;
    }
    return { kind: "no-jobs", runId: id, why };
  }
  return { kind: "unknown", why };
}

/**
 * Whether a validation already under way is validating THIS head (#1318).
 *
 * Two facts, both read rather than remembered, because this answer decides whether a
 * dispatch starts anything at all:
 *
 *   - a machinery hold on the pull request that names this head — every path that starts a
 *     validation posts one, and it names the head it is for (`adapters/github/tags.ts`'s
 *     `HOLD_TAG`);
 *   - a validation run for this pull request that has not finished, and when GitHub
 *     created it (`adapters/github/run-status.ts`'s `liveValidationRun`).
 *
 * The run must have been created AFTER that hold was written. A hold written now cannot
 * vouch for a run started before it: that run is validating an older head, and a push
 * that moved the head is exactly the case where the old validation should be cancelled
 * and a new one started. Anything this cannot read — an unreadable thread, no hold naming
 * this head, an unreadable listing, a time GitHub did not answer — is NOT "already
 * validating": the cost of a spare run is a cancellation, and the cost of a wrongly
 * skipped one is a commit nothing validates.
 *
 * The EARLIEST hold naming the head, not the newest. A path that reuses a validation still
 * posts its own hold (`pr-read.ts` and `pr-write.ts` write one under `if (dispatched)`,
 * and a reuse answers `true`), and that hold is newer than the run it is reusing. Anchored
 * on the newest, the reuse's own hold would make the live run look older than the head's
 * announcement, and the next dispatch would start the run that cancels it — the very
 * cancellation this rule exists to stop. The earliest hold is the one that first said
 * "this head is being validated", and no later hold can move it.
 */
function validationAlreadyRunning(repo: string, prNumber: number, head: string): boolean {
  const holdAt = holdAnnouncing(repo, prNumber, head);
  if (holdAt === undefined) return false;
  const live = liveValidationRun(repo, prNumber, askingRunId());
  if (!live.read || !live.live) return false;
  const announcedAt = Date.parse(holdAt);
  const runAt = Date.parse(live.createdAt);
  return Number.isFinite(announcedAt) && Number.isFinite(runAt) && runAt > announcedAt;
}

/** When the earliest hold naming `head` was written, or `undefined` if no hold names it. */
export function holdAnnouncing(repo: string, prNumber: number, head: string): string | undefined {
  let comments: readonly Comment[];
  try {
    comments = listComments(repo, prNumber);
  } catch {
    // The thread's own reader throws on a refused read; a caller deciding whether to
    // start a run is the wrong place to fail on one, and the answer it gets is the one
    // it had before this rule existed.
    return undefined;
  }
  for (const comment of comments) {
    const body = comment.body ?? "";
    if (!HOLD_TAG.hasProse(body)) continue;
    if (HOLD_TAG.readProse(body)?.head !== head) continue;
    return comment.created_at ?? "";
  }
  return undefined;
}

/**
 * After a pull request merges, re-invoke the agent that created it on the linked
 * sub-issue, instead of silently closing that sub-issue here.
 *
 * The agent is named by the `atomaton:origin-agent` tag the pull request body
 * carries. Any answer but `dispatched` means nothing has judged the merge, so the caller
 * neither closes the issue nor aggregates it (#2083, #2106, #2198). Who says so on the
 * thread:
 *
 * - `failed` and `refused-outstanding`: said here. The second is also the answer when the
 *   thread could not be read, and then the request comment is gone and nothing else was
 *   written.
 * - `refused-busy`, `refused-unreadable`, `unconfirmed`: the dispatch itself.
 * - `refused-closed`: nobody. The issue, or one above it, is closed or stopped.
 *
 * ## The comment asks for a judgement, not for a closure
 *
 * It said "Please confirm completion and close this sub-task", and that is the
 * first user message the re-invoked agent reads -- ahead of its system prompt in
 * the only ordering a model has. So whatever the prompt layer says about weighing
 * what merged against what the issue asked for, this line told it the answer
 * before it looked. A merge is evidence that a change was accepted, not that a
 * requirement was satisfied, and the two come apart often enough that deciding is
 * the reason to re-invoke anybody at all: an agent asked only to confirm has no
 * remaining reason to read the issue.
 *
 * Both halves move together or neither holds. `prompt-template.md`'s "After a
 * pull request you opened has merged" paragraph is the other half.
 */
export function dispatchPostMergeAgent(
  repo: string,
  subIssueNum: number,
  agent: string,
  notify?: string,
): DispatchOutcome {
  // A merge is not a person asking for this issue, so a wait holds it as running work
  // would. An unread wait is held too: starting is the answer that cannot be taken back.
  try {
    if (heldFromAutoWake(repo, subIssueNum)) return "refused-busy";
  } catch (error) {
    console.error(`could not read what #${subIssueNum} waits for: ${(error as Error).message}`);
    // An issue whose state cannot be read either goes on to the dispatch, which refuses
    // it and says so on the thread (#2106).
    if (readTargetState(subIssueNum, repo).known) return "refused-busy";
  }
  // The tag the merged pull request carries, when it carried one: that is the person
  // the merge's outcome is for (#1149). The issue's own answer is the fallback, which
  // is what this always used and what a pull request opened without the tag still gets.
  const recipient = notify ?? resolveNotify(repo, subIssueNum);
  const outcome = dispatchDirective(repo, subIssueNum, agent, {
    context: `the pull request for #${subIssueNum} was merged, so ${agent} was to judge whether it satisfies the issue`,
    notify: recipient,
    directive:
      "Atomaton: the pull request for this issue merged. Decide whether what merged satisfies what " +
      "this issue asked for. Say which acceptance criteria are met and which are not; conclude the " +
      "issue when they are met, and carry on with the work when they are not.",
    // This dispatch is the merging run's own conclusion. The run sits on the pull
    // request and the run it wakes sits on this issue, so the node comparison alone
    // would log `dispatch-elsewhere` — and the merged pull request's result comment
    // would then claim no agent will run next while one has just been started. See
    // `RunnerDispatch.continuesChain`.
    continuesChain: true,
  });
  if (outcome === "failed" || outcome === "refused-outstanding") {
    // Worded to hold when another request really is standing here, too. "Within an hour":
    // a request comment still on the thread holds the turn until the patrol takes it up,
    // so an earlier `/<agent>` would be removed.
    const notice =
      `${mentionPrefix(recipient)}Atomaton: the pull request for this issue merged, but \`${agent}\` was not ` +
      "started to judge it, so the issue was left open. If no run starts here within an hour, comment " +
      `\`/${agent}\` to start it.`;
    if (!commentOn(repo, subIssueNum, withLLMContext("exclude", notice))) log(`could not post on #${subIssueNum} that ${agent} was not started`);
  }
  return outcome;
}

/**
 * The dispatch forms a check workflow can be started in -- or the reason none is.
 *
 * Three answers, because the caller has to act on all three differently, and two of
 * them used to be one: a probe that could not answer fell back into the branch form
 * and said nothing (#832). `head` names the commit as an input, `branch` runs at the
 * pull request's branch, and `refused` carries why there is no safe form plus whose
 * fault that is -- `workflow` is a declaration that cannot be used (the pull request's
 * verdict is decided by it), `machinery` is this side failing to answer (no verdict may
 * be invented). The branch form is reachable only for a project's own workflow; see
 * `ciDispatchArgs`.
 *
 * A returned value rather than a throw: `None of them throws` is this module's
 * contract, and a caller that has to catch is a caller that decides by accident.
 */
export type CiDispatchForm =
  | { readonly form: "head"; readonly args: string[] }
  | { readonly form: "branch"; readonly args: string[] }
  | { readonly form: "refused"; readonly kind: "workflow" | "machinery"; readonly reason: string };

/**
 * Which `gh workflow run` starts a pull request's head as a check run -- and which do
 * not, and why.
 *
 * ## The dispatch names the head; it does not run the pull request's workflow
 *
 * A dispatch at `--ref <the pull request's branch>` runs that branch's copy of the
 * workflow file and of every script it calls, so a pull request judges itself. A
 * self-applied release across a rename broke on exactly that: the two copies of the
 * text and of the tool disagreed about a name. The dispatch that replaces it stays on
 * the default branch and hands the head commit in as `pr_head`, which the workflow
 * checks out as data (`atomaton-check.wac.ts` states the whole rule).
 *
 * ## `--ref` at the branch: a declaration for their workflow, never a fallback for ours
 *
 * Two different workflows reach it, for two different reasons:
 *
 * - **The project's own** (`checks.your_workflow`). Their workflow is the declaration, and
 *   `docs/how-to/keep-your-own-workflows.md` gives
 *   them two documented shapes, chosen by the same read this function makes of the default
 *   branch's copy: declaring `pr_head` gets their workflow started there with the head as
 *   data, and not declaring it gets it started at the pull request's branch, which is the
 *   file they wrote. Both are valid for their file, so neither is a fallback, and a project
 *   that marks `pr_head` required cannot be dispatched any other way.
 * - **The shipped workflow.** `--ref` is not reachable at all. It used to be: the read
 *   could answer "not there", and the dispatch then quietly went to the pull request's
 *   branch -- the run in which a pull request judges itself, chosen by a read that failed.
 *   The read now answers three ways and every answer other than "declares" is a refusal,
 *   so no path from the shipped workflow reaches `--ref` at the branch, probe or no probe.
 *
 * What that costs the shipped side is the window the fallback existed for: a default branch
 * older than `pr_head` can no longer validate the pull request carrying the release that
 * adds it. That pull request is refused with the reason spelled out, and the reason says
 * what a person does instead -- so the release still arrives, by a decision rather than by
 * a dispatch nobody was told about.
 */
export function ciDispatchArgs(repo: string, workflow: string, prHead: string, branch: string): CiDispatchForm {
  const target = ["--repo", repo];

  if (workflow !== DEFAULT_CI_WORKFLOW) {
    if (!branch.trim()) {
      return {
        form: "refused",
        kind: "machinery",
        reason: `no branch was given for ${workflow}, and \`--ref\` with nothing after it starts nothing.`,
      };
    }
    return prHead.trim() && defaultBranchInputDeclaration(repo, workflow, "pr_head") === "declares"
      ? { form: "head", args: [...target, "-f", `pr_head=${prHead}`] }
      : { form: "branch", args: [...target, "--ref", branch] };
  }

  if (!prHead.trim()) {
    return {
      form: "refused",
      kind: "machinery",
      reason:
        "no head commit was given. `-f pr_head=` with an empty value would check out the ref the run " +
        "was dispatched at -- the default branch -- and report a verdict on a tree nobody asked about.",
    };
  }

  const declaration = defaultBranchInputDeclaration(repo, workflow, "pr_head");
  if (declaration === "declares") {
    return { form: "head", args: [...target, "-f", `pr_head=${prHead}`] };
  }
  if (declaration === "absent") {
    return {
      form: "refused",
      kind: "workflow",
      reason:
        `the default branch's ${workflow} does not declare the pr_head input, so nothing can check ` +
        `${prHead} out: a dispatch at ${branch} would run this pull request's own copy of the workflow ` +
        "and judge itself. Merge this pull request by hand, or bring the release that declares pr_head " +
        "onto the default branch, and re-run validation.",
    };
  }
  return {
    form: "refused",
    kind: "machinery",
    reason:
      `could not read ${workflow} at the default branch, so whether it accepts pr_head is unknown. ` +
      "Nothing was dispatched -- this read used to fall back to the pull request's own branch silently.",
  };
}

/**
 * What the default branch's copy of a workflow says about an input.
 *
 * A read of the file GitHub would actually run, never of the pull request's or the
 * branch's copy: the answer decides which dispatch form is valid, and asking the thing
 * under test would be the failure both callers exist to avoid.
 *
 * Three answers rather than two, because "it is not there" and "I could not look" are
 * different facts and used to be the same one. For OUR workflow the second was the
 * dangerous one: it meant the dispatch went at the pull request's branch, and nothing
 * said a failed read had chosen the form -- so there "absent" and "unreadable" are
 * refusals, each saying which it was. A project's own workflow reads the same three
 * answers and uses two: either shape is valid for their file, so both "absent" and
 * "unreadable" take the branch form, and the read's own log line says when it failed.
 *
 * Two callers, and the reasons it can be "absent": a project's own workflow may simply
 * not declare `pr_head` (the documented second shape), and a default branch older than
 * the input predates it.
 */
function defaultBranchInputDeclaration(
  repo: string,
  workflow: string,
  input: string,
): "declares" | "absent" | "unreadable" {
  const viewed = ghRead("workflow", "view", workflow, ...(repo ? ["--repo", repo] : []), "--yaml");
  if (viewed.code) {
    log(
      `defaultBranchInputDeclaration: could not read ${workflow} at the default branch: ${viewed.stderr || viewed.stdout}`,
    );
    return "unreadable";
  }
  return new RegExp(`^\\s+${input}:\\s*$`, "m").test(viewed.stdout) ? "declares" : "absent";
}

/**
 * Start the check workflow for a pull request's head commit.
 *
 * It registers NO required context: only the check run `validate-pull-request.ts` writes
 * through the Checks API counts toward a ruleset, and a job's own check run from a
 * `workflow_dispatch` run does not (measured on #573). So anything
 * recovering a missing context starts `dispatchPrValidation`, not this -- and the only
 * caller left is `dispatch-ci.ts`.
 *
 * A refused form is logged and nothing is started. This returns a boolean like every
 * other bridge here, and the refusal has no third state: whether a pull request without
 * its checks is fatal is the caller's to decide, and `dispatch-ci.ts` decides it is.
 */
export function dispatchCi(repo: string, prHead: string, branch: string): boolean {
  const workflow = getWorkflowName("ci", DEFAULT_CI_WORKFLOW);
  const dispatch = ciDispatchArgs(repo, workflow, prHead, branch);
  if (dispatch.form === "refused") {
    log(`dispatchCi: ${dispatch.reason}`);
    return false;
  }
  return dispatchWorkflow("dispatchCi", workflow, dispatch.args, log);
}

/**
 * Walk the queue of `base`, after the approved head of pull request `number` got its
 * verdict. `true` without starting it when that pull request is frozen.
 */
export function dispatchMergeQueue(repo: string, base: string, number: number): boolean {
  if (leftFrozen(repo, number, `walking the merge queue of ${base} for`)) return true;
  return dispatchWorkflow(
    `dispatchMergeQueue: walking the merge queue of ${base}`,
    MERGE_QUEUE_WORKFLOW,
    ["--repo", repo, "-f", `base=${base}`],
    log,
  );
}

/**
 * Take a newer template release onto this repository — the doing half of the
 * machinery the notice serves (`scripts/update-atomaton.ts`).
 *
 * `!upgrade` is a comment command, and a comment fires no push and no issue event
 * GitHub would act on, so the update has to be started by name — which is why it
 * is in this table at all. `source` is the thread the command came from, so the
 * run answers where it was asked; empty means the Actions button, and the run then
 * reports only where the machinery reports anyway: the pull request, and the
 * notice when one stands open.
 */
export function dispatchUpdate(repo: string, source: number): boolean {
  return dispatchWorkflow(
    `dispatchUpdate: taking a newer release onto ${repo}`,
    UPDATE_WORKFLOW,
    ["--repo", repo, "-f", `source=${source > 0 ? String(source) : ""}`],
    log,
  );
}

/**
 * Run what an issue's close sets going, for a close made with the run's own token.
 *
 * `closer` is the person whose command made the close: the workflow stops the run on the
 * issue only for a person's close, and the dispatching token is a bot's.
 */
export function dispatchIssueClosed(repo: string, issue: number, closer: string): boolean {
  return dispatchWorkflow(
    `dispatchIssueClosed: #${issue} was closed by ${closer}`,
    ISSUE_CLOSED_WORKFLOW,
    ["--repo", repo, "-f", `number=${issue}`, "-f", `closer=${closer}`],
    log,
  );
}

/**
 * Kick off the deployment workflow after a merge.
 *
 * Required, not a nicety: this merge is performed with GITHUB_TOKEN, so it fires
 * no `push` on the base branch and a deployment waiting on that chain never
 * runs.
 *
 * A project either names its own workflow in `deploy.your_workflow`, or declares
 * `deploy.on_merge` and lets `atomaton-deploy.yml` run it. In the second case the
 * decision is made HERE rather than in the workflow: a dispatch that starts a runner
 * only to discover that nothing deploys on merge is a wasted run on every single
 * merge, and this is the one trigger where the question can be answered before
 * starting anything. The tag trigger has no such luxury -- `on:` takes no expression
 * -- so that one filters after the fact.
 *
 * It asks the weaker of the two questions -- `mergeMightDeploy`, not
 * `selectDeployJobs` -- because it knows less than the run does: the config it reads
 * predates the merge it is reacting to, and the repository's default branch is not
 * visible from here. An entry that might apply counts as one that does.
 *
 * A declaration that does not parse is not this function's to report. It fails
 * loudly inside the deploy run, where the log belongs to the deployment; here it
 * would fail a merge that is otherwise complete.
 */
export function dispatchCd(baseRef: string): boolean {
  // Only a merge that actually lands work deploys. A sub-issue's pull request
  // merges into its parent's branch, which is still in progress — deploying
  // there would ship half a feature, once per child.
  if (isIssueBranch(baseRef)) {
    log(`dispatchCd: merged into ${baseRef}, which is work in progress; not deploying`);
    return false;
  }

  // Asked only when Atomaton's own workflow is the one that would run: a project
  // naming its own deployment workflow has told us nothing about when it deploys,
  // so there is no question to answer here and the dispatch goes out.
  if (getWorkflowName("cd") === null) {
    const { jobs, problems } = resolveDeployJobs(getDeploySection());
    if (problems.length === 0 && !mergeMightDeploy(jobs, baseRef)) {
      log(
        `dispatchCd: nothing in deploy.on_merge covers ${baseRef || "this branch"}, and deploy.your_workflow is unset; nothing to dispatch`,
      );
      return false;
    }
  }

  return dispatchDeploy("dispatchCd", "merge", branchRef(baseRef));
}

/**
 * Deploy a tag one of this run's deployments just created.
 *
 * The same hole as `dispatchCd`, one event along: a deployment that cuts a release
 * creates its tag with GITHUB_TOKEN, so no `push` arrives for it and `on_tag` never
 * fires. See `scripts/dispatch-new-tags.ts` for how a run knows which tags are new,
 * and why the dispatching is a job of its own.
 *
 * `repo` is required rather than optional: the only caller runs in a job checked out
 * for the scripts, not for the repository being deployed.
 */
export function dispatchTagDeploy(repo: string, tag: string): boolean {
  const ref = `refs/tags/${tag}`;
  // `inputs`: this runs inside the deployment run, on the release the default branch has
  // applied, so the workflow that receives it is the one that declares them.
  const { workflow, args } = deployDispatch("tag", ref, { repo, form: "inputs" });
  return dispatchWorkflow(`dispatchTagDeploy: ${tag}`, workflow, args, log);
}

/**
 * Start the deployment for a push that no workflow may start itself.
 *
 * A `push` runs the workflow file of the pushed commit, so a branch could carry a
 * modified `atomaton-deploy.yml` -- with `contents: write`, an OIDC identity and every
 * credential an entry names -- and deploy with it. `atomaton-deploy-entry.yml` is what
 * receives the push instead: it holds a read-only token, runs one merged script, and
 * asks this to start the deployment from the DEFAULT branch, with the pushed ref
 * travelling as data. See `atomaton-deploy.wac.ts` for the whole rule.
 *
 * Only the shipped workflow comes through here. A project that names its own
 * (`deploy.your_workflow`) has a workflow with its own triggers, and the entry
 * dispatches nothing for it -- their file listening for its own push is the correct
 * arrangement, and a dispatch beside it would deploy twice.
 *
 * The run is not waited for: a push's deployment is a whole deployment, not a step of
 * this one, and holding the entry job open for it would hold a runner for an hour to
 * watch somebody else's work.
 */
export function dispatchDeployForPush(repo: string, push: { ref: string; before: string; after: string }): boolean {
  const trigger: DeployTrigger = push.ref.startsWith("refs/tags/") ? "tag" : "merge";
  const { workflow, args } = deployDispatch(trigger, push.ref, { repo, push, form: "inputs" });
  return dispatchWorkflow(`dispatchDeployForPush: ${push.ref}`, workflow, args, log);
}

/** `refs/heads/<branch>` for a branch name; "" stays "" (nothing was named). */
function branchRef(branch: string): string {
  return branch ? `refs/heads/${branch}` : "";
}

/**
 * Start the deployment workflow for one ref, whatever stood in for the `push`.
 *
 * One place, because it is one fact: a project either names its own workflow in
 * `deploy.your_workflow` or lets `atomaton-deploy.yml` run its declarations, and
 * only the shipped one understands the `trigger` input. It was written twice, and
 * the second copy — the tag one, written last — named `atomaton-deploy.yml`
 * outright and sent `trigger=tag` unconditionally. A project that had named its own
 * deployment workflow would have had the wrong workflow started, with an input it
 * does not declare.
 *
 * `trigger` is `DeployTrigger` rather than a string, so the value the workflow
 * branches on and the value sent here are the same three names.
 *
 * `ref` is a REF (`refs/heads/main`, `refs/tags/v1.0.0`), not a name, because that is
 * what the shipped workflow's planning job needs to place it: a branch selects
 * `on_merge`, a tag selects `on_tag`, and the distinction is the prefix. A project's
 * own workflow gets it back as the name `gh workflow run --ref` takes.
 */
function dispatchDeploy(context: string, trigger: DeployTrigger, ref: string, repo?: string): boolean {
  const { workflow, args } = deployDispatch(trigger, ref, { repo, form: "probe" });
  return dispatchWorkflow(context, workflow, args, log);
}

/**
 * How the shipped workflow is to be started.
 *
 * `inputs` when the default branch's copy is known to declare them, which is the case
 * for every caller whose own existence proves the release is applied: the entry workflow
 * that receives a push, and `dispatch-new-tags` inside a deployment run, both come from
 * the release that declares them.
 *
 * `probe` for `dispatchCd`, and only for it: a merge's caller proves nothing about
 * which release the default branch's deployment workflow comes from, so it is asked
 * before an input it may not declare is named.
 *
 * The same read as `ciDispatchArgs`'s, answered the other way round on purpose: a
 * deployment the probe cannot confirm keeps the old form, and that is safe HERE because
 * the ref it runs at is the one being deployed -- a merge's branch or a tag -- where
 * CI's equivalent would hand the pull request its own workflow to judge itself. So CD
 * folds "absent" and "unreadable" back together, as it did before the read had three
 * answers; only CI separates them, because only CI has a wrong form to fall into.
 */
type DeployForm = "inputs" | "probe";

/** The workflow and argv a deployment dispatch uses, shared by its three callers. */
function deployDispatch(
  trigger: DeployTrigger,
  ref: string,
  options: { repo?: string; push?: { before: string; after: string }; form: DeployForm },
): { readonly workflow: DispatchableWorkflow; readonly args: string[] } {
  const { repo, push } = options;
  const repoArg = repo ? ["--repo", repo] : [];
  // `gh workflow run --ref` and `atomaton-deploy.yml`'s input both want the name; a ref
  // is what the callers have, because that is what the planning job places.
  const named = ref.replace(/^refs\/(?:heads|tags)\//, "");
  const configured = getWorkflowName("cd");
  if (configured !== null) {
    // Their workflow, and the one shape it can be given: `--ref` starts it AT the
    // branch or tag it names, which is how their own file is reached. No inputs --
    // nothing in their file was written to read ours.
    //
    // No `--ref` was not an option here even when the ref could be guessed: this used
    // to fall back to `"main"`, in a file that argues a hundred lines above that
    // guessing a workflow name "would dispatch a workflow that does not exist" -- and
    // on a repository whose default branch is `develop` the guess made the dispatch
    // fail, logged as a WARN, so the merge landed and nothing deployed.
    return { workflow: configured, args: [...repoArg, ...(named ? ["--ref", named] : [])] };
  }
  // No `--ref`, and that is the whole of #813 on this workflow: a dispatch AT a ref runs
  // that ref's copy of the file and of every script it calls, so the tree being deployed
  // would decide what deploying means. Started at the default branch, both are merged
  // ones, and the ref travels as an input instead.
  //
  // Unless the default branch's copy is the one BEFORE that input existed: GitHub
  // refuses a dispatch that names an input the workflow does not declare, and that
  // refusal is a release that cannot deploy. `DeployForm` says which caller may assume
  // it and which has to ask -- and here "absent" and "unreadable" both take the old
  // form, which is the one decision CI does not copy (see `DeployForm`).
  const declaration =
    options.form === "inputs" ? "declares" : defaultBranchInputDeclaration(repo ?? "", DEFAULT_CD_WORKFLOW, "ref");
  const withInputs = declaration === "declares";
  return {
    workflow: DEFAULT_CD_WORKFLOW,
    args: withInputs
      ? [
          ...repoArg,
          "-f",
          `trigger=${trigger}`,
          "-f",
          `ref=${ref}`,
          // Present only when a push carried them: the two ends of the commits that
          // arrived, which is how a tag the push made reachable is found without
          // anything being remembered between runs.
          ...(push ? ["-f", `push_before=${push.before}`, "-f", `push_after=${push.after}`] : []),
        ]
      : // The form every repository had before the inputs existed: the workflow the ref
        // names, told why it was started. It runs that ref's file, which is correct here
        // only because the ref is the default branch's own -- the one case this fallback
        // is for.
        [...repoArg, ...(named ? ["--ref", named] : []), "-f", `trigger=${trigger}`],
  };
}

/**
 * Start an agent on a root issue an agent filed, or on the open issue that already
 * carried the report.
 *
 * `create_root_issue` is the one tool that files an issue with no parent — a defect in
 * the machinery, or a decision somebody has to make — and the issue it creates with the
 * run's own `GITHUB_TOKEN` fires no `issues.opened`. So no entry workflow ever sees it,
 * and before this the issue waited for a person to ask for a run on it. That is the
 * suppressed event this stands in for, and the reason it is here rather than in the
 * creating tool.
 *
 * Two callers, one comment. `create_root_issue` reaches it after filing, and again when
 * a title an open issue already carries sends the report there instead — and on that
 * second path the issue was filed by an earlier run, and the dispatch may be refused
 * because a request is already standing. So the directive asks rather than announces:
 * `is asked to take up this issue`, never "starting on this issue", and `Reported from`,
 * which is true of whichever run produced the report. That is also why this takes a
 * `ReportingRun` rather than a filing context: what it describes is the report.
 *
 * The directive comment is also this dispatch's marker and the run's ask, the way
 * `dispatchPostMergeAgent` does it. Tagged `include`: it is the first thing the started
 * agent reads, and it is where it learns that nobody asked for this run, where the
 * report came from, and that the reproduction comes first.
 *
 * The notify login is mentioned in the comment itself. A run nobody asked for is
 * exactly the kind a person should hear about, and the mention is the only part of this
 * that reaches them without them opening the issue.
 *
 * Returns the outcome rather than a boolean because `create_root_issue` reports it: the
 * issue exists whatever happens here, and "no run started, and which kind of no" is what
 * the filing agent can still act on.
 */
export function dispatchAgentOnFiledIssue(
  repo: string,
  issue: number,
  agent: string,
  options: { notify?: string; report?: ReportingRun } = {},
): DispatchOutcome {
  const notify = (options.notify ?? "").trim();
  const from = reportedFromLine(options.report ?? {});
  return dispatchDirective(repo, issue, agent, {
    context: `a report on root issue #${issue} was filed during a run, so ${agent} was asked to take it up`,
    notify,
    directive:
      `${mentionPrefix(notify)}\`${agent}\` is asked to take up this issue.\n\n` +
      "The machinery put this report here during a run, and no person asked for a run on it.\n" +
      (from === "" ? "" : `${from}\n`) +
      "\n" +
      "Start with the reproduction. If it no longer reproduces, or the defect is already fixed, " +
      "comment the evidence and propose closing — the decision to close is the notifying " +
      "person's. Otherwise take it as a normal run: investigate, fix, open a pull request, and " +
      "let the reviewer judge it.",
  });
}

/**
 * What to tell the caller when the run on a just-filed issue did not start.
 *
 * The outcome alone is not enough for the agent that filed the issue: three of these
 * four mean "nothing will ever happen here unless a person acts", and the fourth means
 * "a run is already asked for". A caller that read them as one failure would either
 * announce a retry that cannot help or offer to file the issue again.
 */
export function filedIssueStartNote(outcome: DispatchOutcome, agent: string): string {
  switch (outcome) {
    case "dispatched":
      return "";
    case "refused-outstanding":
    case "refused-peer":
      return "A run on this issue had already been asked for, so nobody was started twice.";
    case "refused-working-children":
      return "Sub-issues are still working under that issue, so nobody was started on it. The agent that takes it up when they finish reads its thread.";
    case "refused-busy":
      return "Work under the issue is running, so nothing was started on it.";
    case "refused-frozen":
      return "The issue is under a freeze, so nobody was started.";
    case "refused-closed":
      return "The issue is closed, so nothing was started on it and nothing will be.";
    case "refused-unreadable":
      return `The issue's state could not be read, so nothing was started on it: a person can start it by commenting \`/${agent}\` on the issue.`;
    case "unconfirmed":
      return `The start could not be confirmed, so nothing may be running: a person can start it by commenting \`/${agent}\` on the issue.`;
    case "superseded":
    case "unidentified":
    case "failed":
    case "deferred":
      return `GitHub did not accept the start: a person can start it by commenting \`/${agent}\` on the issue.`;
  }
}

/**
 * Start the agent `agents.on_config_finding` names, on the issue opened for an
 * `ATOMA_CONFIG_FINDING` line.
 *
 * It used to post `/<agent>` as a comment and leave the entry workflow to read it. A
 * comment written with the job's own `GITHUB_TOKEN` fires no `issue_comment.created`,
 * so no run arrived: the issue sat open carrying a command that looked like it had
 * asked for one, and `agents.on_config_finding` was required, checked, and read by
 * nothing that started anything. `report-config-findings.ts` calls this instead.
 */
export function dispatchConfigFindingAgent(repo: string, issue: number, agent: string): DispatchOutcome {
  return dispatchDirective(repo, issue, agent, {
    context: `config finding #${issue} was opened, so ${agent} was to repair it`,
    directive:
      `\`${agent}\` starting on this issue.\n\n` +
      "Repair the configuration defect described above, and say in your report which guard or " +
      "tool name the tools file had wrong.",
  });
}

/**
 * Start `agent` again on an issue that was waiting for `waitedFor` to close.
 *
 * The directive carries `RESUMED_BY_TAG`, which is what the caller looks for before
 * calling this, so one environment issue resumes its waiter once however many times it
 * is closed.
 */
export function dispatchAgentOnResumedIssue(repo: string, issue: number, agent: string, waitedFor: number): DispatchOutcome {
  return dispatchDirective(repo, issue, agent, {
    context: `#${waitedFor} was completed, so ${agent} was asked to resume waiting issue #${issue}`,
    directive:
      `${RESUMED_BY_TAG.write(waitedFor)}\n` +
      `\`${agent}\` is asked to take up this issue again.\n\n` +
      `This issue was waiting for #${waitedFor}, which has been closed as completed. ` +
      "Check that the change it made is in place, then continue the work that was held.",
  });
}

/** The merge queue gives a pull request back to the agent that opened it. The directive is the comment on it. */
export function dispatchReturnedPullRequest(repo: string, number: number, agent: string, why: string): DispatchOutcome {
  return dispatchDirective(repo, number, agent, {
    context: `#${number} left the merge queue, so ${agent} was asked to take it up again`,
    directive:
      `Atomaton: this pull request left the merge queue (${why}). ` +
      "Take it up again, so that it can be reviewed and queued again.",
    type: "pr",
  });
}

/**
 * The comment a dispatch like this writes, and the dispatch itself.
 *
 * One function because the two halves are one decision. The directive IS the marker
 * the ordering check reads and the ask the run claims: the `include` tag comes first
 * because the context reader takes the first one, so the directive stays in the
 * model's context; the `dispatch` tag after it is what makes the comment a marker at
 * all; and the comment's id is passed back rather than a second marker being posted
 * beside it, which is what left every restart with two comments saying one thing.
 *
 * `notify` is empty for the dispatches nobody is waiting on, and named for the ones a
 * person is: a comment that mentions them is how they learn a run started.
 */
function dispatchDirective(
  repo: string,
  number: number,
  agent: string,
  request: {
    context: string;
    directive: string;
    notify?: string;
    type?: "issue" | "pr";
    continuesChain?: boolean;
  },
): DispatchOutcome {
  // Judged before the directive is written, so that a refused start leaves no request on the
  // thread. An unreadable node is left to `dispatchRunner`.
  const chain = readStartChain(repo, number);
  const verdict = startBlocker(chain, Number.NEGATIVE_INFINITY);
  if (verdict.kind === "blocked") {
    log(`${request.context}: #${verdict.node} is ${verdict.reason}, so ${agent} was not started on #${number}`);
    return verdict.reason === "frozen" ? "refused-frozen" : "refused-closed";
  }
  // `dispatches=self` (#1299): this comment is both the marker and the request it
  // dispatches — the caller wrote the directive and hands its id over as the marker, so
  // there is no older request behind it to consume.
  const body = withLLMContext(
    "include",
    `${DISPATCH_TAG.write(agent)}\n${DISPATCHES_TAG.write({ kind: "self" })}\n\n${request.directive}`,
  );
  const markerCommentId = commentOnWithId(repo, number, body);
  if (markerCommentId === null) {
    log(`${request.context}: could not post the directive on #${number}, so ${agent} was not started`);
    return "failed";
  }
  return dispatchRunner({
    context: request.context,
    agent,
    type: request.type ?? "issue",
    number,
    notify: request.notify ?? "",
    repo,
    markerCommentId,
    chain,
    directive: request.directive,
    ...(request.continuesChain === true ? { continuesChain: true } : {}),
    log,
  });
}

export type CiStart = { started: true } | { started: false; reason: string };

/**
 * Start CI for one commit, in the form `ciDispatchArgs` says is valid, and report why not
 * where it cannot. Never exits: the pull request validation maps a refusal onto its own exit
 * codes, and `launch_sub_agent` runs inside an MCP server.
 */
export function startCi(repo: string, workflow: DispatchableWorkflow, headSha: string, branch: string): CiStart {
  const dispatch = ciDispatchArgs(repo, workflow, headSha, branch);
  if (dispatch.form === "refused") return { started: false, reason: dispatch.reason };
  const started = dispatchWorkflowRetrying(`CI for ${branch}`, workflow, dispatch.args);
  return started.started ? { started: true } : { started: false, reason: started.cause };
}
