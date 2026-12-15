#!/usr/bin/env bun
/**
 * update-atomaton.ts — take a newer template release onto this tree.
 *
 * This is the other face of the machinery the notice serves. The notice (see
 * `notify-new-release.ts`) computes a plan and renders it read-only; this script
 * runs the same plan for real, on the checkout the workflow ran it in:
 *
 *     a pull request a person closed on the branch? → stop: the version is declined
 *     plan → overwrite the machinery only → branch → commit → read the remote head
 *        → absent:          push → stack the definitions on a branch of their own
 *        → the same tree:   stand down (the other run for this release got there)
 *        → a different one: stand down, and say why in the thread that asked
 *        → pull request against the default branch → wait for the checks, merge
 *
 * ## Two halves, two branches
 *
 * What a release ships is two things with opposite owners. The machinery — the
 * runtime and the workflows — is the release's, and an upgrade replaces it (a
 * reverted fix is the intent); the definitions — the config, the agent definitions,
 * the delegates, the skills, the prompt template — are the project's own, and
 * replacing them loses words no release ever wrote (`docs/runtime/update-boundary.md`,
 * #1431). So this run writes the machinery onto the update branch and nothing else,
 * and merges the definitions three ways onto a branch stacked on that one
 * (`lib/stacked-update.ts`). The second half is where a conflict can be, so it is
 * where a resolver can be started.
 *
 * The update branch therefore reaches the default branch as "the release's machinery,
 * this project's definitions" — an intermediate state by construction, which is why a
 * parent with a stacked pull request standing does not merge itself (the judgement is
 * #1436's) and why the parent's own check may be red until the child lands (#1437).
 *
 * ## Why the push reads the branch's remote head first
 *
 * One release can be noticed twice: the release workflow applies it inline, and the
 * notice for a new release dispatches the same update for the same tag. Both runs
 * compute the same plan from the same base, so both commit the same TREE under
 * different commits — and the push below is a `--force`, which for the second run
 * means replacing the first's commit for no change at all, and replacing whatever a
 * resolver has committed onto that branch with it. So the remote head is read before
 * the push. A tree identical to this run's own is the same plan already applied: the
 * run stands down without pushing and carries on to the pull request, whose checks
 * and merge still apply. A tree that differs is content this run did not produce:
 * the branch is not this run's to rewrite, and nothing upstream is touched. The run
 * says so where a person will see it — the thread that asked, or the notice when
 * nobody did — because this is the one stop that leaves no pull request behind, and
 * a WARN in an Actions log is not something the next person reads (#1202).
 *
 * Finishing that branch is a person's job, and the comment says what it amounts to.
 * It used to say "delete the branch and run the update again", which stopped being a
 * retry once a close without a merge became the way a version is declined (#1227):
 * deleting the branch of an open pull request closes it, and the next run reads that
 * close as the decision rather than as a failure to start.
 *
 * Nothing here decides policy. The release's machinery is written over this tree
 * (`lib/update-apply.ts`) and its definitions are merged beside it
 * (`lib/stacked-update.ts`); the one question the run asks before either is the
 * plan's: what differs between this tree and the release it came from
 * (`domain/machinery/update-plan.ts`). A machinery path that differs is replaced and
 * named — the follow-up issue hands it back — and a definition that differs is
 * merged, which is a second branch rather than a stop.
 *
 * What is a failure is being unable to run at all — no token, no manifest, no
 * readable release — which exits red with the reason.
 *
 * ## Why the token, and why it is not the workflow's own
 *
 * The branch this pushes must run the repository's checks, and a push made with
 * the workflow's own `GITHUB_TOKEN` deliberately triggers none. The merge those
 * checks gate would then be merging unverified content. So the workflow that runs
 * this carries `ATOMATON_UPDATE_TOKEN`, a personal access token with `repo` and
 * `workflow` scope, the second because the release ships workflows and GitHub
 * refuses a push that updates one without it. A run without the token fails
 * loudly and does nothing — a person who pressed the button is standing there, and
 * silence is not an answer.
 *
 * ## Why the update has a pull request at all, and why the token does the writing
 *
 * A pull request is where the overwrite becomes readable before it lands: the diff
 * is the whole of what changed, the checks refuse broken content, and a person can
 * read it before it merges. The pull request is opened, and when the plan is clean
 * merged, as the update token -- an identity that starts runs.
 * A pull request opened with the workflow's own token fires no `pull_request_target`
 * event, so nothing would hand it to the validator and its required check would
 * never start; a merge made with it fires no `push`, so `deploy.on_merge` would
 * never run. The token is what makes this the same shape as a person pressing the
 * buttons: checks run on the pull request, and the merge's push starts the deploy.
 *
 * ## The one release whose pull request nothing hands over
 *
 * `pull_request_target` runs the workflow file the BASE branch holds, so the release
 * that ADDS `atomaton-pr-entry.yml` is applied by a default branch that does not have
 * it yet -- and the same pull request removes `atomaton-check.yml`'s `pull_request`
 * trigger, which is the other half of what used to start the check. A `pull_request`
 * run reads its workflow file from the pull request's own merge commit, so from that
 * commit's point of view neither trigger exists and no run is created either way.
 *
 * The check the ruleset requires would then never register, and the wait below would
 * time out with the pull request standing and `apply-to-self` green. So in that one
 * window this script starts the validation itself, which is the dispatch `release.yml`
 * makes for its own pull request. The condition is the absence of the entry workflow
 * on the default branch rather than a version number: once that file is there, it
 * hands every update pull request over, and a second start would validate one commit
 * twice.
 *
 * The plan being clean is the plan's claim; the checks are what makes it true.
 * The script waits for the required check to exist and pass before merging, and
 * a red change stays unmerged.
 *
 * Usage:
 *   update-atomaton.ts --repo OWNER/REPO [--source N] [--tag vX.Y.Z]
 */
import { parseArgs } from "node:util";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { gh, ghRead, ghAs } from "../../adapters/github/gh.ts";
import { updateTokenFromEnv, type UpdateToken } from "../../adapters/github/update-token.ts";
import { executeMerge, type MergeExecution } from "../../adapters/github/merge-execution.ts";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { commentBodies } from "../../adapters/github/thread.ts";
import { LLM_CONTEXT_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { machineryPath } from "../../adapters/runner/machinery.ts";
import { readConfigText, getUpdateConflictAgent } from "../../adapters/runner/config.ts";
import { leftoversOf, planUpdate, restrictPlan, type UpdatePlan } from "../../domain/machinery/update-plan.ts";
import {
  checksVerdict,
  updateMergeVerdict,
  type ChecksVerdict,
  type ReleaseConfig,
} from "../../domain/machinery/final-verdict.ts";
import { CONFIG_FILE } from "../../domain/machinery/machinery-layout.ts";
import { isOverwrittenByUpdate } from "../../domain/machinery/machinery-code.ts";
import { defineScript } from "./lib/script-ref.ts";
import { prOnHead } from "./lib/open-pull-request.ts";
import { reportDeclinedUpdate } from "./lib/declined-update.ts";
import { dispatchPrValidation, dispatchUpdateConflictAgent } from "../../adapters/actions/dispatch-targets.ts";
import { PR_ENTRY_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { definitionsBranchFor, updateBranchFor } from "./lib/update-branch.ts";
import {
  MACHINERY_COMMIT_EMAIL,
  MACHINERY_COMMIT_NAME,
  conflictDirective,
  mergeChangesNothing,
  mergeForUpdate,
  planStackedBranch,
  stackedCommitMessage,
  stackedTitle,
  type ExistingChild,
  type StackedMerge,
} from "./lib/stacked-update.ts";
import { findOpenNotice, NOTICE_MARKER } from "./lib/notice-issue.ts";
import { applyPlan, insideTree } from "./lib/update-apply.ts";
import { waitForRequiredCheck } from "./lib/wait-for-required-check.ts";
import {
  UPSTREAM_REPOSITORY,
  latestReleaseTag,
  readLocalManifest,
  readTreeFiles,
  releaseFiles,
  treePaths,
} from "./lib/release-files.ts";

export interface UpdateAtomatonArgs {
  /** `owner/name` of the repository being updated — the adopted tree's own. */
  repo: string;
  /**
   * The thread to answer in: the issue a `!upgrade` came from, or the notice. As
   * the workflow passes it, an empty string means nobody asked — which is what
   * starting from the Actions tab looks like.
   */
  source?: number | string;
  /** A specific release to take, instead of the newest one upstream has. */
  tag?: string;
}

export const ref = defineScript<UpdateAtomatonArgs>(import.meta.url);

/**
 * Who the machinery says this commit is from.
 *
 * A plain `atomaton[bot]` identity, not a person's: a tree that later wants to
 * audit what the machinery touched finds it by author, and the machinery must not
 * borrow whoever happened to be running the workflow. The identity lives in
 * `lib/stacked-update.ts` because the stacked branch's validation reads it too: a
 * first commit that is not the machinery's is a record nobody may trust (#1435).
 */
const COMMIT_NAME = MACHINERY_COMMIT_NAME;
const COMMIT_EMAIL = MACHINERY_COMMIT_EMAIL;

/**
 * The branch every update lands on, named for the release it takes.
 *
 * Defined in `lib/update-branch.ts` because the notice reads the same name: a head
 * branch written twice is one that drifts once, and the drift is silent.
 */
export { updateBranchFor };

/** The pull request's title. */
export function updateTitle(tag: string): string {
  return `Take Atomaton ${tag} onto this tree`;
}

/** Everything the pull request's body is rendered from. */
export interface UpdateReport {
  readonly plan: UpdatePlan;
  /** Paths the overwrite wrote, as `applyPlan` measured them. */
  readonly overwritten: readonly string[];
  /** Paths it removed: what only the release the tree came from shipped. */
  readonly removed: readonly string[];
  /** Paths the target no longer ships — reported, never acted on. */
  readonly leftovers: readonly string[];
  /** Which CI the final judgement rests on. See `domain/machinery/final-verdict.ts`. */
  readonly checks: ChecksVerdict;
  /** What the definitions half of this update came to. */
  readonly definitions: StackedOutcome;
}

/**
 * What became of the definitions the release brings.
 *
 * Five states rather than a boolean, because a reader of the body has to be able to
 * tell "nothing to merge" from "already merged" from "merged here, with two files a
 * resolver is now working on" — and because "could not" is a state that must never
 * read as success.
 */
export type StackedOutcome =
  /** The release's definitions and this tree's are the same: nothing to merge. */
  | { readonly kind: "none" }
  /** A stacked branch already sits on this update branch's head. */
  | { readonly kind: "current"; readonly branch: string; readonly pullRequestOpen: boolean }
  /** One sits on an older head with a pull request standing: left alone. */
  | { readonly kind: "stand-down"; readonly branch: string }
  /** Built here, pushed, and opened as a pull request. */
  | {
      readonly kind: "built";
      readonly branch: string;
      readonly pr: number;
      readonly conflicts: readonly string[];
      /** The agent started to resolve them, or "" when nobody was. */
      readonly resolver: string;
      readonly written: number;
      readonly removed: number;
    }
  /** The merge could not be made: the body says why and how far it got. */
  | { readonly kind: "failed"; readonly why: string; readonly left: StackedFailure };

/**
 * How far a definitions merge got before it stopped.
 *
 * The body's one sentence has to be true for a reader who is about to act: "nothing was
 * pushed" and "the branch is on the origin with no pull request" are different next
 * steps, and the second is reachable after a merge that wrote and pushed fine and then
 * failed at the pull request — the state a person resumes by opening one rather than by
 * running the update again.
 */
export type StackedFailure =
  /** Nothing reached the tree, the branch or the origin. */
  | { readonly kind: "nothing" }
  /** The branch holds the merge here — written, and possibly not yet committed — and was not pushed. */
  | { readonly kind: "local"; readonly branch: string }
  /** The branch is on the origin, with no pull request opened on it. */
  | { readonly kind: "pushed"; readonly branch: string };

/** How many of a list a report renders before it counts the rest. */
const MAX_LISTED = 15;

/**
 * The body of the pull request the run opens.
 *
 * The body describes a complete overwrite, because that is what happened — the apply
 * has no stop of its own any more. Two lists it carries are what a reviewer cannot
 * otherwise see: the paths the release no longer ships (reported, never deleted on a
 * guess), and the paths this repository had written itself, which the overwrite
 * replaced. The second list is the reason the pull request does not merge itself: the
 * follow-up issue names those paths with the old content's sources, and the restoring
 * commits land on this branch.
 *
 * It also says which CI the verdict on this pull request rests on, because that is not a
 * fact a reader of the checks on the page can recover: they are planned from the default
 * branch's `checks`, so the list that ran is the one the tree is leaving behind. See
 * `domain/machinery/final-verdict.ts`.
 */
export function updateBody(report: UpdateReport): string {
  const { plan } = report;
  const differences = plan.localDifferences.length;
  const lines: string[] = [
    "<!-- atomaton:update -->",
    differences === 0
      ? `Taking ${plan.target} onto this tree overwrote the machinery — the runtime, the workflows and the ` +
          `release ledger — with the release's own files. Nothing of this repository's stood in the way on ` +
          "any of them, and the definitions are not touched on this branch."
      : `Taking ${plan.target} onto this tree overwrote ${differences} machinery path(s) this repository had ` +
          `written itself — the tree differs from ${plan.base}, the release it came from, on each of them, ` +
          "and the release's copy stands there now. The definitions are not touched on this branch.",
    "",
    "## The plan",
    "",
    "| | |",
    "| --- | --- |",
    `| Machinery files written from the release | ${report.overwritten.length} |`,
    `| Machinery files removed (the release no longer ships them) | ${report.removed.length} |`,
    "",
  ];

  if (report.leftovers.length > 0) {
    lines.push(
      "## Files upstream no longer ships",
      "",
      "Reported only — the manifest cannot tell these from files the adopter wrote,",
      "so nothing here deletes them on a guess:",
      "",
      ...report.leftovers.slice(0, MAX_LISTED).map((path) => `- \`${path}\``),
      ...(report.leftovers.length > MAX_LISTED ? [`- …and ${report.leftovers.length - MAX_LISTED} more`] : []),
      "",
    );
  }

  if (differences > 0) {
    lines.push(
      "## Machinery paths this overwrite replaced",
      "",
      "Each of these held something this repository had written, and holds the release's copy now. The " +
        "restoring commits go on this branch: the machinery opens one follow-up issue once the first-stage " +
        "check on this pull request is green, naming every path with the old content's own source, and this " +
        "pull request does not merge itself while that work is outstanding.",
      "",
      ...plan.localDifferences.slice(0, MAX_LISTED).map((entry) => `- \`${entry.path}\` (upstream ${entry.upstream})`),
      ...(differences > MAX_LISTED ? [`- …and ${differences - MAX_LISTED} more`] : []),
      "",
    );
  }

  lines.push(...definitionsSection(plan.target, report.definitions));

  lines.push(
    "## What happens next",
    "",
    differences > 0
      ? "The repository's checks run on this pull request. When the first-stage check passes, the machinery " +
          "opens the follow-up issue that names the paths above; the restoring commits land here, and the " +
          "merge is left to the ordinary review that follows them."
      : report.definitions.kind === "failed"
        ? "The repository's checks run on this pull request, and it does not merge itself: the definitions " +
            "this release brings could not be merged here, so merging would drop them."
        : stackedStanding(report.definitions)
          ? "The repository's checks run on this pull request, and the definitions are on the pull request " +
              "stacked above it: this one merges after that one has, so the default branch never holds the new " +
              "machinery with definitions nobody has merged yet."
          : report.checks.headDecides
          ? "The repository's checks run on this pull request; when they pass, the update merges it and closes " +
              "the notice."
          : "The repository's checks run on this pull request, and the machinery does not merge it on their " +
              "result: this one is a person's to read and merge.",
    "",
    "## What the verdict rests on",
    "",
    report.checks.basis,
  );
  return `${lines.join("\n").trimEnd()}\n`;
}

/** Whether a stacked pull request carries this update's definitions. */
function stackedStanding(outcome: StackedOutcome): boolean {
  return outcome.kind === "current" || outcome.kind === "stand-down";
}

/**
 * The body's section on the definitions half.
 *
 * Every state says what a reader cannot see on the page: that the definitions are not
 * on this branch at all. "Nothing to merge" and "merged, on the pull request above"
 * are different facts and only one of them means nobody has to do anything.
 */
function definitionsSection(target: string, outcome: StackedOutcome): string[] {
  const heading = "## The definitions";
  switch (outcome.kind) {
    case "none":
      return [
        heading,
        "",
        `This tree's definitions are already the ones ${target} ships — the config, the agent definitions, ` +
          "the delegated agents, the skills and the prompt template are kept here, and no second pull request " +
          "was needed.",
        "",
      ];
    case "current":
      return [
        heading,
        "",
        `This release's definitions are already merged on \`${outcome.branch}\`, on top of this branch's ` +
          "head, so this run wrote nothing there, pushed nothing and opened nothing.",
        "",
        outcome.pullRequestOpen
          ? "The pull request on that branch stands, and it is where the definitions finish."
          : `No pull request stands on \`${outcome.branch}\`: open one against this branch to finish them.`,
        "",
      ];
    case "stand-down":
      return [
        heading,
        "",
        `The definitions were merged on \`${outcome.branch}\` by an earlier run, and that branch sits on ` +
          "an older head of this one with a pull request standing on it. The machinery does not force a " +
          "branch a check or a resolver has read, so it was left exactly as it is — that pull request is " +
          "the definitions' to finish.",
        "",
      ];
    case "built":
      return [
        heading,
        "",
        `The definitions — the config, the agent definitions, the delegated agents, the skills and the prompt ` +
          `template — are merged three ways on \`${outcome.branch}\`, opened as #${outcome.pr} against this ` +
          `branch: ${outcome.written} path(s) written, ${outcome.removed} removed, ` +
          (outcome.conflicts.length > 0
            ? `${outcome.conflicts.length} left for a resolver.`
            : "none conflicting."),
        "",
        ...(outcome.conflicts.length > 0
          ? [
              "These were written with git's markers rather than with one side winning silently, " +
                (outcome.resolver === ""
                  ? "and no agent is named to resolve them (`agents.on_update_conflict` is unset), so they " +
                    "stand for a person:"
                  : `and \`${outcome.resolver}\` was started on that pull request to resolve them:`),
              "",
              ...outcome.conflicts.slice(0, MAX_LISTED).map((path) => `- \`${path}\``),
              ...(outcome.conflicts.length > MAX_LISTED
                ? [`- …and ${outcome.conflicts.length - MAX_LISTED} more`]
                : []),
              "",
            ]
          : []),
      ];
    case "failed":
      return [
        heading,
        "",
        `The definitions could not be merged here: ${outcome.why}`,
        "",
        ...failedLeft(outcome.left),
      ];
  }
}

/**
 * What the definitions half left behind, in the words a person acts on.
 *
 * One sentence per state, because the next step differs: nothing to undo, a local
 * branch to push, or a pushed branch a pull request can be opened on without running
 * the update again. The one thing none of them may say is "nothing happened".
 */
function failedLeft(left: StackedFailure): string[] {
  switch (left.kind) {
    case "nothing":
      return [
        "Nothing was written, pushed or opened for them, so this branch carries the release's machinery and " +
          "this tree's definitions — a state for a person to finish, not one to merge.",
      ];
    case "local":
      return [
        `The merge is in this checkout on \`${left.branch}\` and was not pushed: nothing upstream changed, and ` +
          "running the update again rebuilds the branch. This branch carries the release's machinery and this " +
          "tree's definitions until it is.",
      ];
    case "pushed":
      return [
        `The merge is pushed to \`${left.branch}\`, and no pull request was opened on it. Opening one against ` +
          "this branch is what finishes the definitions — there is nothing to redo. Until it merges, this " +
          "branch carries the release's machinery and this tree's definitions.",
      ];
  }
}

/**
 * The comment a settled update leaves, when it was asked for from a thread.
 *
 * Three states, and the one that is not `merging` is not automatically "it can merge":
 * a pull request whose overwrite replaced paths this repository had written is waiting
 * for the commits that restore them, and telling a person it merges once the checks pass
 * is the one piece of advice that would undo the follow-up. The state is read from the
 * plan rather than passed in, because the plan is the same fact the pull request's body
 * is rendered from and a second parameter could carry the other answer.
 *
 * The last line is `checks.basis` in every state: this comment is the run's verdict, and
 * which CI that verdict rests on is not something the reader of the checks on the page
 * can see. `domain/machinery/final-verdict.ts` is why it is not always the head's.
 */
export function doneComment(
  plan: UpdatePlan,
  prNumber: number,
  merging: boolean,
  checks: ChecksVerdict,
  definitions: StackedOutcome = { kind: "none" },
): string {
  const replaced = plan.localDifferences.length;
  return withLLMContext(
    "exclude",
    [
      `Taking ${plan.target} onto ${plan.base} is applied on #${prNumber}.`,
      merging
        ? "The repository's checks passed there, and the merge is made; the merge's push starts the deploy."
        : replaced > 0
          ? `It replaced ${replaced} path(s) this repository had written, so it does not merge itself yet: one ` +
            `follow-up issue names each of them with where its old content still is, the commits that restore ` +
            `them go on #${prNumber}, and the merge follows those commits.`
          : definitions.kind === "failed"
            ? definitions.left.kind === "pushed"
              ? `The definitions are already merged on \`${definitions.left.branch}\`, which has no pull ` +
                "request on it yet: this one does not merge itself until that one exists and has landed."
              : "The definitions this release brings could not be merged here, so it does not merge itself: " +
                "merging would put the new machinery on the base branch and drop them."
            : stackedStanding(definitions)
              ? `Its definitions are on the pull request stacked above it, so this one merges once that one has — ` +
                `#${prNumber} carries the release's machinery and this tree's definitions until then.`
              : checks.headDecides
              ? "The repository's checks run on it; once they pass, it can merge."
              : "The repository's checks run on it, and the machinery does not merge it on what they say — a " +
                "person reads this one and merges it.",
      "",
      checks.basis,
    ].join("\n"),
  );
}

/**
 * What a person does about a branch this run would not rewrite, in one sentence.
 *
 * Shared by the comment and the WARN, so the two cannot give two answers.
 *
 * The delete is where the two cases part, and #1227's decision is why they are asked
 * apart. A close without a merge is now the declaration that a version is declined
 * (`lib/declined-update.ts`), so with a pull request standing on the branch, deleting
 * that branch closes it — and the branch is never created again for that version. With
 * nothing standing on the branch there is no close to read, and the delete is the clean
 * slate it always was.
 */
function nextStepOnBranch(target: string, branch: string, openPr: number): string {
  if (openPr > 0) {
    return (
      `This one is a person's to finish on the branch: review what is on it, resolve what a resolver left, and ` +
      `merge #${openPr} once it reads right — the update stands down here for as long as the tree differs from ` +
      `its plan, so it will not do that for you. Deleting \`${branch}\` is not a reset: it closes #${openPr}, and ` +
      `a close without a merge is how the next run reads "${target} was declined" — the branch is not created ` +
      `again and ${target} is not applied here.`
    );
  }
  return (
    `This one is a person's to finish: review what is on the branch, and merge it from a pull request of its own ` +
    `if none stands. Deleting \`${branch}\` and running the update again is a fresh start while nothing has been ` +
    `opened on the branch — once a pull request has been, that delete closes it, and the next run reads the close ` +
    `as ${target} being declined.`
  );
}

/**
 * The comment an update leaves when it stands down at a branch this run did not write.
 *
 * The reason and the next step in one place. Nothing else in this run reaches anybody
 * on that path — no push, no pull request, no merge — so a WARN in the log is all the
 * record there would be, and the person watching the update is not reading the log.
 */
export function branchDisagreementComment(target: string, branch: string, openPr: number): string {
  return withLLMContext(
    "exclude",
    [
      `Taking ${target} stopped before anything was pushed: \`${branch}\` already holds a tree this run did not produce.`,
      "",
      "That is a resolver's commit on the branch, or an application from a different base. Either way the branch " +
        "is not this run's to rewrite, so nothing was pushed, no pull request was touched and nothing upstream changed.",
      "",
      nextStepOnBranch(target, branch, openPr),
    ].join("\n"),
  );
}

/**
 * Put a stood-down update where a person will read it.
 *
 * In priority order, because the two are not the same audience: the thread that asked
 * (`--source`) is where somebody is watching THIS update, and the open notice is the
 * standing broadcast for every release — a second copy of the same news there is noise
 * on the thread that belongs to all of them.
 *
 * The comment is posted once per (target, branch), not once per run (#1223): the notice
 * re-dispatches this update hourly for as long as the branch stands, and the identical
 * report on top of the first one is noise a person reads every hour until they delete
 * the branch. `alreadyReported` below reads the thread before the write.
 *
 * Neither is an Actions button or a scheduled run, which has no thread at all. Then the
 * WARN the caller has already logged is the whole of what this run can say, and nothing
 * is posted.
 */
function reportBranchDisagreement(
  repo: string,
  target: string,
  branch: string,
  openPr: number,
  source: number,
): void {
  const said = branchDisagreementComment(target, branch, openPr);
  const thread = source > 0 ? source : findOpenNotice(repo);
  if (thread === null || thread <= 0) return;
  if (alreadyReported(repo, thread, said)) {
    log(`${branch}: this stand-down is already reported on #${thread}; nothing more was posted`);
    return;
  }
  const told = commentOnDetailed(repo, thread, said);
  if (!told.ok) log(`WARN could not report the stand-down in #${thread}: ${told.stderr.trim()}`);
}

/**
 * Post `said` on `thread`, unless the identical comment is already there.
 *
 * `alreadyReported` below is the guard, and it is the same one a stand-down uses: the
 * body is built from facts a re-dispatch keeps, so an exact match is the same report
 * arriving twice rather than a second piece of news.
 */
function reportOnce(repo: string, thread: number, said: string): void {
  if (alreadyReported(repo, thread, said)) {
    log(`#${thread} already carries this report; nothing more was posted`);
    return;
  }
  const told = commentOnDetailed(repo, thread, said);
  if (!told.ok) log(`WARN could not answer in #${thread}: ${told.stderr.trim()}`);
}

/**
 * Whether the identical comment is already on the thread.
 *
 * The body is built from `target` and `branch` alone, so the same stand-down produces
 * the same words, and an exact match against the thread's comments is the same report —
 * including one an earlier run posted before this check existed.
 *
 * A read that fails answers "no", and the comment is posted anyway: the report reaching
 * a person is worth more than the dedupe is, and the read the next hour's run makes
 * still dedupes what this one posts.
 */
function alreadyReported(repo: string, number: number, said: string): boolean {
  try {
    return commentBodies(repo, number).some((body) => body === said);
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    log(`WARN could not read #${number} to check whether the stand-down was already reported: ${why}`);
    return false;
  }
}

function log(message: string): void {
  console.error(`[update] ${message}`);
}

/** One `git` invocation in the checkout this run is in. */
function git(args: string[]): { code: number; stdout: string; stderr: string } {
  const run = Bun.spawnSync({ cmd: ["git", ...args], stdout: "pipe", stderr: "pipe" });
  return {
    code: run.exitCode ?? 1,
    stdout: run.stdout?.toString("utf8") ?? "",
    stderr: run.stderr?.toString("utf8") ?? "",
  };
}

/** The commit `HEAD` names, or "" when it cannot be read. */
function headCommit(): string {
  const head = git(["rev-parse", "HEAD"]);
  return head.code === 0 ? head.stdout.trim() : "";
}

/** `git` failing is a red run with the command that failed, not a stack trace. */
function gitOrFail(args: string[], what: string): { stdout: string } | { fail: string } {
  const result = git(args);
  if (result.code !== 0) {
    return { fail: `could not ${what}: ${result.stderr.trim() || `git exited ${result.code}`}` };
  }
  return { stdout: result.stdout };
}

/**
 * The argv that pushes `branch`, with the update token as the only credential
 * when the remote is a GitHub https one.
 *
 * Why the two `-c` resets: `actions/checkout` leaves `persist-credentials` on by
 * default, which writes `http.https://github.com/.extraheader` into the
 * repository's config. Git sends a configured `Authorization` header *instead of*
 * the userinfo in the URL, so the push would authenticate as the run's own token
 * — and `apply-to-self` runs with `contents: read`, so that push is a 403. An
 * empty `http.extraheader` value resets the header list to empty, and both the
 * unscoped and the URL-scoped forms are cleared because either one can be set.
 *
 * A remote that is not GitHub https (a test's file remote, an SSH remote the
 * checkout already carries) keeps the checkout's own credentials: no `-c`, no
 * rewrite, the URL exactly as the origin carries it.
 *
 * That branch is also why the parameter is `UpdateToken` rather than `string`. A push is
 * one of the four things the update lane does standing in for a person, and a push made
 * as the workflow's own token starts no `push` event at all — so the deploy the merge
 * chains to would never run. This URL and `ghAs`'s child environment are the only two
 * places that credential exists as text.
 */
export function pushArgs(url: string, token: UpdateToken, branch: string, force = true): string[] {
  const github = /^https:\/\/github\.com\/(.+?)(?:\.git)?$/.exec(url);
  if (!github) return ["push", ...(force ? ["--force"] : []), url, `HEAD:refs/heads/${branch}`];
  return [
    "-c", "http.extraheader=",
    "-c", "http.https://github.com/.extraheader=",
    "push", ...(force ? ["--force"] : []), `https://x-access-token:${token}@github.com/${github[1]}`, `HEAD:refs/heads/${branch}`,
  ];
}

/**
 * Push `branch`, with the update token if the remote is this script's to
 * credential.
 *
 * A `https://github.com/` remote gets the token as its only credential (see
 * `pushArgs`). Anything else (a test's file remote, an SSH remote the checkout
 * already carries) is pushed as-is, on the checkout's own credentials.
 *
 * `force` is off for the stacked branch and on for the update branch. The update
 * branch is this run's own plan from a base it computed alone — two runs for one
 * release produce the same tree, and the stand-down above already refused the case
 * where it does not. The stacked branch may carry a resolver's commit, and a forced
 * push would take it out from under the check that read it, so it is not forced
 * (`lib/stacked-update.ts`).
 */
function pushBranch(branch: string, token: UpdateToken, force = true): { ok: true } | { fail: string } {
  const origin = gitOrFail(["remote", "get-url", "origin"], "read the origin remote");
  if ("fail" in origin) return origin;
  const pushed = gitOrFail(pushArgs(origin.stdout.trim(), token, branch, force), `push ${branch}`);
  return "fail" in pushed ? pushed : { ok: true };
}

/**
 * The tree the remote `branch` carries, or `null` when the remote does not have it.
 *
 * `FETCH_HEAD` is the answer rather than a remote-tracking ref: this is the only read
 * of the branch and it should leave nothing behind. Tags are not followed for the
 * same reason — the commit's tree is all that is asked.
 *
 * A fetch that fails because the ref is not there is the ordinary first push. Any
 * other failure is a red run: this is about to replace whatever that ref points at,
 * and a ref it could not read is not one it may overwrite. `git` words the missing
 * ref as "couldn't find remote ref", whatever the branch is called.
 */
function remoteBranchTree(
  branch: string,
): { tree: string | null; head: string | null } | { fail: string } {
  const fetched = git(["fetch", "--quiet", "--no-tags", "origin", `refs/heads/${branch}`]);
  if (fetched.code !== 0) {
    if (/find remote ref/i.test(fetched.stderr)) return { tree: null, head: null };
    return { fail: `could not read ${branch} from origin: ${fetched.stderr.trim() || `git exited ${fetched.code}`}` };
  }
  const tree = gitOrFail(["rev-parse", "FETCH_HEAD^{tree}"], "read the fetched branch's tree");
  if ("fail" in tree) return tree;
  // The commit as well as its tree: the stacked branch is cut from the head this BRANCH
  // has, which for a run that stood down on an identical tree is the other run's commit
  // rather than this one's. Cutting from this run's would put the stacked branch on a
  // commit the branch does not hold, and every re-run would rebuild it.
  const head = gitOrFail(["rev-parse", "FETCH_HEAD^{commit}"], "read the fetched branch's head");
  return "fail" in head ? head : { tree: tree.stdout.trim(), head: head.stdout.trim() };
}

/** The repository's default branch, as the pull request's base. */
function defaultBranch(repo: string): string | null {
  const result = ghRead("api", `repos/${repo}`, "--jq", ".default_branch");
  if (result.code !== 0) {
    log(`WARN could not read ${repo}'s default branch: ${result.stderr.trim() || `gh exited ${result.code}`}`);
    return null;
  }
  const branch = result.stdout.trim();
  return branch === "" ? null : branch;
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      source: { type: "string" },
      tag: { type: "string" },
    },
  });

  const repo = (values.repo ?? process.env.GITHUB_REPOSITORY ?? "").trim();
  if (!repo) {
    console.error("usage: update-atomaton.ts --repo OWNER/REPO [--source N] [--tag vX.Y.Z]");
    process.exit(2);
  }
  const source = values.source !== undefined && values.source !== "" ? Number(values.source) : 0;

  const token = updateTokenFromEnv();
  if (token === null) {
    console.error(
      "::error::ATOMATON_UPDATE_TOKEN is not set. The update pushes a branch and asks for a merge, " +
        "which this workflow's own token may not do: a push from it would run none of the checks the " +
        "merge is meant to gate. Set the repository secret ATOMATON_UPDATE_TOKEN to a classic PAT " +
        "with repo and workflow scope, or a fine-grained token with Contents and Pull requests read " +
        "and write and Workflows write — the release ships workflows, and a push that updates one is " +
        "refused without it. Then run this again. Nothing has been changed.",
    );
    process.exit(1);
  }

  const local = readLocalManifest();
  if (!("manifest" in local)) {
    console.error(`::error::${local.why}. An update cannot be applied to a tree that cannot say what it is on.`);
    process.exit(1);
  }

  const targetTag = (values.tag ?? "").trim() || latestReleaseTag();
  if (targetTag === null) {
    console.error(
      `::error::could not read ${UPSTREAM_REPOSITORY}'s latest release, so there is nothing to take. ` +
        "A failed read is not an answer of 'up to date'.",
    );
    process.exit(1);
  }

  if (targetTag === local.manifest.version) {
    log(`${local.manifest.version} is the release this tree is on; nothing to take`);
    if (source > 0) {
      const said = commentOnDetailed(repo, source,
        withLLMContext("exclude", `This tree is already on ${targetTag}, which is the release asked for. Nothing to do.`));
      if (!said.ok) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);
    }
    return;
  }

  // The run is about to write to the checkout and push a branch. A dirty tree
  // would mix a person's or another run's work into the update's commit — refuse
  // before anything is written, not after.
  const status = gitOrFail(["status", "--porcelain"], "read the working tree's status");
  if ("fail" in status) {
    console.error(`::error::${status.fail}. The update applies to a checkout, and this run is not standing in one it can trust.`);
    process.exit(1);
  }
  if (status.stdout.trim() !== "") {
    console.error(
      "::error::the working tree is not clean. The update writes whole files and pushes a branch; " +
        "uncommitted work would be mixed into its commit. Run it from a clean checkout.",
    );
    process.exit(1);
  }

  // The three sides, read before anything is decided. A release that cannot be
  // read is a red run with the reason — never a guess about what it held.
  const baseRelease = releaseFiles(local.manifest.version);
  if ("why" in baseRelease) {
    console.error(`::error::this tree's own release (${local.manifest.version}) could not be read: ${baseRelease.why}`);
    process.exit(1);
  }
  const targetRelease = releaseFiles(targetTag);
  if ("why" in targetRelease) {
    console.error(`::error::the target release (${targetTag}) could not be read: ${targetRelease.why}`);
    process.exit(1);
  }

  // Which CI the final judgement will rest on, read from the two releases rather than
  // from this tree: the `checks` GitHub planned this pull request's jobs from are the
  // DEFAULT branch's — the ones the release this tree is on declared — and the overwrite
  // is about to write the target's. See `domain/machinery/final-verdict.ts`.
  const checks = checksVerdict(
    configOf(baseRelease.files.files, local.manifest.version),
    configOf(targetRelease.files.files, targetTag),
  );

  const paths = new Set([...baseRelease.files.files.keys(), ...targetRelease.files.files.keys()]);
  const tree = readTreeFiles(paths);
  // Two answers from the same three sides. `plan` is the machinery's — what this
  // branch writes, and what it replaced; `definitions` is the definitions' — a
  // three-way merge that goes on a branch stacked on this one (#1431). Neither sees
  // the other's paths: `isOverwrittenByUpdate` and `isDefinitionPath` partition what a
  // release ships, and the ledger is machinery by the exception 葉1 named.
  const plan = restrictPlan(
    planUpdate(local.manifest.version, targetTag, baseRelease.files.files, targetRelease.files.files, tree),
    isOverwrittenByUpdate,
  );
  const definitions = mergeForUpdate(baseRelease.files.files, tree, targetRelease.files.files);
  // No proposal AND no local difference AND nothing to merge: with a difference the
  // overwrite has something to say even where it would write the same bytes, and a
  // definition the release moved has a branch of its own to land on.
  if (
    plan.take.length + plan.add.length + plan.delete.length + plan.merge.length === 0 &&
    plan.localDifferences.length === 0 &&
    mergeChangesNothing(definitions)
  ) {
    log(`${targetTag} changes nothing here; nothing to apply`);
    if (source > 0) {
      const said = commentOnDetailed(repo, source,
        withLLMContext("exclude", `${targetTag} differs from ${local.manifest.version} by name only: applying it would change nothing on this tree.`));
      if (!said.ok) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);
    }
    return;
  }

  // A pull request a person closed without merging is a decision about THIS version:
  // no second pull request is opened and no update is started for it. Reopening the pull
  // request is the way back, and needs no state of its own: an open one on the branch is
  // what the ordinary path below resumes on.
  const branch = updateBranchFor(targetTag);
  const standDownDeclined = (closed: number): void => {
    log(
      `pull request #${closed} on ${branch} was closed without being merged, so ${targetTag} is declined: ` +
        "no pull request is opened for it and no update is started",
    );
    reportDeclinedUpdate(repo, { tag: targetTag, branch, pr: closed, source });
  };

  // Asked here, before the plan is written into the tree, so a declined version does not
  // rewrite the branch the person just closed the pull request of.
  const onHead = prOnHead(repo, branch, token);
  if (onHead.kind === "closed") {
    standDownDeclined(onHead.number);
    return;
  }

  const leftovers = leftoversOf(targetRelease.files.manifest, treePaths());
  const notice = findOpenNotice(repo);
  // The machinery, and only the machinery. Handing `applyPlan` the whole release would
  // write the definitions over this tree's own — which is the thing the stacked branch
  // exists to avoid — so both sides of the apply are the overwrite class: the plan that
  // decided what to write and the map of what there is to write.
  const applied = applyPlan(
    machineryPath("."),
    plan,
    new Map([...targetRelease.files.files].filter(([path]) => isOverwrittenByUpdate(path))),
  );
  if ("why" in applied) {
    console.error(`::error::the plan could not be applied: ${applied.why}. The tree is left as it was before this run.`);
    process.exit(1);
  }
  const { overwritten, removed, localDifferences } = applied.result;
  log(
    `applied: ${overwritten.length} overwritten, ${removed.length} removed` +
      // Said here rather than acted on: the apply replaces them, the pull request's body
      // names them, and the follow-up issue hands them back once the first-stage check
      // is green. Nothing in this run decides what to do about them.
      (localDifferences.length > 0
        ? `, ${localDifferences.length} of them replacing content this repository had written`
        : ""),
  );

  const branched = gitOrFail(["switch", "-C", branch], `create the branch ${branch}`);
  if ("fail" in branched) {
    console.error(`::error::${branched.fail}. The tree holds the applied plan but nothing has been committed.`);
    process.exit(1);
  }
  const staged = gitOrFail(["add", "-A"], "stage the applied plan");
  if ("fail" in staged) {
    console.error(`::error::${staged.fail}. The tree holds the applied plan but nothing has been committed.`);
    process.exit(1);
  }
  const committed = gitOrFail(
    ["-c", `user.name=${COMMIT_NAME}`, "-c", `user.email=${COMMIT_EMAIL}`, "commit",
      "-m", updateTitle(targetTag), "-m",
      [
        `The delivery tree, overwritten by the update machinery from ${plan.base}: ` +
          `${overwritten.length} path(s) written, ${removed.length} removed. The definitions this release ` +
          `brings are not overwritten here: they are merged on the pull request stacked on this one.`,
        "",
        // The two trailers the first-stage check reads back: which release this tree
        // became, and which one it came from. They are one paragraph of their own, so
        // git reads them as trailers, and the pair is what picks an overwrite commit
        // out of a branch's history — with `Atomaton-From` naming the release whose
        // asset the local differences are recomputed against.
        `Atomaton-Overwrite: ${targetTag}`,
        `Atomaton-From: ${plan.base}`,
      ].join("\n"),
    ],
    "commit the applied plan",
  );
  if ("fail" in committed) {
    console.error(`::error::${committed.fail}. The tree holds the applied plan but nothing has been committed.`);
    process.exit(1);
  }

  // The push is a `--force`, which is right for a branch nobody else has filled and
  // destructive for one somebody has. Two runs for one release are the ordinary case
  // (the release applies it inline and the notice dispatches the same update), so the
  // remote head is read before it is written: the same tree means this plan is already
  // there under an earlier run's commit, and a different one means the branch carries
  // content this run did not produce.
  const remote = remoteBranchTree(branch);
  if ("fail" in remote) {
    console.error(`::error::${remote.fail}. Nothing was pushed; the commit exists locally as ${branch}.`);
    process.exit(1);
  }
  /** The commit the update branch holds once this block is done — the stacked branch's base. */
  let updateHead = "";
  if (remote.tree === null) {
    const pushed = pushBranch(branch, token);
    if ("fail" in pushed) {
      console.error(`::error::${pushed.fail}. The commit exists locally as ${branch}; nothing has been opened upstream.`);
      process.exit(1);
    }
    updateHead = headCommit();
    if (updateHead === "") {
      console.error(`::error::could not read the commit just pushed to ${branch}; nothing has been opened upstream.`);
      process.exit(1);
    }
  } else {
    const local = gitOrFail(["rev-parse", "HEAD^{tree}"], "read the tree this run committed");
    if ("fail" in local) {
      console.error(`::error::${local.fail}. Nothing was pushed; the commit exists locally as ${branch}.`);
      process.exit(1);
    }
    if (local.stdout.trim() === remote.tree) {
      // The same plan from the same base produces the same tree under a different
      // commit, so the second run for a release sees exactly this. Its own commit is
      // not worth replacing the first one's: the pull request, its checks and its
      // merge are the work, and they already describe this tree.
      log(`${branch} already carries this plan's tree; standing down instead of pushing a second commit for it`);
      // The head is the OTHER run's commit, which is the one the branch — and so the
      // definitions stacked on it — has to be based on.
      updateHead = remote.head ?? "";
    } else {
      // A resolver's committed work, or an application from a different base. The
      // branch is not this run's to rewrite — and rewriting the pull request's body
      // from this run's plan would describe a tree the branch does not hold.
      //
      // Read AGAIN, for the reason the edit-or-open decision below is read again: that
      // answer is from before the tree was applied, committed and pushed, and the other
      // run for this release can have opened this branch's pull request in that window.
      // What a person is told about deleting the branch depends on whether one stands
      // there now — with one, the delete closes it and ends the version (#1227).
      const standing = prOnHead(repo, branch, token);
      const openPr = standing.kind === "open" ? standing.number : 0;
      log(
        `WARN ${branch} holds a tree this run did not produce, so nothing was pushed and no pull request was ` +
          `touched; nothing upstream changed. ${nextStepOnBranch(targetTag, branch, openPr)}`,
      );
      reportBranchDisagreement(repo, targetTag, branch, openPr, source);
      return;
    }
  }

  // The definitions' half, and it comes before this branch's pull request because that
  // pull request's body names it: whether there is a second pull request, what it is
  // called, and which files a resolver is working on. It needs the update branch on the
  // origin — a stacked branch is cut from it — and nothing else this run has not done.
  const stacked =
    updateHead === ""
      ? ({ kind: "failed", why: `could not say which commit \`${branch}\` holds`, left: { kind: "nothing" } } as const)
      : stackDefinitions({
          repo,
          token,
          tag: targetTag,
          parentBranch: branch,
          parentHead: updateHead,
          mergeBase: plan.base,
          merged: definitions,
          source,
        });

  const base = defaultBranch(repo);
  if (base === null) {
    console.error(`::error::could not read ${repo}'s default branch, so no pull request can be opened against it.`);
    process.exit(1);
  }

  const report: UpdateReport = { plan, overwritten, removed, leftovers, checks, definitions: stacked };
  // Asked AGAIN here, and not carried down from the top: that answer was from before the
  // tree was applied, committed and pushed, and two runs for one release is this script's
  // ordinary case (see the push above) -- the other one can have opened this branch's
  // pull request in that window, and a person can have closed it, so the reuse would be a
  // second `pr create` refused as a duplicate, or an edit of a pull request that was just
  // declined. The edit-or-open decision is about now.
  const atUse = prOnHead(repo, branch, token);
  if (atUse.kind === "closed") {
    standDownDeclined(atUse.number);
    return;
  }
  const existing = atUse.kind === "open" ? atUse.number : 0;
  let prNumber: number;
  if (existing > 0) {
    // Ambient on purpose: this rewrites the title and body of a pull request that
    // already exists, and the identity making that change starts nothing either way. The
    // token matters for the read above, the create below and the merge later.
    const edited = gh("pr", "edit", String(existing), "--repo", repo, "--title", updateTitle(targetTag), "--body", updateBody(report));
    if (edited.code !== 0) {
      console.error(`::error::could not update the pull request #${existing}: ${edited.stderr.trim() || `gh exited ${edited.code}`}`);
      process.exit(1);
    }
    prNumber = existing;
    log(`updated pull request #${existing}`);
    // An existing pull request was opened under the token on a previous run, so
    // its check is already running or done; a fresh push to the branch (this
    // run's) fires the `synchronize` event `atomaton-pr-entry.yml` listens for,
    // which hands the pull request to validation and starts the check again.
    // The exception is the release that adds that workflow: see the dispatch
    // below, which covers this branch too.
  } else {
    // Opened as the update token, not as this workflow's own: GitHub holds the
    // `pull_request_target` run of a pull request the workflow's token opened, and
    // that run is what hands the pull request to validation -- a person's pull
    // request is what the token is standing in for. The token is an identity that
    // starts runs, the same fact the push above already relies on.
    const created = ghAs(
      token,
      "pr", "create", "--repo", repo, "--base", base, "--head", branch,
      "--title", updateTitle(targetTag), "--body", updateBody(report),
    );
    if (created.code !== 0) {
      console.error(`::error::could not open the pull request: ${created.stderr.trim() || `gh exited ${created.code}`}`);
      process.exit(1);
    }
    const number = /\/pull\/(\d+)/.exec(created.stdout.trim())?.[1];
    if (number === undefined) {
      console.error(
        `::error::the pull request was opened (${created.stdout.trim()}) but its number could not be read, ` +
          "so the merge request and the notices cannot reference it.",
      );
      process.exit(1);
    }
    prNumber = Number(number);
    log(`opened pull request #${prNumber}`);
  }

  // The one window where no event can start this pull request's check: the release that
  // adds `atomaton-pr-entry.yml`. Asked here, and again after the definitions' merge below,
  // because that merge moves this pull request's head exactly as a push does.
  startValidationIfNoEntryWould(repo, prNumber, branch);

  // The merge is this run's, and only for an update the overwrite lost nothing on and
  // whose green covers the checks this tree will have. A tree whose paths were replaced
  // has restoring commits still to land on this branch — the follow-up issue is opened by
  // the first-stage check, and an agent or a person writes them here — so merging now
  // would put the release on the base branch with this repository's own words still
  // missing. And a green planned from a `checks` list this release drops is a verdict on
  // a tree nobody is merging. Both are `domain/machinery/final-verdict.ts`'s answer, and
  // neither is a failure of the run: the pull request stands, and a person merges it.
  //
  // Everything the verdict decides is read from the PLAN and the two releases, so it is
  // the same answer whether this run is the one that applied the overwrite or a later one
  // re-dispatched onto the same branch.
  //
  // One input is not the verdict's: the definitions, which are on a branch stacked on
  // this one until they land here. This branch holds the release's machinery and nothing
  // else in that state, so merging it into the default branch would put new machinery
  // there with definitions nobody has merged. The order is the other way round (#1436):
  // their pull request merges into this branch first, and only then is this one judged.
  const decision = updateMergeVerdict({ localDifferences: localDifferences.length, checks });
  const definitionsMerge = landDefinitions({ repo, token, parentBranch: branch, stacked });
  // The merge moved this branch's head, so the check this pull request is judged on has to
  // be written again — the app's own push starts it, except in the window below.
  if (definitionsMerge.merged) startValidationIfNoEntryWould(repo, prNumber, branch);
  let merging = false;
  if (!definitionsMerge.landed) {
    log(`#${prNumber} stands unmerged: ${definitionsMerge.why}`);
  } else if (!decision.merge) {
    log(`#${prNumber} stands unmerged: ${decision.why}`);
  } else {
    // Not `--auto`. Auto-merge is a repository setting, and depending on it made
    // every clean update on a repository that had not flipped the setting stop
    // at a WARN with its pull request standing. The wait it stood in for is one
    // this script can make itself: the pull request was opened as the update
    // token, so its `pull_request_target` event is real, and the check is coming.
    // The only wait that matters is for it to EXIST -- the entry workflow starts
    // validation, validation starts the check workflow, and that one plans its
    // jobs first, so a merge fired while the visible checks are green races the
    // dispatch and loses.
    // The measured failure was a merge the base branch policy refused in
    // exactly that state, every check on screen green. The wait is
    // `lib/wait-for-required-check.ts`, the function `release.yml`'s merge calls
    // through its CLI.
    const wait = waitForRequiredCheck(repo, prNumber);
    if (!wait.found) {
      log(
        `WARN the required check never registered on #${prNumber} in fifteen minutes — the pull request stands, ` +
          "and merges when a person or a run asks again.",
      );
    } else if (
      gh("pr", "checks", String(prNumber), "--repo", repo, "--watch", "--fail-fast", "--interval", "10").code !== 0
    ) {
      // A red change is not merged, and the pull request stands with the checks
      // that said so.
      log(`WARN the checks on #${prNumber} did not pass — the pull request stands with them.`);
    } else {
      // Merged as the update token, like the opening above: a merge made with
      // the workflow's own token fires no `push`, and `deploy.on_merge` is what
      // a push starts. The token's merge IS the push, so the repository's
      // ordinary deploy chain runs with no bridge at all -- the same shape as a
      // person pressing merge.
      //
      // Through `executeMerge`, like every other merge in this repository: the same
      // gate an agent merge is held to, asked as the machinery. `governed_paths` is a
      // rule about AGENT merges and this path is exempt by design (the `merge`
      // paragraph in `.github/atomaton/config.yaml` says so); that exemption is the
      // actor argument now, instead of being the reason this call was written here.
      // What bounds it is the pull request rather than a path list: the machinery
      // merges only one it opened itself, and this run opened this one above.
      let execution: MergeExecution | null = null;
      try {
        execution = executeMerge({
          repo,
          number: prNumber,
          actor: "machinery",
          token,
          throwOnFailure: (message) => {
            throw new Error(message);
          },
        });
      } catch (error) {
        // A read that fails hard is not a merge. The pull request stands, exactly as
        // it did when this was a bare `gh` call that exited non-zero.
        log(`WARN the merge on #${prNumber} could not be judged: ${(error as Error).message}`);
      }
      merging = execution?.stage === "merged";
      if (execution !== null && !merging) log(`WARN the merge on #${prNumber} was refused: ${execution.detail}`);
    }
  }
  // Past the poll above: the merge was made, or one of the WARN
  // paths left the pull request standing. Either way the notice closes only on
  // a merge that happened, and the thread that asked hears where things stand.
  const said = doneComment(plan, prNumber, merging, checks, stacked);
  if (merging && notice !== null && notice !== 0) {
    const closed = gh("issue", "close", String(notice), "--repo", repo, "--comment",
      `${NOTICE_MARKER}\n${LLM_CONTEXT_TAG.write("exclude")}\n${said}`);
    if (closed.code !== 0) log(`WARN could not close the notice #${notice}: ${closed.stderr.trim()}`);
  }
  // A pull request standing on a replaced path is the one verdict a person has to act
  // on, and the notice is that person's thread: in `issue` mode the notice re-dispatches
  // this update hourly, and when the update was asked for from the notice itself
  // (`!upgrade` on it) the thread below is the same one and would have been skipped.
  // Posted once per tree, because the hourly re-dispatch is the same news; the restoring
  // commits move the PR's head and change the count, so a second report is a real one.
  //
  // A stacked pull request is the same kind of news for the same reader: the update landed
  // and the definitions' half has not, and in `issue` mode the notice asks again every hour
  // until somebody reads it.
  if (!merging && (plan.localDifferences.length > 0 || !definitionsMerge.landed) && notice !== null && notice !== 0) {
    reportOnce(repo, notice, said);
  }
  if (source > 0 && source !== notice) {
    const told = commentOnDetailed(repo, source, said);
    if (!told.ok) log(`WARN could not answer in #${source}: ${told.stderr.trim()}`);
  }
  log(`update to ${targetTag} is on #${prNumber}${merging ? ", merged after the repository's checks passed" : ""}`);
}

/**
 * The definitions' pull request: merged into the update branch before this one moves.
 *
 * The pair reaches the default branch in one order and it is this one (#1436). This run
 * put the release's machinery on the update branch and this project's definitions on a
 * branch stacked above it, so "the definitions are in" is what makes the update branch the
 * tree a release produces — and only then is that branch judged against the default
 * branch, on the whole aggregate.
 *
 * ## It decides nothing
 *
 * The merge is `executeMerge`'s, asked as the machinery, and the machinery merges only a
 * head `atomaton-check` has passed (`decideMergeReadiness`) and only a pull request it
 * opened itself (`machineryMayMerge`). That is the whole of what a conflicted merge needs:
 * the markers are on the branch, the check on it is red while they stand, and a resolver's
 * commit is what turns it green and brings the pair back to this same call. So there is
 * deliberately no branch here for "it conflicted" — one path, and the check decides. It is
 * also why this needs to know nothing about the trailer the conflict list rides on: that
 * is the check's input (#1435), not the merge's.
 *
 * ## Why it cannot fail the run
 *
 * The same reason the definitions' half cannot (`stackDefinitions`): the machinery is
 * already pushed and the update's own pull request is open, so a merge that does not
 * happen is a state someone reads, not a red run. What it must never do is report a merge
 * it did not make.
 */
function landDefinitions(request: {
  readonly repo: string;
  readonly token: UpdateToken;
  readonly parentBranch: string;
  readonly stacked: StackedOutcome;
}): { readonly landed: boolean; readonly merged: boolean; readonly why: string } {
  const { repo, token, parentBranch, stacked } = request;
  if (stacked.kind === "none") return { landed: true, merged: false, why: "" };
  if (stacked.kind === "failed") {
    return { landed: false, merged: false, why: `the definitions could not be merged (${stacked.why})` };
  }
  if (stacked.kind === "stand-down") {
    return {
      landed: false,
      merged: false,
      why:
        `the definitions' pull request on \`${stacked.branch}\` sits on an older head of ${parentBranch}, and a ` +
        "branch a check or a resolver has read is not forced, so it is still to merge",
    };
  }
  let number = 0;
  if (stacked.kind === "built") {
    number = stacked.pr;
  } else {
    // `current` says the branch sits on this head, not that a pull request stands on it: a
    // person can have closed it without merging, and then nothing carries the definitions.
    const standing = prOnHead(repo, stacked.branch, token);
    if (standing.kind === "open") number = standing.number;
  }
  if (number === 0) {
    return {
      landed: false,
      merged: false,
      why:
        `no pull request stands on \`${stacked.branch}\`, so the definitions are on it and on nothing that ` +
        `reaches ${parentBranch}`,
    };
  }
  // The same wait the update's own pull request gets, and for the same reason: the context
  // is written by the validator as its last act, so on a pull request opened moments ago
  // every visible check can be green while the deciding one is not in the rollup yet.
  // Without it the first run after a clean merge stands with "nothing has validated this",
  // and the pair only finishes on the next dispatch — which is a run nobody asked for.
  const wait = waitForRequiredCheck(repo, number);
  if (!wait.found) {
    return {
      landed: false,
      merged: false,
      why:
        `the definitions' pull request #${number} carried no ${CHECK_JOB_NAME} check after ${wait.polls} ` +
        "reads, so nothing has judged it yet — it merges when a run reads it again",
    };
  }
  try {
    const execution = executeMerge({
      repo,
      number,
      actor: "machinery",
      token,
      throwOnFailure: (message) => {
        throw new Error(message);
      },
    });
    if (execution.stage === "merged") {
      log(`merged the definitions' pull request #${number} into ${parentBranch}`);
      return { landed: true, merged: true, why: "" };
    }
    return {
      landed: false,
      merged: false,
      why: `the definitions' pull request #${number} did not merge — ${execution.detail}`,
    };
  } catch (error) {
    return {
      landed: false,
      merged: false,
      why: `the definitions' pull request #${number} could not be judged — ${(error as Error).message}`,
    };
  }
}

/**
 * The definitions half: merge them, and put the merge on a branch stacked on this one.
 *
 * Nothing here can stop the update. The machinery is already pushed by the time this
 * runs, and a pull request against the default branch is what this run owes whoever
 * asked; so a merge that cannot be made is a state the body reports (`failed`) rather
 * than a red run that leaves the release untaken. What it never does is report a merge
 * it did not make.
 *
 * The branch is cut from `HEAD` — the commit this run just made — rather than from
 * `origin/<parentBranch>`: they are the same commit by construction (the push above
 * sent it), and the local sha is one read that cannot be a stale tracking ref.
 */
function stackDefinitions(request: {
  readonly repo: string;
  readonly token: UpdateToken;
  readonly tag: string;
  readonly parentBranch: string;
  /** The commit the update branch holds: the base every stacked branch is cut from. */
  readonly parentHead: string;
  readonly mergeBase: string;
  readonly merged: StackedMerge;
  readonly source: number;
}): StackedOutcome {
  const { merged, tag, parentBranch, parentHead } = request;
  if (mergeChangesNothing(merged)) {
    log(`the definitions ${tag} ships are the ones this tree holds: nothing to merge and nothing to stack`);
    return { kind: "none" };
  }

  // Every path this merge would write or remove, checked BEFORE the branch is cut: the
  // release's manifest is where they come from, and a path that resolves outside the
  // checkout is a refusal that costs nothing rather than a write nobody meant. The same
  // check `applyPlan` makes — `isDefinitionPath` says which side of the update a path
  // belongs to, not where it lands (`insideTree`).
  const landing = new Map<string, string>();
  for (const path of [...merged.files.keys(), ...merged.removed]) {
    const destination = insideTree(machineryPath("."), path);
    if (destination === null) {
      return { kind: "failed", why: `\`${path}\` resolves outside the tree`, left: { kind: "nothing" } };
    }
    landing.set(path, destination);
  }

  const existing = existingChildren(request, parentHead);
  if ("fail" in existing) return { kind: "failed", why: existing.fail, left: { kind: "nothing" } };
  const plan = planStackedBranch(existing.children, parentHead);
  const branch = definitionsBranchFor(tag, plan.ordinal);
  if (plan.kind === "current") {
    log(`${branch} already carries these definitions on top of ${parentHead.slice(0, 7)}; nothing was written`);
    return { kind: "current", branch, pullRequestOpen: plan.pullRequestOpen };
  }
  if (plan.kind === "stand-down") {
    log(
      `WARN ${branch} was built on an older head of ${parentBranch} and a pull request stands on it: ` +
        "left as it is rather than rewritten",
    );
    return { kind: "stand-down", branch };
  }

  const switched = gitOrFail(["switch", "-C", branch, parentHead], `create the branch ${branch}`);
  if ("fail" in switched) return { kind: "failed", why: switched.fail, left: { kind: "nothing" } };
  // Past this point the working tree is the branch, so a stop leaves something behind and
  // the body says which: a partially written tree is not "nothing happened" either.
  const written = writeDefinitions(merged, landing);
  if ("fail" in written) {
    return { kind: "failed", why: written.fail, left: { kind: "local", branch } };
  }

  const staged = gitOrFail(["add", "-A"], "stage the merged definitions");
  if ("fail" in staged) return { kind: "failed", why: staged.fail, left: { kind: "local", branch } };
  // A merge that decided the tree already holds the answer leaves nothing staged. The
  // commit is made anyway, and it has to be: GitHub refuses a pull request whose base and
  // head are the same commit, and the head has to be a commit that carries the trailers
  // the check on it reads. An empty commit is that head.
  const empty = git(["status", "--porcelain"]).stdout.trim() === "";
  const committed = gitOrFail(
    [
      "-c", `user.name=${COMMIT_NAME}`, "-c", `user.email=${COMMIT_EMAIL}`,
      "commit", ...(empty ? ["--allow-empty"] : []),
      "-m", stackedCommitMessage({ target: tag, mergeBase: request.mergeBase, merged }),
    ],
    "commit the merged definitions",
  );
  if ("fail" in committed) return { kind: "failed", why: committed.fail, left: { kind: "local", branch } };

  // Not forced: what is on this branch may be a resolver's work, and a forced push would
  // take a commit out from under the check that read it. Pinned by the "the push argv"
  // cases in `update-atomaton.test.ts`, which assert both answers.
  const pushed = pushBranch(branch, request.token, false);
  if ("fail" in pushed) return { kind: "failed", why: pushed.fail, left: { kind: "local", branch } };

  const opened = openStackedPullRequest(request, branch);
  if ("fail" in opened) return { kind: "failed", why: opened.fail, left: { kind: "pushed", branch } };
  const resolver =
    merged.conflicts.length > 0 ? startResolver(request, opened.pr, merged.conflicts) : "";

  return {
    kind: "built",
    branch,
    pr: opened.pr,
    conflicts: merged.conflicts,
    resolver,
    written: merged.files.size,
    removed: merged.removed.length,
  };
}

/**
 * Write the merged definitions into this checkout, which is the stacked branch.
 *
 * `landing` is every path this merge touches, resolved and checked against the tree
 * before the branch was cut (`insideTree`). Nothing is resolved again here: a write that
 * re-derives its destination is the second place the answer can differ from the one that
 * was checked.
 */
function writeDefinitions(
  merged: StackedMerge,
  landing: ReadonlyMap<string, string>,
): { ok: true } | { fail: string } {
  const at = (path: string): string => {
    const destination = landing.get(path);
    if (destination === undefined) throw new Error(`\`${path}\` was not among the paths checked before writing`);
    return destination;
  };
  try {
    for (const path of [...merged.files.keys()].sort()) {
      const destination = at(path);
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, merged.files.get(path) ?? "");
    }
    for (const path of merged.removed) rmSync(at(path), { force: true });
  } catch (error) {
    return { fail: `could not write the merged definitions: ${(error as Error).message}` };
  }
  return { ok: true };
}

/** Open the stacked pull request, as the update token — the identity that starts runs. */
function openStackedPullRequest(
  request: { repo: string; token: UpdateToken; tag: string; parentBranch: string; mergeBase: string; merged: StackedMerge },
  branch: string,
): { pr: number } | { fail: string } {
  const created = ghAs(
    request.token,
    "pr", "create", "--repo", request.repo, "--base", request.parentBranch, "--head", branch,
    "--title", stackedTitle(request.tag), "--body", stackedBody(request, branch),
  );
  if (created.code !== 0) {
    return { fail: `could not open the stacked pull request: ${created.stderr.trim() || `gh exited ${created.code}`}` };
  }
  const number = /\/pull\/(\d+)/.exec(created.stdout.trim())?.[1];
  if (number === undefined) {
    return { fail: `the stacked pull request was opened (${created.stdout.trim()}) but its number could not be read` };
  }
  return { pr: Number(number) };
}

/** The stacked pull request's body: what was merged, and what is left for whom. */
function stackedBody(
  request: { tag: string; parentBranch: string; mergeBase: string; merged: StackedMerge },
  branch: string,
): string {
  const { merged } = request;
  const lines: string[] = [
    "<!-- atomaton:update-definitions -->",
    `The definitions ${request.tag} ships, merged three ways against ${request.mergeBase} — the release this ` +
      `tree was on — with this tree's own copy of each. \`${request.parentBranch}\` carries the release's ` +
      "machinery and nothing else, so nothing here was replaced: the config, the agent definitions, the " +
      "delegated agents, the skills, the prompt template and the README are this project's words.",
    "",
    "| | |",
    "| --- | --- |",
    `| Definition files written | ${merged.files.size} |`,
    `| Definition files removed (the release no longer ships them) | ${merged.removed.length} |`,
    `| Left conflicting | ${merged.conflicts.length} |`,
    "",
    `The first commit of \`${branch}\` — the one whose parent is the head of \`${request.parentBranch}\` — ` +
      "carries `Atomaton-Merge-Base` and one `Atomaton-Conflicts` line per conflicted file, or " +
      "`Atomaton-Conflicts: none`. The check on this pull request reads that commit rather than this body: " +
      "a body can be edited away, and a commit below the head cannot.",
    "",
  ];

  if (merged.conflicts.length > 0) {
    // Deliberately not "an agent was started": this body is written before the dispatch,
    // and a body that announced one would be a claim about a call this run has not made
    // yet. The dispatch's own comment is the request; this is the list of what it covers.
    lines.push(
      "## What has to be resolved",
      "",
      "These were written with git's markers — the tree's own words above `=======`, the release's below — " +
        "rather than with one side winning silently. This pull request does not merge with them in it:",
      "",
      ...merged.conflicts.slice(0, MAX_LISTED).map((path) => `- \`${path}\``),
      ...(merged.conflicts.length > MAX_LISTED
        ? [`- …and ${merged.conflicts.length - MAX_LISTED} more`]
        : []),
      "",
    );
  }

  lines.push(
    "## What happens next",
    "",
    `The machinery merges this pull request into \`${request.parentBranch}\` once \`atomaton-check\` ` +
      "passes on its head. That check is the whole of what this merge is judged on: a ruleset covers the " +
      "default branch only, so nothing requires it of this base, and the machinery reads it from the head " +
      `rather than hearing it from a rule. \`${request.parentBranch}\` then merges into the default branch as ` +
      "one change — the pair is judged together, so the default branch never holds the new machinery with " +
      "definitions nobody has merged yet.",
  );
  return `${lines.join("\n").trimEnd()}\n`;
}

/** The branches an earlier run of this update already stacked, newest last. */
function existingChildren(
  request: { repo: string; token: UpdateToken; tag: string },
  parentHead: string,
): { children: ExistingChild[] } | { fail: string } {
  const first = definitionsBranchFor(request.tag, 1);
  const listed = git(["ls-remote", "--heads", "origin", `refs/heads/${first}*`]);
  if (listed.code !== 0) {
    return { fail: `could not read the stacked branches on origin: ${listed.stderr.trim() || `git exited ${listed.code}`}` };
  }
  const children: ExistingChild[] = [];
  for (const line of listed.stdout.split("\n")) {
    const ref = line.trim().split(/\s+/)[1];
    if (ref === undefined) continue;
    const name = ref.replace(/^refs\/heads\//, "");
    const ordinal = stackedOrdinal(name, request.tag);
    if (ordinal === null) continue;
    const stackedOn = stackedOnOf(name, parentHead);
    if ("fail" in stackedOn) return stackedOn;
    const standing = prOnHead(request.repo, name, request.token);
    children.push({ ordinal, stackedOn: stackedOn.sha, pullRequestOpen: standing.kind === "open" });
  }
  return { children };
}

/** Which ordinal `name` is for `tag`, or null when it is not a stacked branch of this update. */
function stackedOrdinal(name: string, tag: string): number | null {
  const first = definitionsBranchFor(tag, 1);
  if (name === first) return 1;
  if (!name.startsWith(`${first}-`)) return null;
  const ordinal = Number(name.slice(first.length + 1));
  return Number.isInteger(ordinal) && ordinal > 1 ? ordinal : null;
}

/**
 * The head an existing stacked branch's own first commit sits on.
 *
 * The commit's parent, read rather than stored: `git rev-list --reverse
 * <parentHead>..<branch>` lists the branch's own commits oldest first, so the first line
 * is the commit the machinery made, and its parent is the head it was made on. A branch
 * with no commit of its own there answers null, which is not "current" — a stacked branch
 * that carries nothing is a broken one, and this run rebuilds rather than trusting it.
 */
function stackedOnOf(branch: string, parentHead: string): { sha: string | null } | { fail: string } {
  const fetched = git(["fetch", "--quiet", "--no-tags", "origin", `refs/heads/${branch}`]);
  if (fetched.code !== 0) {
    return { fail: `could not read ${branch} from origin: ${fetched.stderr.trim() || `git exited ${fetched.code}`}` };
  }
  const listed = git(["rev-list", "--reverse", `${parentHead}..FETCH_HEAD`]);
  if (listed.code !== 0) {
    return { fail: `could not read ${branch}'s own commits: ${listed.stderr.trim() || `git exited ${listed.code}`}` };
  }
  const first = (listed.stdout.split("\n")[0] ?? "").trim();
  if (first === "") return { sha: null };
  const parent = git(["rev-parse", `${first}^`]);
  return { sha: parent.code === 0 ? parent.stdout.trim() : null };
}

/**
 * Start the agent that resolves the conflicted definitions, if the repository names one.
 *
 * `agents.on_update_conflict` is that answer, and it is read rather than defaulted for
 * the reason `adapters/runner/config.ts` gives: a default would be this file naming an
 * agent. Unset, the pull request stands for a person with the markers in it — the state
 * the check on it is there to make visible.
 */
function startResolver(
  request: { repo: string; tag: string; mergeBase: string },
  pr: number,
  conflicts: readonly string[],
): string {
  let agent = "";
  try {
    agent = getUpdateConflictAgent();
  } catch (error) {
    log(`WARN could not read config.yaml to find the update-conflict agent: ${(error as Error).message}`);
  }
  if (agent === "") {
    log(
      `WARN ${conflicts.length} definition file(s) did not merge and no agent is named for it ` +
        `(\`agents.on_update_conflict\` is unset): #${pr} carries the markers for a person`,
    );
    return "";
  }
  const started = dispatchUpdateConflictAgent(
    request.repo,
    pr,
    agent,
    conflictDirective({ target: request.tag, mergeBase: request.mergeBase, conflicts }),
  );
  log(
    started
      ? `started \`${agent}\` on #${pr} to resolve ${conflicts.length} definition file(s)`
      : `WARN could not start \`${agent}\` on #${pr} — the markers stand for a person`,
  );
  return started ? agent : "";
}

/**
 * The config.yaml one release ships, read out of that release's own asset.
 *
 * Never from this checkout: this tree's config.yaml is the one the overwrite is about to
 * replace, so asking it would answer about the tree being left behind with the confidence
 * of one about the tree being made. A release that ships none is `absent` rather than
 * broken — `checksVerdict` needs the two apart, because the overwrite deletes what only
 * the older release shipped.
 */
function configOf(files: ReadonlyMap<string, string>, release: string): ReleaseConfig {
  const text = files.get(CONFIG_FILE);
  if (text === undefined) return { state: "absent" };
  const read = readConfigText(text, `${release}:${CONFIG_FILE}`);
  return read.status === "read" ? { state: "read", config: read.config } : { state: "broken" };
}

/**
 * Whether the default branch holds the workflow that hands a pull request over.
 *
 * Read from `contents`, which answers the default branch's tree -- the same file
 * `pull_request_target` would run. A failed read answers "no", which dispatches a
 * validation that may be redundant: a redundant validation reuses the CI run already
 * going for the commit (`findReusableCiRun`), while the other direction leaves a
 * release with no check at all and nothing able to merge it.
 */
function defaultBranchHasPullRequestEntry(repo: string): boolean {
  const read = ghRead("api", `repos/${repo}/contents/.github/workflows/${PR_ENTRY_WORKFLOW}`);
  return read.code === 0;
}

/**
 * Start `prNumber`'s validation when nothing else can.
 *
 * The one window where no event does it: the release that adds `atomaton-pr-entry.yml`.
 * `pull_request_target` runs the file the base branch holds and there is none there yet,
 * while the `pull_request` trigger the pull request itself removes is the other half of
 * what used to start it. Without this the required check never registers, and the wait
 * ends in a WARN with `apply-to-self` green and the tree still on the previous release.
 *
 * Validation, not the check workflow directly: it is what writes the mirrored
 * `atomaton-check` context a ruleset requires, and what every other entrance to an agent
 * on a pull request already goes through.
 *
 * Asked twice in a run, for one reason: merging the definitions into the update branch
 * moves this pull request's head exactly as a push does, so in this window the check on the
 * new head has no more of a start than the first one did.
 */
function startValidationIfNoEntryWould(repo: string, prNumber: number, branch: string): void {
  if (defaultBranchHasPullRequestEntry(repo)) return;
  const started = dispatchPrValidation(repo, prNumber, branch, { askedByPerson: false });
  log(
    started
      ? `dispatched validation for #${prNumber}: the default branch carries no ${PR_ENTRY_WORKFLOW} to hand it over`
      : `WARN could not dispatch validation for #${prNumber}, and the default branch carries no ${PR_ENTRY_WORKFLOW} to hand it over — its required check will not register by itself`,
  );
}

if (import.meta.main) main();
