#!/usr/bin/env bun
/**
 * validate-pull-request.ts — runs the repository's CI against an agent's pull
 * request, writes the result where the branch ruleset will look for it, and says
 * who works next.
 *
 * ## Why this exists at all
 *
 * An agent's pull request cannot satisfy a required status check on its own.
 *
 * GitHub changed on 2026-06-11 ("Bot-created pull requests can run workflows if
 * approved"): a workflow triggered by a pull request that the default
 * `GITHUB_TOKEN` created or updated is held for human approval, even on a branch
 * in the same repository. The intent is that generated code should not
 * automatically run workflows that may reach secrets. No setting disables it.
 *
 * So the run that would normally produce the required check sits at
 * `action_required` and never reports. This script dispatches CI itself, waits
 * for it, and republishes its conclusion as a check run the ruleset accepts.
 *
 * ## Two things here look like redundancy and are not
 *
 * **The mirrored check is not a duplicate of the dispatched run's own check.**
 * Both carry the same name on the same commit. Only the mirror satisfies the
 * ruleset: a check derived from a `workflow_dispatch` run does not count toward a
 * required status check, while one created through the Checks API does. Measured
 * with every confounder removed — a human-opened pull request, a fresh commit, no
 * held run, nothing deleted, a successful check on the head commit, still
 * blocked. Delete the mirror and agent pull requests stop merging.
 *
 * That is also why there is exactly ONE mirror per commit and context, moved by each
 * verdict rather than added to: a second run of the same name is a second answer to a
 * question a ruleset asks once, and a re-run of the CI job never reaches a mirror, so a
 * mirror left failing goes on saying so beside a green job. `writeCheckRun` holds the
 * mechanism and #807 the incident.
 *
 * **The held `action_required` run must be left alone.** Every agent pull request
 * carries one, it shows as a pending check, and deleting it is the obvious
 * cleanup. Doing so destroys the commit's check rollup permanently: REST goes on
 * reporting the check runs and suites as successful and associated with the pull
 * request while GraphQL reports `statusCheckRollup: null`, and re-running CI does
 * not repair it, because the damage is to the commit rather than to any run.
 * Left in place it is harmless — with the mirror present the pull request reaches
 * `UNSTABLE`, which the ruleset permits.
 *
 * ## Why the waiting happens here rather than in an agent
 *
 * Nothing wakes an agent when CI finishes. A completed run fires `workflow_run`
 * only when the originating event came from something other than `GITHUB_TOKEN`,
 * and neither a bot's `pull_request` (even after approval) nor a
 * `workflow_dispatch` qualifies — the documented `workflow_dispatch` exemption
 * covers creating a run, not its completion. Agents also have no sleep.
 *
 * A workflow job can wait, because a loop inside a live job is not a new trigger.
 * That is the whole reason this sequencing lives in a script the runner calls.
 *
 * ## If GitHub closes this
 *
 * The mechanism is sanctioned — Checks API check runs are how third-party CI
 * reports into a pull request, and `GITHUB_TOKEN` satisfies the app-only
 * restriction because it is an installation token for the github-actions app. The
 * purpose is not: it satisfies a required check for code GitHub held back. The
 * narrowest closure would stop `GITHUB_TOKEN` creating check runs on a commit
 * whose pull request `GITHUB_TOKEN` opened, which would leave third-party CI
 * intact.
 *
 * Two retreats, each giving up something this design keeps:
 *
 * - Drop the required check from the ruleset. Merging then needs only a pull
 *   request, and whether CI passed becomes the reviewer's judgement rather than a
 *   server-side rule — one ruleset no longer governs humans and agents alike.
 * - Give the agent a trusted identity, a GitHub App or a personal access token,
 *   for opening and pushing to the pull request. Nothing is held, so nothing needs
 *   mirroring and no human acts — at the cost of an adoption step, and of
 *   attributing the agent's commits to whoever owns the token.
 *
 * ## The verdict is recorded on the head, whatever the branch requires
 *
 * The dispatched check run computes its jobs' own check runs on the commit the
 * workflow ran at — the default branch's, because the dispatch names the head as an
 * input — so the head the pull request carries never sees them. On a base whose
 * ruleset requires the context, the mirror below is what the head receives. Where the
 * base requires no checks — a stacked pull request, whose head merges into another
 * issue's branch — the mirror loop used to have no names to write and the verdict was
 * recorded nowhere a reader could find it: `get_check_runs` on that head is `[]`
 * forever, and the machinery that convened on the absence concluded "no check ever
 * ran" (#910) on a head CI had actually passed. `mirrorNames` writes
 * `CHECK_JOB_NAME` beside whatever is required, so every validated head carries the
 * verdict, and every later validation moves it rather than adding to.
 *
 * ## The deliverable is checked before CI is asked to run
 *
 * `--deliverable-report` names the file `validate-deliverable.ts` wrote for this
 * pull request. A non-empty one means the pull request would merge a
 * `.github/atomaton/` that cannot start a run, and this script then writes the failing
 * checks and hands it back WITHOUT dispatching CI — there is nothing to learn from
 * running a pipeline against a deliverable that cannot be loaded.
 *
 * `--cannot-check` is the other answer that same check gives: it could not be performed,
 * because the rules the tree would be judged by cannot be established (a tree from a
 * release whose asset carries no config declaration). Nobody's defect, and still nobody's
 * pass: the checks are written failing and the thread is told why, in the same comment and
 * by the same take-down as any other verdict that dispatches nobody (#1185). Failing the
 * job there instead left a person's `/<agent>` on the thread with no reply and no run
 * behind it — the residue the take-down exists for, in the one case where nothing else
 * would ever look at it.
 *
 * ## A dispatch form that cannot be used is a third answer, and it is said out loud
 *
 * The check workflow is dispatched by `adapters/actions/dispatch-targets.ts`, whose
 * `ciDispatchArgs` answers with a form or with a reason there is none. Two kinds, two
 * outcomes: a READ that failed ends this run with exit 2 and nothing written on the
 * pull request (no run exists, so there is no verdict to report), and a default branch
 * whose workflow cannot check this commit out comes back as `dispatch-refused` — failing
 * checks, and a brief whose sentence is the reason. The shipped workflow never falls back
 * to being dispatched at the pull request's branch, which is what it used to do without
 * telling anybody (#832).
 *
 * ## A tree carrying conflict markers is waiting, not failing
 *
 * `--head-tree` — the pull request's own checkout — is scanned for git's
 * conflict markers before anything is said about the verdict. Markers are what the
 * update machinery leaves where a release and this tree both changed a file, and a
 * pull request holding them is waiting for somebody to resolve it rather than failing
 * at the work (#674). Where they are found, the comment posted says that, instead of
 * the failure brief: the brief's "what CI concluded" is the markers, and the agent it
 * offers to start is not what is missing. The check runs are NOT otherwise changed —
 * the verdict is still CI's, and a marker tree still fails it — so what a reader of
 * the pull request gets is the red they had, with the reason it is red.
 *
 * The notice shares the failure brief's slot on the thread: one report comment per head,
 * edited in place by a re-validation of the same commit, so a tree re-validated while its
 * markers are still unresolved is told about them once rather than once per round (#995).
 *
 * Usage:
 *   validate-pull-request.ts --repo owner/name --number N --branch atomaton/issue-N
 *     --def-dir DIR --deliverable-report FILE --cannot-check FILE --head-tree DIR
 *     --update-report FILE --update-exempt FILE --update-unfetched FILE --definitions-report FILE
 *     [--asked-by-person true] [--ask ID] [--timeout-seconds SECONDS]
 */
import { existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { commentFromView, commentFromViewWithId, commentOnDetailed, updateCommentFromView } from "../../adapters/github/ops/comment.ts";
import { addresseeName, addresseeOf, type AddresseeResolver } from "../../domain/work/addressee.ts";
import {
  contextsPassed,
  decideValidationOutcome,
  type ValidationRequest,
  failureBrief,
  handsToPerson,
  requestToStart,
  owedToPerson,
} from "../../domain/work/pr-validation.ts";
import { mentionPrefix } from "../../domain/work/mention.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { queuedApproval, queueRecordBody } from "../../adapters/github/merge-queue-thread.ts";
import { dispatchWorkflowRetrying, ghRead } from "../../adapters/github/gh.ts";
import { saveCheckRun } from "../../adapters/github/ops/check-run.ts";
import { ciDispatchArgs, dispatchMergeQueue } from "../../adapters/actions/dispatch-targets.ts";
import {
  aboutHead,
  findReusableCiRun,
  listCiRuns,
  pickDispatchedRun,
  readCiRun,
  readRunJobs,
  readVerdictJob,
  type RunRef,
} from "../../adapters/actions/ci-run.ts";
import { ciFetchStopWhy, ownStopWhy, reportedStopWhy, unfinishedStage } from "../../domain/delivery/unfetched.ts";
import { ciWaitExpired, ciWaitSummary, pendingCiWait, readCiWaitSummary } from "../../domain/delivery/ci-wait.ts";

// Kept importable from here: the validation's own tests and the update machinery name them here.
export { findReusableCiRun, pickDispatchedRun, type RunRef };
import { readBranchRules, type BranchRules } from "../../adapters/github/branch-rules.ts";
import { classifyDispatchRejection } from "../../domain/work/closed-target.ts";
import { reportValidationFailure } from "./lib/validation-failure.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { readPullRequest, restandPullRequest } from "../../adapters/github/pull-request.ts";
import { DEFINITION_DIFF_TAG, ORIGIN_AGENT_TAG, REPORT_HEAD_TAG, TOOK_TAG, UPDATE_ADOPT_TAG, UPDATE_REPAIR_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { waitingForChecks, type Request } from "../../domain/work/request.ts";
import type { Comment } from "../../adapters/github/thread.ts";
import { latestRequestOn, listComments, type ThreadRequest } from "../../adapters/github/thread.ts";
import { readRequest } from "../../adapters/github/request-thread.ts";
import { claimLivenessOn } from "../../adapters/github/node-lock.ts";
import { actorOfIsBot, actorOfUserType } from "../../adapters/github/actor.ts";
import { closeAsk } from "../../adapters/github/removed-comment.ts";
import { commentOnWithIdDetailed } from "../../adapters/github/ops/comment.ts";
import { turnCommentBody, turnHeader } from "../../adapters/github/turn-comment.ts";
import type { ThreadStanding } from "../../domain/work/thread-standing.ts";
import { claimAftermath, endingAnchor } from "./lib/park-handback.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { restandThread, restandWear, type NodeThread } from "../../adapters/github/node-snapshot.ts";
import { handbackStands } from "../../domain/work/handback.ts";
import { findConflictMarkers } from "./lib/conflict-markers.ts";
import { agentResolver } from "../../adapters/runner/agent-definitions.ts";
import { checksWaitMinutes, getWorkflowName } from "../../adapters/runner/config.ts";
import { DEFAULT_CI_WORKFLOW, type DispatchableWorkflow } from "../../domain/delivery/shipped-workflows.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { autoMergeEligibilityOn } from "../../adapters/github/merge-execution.ts";
import { isTrue } from "./lib/flags.ts";
import { defineScript } from "./lib/script-ref.ts";
import { restandThreadStanding, threadStandingOn } from "./lib/thread-standing.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { fileUpdateFollowUp } from "./lib/update-follow-up.ts";
import { UPSTREAM_REPOSITORY } from "./lib/release-files.ts";
import {
  mirrorCheckRuns,
  type ReportedCheckRun,
} from "../../domain/delivery/standing-verdict.ts";
import {
  mirrorCheckRunBody,
  mirrorCheckRunOutput,
  pendingMirrorBody,
  pendingMirrorOutput,
  type CheckRunFields,
} from "../../adapters/github/mirror-checks.ts";
import { capped } from "../../adapters/runner/pause.ts";

export interface ValidatePullRequestArgs {
  repo: string;
  number: string;
  branch: string;
  /**
   * Directory holding `agent-definitions/*.md`, for resolving the `/<agent>` line
   * the pull request's body carries.
   *
   * A name is only accepted when a definition exists for it, which is the same
   * check an agent's handoff goes through -- so a body that mentions `/engineer`
   * in prose dispatches nobody, and a name with no definition cannot reach
   * `gh workflow run`, where there would be nowhere left to report it.
   */
  "def-dir": string;
  /**
   * File `validate-deliverable.ts` wrote, one problem per line and empty when
   * there are none.
   *
   * A path that does not exist stops the run rather than standing in for "no
   * problems". The step that writes it always writes it, so an absent file means
   * the step did not run — and a validation that did not happen must not be
   * reported as one that passed. Same reasoning as `required.known` below.
   */
  "deliverable-report": string;
  /**
   * File `validate-deliverable.ts` wrote, saying why the deliverable could not be checked
   * at all — and empty whenever the check ran, whatever it concluded (#1185).
   *
   * Absent stops the run, for the reason `deliverable-report` does: the step writes it
   * unconditionally, so an absent file means the step did not run. Non-empty is a verdict
   * of its own — `deliverable-unchecked` — rather than a failure of this job, because a
   * job that dies here leaves the person's `/<agent>` command on the thread with nothing
   * behind it and nothing said about it.
   */
  "cannot-check": string;
  /**
   * File `verify-update-overwrite.ts` wrote: why it refused the update pull request's
   * machinery, one problem per line.
   *
   * Required and absent-stops-the-run like the two above, and read FIRST, because it is
   * what says whether those two exist at all. A non-empty one is a red verdict of its own
   * — the machinery this pull request would deploy is refused — and CI is not
   * run for it, exactly as for an inconsistent deliverable.
   */
  "update-report": string;
  /**
   * File `verify-update-overwrite.ts` wrote: why the deliverable check does not apply,
   * empty whenever it does.
   *
   * An update pull request's `.github/atomaton/` is a newer release's definitions, which
   * the validator on the default branch is too old to judge; where the machinery is that
   * release's own, byte for byte, that check is skipped rather than reported as failed to
   * happen. This file is what makes the skip a decision: with it empty and the report
   * empty, the check ran and its own two files are the whole answer.
   */
  "update-exempt": string;
  /**
   * The pull request's own checkout, which the workflow brings in as data.
   *
   * Read for git's conflict markers before the verdict is reported on. Required, not
   * optional, and for the reason `deliverable-report` is: an absent tree means nothing
   * was measured, and that must not be able to look like a tree with nothing wrong in
   * it. The workflow always checks this tree out.
   */
  "head-tree": string;
  /**
   * File the second stage wrote: what the release's own verifier said about the
   * `.github/atomaton/` this tree carries, one problem per line (#1375).
   *
   * Read on every validation and folded into `deliverableProblems`, because it is the same
   * question the deliverable check asks — do these definitions hold together? — put to the
   * only machinery that can answer it. For an ordinary pull request the file is empty: the
   * deliverable check ran, with the rules of the release the tree already is. For an update
   * pull request the deliverable check is waived, and this is what stands where it did,
   * judged by the machinery of the release the tree took.
   *
   * Required, and absent-stops-the-run like the files above, for their reason with one
   * twist: this one lives in the job that runs the verdict, and is written there from what
   * the second-stage job reported, so an absent file means that step did not run. An empty
   * file is the ordinary case and is a pass only because the stage that wrote it ran and
   * found nothing.
   */
  "definitions-report": string;
  /** File `verify-update-overwrite.ts` wrote: which fetch kept it from judging the tree. */
  "update-unfetched": string;
  /** `needs.machinery.result` and `needs.definitions.result`: what tells a stage that never ran from a pass. */
  "machinery-result": string;
  "definitions-result": string;
  /**
   * Whether a person asked for this run, rather than an agent.
   *
   * It decides one thing now: whether the "CI is running" comment is worth a
   * person's thread. It no longer routes the verdict -- red and green read the same
   * hold gate, so asking as a person changes nobody who runs -- and the flag stays
   * only because the waiting comment is the one thing a person-asked run owes that
   * an agent's own push does not.
   * See `notifyCiWaiting`.
   */
  "asked-by-person"?: string;
  /**
   * The ask this validation was started for: the person's command comment, or the
   * `waiting` ending `create_pr` left (#285).
   *
   * It is what the dispatch step verifies the CI wait against, and it is what comes
   * down when the verdict dispatches nobody and the ask is a person's command: after
   * this run concludes, nothing is left that would ever act on that comment (#822).
   */
  ask?: string;
  /** The CI run that resumes a parked validation, named by CI's last job or the patrol. */
  "ci-run"?: string;
  /**
   * Defaults to this project's own wait, derived from `checks.jobs` — see
   * `checksWaitMinutes` in `adapters/runner/config.ts`.
   *
   * Not a constant any more, and the reason is the same measurement that produced the
   * old one: a run's wall clock is its `timeout-minutes` PLUS the minutes the job waited
   * for a runner (34m18s against a 30-minute ceiling, run 46879864483). A project that
   * raises a check's timeout would outgrow a fixed wait, and the verdict would report
   * no conclusion against a check still going green. The validate job's own
   * `timeout-minutes` is the ceiling over this, and it is that same derived number plus
   * what runs around the wait, so the wait is always the shorter of the two.
   */
  "timeout-seconds"?: string;
}

export const ref = defineScript<ValidatePullRequestArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[atomaton-validate-pr] ${message}`);
}

/**
 * The report comment already standing for this head, or `undefined` when there is none.
 *
 * `undefined` also on a read that failed, and the caller then posts a new comment — the
 * same trade the check-run mirror makes (#632, #807): a duplicate is cheaper than a
 * verdict nobody can read, and here the reader is whoever decides what happens next.
 *
 * Only a comment the machinery wrote is considered. `REPORT_HEAD_TAG` in a person's
 * comment is their words about the format, and editing a person's comment is not
 * something a marker in it licenses.
 */
function reportCommentFor(
  repo: string,
  number: string,
  headSha: string,
): { readonly view?: Fresh<NodeThread>; readonly standing?: Comment } {
  let view: Fresh<NodeThread>;
  try {
    view = restandThread(repo, Number(number));
  } catch (error) {
    log(
      "WARN could not read this pull request's thread, so the report is posted as a new comment: " +
        (error as Error).message,
    );
    return {};
  }
  // Oldest first, as the API returns them, so the last match is the newest: a head
  // validated twice by two overlapping runs can carry more than one, and the later report
  // is the one to keep moving.
  const standing = view.comments.filter(
    (comment) =>
      actorOfUserType(comment.user?.type) !== "person" && REPORT_HEAD_TAG.readProse(comment.body ?? "") === headSha,
  );
  return { view, standing: standing[standing.length - 1] };
}

/**
 * Put one report on the thread — one comment per head, moved to say the newest thing.
 *
 * Validation reports on a pull request are the record of a verdict on ONE commit: the
 * failure brief, and the marker notice that replaces it when the tree is waiting for its
 * conflict markers to be resolved. Each was posted unconditionally, so a head validated
 * more than once collected a copy per validation — and the marker notice, re-posted in
 * full on every re-validation of an unresolved tree, had no duplicate check at all (#995).
 *
 * So the head is the slot. A later validation of the same head edits the comment the
 * earlier one left (`REPORT_HEAD_TAG` finds it), whichever of the two reports it now is —
 * the marker notice replaces the brief in place, as it does on a fresh head by posting
 * instead of the brief. A different head posts a new comment, and the old one stays: it is
 * what that commit was told.
 *
 * A failed edit posts instead, with a warning. The alternative — leaving the thread as it
 * is — would lose the report of the verdict that just landed, which is the one thing a
 * caller came here to say.
 */
function postReport(
  repo: string,
  number: string,
  headSha: string,
  text: string,
  what: string,
  /** The person the report tells it is their turn; empty when nobody is owed it. */
  owner = "",
): void {
  const mention = mentionPrefix(owner);
  const bodyWith = (lead: string) => withLLMContext("include", [REPORT_HEAD_TAG.write(headSha), lead + text].join("\n"));
  const { view, standing } = reportCommentFor(repo, number, headSha);
  // The head's slot is edited in place, and GitHub notifies a mention only when it first
  // appears, so keeping it in each edit tells the person once per head. A fresh comment
  // after a failed edit would tell them again, so it leaves the mention out.
  const told = mention !== "" && (standing?.body ?? "").includes(mention.trim());
  if (standing !== undefined) {
    const updated = updateCommentFromView(view!, standing.id, bodyWith(mention));
    if (updated.ok) return;
    log(
      `WARN could not update this head's ${what} comment ${standing.id}, so a new one is posted: ` +
        `${updated.stderr || updated.stdout}`,
    );
  }
  const last = bodyWith(told ? "" : mention);
  // No view where the thread could not be read: the verdict is reported all the same.
  const posted = view ? commentFromView(view, last) : commentOnDetailed(repo, number, last);
  if (!posted.ok) log(`WARN could not post the ${what} comment: ${posted.stderr}`);
}

/**
 * Leave whoever acts next what they need to act on.
 *
 * The failing job's URL rather than its log: whoever picks this up can fetch what
 * they want from there, and pasting a log costs tokens on every read whether or not
 * the relevant lines are in the part that fits.
 *
 * A red verdict may dispatch a run and still posts this: the URL and the problem
 * list are the record the dispatched run reads, and where nothing was dispatched
 * they are what a person reads instead.
 */
function reportFailure(
  repo: string,
  number: string,
  headSha: string,
  runUrl: string,
  summary: string,
  details: readonly string[] = [],
  /** The line the run URL carries: "Failing run", or the state a no-conclusion verdict's
   *  wait left the run in. See `runStatusLabel`. */
  runLabel = "Failing run",
  owner = "",
): void {
  const runId = process.env.GITHUB_RUN_ID;
  const validateRunUrl = runId ? `https://github.com/${repo}/actions/runs/${runId}` : "";
  // `summary` is also a step output, which is one line by construction, so the list
  // of problems travels here rather than being folded into it. Whoever acts next
  // needs all of them at once: one per round trip costs a model run each.
  postReport(
    repo,
    number,
    headSha,
    [
      `Atomaton: ${summary}`,
      ...(details.length > 0 ? ["", ...details.map((detail) => `- ${detail}`)] : []),
      "",
      runUrl ? `${runLabel}: ${runUrl}` : "",
      // The mirror check is written by THIS run, so re-running the CI run linked above
      // goes green on its own page and leaves the pull request's required check red.
      // Only this run's own re-run rewrites the mirror (and reuses that green CI run).
      runUrl && validateRunUrl
        ? `To re-check, re-run this validation, not the run above (re-running that alone does not update the pull request's \`atomaton-check\`): ${validateRunUrl}`
        : "",
    ]
      .filter(Boolean)
      .join("\n"),
    "failure",
    owner,
  );
}

/** How many trailing lines of the failed job's log ride on the repair comment. Unmeasured: enough for a failing step's error, short enough to read whole. */
const REPAIR_LOG_TAIL_LINES = 80;

/** The brief the repair agent is started with; the reasons for each rule are in `docs/setup/update.md`. */
const REPAIR_INSTRUCTIONS = [
  "This is an update pull request and its CI is red. Fix it on this branch.",
  "- Change only `.github/atomaton/` and this repository's own code. `.github/atomaton-runtime/` and `.github/workflows/` are the release's: touching them fails the first stage.",
  "- Look for the cause first in this pull request's body, under `## 定義の差分`, as a change the definitions have to take in.",
  "- If the cause is the machinery itself (a defect in the release), do not work around it: say so and hand the pull request back to a person.",
].join("\n");

const ADOPT_INSTRUCTIONS = [
  "This release changes what the agents are instructed by, and an update does not write this repository's definitions. Take the changes in on this branch.",
  "- Read this pull request's body under `## 定義の差分`, the comments that continue it, and the definitions as they are now.",
  "- Bring the release's changes into the current definitions. Keep what this repository added and what it changed on purpose; where the two cannot both stand, keep this repository's side and report it.",
  "- Search all of `.github/atomaton/`, including skills and definitions this repository added, for calls to tools or arguments the release removed, and fix them.",
  "- Add the files the release added. A file the release changed that is not here was deleted by this repository: do not restore it. A file the release deleted: delete it if it is identical to the old release's, otherwise keep it and report it.",
  `- Change \`config.yaml\` or \`models.yaml\` only where one of the following requires it: (1) definition validation, (2) this pull request's body under \`## config.yaml の警告\` or \`\`## \`setup_commands\` から移す行\`\`, or (3) the setup/migration steps at the top of release notes for releases after the old version through the target version (read them at \`https://github.com/${UPSTREAM_REPOSITORY}/releases\` with the web \`fetch\` tool; this repository does not contain upstream \`docs/setup/upgrade-notes.md\`). Do not make any change to \`config.yaml\` or \`models.yaml\` that is not backed by one of those instructions. Do not touch \`.github/atomaton-runtime/\` or \`.github/workflows/\`.`,
  "- Report what you took in, what you left out, and why; for every change to `config.yaml` or `models.yaml`, cite the validation error, pull request body section, or release note version and step that backs it. If you changed anything, hand it to `reviewer`; if nothing needed changing, say why and hand it to a person, who merges this pull request either way.",
].join("\n");

/** Whether an earlier validation already posted the request `tag` marks. A thread that cannot be read counts as yes: the safe side is the mention. */
function alreadyCalled(repo: string, number: string, tag: { hasProse(body: string): boolean }): boolean {
  try {
    return listComments(repo, number).some(
      (comment) => actorOfUserType(comment.user?.type) !== "person" && tag.hasProse(comment.body ?? ""),
    );
  } catch (error) {
    log(`WARN could not read the thread to see whether the agent was called, so it is not: ${(error as Error).message}`);
    return true;
  }
}

/**
 * The one comment that starts the agent on an update pull request: the marks of what it
 * asks for, the `/<agent>` line, the briefs, and for a repair the failed job's log tail.
 * Returns the comment's id, which is the request the dispatch claims, or null when it did
 * not land.
 */
function postUpdateRequest(
  repo: string,
  number: string,
  agent: string,
  asks: { readonly adopt: boolean; readonly repair: boolean },
  runId: number,
  summary: string,
): number | null {
  let tail = "";
  if (asks.repair && runId > 0) {
    const log_ = ghRead("run", "view", String(runId), "--repo", repo, "--log-failed");
    if (log_.code === 0) tail = log_.stdout.split("\n").slice(-REPAIR_LOG_TAIL_LINES).join("\n").trim();
  }
  const body = [
    ...(asks.adopt ? [UPDATE_ADOPT_TAG.write("requested")] : []),
    ...(asks.repair ? [UPDATE_REPAIR_TAG.write("requested")] : []),
    `Atomaton: ${summary}`,
    "",
    `/${agent}`,
    ...(asks.adopt ? [ADOPT_INSTRUCTIONS] : []),
    ...(asks.repair ? [REPAIR_INSTRUCTIONS] : []),
    ...(tail === "" ? [] : ["", "<details><summary>End of the failed job's log</summary>", "", "```", tail, "```", "", "</details>"]),
  ].join("\n");
  const posted = commentOnWithIdDetailed(repo, number, withLLMContext("include", body));
  if (!posted.ok) log(`WARN could not post the request to the update pull request's agent: ${posted.stderr}`);
  const id = Number(posted.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Tells a person that nobody was started for the release's instruction changes, once per reason. */
function reportAdoptUnstarted(repo: string, number: string, why: string): void {
  const said =
    "Atomaton: this release changes what the agents are instructed by, and nobody was started to take the changes " +
    `into this repository's definitions: ${why}. A person takes them in and merges; the body's \`## 定義の差分\`, or the two releases, show them.`;
  let mention = "";
  let view: Fresh<NodeThread> | undefined;
  try {
    view = restandThread(repo, Number(number));
    if (view.comments.some((comment) => (comment.body ?? "").includes(said))) return;
    mention = mentionPrefix(resolveNotify(repo, Number(number)));
  } catch (error) {
    log(`WARN posting without a mention or a duplicate check: ${(error as Error).message}`);
  }
  const body = withLLMContext("include", `${mention}${said}`);
  const posted = view ? commentFromViewWithId(view, body) : commentOnWithIdDetailed(repo, number, body);
  if (!posted.ok) log(`WARN could not tell anyone on #${number}: ${posted.stderr}`);
}

/** How many marker paths the comment names before it summarises the rest. */
const LISTED_MARKERS = 20;

/**
 * How many times the CI wait reads a run that GitHub calls `completed` with no conclusion in
 * it before accepting that as what it has.
 *
 * Two, at the loop's own ten-second cadence: the conclusion is written just after the
 * status, and the gap measured on hisho PR #197 (#1270) was 13s. A bound rather than a
 * wait-until-it-appears, because a run that truly ends without a conclusion is a state
 * `#1158` already has wording for, and the wait must still reach it.
 */
const LATE_CONCLUSION_READS = 2;

/**
 * Whether the commit whose tree this run scanned is still the pull request's head
 * (#1042).
 *
 * The marker scan is of the tree checked out at the start of the run, and the notice is
 * written after the CI wait — up to forty minutes later. A person resolving those
 * markers and pushing is exactly the change that makes the notice's file list a lie:
 * the head moves, the scanned list is the old commit's, and the pull request reads as
 * waiting for markers nobody can see any more. The read is taken here, at the post.
 *
 * A read that fails answers "still the head", because the alternative is losing this
 * commit's notice on a read nobody could make: the scanned list is true of the commit
 * the verdict judged, and the report is written to that commit's own slot. What the
 * failed read costs is knowing whether it is still the newest commit, and the warning
 * says so.
 */
function scannedHeadIsStillTheHead(repo: string, number: string, headSha: string): boolean {
  const read = readPullRequest<{ headRefOid?: string }>(repo, Number(number), ["headRefOid"]);
  if (!read.known) {
    log(`WARN could not read #${number}'s head again, so the marker notice is posted for ${headSha}: ${read.why}`);
    return true;
  }
  const now = (read.value.headRefOid ?? "").trim();
  if (now === headSha) return true;
  log(
    `#${number}'s head moved to ${now || "(nothing)"} while CI ran, so the conflict-marker notice for ` +
      `${headSha} is not posted: that commit is no longer the head, and the tree that was scanned is not the one a reader sees`,
  );
  return false;
}

/**
 * Say the tree is waiting for its conflict markers to be resolved, and where they are.
 *
 * This replaces the failure brief rather than joining it. The brief says what CI
 * concluded and offers the agent to ask for a fix; neither is the next thing here,
 * because the verdict was decided on a half-merged file and the resolution is an edit
 * rather than a review. The failing run's URL is carried when the verdict was red, so
 * a person who wants to read the run still can without it being the headline.
 *
 * It shares the brief's slot on the thread — one comment per head — because it IS the
 * same question's answer: `postReport` edits whatever this head's report already is.
 *
 * The file list is the actionable half: it is what says where to start, and the update
 * machinery's own conflict list lives in the pull request's body — a place a later
 * push rewrites — so this is the one on the thread that is current for this commit.
 * Capped, because a collision can name hundreds of paths and a comment longer than the
 * work is a comment nobody finishes.
 */
function reportConflictMarkers(
  repo: string,
  number: string,
  headSha: string,
  markers: readonly string[],
  failingRunUrl: string,
  runLabel = "Failing run",
): void {
  const shown = markers.slice(0, LISTED_MARKERS);
  const rest = markers.length - shown.length;
  postReport(
    repo,
    number,
    headSha,
    [
      "Atomaton: this pull request is waiting for its conflict markers to be resolved, so the checks on this tree are not a verdict on the work. Resolve them and push — the checks run their real judgement on the resolved tree.",
      "",
      "Files still carrying markers:",
      ...shown.map((marker) => `- \`${marker}\``),
      ...(rest > 0 ? [`- ...and ${rest} more`] : []),
      ...(failingRunUrl ? ["", `${runLabel}: ${failingRunUrl}`] : []),
    ].join("\n"),
    "conflict-marker",
  );
}

/** A check run as the list read reports it: an id to address, plus what it concluded. */
interface ListedCheckRun extends ReportedCheckRun {
  id: number;
}

/**
 * The check runs on this commit under this name — every one of them, or `null` when the
 * read could not answer.
 *
 * `filter=all` is the reason this read exists. The endpoint's default is `latest`, which
 * answers with one run per name, so the stale mirror a merge is blocked on is exactly
 * the one a default read leaves out.
 *
 * Which of these runs this repository may move is not asked here: `mirrorCheckRuns` says
 * so, from the same reading of a commit's checks that every other consumer makes.
 *
 * `null` rather than `[]` on a failure, because the two lead to different writes: an
 * empty list means no mirror has been written yet and one is created, while an
 * unanswerable read must not be able to look like that. The caller still writes in that
 * case — a commit with no mirror is the #632 merge — but it says so first, and it
 * creates rather than updates, so the worst case is the duplicate this change exists to
 * stop rather than a commit with nothing on it.
 */
function listCheckRuns(repo: string, headSha: string, name: string): ListedCheckRun[] | null {
  const path =
    `repos/${repo}/commits/${headSha}/check-runs` +
    `?check_name=${encodeURIComponent(name)}&filter=all&per_page=100`;
  // `ghRead`, because a blip here must not read as "no mirror yet".
  const { code, stdout, stderr } = ghRead("api", path);
  if (code) {
    log(`WARN could not list the check runs named "${name}" on ${headSha.slice(0, 7)}: ${stderr || stdout}`);
    return null;
  }
  try {
    const { check_runs = [] } = JSON.parse(stdout || "{}") as { check_runs?: ListedCheckRun[] };
    // `check_name` narrows server-side; this keeps a server that ignored the parameter
    // from handing back every check on the commit.
    return check_runs.filter((run) => run.name === name);
  } catch {
    log(`WARN the check runs named "${name}" on ${headSha.slice(0, 7)} were not JSON`);
    return null;
  }
}

/**
 * Send one check-run write — a `POST` that creates it or a `PATCH` that moves the one
 * already there — retrying a failed write after each of `writeBackoffSeconds`. Returns
 * GitHub's refusal, or "" where the write landed.
 *
 * Transport only: what goes in the body is the caller's, and a creation's body is built
 * by `mirrorCheckRunBody` so the marker identifying it cannot be left out.
 *
 * The delays are seconds because the failure that matters is a rate limit (#1987: the
 * 403 "API rate limit exceeded for installation" a validation met at 08:56, after which
 * PR #1942's head never carried the check): a retry a moment later meets the same limit,
 * so the first retry waits.
 *
 * A failed write used to be a `WARN` and nothing else — the run went on to exit green,
 * the required context was absent from the commit, and a pull request could be handed
 * to a person who then could not merge it (#632). The `::error::` puts the failure
 * where the run's own summary is read and names the context. A write that never lands
 * is also remembered by the caller, which ends the run red once everything else this
 * script does is written (see `main`).
 */
function sendCheckRun(
  repo: string,
  headSha: string,
  name: string,
  conclusion: string,
  verb: "POST" | "PATCH",
  path: string,
  fields: CheckRunFields,
): string {
  const send = () => saveCheckRun(verb, path, fields);

  let written = send();
  for (const seconds of writeBackoffSeconds()) {
    if (!written.code) break;
    log(`WARN could not write check "${name}" as ${conclusion}: ${written.stderr || written.stdout}; retrying in ${seconds}s`);
    if (seconds > 0) Bun.sleepSync(seconds * 1000);
    written = send();
  }
  if (written.code) {
    console.error(
      `::error::could not write the required check "${name}" on ${headSha.slice(0, 7)}: ` +
        `${written.stderr || written.stdout}`,
    );
    return written.stderr || written.stdout || "gh said nothing";
  }
  log(verb === "PATCH" ? `updated check "${name}" as ${conclusion}` : `wrote check "${name}" as ${conclusion}`);
  return "";
}

/**
 * Seconds to wait before each retry of a check-run write. `ATOMATON_CHECK_WRITE_BACKOFF_SECONDS`
 * (comma-separated) replaces the default so a test does not wait it out.
 */
function writeBackoffSeconds(): number[] {
  const configured = process.env.ATOMATON_CHECK_WRITE_BACKOFF_SECONDS;
  if (configured === undefined) return [5, 15, 45];
  return configured.split(",").map((part) => Number(part.trim()) || 0);
}

/**
 * The names the verdict is mirrored under on the head commit.
 *
 * The required contexts the base branch names are in the list when there are any — the
 * ruleset is what the mirror exists to satisfy. And `CHECK_JOB_NAME` is always, in
 * addition, because on every base branch that requires no checks — a stacked pull request
 * merging into another issue's branch, the shape the tree delivers through — the required
 * list is empty, the loop below would write nothing, and the verdict CI reached would be
 * recorded nowhere: the dispatched check run lands on the commit the workflow ran at (the
 * default branch's), not on the head the pull request carries, so no reader of the head
 * — `get_check_runs` from a run, a person's Checks tab, the merge machinery — could ever
 * see what CI said. The issue that met this shape (#910) read a green round as "no check
 * ever ran".
 *
 * The name is the machinery's own one (see `required-check.ts`): the same name a shipped
 * ruleset requires, so the mirror a stacked base's verdict writes is the same kind of
 * fact main's ruleset would ask for — an unrequired check run on the head, and a
 * truthful one.
 *
 * Duplicates are removed with first-wins order, so a ruleset already naming
 * `CHECK_JOB_NAME` adds nothing.
 */
export function mirrorNames(requiredContexts: readonly string[]): string[] {
  return [...new Set([CHECK_JOB_NAME, ...requiredContexts])];
}

/**
 * Write the mirrored check run for one required context, moving the one already on the
 * commit rather than adding another beside it. The Checks API, not a workflow's own
 * check: see the header, only this form satisfies a required status check for an agent's
 * pull request.
 *
 * ## Why it updates instead of posting again
 *
 * It used to `POST` unconditionally, so every validation left another check run of the
 * same name on the same commit and none of them was ever revisited. A re-run of the CI
 * job updates the workflow's OWN check run and reaches no mirror, so a failing mirror
 * written before the re-run stays the newest thing the mirror ever said — and GitHub
 * documents repeated job names as producing "ambiguous status check results" that block
 * a pull request from being merged. #807 is that shape: a failing mirror from 11:43:38
 * and a green re-run of the job on the same head at 12:08:33, and the merge API still
 * answering `Required status check atomaton-check is failing`.
 *
 * So this is a single check run per commit and context, and a later verdict moves it:
 * whatever a ruleset reads among the mirrors of that name, it reads the verdict this
 * validation reached. The stale ones already on a commit are moved too — a head left
 * stuck by the old behaviour is repaired by the next validation rather than needing a
 * new push, which is what makes this fix reach the commits it is about.
 */
function writeCheckRun(repo: string, headSha: string, name: string, conclusion: string, ciConclusion: string): string {
  const listed = listCheckRuns(repo, headSha, name);
  // Which of these runs is this repository's to write. The identification is not this
  // script's rule to hold: `standing-verdict.ts` is where a mirror is told apart from a
  // workflow's own run of the same name, and every other consumer of a commit's checks
  // reads it there.
  const mirrors = listed === null ? [] : mirrorCheckRuns(listed);
  // Every mirror of this name, not the newest: which one a ruleset reads is not
  // something this script can see, and a verdict that only one of them carries would
  // leave the question open again.
  const recorded = mirrorCheckRunOutput(ciConclusion);
  const stale = mirrors.filter(
    (run) =>
      run.status !== "completed" ||
      run.conclusion !== conclusion ||
      run.output?.title !== recorded["output[title]"] ||
      // A verdict equal to the standing one still ends the wait recorded beside it.
      readCiWaitSummary(run.output?.summary) !== undefined,
  );
  if (stale.length > 0) {
    // Every one is attempted, so a single failure does not leave the others stale.
    const landed = stale.map((run) =>
      sendCheckRun(repo, headSha, name, conclusion, "PATCH", `repos/${repo}/check-runs/${run.id}`, {
        conclusion,
        ...recorded,
      }),
    );
    return landed.find(Boolean) ?? "";
  }
  if (mirrors.length > 0) {
    log(`check "${name}" is already ${conclusion} on ${headSha.slice(0, 7)}`);
    return "";
  }

  return sendCheckRun(
    repo,
    headSha,
    name,
    conclusion,
    "POST",
    `repos/${repo}/check-runs`,
    // Carries what a later validation recognises its own earlier run by, as a field of
    // the body rather than an argument: the marker the read in `standing-verdict.ts`
    // recognises cannot be left out. See `mirror-checks.ts`.
    mirrorCheckRunBody(name, headSha, "completed", conclusion, ciConclusion),
  );
}

/**
 * Write the pending wait on the head's mirror, creating one where there is none. Returns
 * GitHub's refusal, or "" where it landed.
 */
function recordCiWait(repo: string, headSha: string, summary: string): string {
  const mirrors = mirrorCheckRuns(listCheckRuns(repo, headSha, CHECK_JOB_NAME) ?? []);
  if (mirrors.length === 0) {
    return sendCheckRun(
      repo,
      headSha,
      CHECK_JOB_NAME,
      "pending",
      "POST",
      `repos/${repo}/check-runs`,
      pendingMirrorBody(CHECK_JOB_NAME, headSha, summary),
    );
  }
  return mirrors
    .map((run) =>
      sendCheckRun(
        repo,
        headSha,
        CHECK_JOB_NAME,
        "pending",
        "PATCH",
        `repos/${repo}/check-runs/${run.id}`,
        pendingMirrorOutput(run.output?.title || "CI: waiting", summary),
      ),
    )
    .find(Boolean) ?? "";
}

/**
 * Tell the person who asked for this run that CI is actually running, and where to
 * watch it.
 *
 * A person's `/agent` on a pull request is handed to validation, and the wait is
 * minutes long; a person who typed a command and saw nothing happen has no way to
 * tell a queued run from a broken workflow. So validation itself says the one fact
 * that is true while the run goes -- and nothing more. It does not name the agent
 * that will work next, because a verdict dispatches only where the thread's ball
 * says a call is waiting, and a name written here would promise a run the result
 * may not start. The workflow-side comment this replaces promised the agent
 * unconditionally, and said it even when CI was never going to run -- validation
 * reuses a run that already finished, so its most common case was a promise about a
 * wait that did not exist (#271).
 *
 * Person-asked only. An agent's push already knows its validation is running -- the
 * tool that started it says so in its result -- and a comment on every push would be
 * noise on the thread the agent is working in. A reused completed run says nothing
 * either: the person's own command is the record the run was asked for, the verdict
 * that reuse returns is seconds old, and wherever the hold lets a run start at all,
 * it starts seconds later. There is no wait left to describe.
 *
 * #471 is why the reused case has to include GitHub's own `pull_request` run: with
 * that run out of `findReusableCiRun`'s candidates, a green pull request went on to be
 * dispatched a second time and this comment appeared under a page of green checks.
 * Fixing the reader is what keeps this comment off that thread at all.
 */
function notifyCiWaiting(repo: string, number: string, askedByPerson: boolean, runUrl: string): void {
  if (!askedByPerson) return;
  const body = withLLMContext(
    "exclude",
    `Atomaton: CI is running on this pull request (${runUrl}). Its result decides who works next.`,
  );
  const posted = commentOnDetailed(repo, number, body);
  if (!posted.ok) log(`WARN could not post the CI-waiting comment: ${posted.stderr}`);
}

/**
 * What the wait for CI came back with.
 *
 * `runId` and `runStatus` are what a verdict about an EMPTY conclusion needs and what the
 * conclusion itself cannot carry: which run the wait was on, and what GitHub said about
 * it. `runStatus` is the run's own word — `queued`, `in_progress`, and `completed` when a
 * run ended without a conclusion — and "" only when no run of the workflow could be found
 * for the commit at all, which is the one case where nothing may be said about a run.
 */
interface CiWait {
  conclusion: string;
  /** The run this wait was on, or 0 when none was found. */
  runId: number;
  /** GitHub's status word for that run; "" only when no run was found at all. */
  runStatus: string;
  /** Where to watch it; "" when there is no run to name. */
  runUrl: string;
  /** Why the check workflow could not be started; "" when it was. */
  refused: string;
  /** CI has not answered and this validation stops here; CI's last job starts the next one. */
  parked?: true;
}

/**
 * The line a run URL carries, in the words of the status read when the wait ended.
 *
 * `queued` is a run that never started, and this comment is posted seconds after the
 * expiry that gave up on it — so it is the one place a person is told whether CI stalled
 * or was simply slow. It used to say "Run still in progress" for both (#1158), which is a
 * claim about a run that had not begun.
 *
 * The line is only ever read under a failing verdict, so a run that DID conclude is the
 * failed run, whatever word GitHub used for it. The interesting arm is `completed` with no
 * conclusion: the run is over and no answer came out of it, which is neither "still" nor
 * red as a CI result.
 */
function runStatusLabel(conclusion: string, runStatus: string): string {
  const status = runStatus.trim().toLowerCase();
  if (conclusion !== "" || status === "") return "Failing run";
  if (status === "completed") return "Run finished without a conclusion";
  return `Run still ${status.replace(/_/g, " ")}`;
}

/** How often the wait for a project's own CI reads it: that workflow has no job that could say it finished. */
export const OWN_CI_POLL_SECONDS = 60;
/** `ATOMATON_CI_POLL_SECONDS` replaces the interval so a test does not wait it out. */
function ownCiPollSeconds(): number {
  return Number(process.env.ATOMATON_CI_POLL_SECONDS) || OWN_CI_POLL_SECONDS;
}
/** The re-read of a run that is `completed` with no conclusion yet (#1270). */
export const LATE_CONCLUSION_POLL_SECONDS = 10;

/**
 * Dispatch CI and wait for it, or reuse a run that already passed, returning what
 * it concluded.
 *
 * A run that already passed on this commit is reused rather than duplicated. CI is
 * dispatched more than once for the same commit -- `create_pr`, `commit_and_push`,
 * a person's `/agent` comment, and `check_merge_readiness` each start a validation --
 * and each used to run CI again from scratch. A pass is the one answer that cannot have
 * changed between them; a failure is re-asked, because what it says may be about the
 * default branch rather than about this tree. See `findReusableCiRun`.
 *
 * When there is something to wait for -- a run already going, or one this call
 * dispatched -- it says so through `notifyCiWaiting`, which holds the rules for when
 * that comment is worth a person's thread and when it is noise.
 *
 * The wait itself only ever follows a `workflow_dispatch` run, which is what
 * `waitable` decides and why: a `pull_request` run of an agent's pull request is a
 * hold that never counts down. Its concluded shape is a verdict and is reused, where it
 * passed.
 *
 * A function rather than the body of `main`, so the one caller that must NOT run it
 * — a pull request whose own `.github/atomaton/` is broken — can skip it by not
 * calling it, instead of by an early return that would also skip writing the
 * checks and the comment.
 *
 * An empty `conclusion` means the run timed out, was cancelled, or was never
 * found. That is deliberately not an error here: `decideValidationOutcome` has a
 * verdict for it that dispatches nobody.
 *
 * ## A refused dispatch form is not a conclusion either
 *
 * `ciDispatchArgs` can answer that there is no form to start CI in, and the two kinds
 * of refusal are this script's to answer differently (`CiDispatchForm` says why):
 *
 * - `machinery` -- this side could not answer, so no run exists and none may be
 *   invented. The check did not happen, which is what exit 2 is for in
 *   `atomaton-validate-pr.wac.ts` (`1` is a verdict; anything above it means no
 *   verdict was reached). Nothing is written on the pull request.
 * - `workflow` -- the default branch's copy of the check workflow cannot check this
 *   commit out. The pull request's verdict is still decided, so it comes back as
 *   `dispatch-refused` rather than an exit: failing checks, and a brief whose sentence
 *   is the reason. A pull request refused this way is one whose checks never ran, and
 *   that has to block a merge and reach whoever reads it.
 */
function runCiAndWait(
  repo: string,
  number: string,
  workflow: DispatchableWorkflow,
  branch: string,
  headSha: string,
  timeoutSeconds: number,
  askedByPerson: boolean,
  ask: string,
  ciRunId: number,
  adoptFailure: boolean,
): CiWait {
  const runUrlFor = (id: number): string => `https://github.com/${repo}/actions/runs/${id}`;
  // The run's OWN status word, `completed` included. It is the only field that can tell a
  // run GitHub finished without recording a conclusion apart from a search that found no
  // run at all: both reach the verdict with an empty conclusion, and reporting "" for the
  // finished one made the brief deny a run it printed the URL of (#1158).
  const found = (run: { id: number; status: string }, conclusion: string | null): CiWait => ({
    conclusion: conclusion ?? "",
    runId: run.id,
    runStatus: run.status,
    runUrl: runUrlFor(run.id),
    refused: "",
  });

  // ONE read, scoped server-side to this workflow, because both callers below want only
  // runs of it: an unfiltered list is a bounded page, and on a busy repository the
  // just-dispatched run would not be on the first page -- the poll would never find it,
  // and validation would report "no conclusion" and write a failing check. Naming the
  // workflow narrows the list to a handful per commit, which no longer needs a
  // `head_sha` filter to be useful -- and cannot use one: the run this script dispatches
  // now runs on the DEFAULT branch, so its `head_sha` is that branch's head and the
  // commit under test is only in its title (`aboutHead`). Filtering by `head_sha` here
  // would make the dispatched run invisible to the very poll waiting for it.
  //
  // No event filter, because the answer spans events: `pull_request` is where a
  // project's own CI reports on the commit, and asking only for `workflow_dispatch` is
  // what made this script unable to see a green PR (#471). Which events count is
  // `findReusableCiRun`'s decision, and putting it there keeps this call one read.
  const listRuns = () => listCiRuns(repo, workflow);

  // The shipped CI ends with a job that starts this script again, so nothing here waits
  // for it. A project's own workflow has no such job and is waited for below.
  const signalled = workflow === DEFAULT_CI_WORKFLOW;
  const headRuns = signalled ? listCheckRuns(repo, headSha, CHECK_JOB_NAME) : null;
  const waiting = pendingCiWait(headRuns ?? []);

  /** The run's answer: the verdict job's, or the run's own where it ended without one. */
  const answerOf = (run: { id: number; status: string; conclusion: string | null }): CiWait | undefined => {
    const job = readVerdictJob(repo, run.id);
    if (job) return found({ id: run.id, status: "completed" }, job.conclusion);
    return run.status === "completed" ? found(run, run.conclusion) : undefined;
  };

  /** Leave the record that lets CI's last job resume this validation, or end the run where it cannot be left. */
  const park = (since: string, run?: number): CiWait => {
    const summary = ciWaitSummary({
      pr: Number(number),
      branch,
      ask,
      askedByPerson,
      since,
      ...(run === undefined ? {} : { run }),
    });
    const refusal = recordCiWait(repo, headSha, summary);
    if (refusal) {
      // Nothing could resume this validation.
      throw new ValidationFailed("the record that resumes it after CI could not be written", refusal);
    }
    return { conclusion: "", runId: run ?? 0, runStatus: "in_progress", runUrl: "", refused: "", parked: true };
  };

  /** Wait on a run that exists: park, unless the answer is already in or the wait has used up its time. */
  const waitFor = (run: { id: number; status: string; conclusion: string | null }): CiWait => {
    const since = waiting?.since ?? new Date().toISOString();
    if (ciWaitExpired({ since }, timeoutSeconds, Date.now())) {
      return (
        answerOf(run) ?? {
          conclusion: "",
          runId: run.id,
          runStatus: run.status,
          runUrl: runUrlFor(run.id),
          refused: "",
        }
      );
    }
    // Recorded before the run is read: CI's last job reads the record after the verdict
    // job ends, so one of the two sees the other.
    const parked = park(since, run.id);
    return answerOf(run) ?? parked;
  };

  // The run CI's last job (or the patrol) named. It arrives as a dispatch input, so it is
  // taken only where it is this workflow's dispatched run for this commit. The search below
  // adopts a failed run only for a request naming who starts on red (`adoptFailure`), so
  // without this one would otherwise be run again.
  if (signalled && ciRunId > 0) {
    const named = readCiRun(repo, ciRunId);
    if (named === undefined) {
      throw new ValidationFailed(`CI run ${ciRunId} could not be read`, "", 2);
    }
    if (named.event === "workflow_dispatch" && named.path.endsWith(`/${workflow}`) && aboutHead(named, headSha)) {
      const answer = answerOf(named);
      if (answer) {
        log(`CI run ${named.id} concluded ${answer.conclusion}`);
        return answer;
      }
      return waitFor(named);
    }
    log(`run ${ciRunId} is not ${workflow} on ${headSha.slice(0, 7)}, so it is not adopted`);
  }

  // Adopt a run already answering for this head only where it passed. `findReusableCiRun`
  // has excluded the runs that concluded anything else -- a failure may have been decided
  // by the default branch rather than by this tree, and reusing it is what kept such a
  // commit red forever (#811). That leaves GitHub's own `pull_request` run too, which is
  // what keeps a pull request already showing green from being run a second time (#471).
  const existing = findReusableCiRun(listRuns(), workflow, headSha, adoptFailure);
  if (existing?.status === "completed") {
    log(`reusing CI run ${existing.id} for ${headSha.slice(0, 7)}: ${existing.conclusion}`);
    return found(existing, existing.conclusion);
  }

  // A run already going for this commit is waited for rather than duplicated. It is
  // the same commit and the same workflow, so a second run would answer the same
  // question twice.
  const alreadyRunning = existing !== undefined && existing.status !== "completed";
  if (signalled && alreadyRunning) {
    log(`CI run ${existing.id} is already ${existing.status} for ${headSha.slice(0, 7)}`);
    const waited = waitFor(existing);
    if (waited.parked && !waiting) notifyCiWaiting(repo, number, askedByPerson, runUrlFor(existing.id));
    return waited;
  }
  const since = new Date().toISOString();
  // The person asked for a run and got silence so far; this is where a wait became
  // a fact, so this is where they are told. A reused run never reaches this, which
  // is the point -- see `notifyCiWaiting` for who is told and who is not.
  let notified = alreadyRunning;
  if (alreadyRunning) {
    log(`CI run ${existing.id} is already ${existing.status} for ${headSha.slice(0, 7)}; waiting for it`);
    notifyCiWaiting(repo, number, askedByPerson, runUrlFor(existing.id));
  } else {
    // `dispatchWorkflowRetrying` rather than a `gh workflow run` built here. This is the sixth
    // stand-in for the same hole — GitHub starts no workflow run for an event its own
    // token triggered — and the only one that cannot live in `adapters/actions/dispatch-targets.ts`,
    // because it has to RECOGNISE the run it started (see `pickDispatchedRun`: `gh
    // workflow run` returns nothing identifying, so the wait below matches on the head
    // commit and start time). What it shares is the call AND the arguments:
    // `ciDispatchArgs` is the one statement of which dispatch form is valid -- the head
    // commit as `pr_head`, the branch only where the project declared its own workflow,
    // and a refusal with a reason everywhere else.
    const dispatch = ciDispatchArgs(repo, workflow, headSha, branch);
    if (dispatch.form === "refused") {
      if (dispatch.kind === "machinery") {
        // No form to start CI in, and no run to wait for: the check did not happen.
        // Exit 2 rather than a verdict, so the workflow's steps never read this as one
        // (see this function's doc). No check is written, which is the half that keeps a
        // failed read from looking like a red verdict.
        throw new ValidationFailed("there is no form to start CI in", dispatch.reason, 2);
      }
      log(`::error::${dispatch.reason}`);
      return { conclusion: "", runId: 0, runStatus: "", runUrl: "", refused: dispatch.reason };
    }
    // Before the dispatch, so that no CI run can finish ahead of the record it reads.
    const parked = signalled ? park(since) : undefined;
    // Fatal here, unlike everywhere else that dispatch is best-effort: this function's
    // whole purpose is the verdict CI gives, and there is none without a run.
    //
    // Retried like the agent hand-off is, because a rate limit that refuses this one call
    // leaves the pull request holding for a CI run nobody started. What outlasts the retries
    // is reported on the pull request with the refusal as GitHub sent it.
    const started = dispatchWorkflowRetrying(`validate-pull-request: CI for ${branch}`, workflow, dispatch.args, { log });
    if (!started.started) {
      throw new ValidationFailed(`CI was not started for ${branch} after ${started.attempts} attempt(s)`, started.cause);
    }
    if (parked) {
      // The workflow's page rather than the run's: `gh workflow run` names no run, and
      // looking for it is the polling this wait no longer does.
      notifyCiWaiting(repo, number, askedByPerson, `https://github.com/${repo}/actions/workflows/${workflow}`);
      return parked;
    }
  }

  const deadline = Date.now() + timeoutSeconds * 1000;
  // A run GitHub calls `completed` with no conclusion in it yet is not an answer: the
  // conclusion is recorded a moment after the status flips, and the wait's read can land
  // between the two. hisho PR #197 (#1270) is that gap — the verdict read the run as
  // completed with nothing in it, gave up, and the expiry that followed read `failure` 13s
  // later and handed the node to a person over a question CI had answered. Reading it again
  // is what lets the RED or GREEN path run on the real conclusion instead of a verdict that
  // says the question was never answered.
  //
  // A COUNT of re-reads at a 10s cadence, so the bound is "about twenty
  // seconds" and not a guess at GitHub's latency: the one measurement available (that same
  // 13s gap) fits in it, and a run that genuinely never records a conclusion costs this
  // much and no more before the wait accepts what it read.
  let lateConclusionReads = 0;
  while (Date.now() < deadline) {
    // Capped at the time left, so the last read is not slept past the deadline.
    const interval = lateConclusionReads > 0 ? LATE_CONCLUSION_POLL_SECONDS : ownCiPollSeconds();
    // Only the re-read of a late conclusion is a retry. The ordinary poll is not capped:
    // it asks until the deadline, so a shorter interval is that many more calls.
    const intervalMs = lateConclusionReads > 0 ? capped(interval * 1000) : interval * 1000;
    Bun.sleepSync(Math.max(0, Math.min(intervalMs, deadline - Date.now())));
    // A run that was already going is matched by id, not by `since`: it started
    // before this validation did, so `pickDispatchedRun`'s start-time filter would
    // never see it.
    const run = alreadyRunning
      ? listRuns().find((candidate) => candidate.id === existing.id)
      : pickDispatchedRun(listRuns(), headSha, since);
    if (!run) continue;
    // First sight of a run this call dispatched: say where to watch it, while it is
    // still going. A first sighting that is already completed says nothing -- "CI is
    // running" posted after it finished is the same lie the workflow-side comment
    // told -- and the verdict follows within seconds either way.
    if (!notified && run.status !== "completed") {
      notifyCiWaiting(repo, number, askedByPerson, runUrlFor(run.id));
      notified = true;
    }
    if (run.status !== "completed") continue;
    const concluded = run.conclusion ?? "";
    // The status flipped before the conclusion was written: read it again rather than
    // closing the check on a run GitHub has not finished describing (#1270).
    if (concluded === "" && lateConclusionReads < LATE_CONCLUSION_READS) {
      lateConclusionReads += 1;
      log(`CI run ${run.id} is completed with no conclusion yet; reading it again (${lateConclusionReads}/${LATE_CONCLUSION_READS})`);
      continue;
    }
    log(`CI run ${run.id} concluded ${concluded}`);
    return found(run, concluded);
  }

  // The read the last poll can miss: the loop above may end short of a completion
  // it was still sleeping when it happened. One more list read, same match as inside
  // the loop; a run that has by now concluded IS the verdict — measured on run
  // 46879864483 of #859's first head: dispatched 12:19, finished green 34m18s later
  // (~12:53), against its validation's 1800s wait that had expired at ~12:47 and
  // posted "a human should look" at 12:49 — four minutes before the verdict landed,
  // which nothing else then read, because nothing else republishes a late verdict.
  //
  // Still in flight at this point, the run's URL comes back with the empty conclusion:
  // the no-conclusion comment then names the run a person should watch instead of
  // claiming nothing was running.
  const finishedLate = alreadyRunning
    ? listRuns().find((candidate) => candidate.id === existing.id)
    : pickDispatchedRun(listRuns(), headSha, since);
  if (finishedLate) {
    if (finishedLate.status === "completed") {
      log(`CI run ${finishedLate.id} concluded ${finishedLate.conclusion}, found after the wait had ended`);
      return found(finishedLate, finishedLate.conclusion);
    }
    log(`no conclusion within ${timeoutSeconds}s; run ${finishedLate.id} is still ${finishedLate.status}`);
    return {
      conclusion: "",
      runId: finishedLate.id,
      runStatus: finishedLate.status,
      runUrl: runUrlFor(finishedLate.id),
      refused: "",
    };
  }
  log(`no conclusion within ${timeoutSeconds}s, and the run this dispatch started was not found`);
  return { conclusion: "", runId: 0, runStatus: "", runUrl: "", refused: "" };
}

/**
 * The record that gives the turn back when a verdict started nobody, written over the
 * machinery's hold on the pull request.
 *
 * A hold is the newest turn event until something answers it, and the guard takes a person's
 * comment down while the machinery holds the turn. A verdict that starts nobody -- a pull
 * request whose reviewer was `""`, a request that names nobody, a request for another commit --
 * leaves no run to answer it, so this `ended=done` is the answer: the turn is a person's.
 * `run=0` is the honest zero `turnHeader` gives an ending no run wrote.
 */
export function holdReleasedRecord(answers?: number): string {
  return [
    ...turnHeader({ ended: "done", audience: "person", ...(answers === undefined ? {} : { answers }) }),
    "The validation of this commit is over and no agent was dispatched: the turn is a person's. `/<agent>` asks for the next run once you have decided what it should be.",
  ].join("\n");
}

/**
 * The merge queue did not start, so a person takes the pull request: told by name, with an
 * ending on the thread. The labels move without the hand-off check, which would find the
 * head's required check red, start this validation again and fail here again, for good.
 */
function leaveUnstartedQueueToPerson(repo: string, number: string): void {
  let mention = "";
  try {
    mention = mentionPrefix(resolveNotify(repo, Number(number)));
  } catch (error) {
    log(`WARN could not resolve who to notify: ${(error as Error).message}`);
  }
  const view = restandWear(repo, number);
  const posted = commentFromView(
    view,
    turnCommentBody({
      ended: "done",
      audience: "person",
      body: `${mention}Atomaton: this pull request is queued to merge, but the merge queue could not be started. It is yours to take up.`,
    }),
  );
  applyTurnLabels("with-person", view, { handoffCheck: false });
  if (!posted.ok) throw new Error(`could not hand #${number} to a person: ${posted.stderr}`);
}

/** Takes an approved head out of the merge queue and hands it to a person. */
function leaveQueueUnfetched(view: Fresh<NodeRef>): void {
  const { repo, number } = view;
  let mention = "";
  try {
    mention = mentionPrefix(resolveNotify(repo, Number(number)));
  } catch (error) {
    log(`WARN could not resolve who to notify: ${(error as Error).message}`);
  }
  const posted = commentFromView(
    view,
    queueRecordBody(
      { kind: "left" },
      turnCommentBody({
        ended: "done",
        audience: "person",
        body: `${mention}Atomaton: this pull request left the merge queue, because CI did not run. It is yours to take up.`,
      }),
    ),
  );
  if (!posted.ok) throw new Error(`could not take #${number} out of the merge queue: ${posted.stderr}`);
}

/**
 * Write off a `waiting` ending that a concluded verdict leaves with nobody coming (#1347):
 * a run that named nobody and ended before the checks did. Left standing, the thread says
 * the machinery holds the pull request, and the guard takes a person's comments down.
 *
 * `checksScope: "none"` because the head's passing mirror is this verdict's own write.
 * Returns the record's id, which the label move anchors on: it is newer than the park.
 */
function liftChecksPark(view: Fresh<NodeRef & { readonly standing: ThreadStanding }>, askId: number): string | undefined {
  const { number, standing } = view;
  if (!standing.readable) {
    log("could not read the thread to write off the park this verdict ended, so it stands");
    return undefined;
  }
  const park = standing.newestTurnEvent;
  if (park === undefined || park.event !== "waiting") return undefined;
  if (askId > 0 && askId !== park.id) {
    log(`the park on #${number} is not the wait this validation was armed for (ask ${askId}, park ${park.id}), so it stands`);
    return undefined;
  }
  const anchor = endingAnchor(standing, park.id);
  const verdict = handbackStands({ standing, checksScope: "none", anchor });
  if (!verdict.stands) {
    log(`the park is left as it is: ${verdict.why}`);
    return undefined;
  }
  const claim = claimAftermath(standing, anchor);
  const posted = commentFromViewWithId(view, holdReleasedRecord(claim.state === "answered" ? claim.ask : park.id));
  if (!posted.ok) {
    log(`could not write the park off: ${posted.stderr || posted.stdout}`);
    return undefined;
  }
  return posted.id ?? undefined;
}

/** The request as the verdict needs it: the agent it names, resolved against the roster. */
function validationRequestOf(request: Request, resolve: AddresseeResolver): ValidationRequest {
  const addressee = addresseeOf(resolve(request.addressee ?? ""));
  return {
    claim: { kind: "comment", id: request.ask },
    to: request.to,
    ...(addressee === undefined ? {} : { addressee }),
    ...(request.onRed === undefined ? {} : { onRed: addresseeOf(resolve(request.onRed)) }),
  };
}

/**
 * Whether the request waiting for this commit names who starts on red. A red run that
 * finished before the request was written then answers it, and CI is not run again: the
 * sender chose what follows that red, not a second reading of it.
 */
function namesRedAgent(repo: string, number: string, headSha: string): boolean {
  try {
    return waitingForChecks(readRequest(repo, number), headSha)?.onRed !== undefined;
  } catch (e) {
    log(`could not read the thread for the request, so a failed CI run is not reused: ${(e as Error).message}`);
    return false;
  }
}

/** Why this run fails; `main` reports it on the pull request. */
class ValidationFailed extends Error {
  constructor(
    why: string,
    readonly detail: string,
    readonly exitCode = 1,
  ) {
    super(why);
  }
}

/**
 * The branch rules, read again after a wait while GitHub's refusal is a passing one. Longer
 * than `ghRead`'s own retry, which does not see the 403 a rate limit arrives as, and on the
 * check writes' schedule.
 */
function readRulesWaiting(repo: string, baseRef: string): BranchRules {
  let rules = readBranchRules(repo, baseRef);
  for (const seconds of writeBackoffSeconds()) {
    if (rules.known || classifyDispatchRejection(rules.why) !== "transient") break;
    log(`${rules.why}; reading them again in ${seconds}s`);
    Bun.sleepSync(seconds * 1000);
    rules = readBranchRules(repo, baseRef);
  }
  return rules;
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      number: { type: "string" },
      branch: { type: "string" },
      "def-dir": { type: "string" },
      "deliverable-report": { type: "string" },
      "cannot-check": { type: "string" },
      "update-report": { type: "string" },
      "update-exempt": { type: "string" },
      "update-unfetched": { type: "string" },
      "head-tree": { type: "string" },
      "definitions-report": { type: "string" },
      "machinery-result": { type: "string" },
      "definitions-result": { type: "string" },
      "asked-by-person": { type: "string" },
      ask: { type: "string" },
      "ci-run": { type: "string" },
      "timeout-seconds": { type: "string" },
    },
  });

  try {
    validate(values);
  } catch (error) {
    const failed = error instanceof ValidationFailed ? error : undefined;
    const why = failed ? failed.message : "the validation script stopped on an unexpected error";
    const cause = failed ? failed.detail : String((error as Error).stack ?? error);
    log(`::error::validation failed: ${why}: ${cause}`);
    const reported = reportValidationFailure({
      repo: values.repo ?? "",
      number: values.number ?? "",
      ask: (values.ask ?? "").trim(),
      why,
      cause,
    });
    // Unreported, the workflow's own failure step tries once more.
    if (reported) writeStepOutput({ failure_reported: true });
    process.exit(failed?.exitCode ?? 1);
  }
}

function validate(values: Record<string, string | undefined>): void {
  const repo = values.repo ?? "";
  const branch = values.branch ?? "";
  const defDir = values["def-dir"] ?? "";
  if (!repo || !branch || !defDir) {
    console.error(
      "usage: validate-pull-request.ts --repo owner/name --number N --branch B " +
        "--def-dir DIR --deliverable-report FILE --cannot-check FILE --head-tree DIR " +
        "--update-report FILE --update-exempt FILE --update-unfetched FILE --definitions-report FILE",
    );
    process.exit(1);
  }
  // The workflow this project calls CI. Read here, through the typed reader, rather
  // than handed in by the step that runs this: a name that arrives as a string is a
  // second answer to a question `checks.your_workflow` already answers, and the
  // fallback used to be written on both sides with nothing keeping them equal. The
  // reader answers a `DispatchableWorkflow`, so this is also where the name becomes
  // one Atomaton may start.
  const workflow = getWorkflowName("ci", DEFAULT_CI_WORKFLOW);

  // One roster for the whole verdict: the thread's routing and the pull request's
  // origin tag are resolved against the same definitions directory, and it is read
  // once however many names the thread turns out to carry.
  const resolver = agentResolver(defDir);

  // The update check's two answers, read before the deliverable check's because they say
  // whether that check ran at all. Both files are written by the step that always runs,
  // so an absent one stops this run for the reason every absent file here does: "we did
  // not look" must never be able to read as "there was nothing to find".
  const updateReportPath = values["update-report"] ?? "";
  if (!updateReportPath) {
    console.error("usage: validate-pull-request.ts ... --update-report FILE");
    process.exit(1);
  }
  if (!existsSync(updateReportPath)) {
    log(`cannot validate: no update overwrite report at ${updateReportPath}`);
    process.exit(1);
  }
  const machineryProblems = readFileSync(updateReportPath, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (machineryProblems.length > 0) {
    log(
      `the update overwrite check refused this pull request's machinery ` +
        `(${machineryProblems.length} problem(s)); CI will not be dispatched`,
    );
  }

  const updateExemptPath = values["update-exempt"] ?? "";
  if (!updateExemptPath) {
    console.error("usage: validate-pull-request.ts ... --update-exempt FILE");
    process.exit(1);
  }
  if (!existsSync(updateExemptPath)) {
    log(`cannot validate: no update exemption at ${updateExemptPath}`);
    process.exit(1);
  }
  const updateExempt = readFileSync(updateExemptPath, "utf8").trim();
  if (updateExempt !== "") log(`the deliverable check does not apply: ${updateExempt}`);

  const updateUnfetchedPath = values["update-unfetched"] ?? "";
  if (!updateUnfetchedPath) {
    console.error("usage: validate-pull-request.ts ... --update-unfetched FILE");
    process.exit(1);
  }
  if (!existsSync(updateUnfetchedPath)) {
    log(`cannot validate: no update fetch report at ${updateUnfetchedPath}`);
    process.exit(1);
  }
  const updateUnfetched = readFileSync(updateUnfetchedPath, "utf8").trim();

  // Whether the deliverable step ran. It was skipped for an update pull request, and it
  // was skipped for one of the three answers above: not judged, exempted, where the machinery is a newer
  // release's and so are the definitions this validator is too old to judge, or refused,
  // where the differing paths are the verdict instead. Both of its files are absent BY
  // DESIGN in either case, which is why their absence is an error only when this says the
  // step should have run.
  const deliverableRan = machineryProblems.length === 0 && updateExempt === "" && updateUnfetched === "";

  // Read before anything is decided, and an absent file stops the run. The step
  // that writes it writes it unconditionally, including empty, so absence means the
  // step did not run — and "we did not check" must never be able to look like
  // "there was nothing wrong". Same reasoning as `required.known` below.
  let deliverableProblems: string[] = [];
  let cannotCheck = "";
  if (deliverableRan) {
    const reportPath = values["deliverable-report"] ?? "";
    if (!reportPath) {
      console.error("usage: validate-pull-request.ts ... --deliverable-report FILE");
      process.exit(1);
    }
    if (!existsSync(reportPath)) {
      log(`cannot validate: no deliverable report at ${reportPath}`);
      process.exit(1);
    }
    deliverableProblems = readFileSync(reportPath, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (deliverableProblems.length > 0) {
      log(`the deliverable is inconsistent (${deliverableProblems.length} problem(s)); CI will not be dispatched`);
    }

    // The other answer the same check gives (#1185): it could not be performed. Read with
    // the report's own rule and for its reason — the step writes this file unconditionally
    // too, so absent means the step did not run — while a file that is there and empty is
    // the ordinary case, where the report above is the whole answer.
    const cannotCheckPath = values["cannot-check"] ?? "";
    if (!cannotCheckPath) {
      console.error("usage: validate-pull-request.ts ... --cannot-check FILE");
      process.exit(1);
    }
    if (!existsSync(cannotCheckPath)) {
      log(`cannot validate: no deliverable check report at ${cannotCheckPath}`);
      process.exit(1);
    }
    cannotCheck = readFileSync(cannotCheckPath, "utf8").trim();
    if (cannotCheck !== "") {
      log(`the deliverable could not be checked (${cannotCheck}); CI will not be dispatched`);
    }
  }

  // Measured before anything reads CI, and an absent tree stops the run for the same
  // reason an absent report does: "we did not look" must never be able to read as "there
  // was nothing to find". Markers are what makes a tree unjudgeable, so they are the
  // first thing said about it.
  const headTree = values["head-tree"] ?? "";
  if (!headTree || !existsSync(headTree)) {
    log(`cannot check for conflict markers: no pull request tree at ${headTree || "(nothing given)"}`);
    process.exit(1);
  }
  const conflictMarkers = findConflictMarkers(headTree);
  if (conflictMarkers.length > 0) {
    log(
      `the pull request's tree carries conflict markers in ${conflictMarkers.length} file(s): ` +
        "the checks are reporting on a half-merged tree, not on the work",
    );
  }

  // The second stage's answer (#1375), folded into the same list as the deliverable check's
  // problems: both ask whether this tree's `.github/atomaton/` holds together, and which
  // release's machinery answers depends only on whether the tree took a new one. An update
  // pull request's deliverable check is waived (`--update-exempt`, #1373) and this is what
  // stands where it did; an ordinary pull request's file is empty, because there was no
  // second stage to run.
  //
  // Read with the rule every file here is read by — absent stops the run, empty is an answer
  // — and folded in by `push`, so the verdict below is decided on one list however the two
  // stages were reached.
  const definitionsPath = values["definitions-report"] ?? "";
  if (!definitionsPath) {
    console.error("usage: validate-pull-request.ts ... --definitions-report FILE");
    process.exit(1);
  }
  if (!existsSync(definitionsPath)) {
    log(`cannot validate: no second-stage definitions report at ${definitionsPath}`);
    process.exit(1);
  }
  const definitionsProblems = readFileSync(definitionsPath, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (definitionsProblems.length > 0) {
    log(
      `the release's own check found the definitions inconsistent (${definitionsProblems.length} problem(s)); ` +
        "CI will not be dispatched",
    );
    deliverableProblems.push(...definitionsProblems);
  }

  // A fetch or a stage that did not finish judged nothing, which is not a problem with the tree.
  let unfinished = "";
  const stage = unfinishedStage(values["machinery-result"] ?? "", values["definitions-result"] ?? "");
  if ((updateUnfetched !== "" || stage !== undefined) && machineryProblems.length === 0 && deliverableProblems.length === 0) {
    const ownRun = Number(process.env.GITHUB_RUN_ID ?? "");
    if (updateUnfetched !== "") {
      unfinished = reportedStopWhy(updateUnfetched);
    } else if (stage !== undefined) {
      unfinished =
        ownStopWhy(stage.job, readRunJobs(repo, ownRun)) ??
        `CI did not run: the \`${stage.job}\` job did not finish (${stage.result}), so the release's definitions were not judged`;
    }
    unfinished += `. [This validation](https://github.com/${repo}/actions/runs/${ownRun}) has the log`;
    log(unfinished);
  }

  // Two fields, and the fields are the question: the commit CI runs against and the
  // branch whose rules say what passing means. A failed read is NOT "no head SHA" —
  // this script mirrors one check run per required context and decides with `every()`,
  // so a read treated as empty would report a failing run as passed. It stops instead.
  const prRead = readPullRequest<{ headRefOid?: string; baseRefName?: string }>(
    repo,
    Number(values.number),
    ["headRefOid", "baseRefName"],
  );
  if (!prRead.known) log(prRead.why);
  const headSha = prRead.known ? (prRead.value.headRefOid ?? "") : "";
  const baseRef = prRead.known ? (prRead.value.baseRefName ?? "") : "";
  if (!headSha) {
    throw new ValidationFailed("the pull request's head commit could not be read", prRead.known ? "" : prRead.why);
  }

  // An unknown answer stops the run rather than standing in for "nothing is
  // required". This is the caller that cannot treat the two alike: it mirrors one
  // check run per required context, and `passed` below is `every()` over that
  // list, which is `true` for an empty one. So a failed read would report a
  // FAILING run as passed and suppress the failure comment that names the defect.
  const required = readRulesWaiting(repo, baseRef);
  if (!required.known) throw new ValidationFailed(`the branch rules for ${baseRef} could not be read`, required.why);
  const requiredContexts = required.contexts;
  log(`required contexts on ${baseRef}: ${requiredContexts.join(", ") || "(none)"}`);
  if (!required.enforceable) {
    // Not a misconfiguration and not something to fix: a free account cannot have
    // branch rules on a private repository, and this template is meant to be adopted
    // by people who have one. The verdict below is still decided by what CI actually
    // concluded, so a red run still fails and still posts its brief. What is gone is
    // GitHub refusing the merge -- merge_pr holds that line instead, and says so.
    log(`::notice::${required.why}. Atomaton enforces the CI result itself when merging.`);
  } else if (requiredContexts.length === 0) {
    // A different situation, and worth saying once: the rules ARE readable and
    // require nothing. That is usually a ruleset nobody imported rather than a
    // decision, so it reads as a warning where the case above reads as a notice.
    log(
      `::warning::${baseRef} requires no status checks, so CI results gate nothing here. ` +
        "Import .github/atomaton/rulesets/main.json if that was not intended.",
    );
  }

  // What the update replaced, filed for a person to restore (#1374). An update overwrites
  // the delivery tree with the release's files, so what this repository had written there
  // is recomputed from the overwrite commit's own parent — never from the pull request's
  // body, which is a claim — and filed as one issue per branch, which a re-validation finds.
  //
  // Here, before CI is asked for (#2203): a validation that stops to wait for CI returns
  // below, and one cancelled after writing the checks would leave a green head with no
  // issue. A follow-up that could not be established is therefore no pass. A tree that is
  // already red keeps its own problems as the reason. Not moved to CI's green side: that
  // is a second place filing the same issue, and CI would need to write issues.
  let instructionsChanged = false;
  if (updateExempt !== "") {
    const followUp = fileUpdateFollowUp({ repo, pullRequest: Number(values.number ?? 0), branch, headTree });
    instructionsChanged = followUp.instructionsChanged === true;
    if (!followUp.done) {
      const why = `the follow-up issue for what this update replaced could not be established: ${followUp.why}`;
      log(`${why}`);
      if (machineryProblems.length === 0 && deliverableProblems.length === 0) cannotCheck = why;
    }
  }

  // Not dispatched at all when the deliverable itself is inconsistent. CI would
  // either fail for an unrelated-looking reason or pass and say nothing, and the
  // verdict is decided either way: `decideValidationOutcome` reads the problems
  // first and never looks at a conclusion.
  const ci: CiWait =
    machineryProblems.length > 0 || deliverableProblems.length > 0 || cannotCheck !== "" || unfinished !== ""
      ? { conclusion: "", runId: 0, runStatus: "", runUrl: "", refused: "" }
      : runCiAndWait(
          repo,
          values.number ?? "",
          workflow,
          branch,
          headSha,
          Number(values["timeout-seconds"] ?? "") || checksWaitMinutes() * 60,
          isTrue(values["asked-by-person"]),
          (values.ask ?? "").trim(),
          Number((values["ci-run"] ?? "").trim()) || 0,
          namesRedAgent(repo, values.number ?? "", headSha),
        );
  if (ci.parked) {
    // No verdict: nothing is mirrored, taken down, labelled or dispatched.
    log(`waiting for CI on ${headSha.slice(0, 7)}; its last job starts the validation again`);
    writeStepOutput({ parked: true, next_agent: "", conclusion: "", hand_to_person: false, auto_merge: false });
    return;
  }
  const { conclusion, runId, runStatus, runUrl } = ci;
  // A CI run whose every stopped job stopped at a fetch judged nothing either.
  if (runId > 0 && conclusion !== "" && conclusion !== "success") {
    const why = ciFetchStopWhy(readRunJobs(repo, runId), CHECK_JOB_NAME);
    if (why !== undefined) {
      const validation = `https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID ?? ""}`;
      unfinished = `${why}. [The CI run](${runUrl}), [this validation](${validation})`;
      log(unfinished);
    }
  }

  // A no-conclusion with a URL to name is the wait that ran out against a run that never
  // reached one, which is a different sentence addressed at a different reader than the
  // failed run's brief is — and the words have to be the run's own: a run GitHub still had
  // queued had not started, and the line calling it "in progress" was the lie #1158
  // reports. See `runStatusLabel`.
  const runLabel = runStatusLabel(conclusion, runStatus);

  // The request this verdict may advance, read after the wait so the thread's answer is for
  // the moment the verdict is decided: the newest request, when it is still waiting for the
  // checks of THIS commit. A thread that cannot be read advances nothing -- by this point CI
  // has run and the checks must be written either way.
  //
  // The ask this validation was started for (#822): the person's command, the push comment,
  // the run's own `awaiting-checks` result. The failure brief's sentence and the take-down of
  // a command no run is coming for are judged against it.
  const askId = Number((values.ask ?? "").trim());
  let asked: Request | undefined;
  try {
    asked = readRequest(repo, values.number ?? "");
  } catch (e) {
    log(`could not read the thread for the request this verdict would advance: ${(e as Error).message}`);
  }
  // A person's command is on the same record. The pull request's body is not a comment, so
  // its `/<agent>` line is read apart.
  let latest: ThreadRequest | undefined;
  try {
    latest = latestRequestOn(repo, values.number ?? "", resolver, true);
  } catch (e) {
    log(`could not read the thread for whose turn a written command would be starting in: ${(e as Error).message}`);
  }
  const waiting = waitingForChecks(asked, headSha);
  const command = asked?.command === true && asked.state === "waiting" ? asked : undefined;
  // A request for an agent on the record is newer than the body (the body is the pull
  // request's opening word) and is the one the agent is started for: `create_pr` writes
  // the same request into its hold. Once that request is taken, the body line it repeats
  // must not start the agent a second time while the first run works (#1872).
  const inBody =
    asked?.to !== "agent" && latest?.newestRequest?.claim.kind === "body" ? latest.newestRequest : undefined;
  // A request for another commit is older than this one only while this one is still the
  // head. Otherwise it waits for a newer push, whose own validation answers it, and nothing
  // is written over it here. An unreadable head counts as moved: closing is not undone.
  const waitsElsewhere = asked?.state === "waiting" && asked.when.kind === "checks" && waiting === undefined;
  let stillTheHead = false;
  if (waitsElsewhere) {
    const head = readPullRequest<{ headRefOid?: string }>(repo, Number(values.number), ["headRefOid"]);
    stillTheHead = head.known && head.value.headRefOid === headSha;
  }
  // A request still waiting for an older commit's checks: nothing will answer it now, so the
  // person is told why, unless something newer is waiting to be started.
  const stale: ValidationRequest | undefined =
    waiting === undefined && asked?.state === "waiting" && asked.when.kind === "checks" && asked.to === "agent" && stillTheHead
      ? { claim: { kind: "comment", id: asked.ask }, to: "agent", staleSha: asked.when.sha }
      : undefined;
  const current = requestToStart(
    waiting === undefined ? undefined : validationRequestOf(waiting, resolver),
    command !== undefined
      ? validationRequestOf(command, resolver)
      : inBody === undefined
        ? undefined
        : { claim: inBody.claim, to: "agent", addressee: inBody.agent },
    latest?.hold ?? { kind: "unreadable" },
  );
  const request = current ?? stale;
  // Degraded rather than fatal, unlike the reads above: by this point CI has run and the
  // verdict is mostly decided, and an empty read only means the origin agent is unknown and
  // the pull request is not taken for the auto-merge job's.
  const asRead = restandPullRequest<{ body?: string; author?: { is_bot?: boolean } }>(repo, Number(values.number), [
    "body",
    "author",
  ]);
  const bodyRead = asRead.read;
  const prBody = bodyRead.known ? (bodyRead.value.body ?? "") : "";
  // An agent must not work from part of a release's definitions diff, so a body that says so,
  // or cannot be read, starts none.
  const diffUnread = !bodyRead.known || DEFINITION_DIFF_TAG.readProse(prBody) === "incomplete";
  // A tag naming an agent with no definition is the same answer as no tag: a person
  // cannot ask for it, and the summary must not offer a name nothing can start.
  const engineerAgent = addresseeOf(resolver(ORIGIN_AGENT_TAG.readProse(prBody) ?? ""));

  // A refused dispatch form rides as its own field rather than joining the deliverable
  // problems: both mean "CI was not run", and the verdict they produce differs only in
  // what it says about why. The other kind of refusal never reaches here -- it ends the
  // run in `runCiAndWait`, because a read that failed must not become a verdict. See
  // `CiDispatchForm` for which is which.
  const decisionInput = {
    conclusion,
    ...(request === undefined ? {} : { request }),
    engineerAgent,
    deliverableProblems,
    machineryProblems,
    // What the update check said when the deliverable check was skipped for it. The green
    // verdict is the only place this can be said on the thread, and it is what a person
    // approving a governed-path merge, or the agent dispatched next, reads.
    deliverableExempt: updateExempt,
    cannotCheck,
    unfinished,
    dispatchRefused: ci.refused,
    // Only the no-conclusion verdict reads this, and it reads it for the one thing the
    // empty conclusion cannot say: whether CI never started, was still going, or was not
    // there at all.
    ciRunStatus: runStatus,
    // The one red an update pull request answers with an agent (#1749). The mark is read
    // only where the verdict could use it.
    updatePull: updateExempt !== "",
    repairAgent: diffUnread ? undefined : addresseeOf(resolver("engineer")),
    hold: latest?.hold ?? { kind: "unreadable" as const },
    repairCalled: updateExempt !== "" && alreadyCalled(repo, values.number ?? "", UPDATE_REPAIR_TAG),
    instructionsChanged,
    adoptCalled: instructionsChanged && alreadyCalled(repo, values.number ?? "", UPDATE_ADOPT_TAG),
  };
  // A head the merge queue holds (#2190): the queue decides what follows, on green and on
  // red, so this run starts nobody and lifts no wait. A person's command still gets its own
  // answer, and a verdict with no conclusion is nothing the queue can act on.
  const nothingJudged = unfinished !== "";
  const approved =
    (nothingJudged || (conclusion !== "" && !isTrue(values["asked-by-person"]))) &&
    queuedApproval(repo, Number(values.number), baseRef, headSha) !== undefined;
  const queued = approved && !nothingJudged;
  // The queue sends a head with failing checks back to its author, whoever asked for this
  // run, so one that nothing judged is taken out before the queue can read it.
  if (approved && nothingJudged) leaveQueueUnfetched(asRead);
  let outcome = decideValidationOutcome(decisionInput);
  let adoptUnstartedWhy = !outcome.adoptUnstarted
    ? ""
    : diffUnread
      ? "the definitions' diff is not all on the pull request, or its body could not be read"
      : "there is no `engineer` definition";
  const starting = outcome.adopt ?? outcome.repair;
  if (starting !== undefined && !queued) {
    const asks = { adopt: outcome.adopt !== undefined, repair: outcome.repair !== undefined };
    const id = postUpdateRequest(repo, values.number ?? "", addresseeName(starting), asks, runId, outcome.summary);
    // A request that did not land is not a call: the mention a person gets is the same
    // verdict the pull request would have had without this exception.
    if (id === null) {
      if (asks.adopt) adoptUnstartedWhy = "the request could not be posted";
      outcome = decideValidationOutcome({ ...decisionInput, repairCalled: true, adoptCalled: true });
    } else {
      outcome = { ...outcome, next: { agent: starting, claim: { kind: "comment", id } } };
    }
  }
  if (adoptUnstartedWhy !== "" && !queued) reportAdoptUnstarted(repo, values.number ?? "", adoptUnstartedWhy);
  // A green verdict on a pull request the machinery merges belongs to the `auto-merge`
  // job, which merges it or hands it to a person with the reason. So this run starts
  // nobody and moves no label: a reviewer dispatched here would race the merge, and a
  // label written here would be the opposite of what the job then writes. Red is not
  // the job's — the failure brief and its dispatch are unchanged.
  //
  // A read that fails here, the statuses' included, reads as "not merged by the machinery",
  // unlike the job, which refuses and hands to a person. The two errors are not equal: a
  // merge not made is one a person can still make, while a person's `/<agent>` comment taken
  // down below for a merge that never comes is lost.
  let autoMerge = false;
  // A queued head is merged by the queue, so the job must not race it.
  if (contextsPassed(outcome.verdict) && !queued) {
    const eligibility = autoMergeEligibilityOn(repo, {
      body: prBody,
      authoredByBot: bodyRead.known && actorOfIsBot(bodyRead.value.author?.is_bot) === "machinery",
      headSha,
    });
    autoMerge = eligibility.ok;
    if (!eligibility.ok) log(eligibility.detail);
  }
  if (autoMerge || queued) {
    const { next: _dropped, ...unhanded } = outcome;
    outcome = unhanded;
  }

  // One check run per required context, all carrying the same conclusion. The list
  // is this script's — it read the ruleset — and the conclusion is the domain's, in
  // one direction: a context passes when the verdict is `passed` and on no other.
  //
  // It used to arrive as a list on the outcome, one entry per context each holding
  // that same answer, and this script then had two places to read it from. It read
  // the wrong one; see `contextsPassed`.
  //
  // And the list is never empty: `mirrorNames` adds `CHECK_JOB_NAME` beside whatever
  // the ruleset requires, so the head commit carries the verdict on every base branch —
  // a stacked pull request's included, where the required list is empty and nothing
  // would otherwise be written anywhere readable from the head (#910).
  const conclusionForContexts = contextsPassed(outcome.verdict) ? "success" : "failure";
  // Every name is attempted; a refusal fails the run at the end.
  const mirrorRefusal = mirrorNames(requiredContexts)
    .map((name) => writeCheckRun(repo, headSha, name, conclusionForContexts, conclusion))
    .find(Boolean);

  // The failure brief's sentence, judged on the thread as it reads NOW (#1041) -- and before
  // this run writes its own ending below, which would read as a newer turn than the ask.
  //
  // The verdict decided "nothing was dispatched" from a read taken after the CI wait;
  // this brief is written seconds later, behind the check-run writes and the hold
  // markers' take-down, and a parallel validation can have dispatched a run — and
  // claimed the turn — in between. The shared handover judgment is asked on a read
  // taken here, with the ask as this validation's own identity; a verdict that started
  // somebody carries no such clause to judge, and one that names no ask has no identity
  // to judge against.
  // Dispatched ahead of the brief, which has to say whether the queue is coming, and after
  // the check runs and hold take-down the queue reads.
  const queueNotStarted = queued && !dispatchMergeQueue(repo, baseRef, Number(values.number));
  const brief = queued
    ? queueNotStarted
      ? "CI did not pass on a queued head, and the merge queue could not be started."
      : "CI did not pass on a queued head. The merge queue decides what happens next."
    : outcome.handOver === undefined
      ? outcome.summary
      : failureBrief(
          outcome.handOver,
          // `nodeClosed: false`: this brief is the record of what the verdict concluded, not
          // a handover whose words a closure replaces. A pull request closed while CI ran
          // still needs its failure written down, and the judgment's closure rule would
          // report the closure as "a newer turn" instead of the reason CI failed.
          threadStandingOn({ repo, number: values.number ?? "", nodeClosed: false }),
          Number.isInteger(askId) && askId > 0 ? { newest: askId, ask: askId } : {},
        );

  // The machinery's hold, given back when this verdict starts nobody. Only while the hold is
  // still the newest turn event: a run that has claimed the turn since is the thread's next
  // word, and an ending written over it would be a new word about a node it is working.
  let parkRecord: string | undefined;
  // Not on a queued head: the merge queue says what happens next, and the record would call
  // the turn a person's.
  if (outcome.next === undefined && !queued && !(waitsElsewhere && !stillTheHead)) {
    const view = restandThreadStanding({ repo, number: values.number ?? "" });
    const { standing } = view;
    // A stale request is closed here by name, or every later push would report it again.
    const answers = stale !== undefined && request === stale && standing.readable && standing.openClaim === undefined ? asked?.ask : undefined;
    const holding =
      standing.readable && standing.machineryHold !== undefined && standing.newestTurnEvent?.id === standing.machineryHold;
    if (holding || answers !== undefined) {
      const released = commentFromViewWithId(view, holdReleasedRecord(answers));
      if (!released.ok) log(`could not give the turn back after the hold: ${released.stderr || released.stdout}`);
      // Named like a lifted park's record: on green the labels move to a person, and
      // `create_pr(reviewer: "")` leaves no request that would move them otherwise (#821).
      parkRecord = released.id ?? undefined;
    } else if (conclusion !== "") {
      // With no conclusion the park is `expire-checks-wait.ts`'s to hand back.
      parkRecord = liftChecksPark(view, askId);
    }
  }

  // Posted whenever CI did not pass: the failing-run URL and the problem list are
  // what whoever acts next needs, whether that is the run this verdict dispatches or
  // the person its mention reaches.
  //
  // Read from the verdict, not re-derived from `checks`. It used to be
  // `checks.every((c) => c.conclusion === "success")`, which is `true` for the
  // empty list a base branch with no required checks produces -- so a failing
  // run posted no comment and the engineer was dispatched with no brief.
  //
  // A tree carrying conflict markers says its own thing instead. The brief would
  // report the markers as the conclusion (`Multiline implicit key`, a compile error
  // inside a half-merged file) and name an agent to fix work that is not what is
  // missing, which is the confusion the marker comment exists to end. The verdict,
  // the check runs and the dispatch are untouched — only which comment is posted.
  //
  // The marker notice is built from a scan taken at the START of the run, and the head
  // can move during the CI wait (#1042): a person resolving the markers and pushing is
  // exactly the change that makes the old file list a lie. So the head is read again
  // here, and where it moved nothing is posted — the new head's own validation is the
  // one that can say whether IT is waiting.
  if (conflictMarkers.length > 0) {
    if (scannedHeadIsStillTheHead(repo, values.number ?? "", headSha)) {
      reportConflictMarkers(
        repo,
        values.number ?? "",
        headSha,
        conflictMarkers,
        outcome.verdict !== "passed" ? runUrl : "",
        outcome.verdict !== "passed" ? runLabel : "",
      );
    }
  } else if (outcome.verdict !== "passed") {
    // The person this verdict leaves the turn to, told in the brief itself. Nothing was
    // dispatched and a person is the only one who can move it, so a brief that mentions
    // nobody is a stall nobody sees. Only where the brief still says what the verdict
    // decided: a changed sentence means the thread moved and a run holds the turn (#1041).
    // A mention posts a comment and starts nothing, so it cannot feed the loop that keeps
    // red out of the label write (`handsToPerson`).
    let owner = "";
    if (owedToPerson(outcome, decisionInput.request) && brief === outcome.summary) {
      try {
        owner = resolveNotify(repo, Number(values.number));
      } catch (error) {
        log(`WARN could not resolve who to notify, so the brief is posted without a mention: ${(error as Error).message}`);
      }
    }
    // Both lists: a verdict carries one of them, and whichever it is, the paths are what
    // its reader acts on.
    reportFailure(
      repo,
      values.number ?? "",
      headSha,
      // The sentence for an unjudged run links it itself; the brief's own lines would
      // call it a failing run and say re-running it is not the way.
      nothingJudged ? "" : runUrl,
      brief,
      [...machineryProblems, ...deliverableProblems],
      runLabel,
      owner,
    );
  } else if (request !== undefined && request === stale && outcome.next === undefined) {
    // Green, and the request it would have answered was for an older commit: without a
    // comment nothing on the thread says why the agent it named did not start.
    let owner = "";
    try {
      owner = resolveNotify(repo, Number(values.number));
    } catch (error) {
      log(`WARN could not resolve who to notify: ${(error as Error).message}`);
    }
    reportFailure(repo, values.number ?? "", headSha, "", outcome.summary, [], "", owner);
  }

  // The last thing this run does with the ask it was started for (#822).
  //
  // An ask is a person's command comment, and this validation was the only thing that
  // would ever have turned it into a run: the dispatch step below is gated on
  // `next_agent`, and nothing else listens for that comment. Where the verdict
  // dispatches nobody, the comment is therefore left on the thread as a request
  // nobody is answering — the residue the reporter of #822 found on a pull request
  // where a `/reviewer` and an `/engineer` arrived fifteen seconds apart, the newer
  // one having taken the turn.
  //
  // After the brief, not before: what CI concluded is the record whoever reads the
  // pull request next needs, and a take-down notice above it would bury it. Red,
  // no-conclusion, deliverable-invalid and deliverable-unchecked all reach here; a green
  // verdict that dispatches nobody is the same residue with a nicer verdict. The unchecked
  // one is #1185's: the run that could not judge the tree used to die before any of this,
  // leaving the command above exactly as it found it.
  //
  // Only a person's ask, and only the narrow reading that can delete: the take-down
  // checks the author and the body itself, and keeps anything claimed or answered in
  // the meantime. An agent-asked validation names a machinery comment as its ask, and
  // does not get here at all.
  //
  // For the auto-merge job's the comment is kept and only answered: the job can still refuse
  // the pull request (behind its base, say), and nothing here knows that yet.
  if (outcome.next === undefined && isTrue(values["asked-by-person"]) && Number.isInteger(askId) && askId > 0) {
    const closing = autoMerge ? ({ kind: "auto-merge" } as const) : ({ kind: "never-run", reason: outcome.summary } as const);
    closeAsk({ repo, number: values.number ?? "", askId, closing, log });
  }

  if (queueNotStarted) leaveUnstartedQueueToPerson(repo, values.number ?? "");

  writeStepOutput({
    next_agent: outcome.next === undefined ? "" : addresseeName(outcome.next.agent),
    // How the thread carries the request this verdict hands the turn to (#1230). The
    // dispatch step passes both on, and `dispatchRunner` verifies THAT request at the
    // moment it starts the run: a comment by id (#283/#285 — unchanged), or the pull
    // request's own body, whose `/<agent>` line has no comment to name it and used to
    // reach the dispatcher as an empty ask and be skipped in silence.
    next_claim_kind: outcome.next?.claim.kind ?? "",
    next_claim_id: outcome.next?.claim.kind === "comment" ? String(outcome.next.claim.id) : "",
    conclusion,
    // The run this wait was on, so the expiry that follows a no-conclusion verdict can
    // read that run AT ITS OWN MOMENT and say what it is doing — the one fact this
    // comment's read is too old to carry (#1158). Empty when no run was found.
    ci_run: runId > 0 ? String(runId) : "",
    // Whether the verdict this run judged the work `passed`, passed to the dispatch as
    // `--verdict-passed`. The answers-request check reads it when the thread's last
    // event is the dispatched agent's own `returned` verdict: green confirms it (#282 —
    // the same reviewer, the same head, again), red refutes it (the "done" the opener
    // left on its own push was wrong about the work). The thread cannot carry
    // this — a verdict comment does not name the commit it judged — so the caller that
    // judged it supplies it.
    verdict_passed: contextsPassed(outcome.verdict),
    // Whether this verdict leaves the pull request in a person's hands with nobody to
    // start (#821): green, no agent named, and a thread whose ball is free or parked.
    // The workflow reads it to move the turn labels, so a pull request opened with
    // `reviewer: ""` stops looking unattended the moment CI says it is ready. It is a
    // step output rather than something the label step re-derives, because the hold is
    // read here and re-reading it after the dispatch step could see a thread this
    // validation just changed.
    hand_to_person:
      !autoMerge &&
      !queued &&
      (handsToPerson(outcome, decisionInput.request) ||
        ((parkRecord !== undefined || adoptUnstartedWhy !== "") && contextsPassed(outcome.verdict))),
    park_record: parkRecord ?? "",
    // Whether the `auto-merge` job takes this pull request: marked, and green.
    auto_merge: autoMerge,
    summary: outcome.summary,
    // Whether the deliverable check could be performed at all (#1185). The workflow reads
    // it to keep the no-conclusion hand-back away: `conclusion` is empty for this verdict
    // too, and that step's sentence — the checks this wait was for never concluded — is
    // about a run that never finished rather than a check that was never asked for.
    cannot_check: cannotCheck !== "" || unfinished !== "",
    parked: false,
  });

  // Red only now, with everything above written: a run that ends green while the head
  // carries no required check is how #1987 hid a rate limit. The outputs and comments are
  // already out, so the failure costs the steps gated on a green step, not the record.
  // Those steps are what would have started somebody, so the turn goes to a person.
  if (mirrorRefusal) throw new ValidationFailed("the required check could not be written", mirrorRefusal);
}

if (import.meta.main) main();
