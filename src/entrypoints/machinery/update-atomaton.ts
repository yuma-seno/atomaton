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
 *        → absent:          push
 *        → the same tree:   stand down (the other run for this release got there)
 *        → a different one: stand down, and say why in the thread that asked
 *        → pull request against the default branch (the definitions' diff in its body)
 *           → wait for the checks, merge
 *
 * ## The machinery is overwritten, the definitions are not
 *
 * What a release ships is two things with opposite owners. The machinery — the
 * runtime and the workflows — is the release's, and an upgrade replaces it (a
 * reverted fix is the intent); the definitions — the config, the agent definitions,
 * the delegates, the skills, the prompt template — are the project's own, and
 * replacing them loses words no release ever wrote (`docs/setup/update.md`).
 * So this run writes the machinery onto the update branch and touches no definition.
 * What the release changed in the definitions is shown in the pull request's body, as
 * a diff computed from the two release archives alone (`lib/definition-diff.ts`), and
 * adopting any of it is the project's own change.
 *
 * ## Why the push reads the branch's remote head first
 *
 * One release can be noticed twice: the release workflow applies it inline, and the
 * notice for a new release dispatches the same update for the same tag. Both runs
 * compute the same plan from the same base, so both commit the same TREE under
 * different commits — and the push below is a `--force`, which for the second run
 * means replacing the first's commit for no change at all, and replacing whatever a
 * person has committed onto that branch with it. So the remote head is read before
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
 * (`lib/update-apply.ts`); the one question the run asks first is the
 * plan's: what differs between this tree and the release it came from
 * (`domain/machinery/update-plan.ts`). A machinery path that differs is replaced and
 * named — the follow-up issue hands it back.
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
 * ## Why the update has a pull request at all, and who merges it
 *
 * A pull request is where the overwrite becomes readable before it lands: the diff
 * is the whole of what changed, the checks refuse broken content, and a person can
 * read it before it merges. The branch is pushed with the update token so the checks
 * run on it. The pull request is opened with the workflow's own token, so its author
 * is a bot, and this run writes the `atomaton/auto-merge` status on the head and
 * dispatches validation, then ends. It never waits and never merges: the
 * `auto-merge` job of `atomaton-validate-pr` does, after a green verdict.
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
 * The check the ruleset requires would then never register, and the required check
 * would never register. So in that one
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
import type { Fresh } from "../../adapters/github/fresh.ts";
import { restandThread, type NodeThread } from "../../adapters/github/node-snapshot.ts";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { writeProvenance } from "../../adapters/github/merge-execution.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { createPullRequest, editPullRequest } from "../../adapters/github/ops/pull-request.ts";
import { closeIssue } from "../../adapters/github/ops/issue.ts";
import { updateTokenFromEnv, type UpdateToken } from "../../adapters/github/update-token.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { PROVENANCE_CONTEXT } from "../../domain/delivery/auto-merge.ts";
import { commentFromView, commentOnDetailed } from "../../adapters/github/ops/comment.ts";
import { AUTO_MERGE_TAG, DEFINITION_DIFF_TAG, LLM_CONTEXT_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { machineryPath } from "../../adapters/runner/machinery.ts";
import { loadConfig, readConfigText } from "../../adapters/runner/config.ts";
import { refusedAbandonedPaths } from "../../domain/machinery/refused-paths.ts";
import { REFUSED_TRAILER, commitId, committedPaths, treeContents } from "./lib/git-read.ts";
import { classifyLeftovers } from "../../domain/machinery/abandoned-files.ts";
import { leftoversOf, type UpdatePlan } from "../../domain/machinery/update-plan.ts";
import { overwritePlan } from "./lib/overwrite-plan.ts";
import {
  checksVerdict,
  updateMergeVerdict,
  type ChecksVerdict,
  type ReleaseConfig,
} from "../../domain/machinery/final-verdict.ts";
import { AGENT_DEFINITIONS_DIR, CONFIG_FILE } from "../../domain/machinery/machinery-layout.ts";
import { configProblems } from "../../domain/delivery/deliverable-integrity.ts";
import { setupLinesToMove, type SetupLineToMove } from "../../domain/delivery/setup-lines.ts";
import { agentNamesIn } from "../../adapters/runner/deliverable-facts.ts";
import { definedAgents } from "../../adapters/runner/agent-definitions.ts";
import { openedByFootnote, openedByValue } from "../../domain/work/opened-by.ts";
import { declarationFromRelease } from "./validate-deliverable.ts";
import { isOverwrittenByUpdate } from "../../domain/machinery/machinery-code.ts";
import { defineScript } from "./lib/script-ref.ts";
import { prOnHead } from "./lib/open-pull-request.ts";
import { reportDeclinedUpdate } from "./lib/declined-update.ts";
import { dispatchPrValidation } from "../../adapters/actions/dispatch-targets.ts";
import { PR_ENTRY_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { updateBranchFor } from "./lib/update-branch.ts";
import { changesAgentInstructions, definitionDiff, fencedDiff, splitDefinitionDiff } from "./lib/definition-diff.ts";
import { postDiffComments } from "./lib/definition-diff-comments.ts";
import { supersedeOlderUpdates } from "./lib/superseded-updates.ts";
import { findOpenNotice, NOTICE_MARKER } from "./lib/notice-issue.ts";
import { applyPlan, insideTree } from "./lib/update-apply.ts";
import {
  UPSTREAM_REPOSITORY,
  latestReleaseTag,
  readLocalManifest,
  type ReleaseFiles,
  releaseFiles,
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
 * borrow whoever happened to be running the workflow.
 */
const COMMIT_NAME = "atomaton[bot]";
const COMMIT_EMAIL = "atomaton[bot]@users.noreply.github.com";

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
  /** Paths the target no longer ships that still hold what the tree's release shipped: removed (and in `removed`). */
  readonly abandoned: readonly string[];
  /** Paths the tree's release shipped, now with other content and not removed by the plan: for a person. */
  readonly modified: readonly string[];
  /** Which CI the final judgement rests on. See `domain/machinery/final-verdict.ts`. */
  readonly checks: ChecksVerdict;
  /** The definitions' change from the old release to the new one, as a diff; "" when there is none. */
  readonly definitionsDiff: string;
  /** Whether the release changes text an agent is instructed by. */
  readonly instructionsChanged: boolean;
  /** What the target release's rules find wrong in this tree's `config.yaml`; empty when nothing. */
  readonly configProblems: readonly string[];
  /** This repository's `environment.setup_commands` lines that need `system_commands`. */
  readonly setupLinesToMove: readonly SetupLineToMove[];
  /** Whether this tree defines an `engineer` agent that review or queue returns can route to. */
  readonly hasEngineer: boolean;
}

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
export function updateBody(report: UpdateReport, diffComments: DiffComments = "unconfirmed"): string {
  const { plan } = report;
  const differences = plan.localDifferences.length;
  const lines: string[] = [
    AUTO_MERGE_TAG.write("update"),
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

  if (report.abandoned.length > 0 || report.modified.length > 0) {
    const listed = (paths: readonly string[], reason: string): string[] => [
      "| path | why |",
      "| --- | --- |",
      ...paths.slice(0, MAX_LISTED).map((path) => `| \`${path}\` | ${reason} |`),
      ...(paths.length > MAX_LISTED ? [`| …and ${paths.length - MAX_LISTED} more | |`] : []),
      "",
    ];
    lines.push("## このリリースから配られなくなったファイル", "");
    if (report.abandoned.length > 0) {
      lines.push(
        "Removed by this pull request (counted in the plan above): the release this tree came from shipped each with exactly this content.",
        "",
        ...listed(report.abandoned, "unedited copy of the file this tree's release shipped"),
      );
    }
    if (report.modified.length > 0) {
      lines.push(
        "Not removed — for a person to decide (the follow-up issue lists them under 「ここを消してください」): the release this tree came from shipped each, but the content here differs from its copy.",
        "",
        ...listed(report.modified, "differs from this tree's release's copy; possibly edited"),
      );
    }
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

  const definitions = definitionsSection(plan, report.definitionsDiff, diffComments);
  lines.push(...definitions);
  lines.push(...configProblemsSection(plan, report.configProblems));
  lines.push(...setupLinesSection(report.setupLinesToMove));

  // While the body carries the diff's missing mark, neither a merge nor `engineer` follows.
  const diffMissing = definitions.includes(DEFINITION_DIFF_TAG.write("incomplete"));
  const adoption = diffMissing ? MISSING_DIFF_NOTE : report.instructionsChanged ? ADOPT_NOTE : "";

  lines.push(
    "## What happens next",
    "",
    differences > 0
      ? "The repository's checks run on this pull request. When the first-stage check passes, the machinery " +
          "opens the follow-up issue that names the paths above; the restoring commits land here, and the " +
          "merge is left to the ordinary review that follows them." +
          (adoption && `\n\n${adoption}`)
      : adoption
        ? `The repository's checks run on this pull request. ${adoption}`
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
  const body = `${lines.join("\n").trimEnd()}\n`;
  // Omitted when the diff is incomplete (nobody may work from half a diff) or when there
  // is no `engineer` definition; `atomaton:origin-agent` is deliberately not written here.
  return report.hasEngineer && !diffMissing ? `${body}${openedByFootnote(openedByValue("engineer"))}` : body;
}

/**
 * The section that shows what the release changed in the definitions.
 *
 * The heading is a contract: whatever reads a definitions diff off an update pull request
 * looks for the diff block under it. It is present when there is no change too, because a
 * body that said nothing would read as a diff nobody computed.
 */
export const DEFINITIONS_HEADING = "## 定義の差分";

/**
 * What is known of the pull request's diff comments. `stale`: the body holds the whole diff,
 * but comments from an earlier run could not be retired.
 */
type DiffComments = "unconfirmed" | "confirmed" | "stale";

function definitionsSection(plan: UpdatePlan, diff: string, state: DiffComments): string[] {
  const intro =
    `\`.github/atomaton/\` is this repository's own and this pull request does not touch it. Below is what ` +
    `${plan.target} changes there compared with ${plan.base}, computed from the two releases alone.`;
  if (diff.trim() === "" && state !== "stale") {
    return [DEFINITIONS_HEADING, "", intro, "", `${plan.target} does not change the definitions: no difference from ${plan.base}.`, ""];
  }
  const { body, comments } = splitDefinitionDiff(diff);
  const lines = [DEFINITIONS_HEADING, "", intro, "", fencedDiff(body), ""];
  if (state === "stale") {
    lines.push(
      DEFINITION_DIFF_TAG.write("incomplete"),
      "**この PR のコメントに、前の実行の定義の差分が残っている可能性があります。** 差し替えを確認できていません。",
      "",
    );
    return lines;
  }
  if (comments.length === 0) return lines;
  if (state === "confirmed") {
    lines.push(`長いため、この続きはこの PR のコメント ${comments.length} 件にあります。`, "");
  } else {
    lines.push(
      DEFINITION_DIFF_TAG.write("incomplete"),
      `**定義の差分はここで全部ではありません。** 続きのコメント ${comments.length} 件がそろっていることを確認できていません。`,
      "",
    );
  }
  return lines;
}

export const CONFIG_PROBLEMS_HEADING = "## config.yaml の警告";

/**
 * What the target release's rules find wrong in this tree's `config.yaml`: a key the release
 * does not know, a value outside a closed set. A removed setting is not one of them
 * (`configWarnings`): its line does no harm, so the update neither lists nor deletes it.
 *
 * Absent when there is none — unlike the definitions' diff, a warning with nothing to say
 * is noise. `config.yaml` is the project's own and is never rewritten here, so this section
 * is the only place the update tells its owner a setting went stale; the pull request's
 * check says the same later, but only once someone has already adopted the release.
 */
function configProblemsSection(plan: UpdatePlan, problems: readonly string[]): string[] {
  if (problems.length === 0) return [];
  return [
    CONFIG_PROBLEMS_HEADING,
    "",
    `\`${CONFIG_FILE}\` is not changed by this pull request. Read by ${plan.target}'s rules it has ` +
      `${problems.length} problem(s); fix them in the same change that adopts ${plan.target}'s definitions:`,
    "",
    ...problems.map((problem) => `- ${problem}`),
    "",
  ];
}

export const SETUP_LINES_HEADING = "## `setup_commands` から移す行";

/**
 * Lines of this repository's `setup_commands` that the split of the setup breaks, and where
 * each goes. Empty once they have moved.
 */
function setupLinesSection(lines: readonly SetupLineToMove[]): string[] {
  if (lines.length === 0) return [];
  return [
    SETUP_LINES_HEADING,
    "",
    "`environment.setup_commands` は、エージェントの実行では sudo のないユーザーで動き、`$GITHUB_ENV`・`$GITHUB_PATH`・`$HOME` に書けません。" +
      "次の行はそのままでは失敗する可能性があります。`.github/atomaton/config.yaml` で、書いた移し先に移してください。" +
      "`system_commands` は既定ブランチの木で sudo 付きで動き、変更はマージ後に効きます。" +
      "`system_commands` と `extras` は `setup_commands` より先に動くので、`setup_commands` の結果を使う行は移せません。",
    "",
    ...lines.map(({ command, reason }) => `- \`\` ${command.replace(/\s*\n\s*/g, " ⏎ ")} \`\` → \`environment.system_commands\`（${reason}）`),
    "",
  ];
}

/** This repository's own `config.yaml`, or `undefined` where there is none to read. */
function treeConfig(): ReturnType<typeof loadConfig> | undefined {
  const onDisk = machineryPath(CONFIG_FILE);
  if (!existsSync(onDisk)) return undefined;
  const read = readConfigText(readFileSync(onDisk, "utf8"), CONFIG_FILE);
  if (read.status !== "read" || read.config === undefined) {
    log("WARN config.yaml not checked: it could not be read as YAML");
    return undefined;
  }
  return read.config as ReturnType<typeof loadConfig>;
}

/**
 * Judge the tree's `config.yaml` by the target release's own declaration.
 *
 * Only the config's own rules: workflow names are left out (the tree's workflows are the
 * ones this update is replacing). A release whose declaration cannot be read, or a config
 * that cannot be parsed, yields no warning and a log line — the pull request's check
 * reports those.
 */
function configProblemsOf(targetTag: string, target: ReleaseFiles): string[] {
  const judged = declarationFromRelease(targetTag, target);
  if ("why" in judged) {
    log(`WARN config.yaml not checked against ${targetTag}: ${judged.why}`);
    return [];
  }
  const config = treeConfig();
  if (config === undefined) return [];
  return configProblems({
    config,
    agentNames: agentNamesIn(machineryPath(AGENT_DEFINITIONS_DIR)),
    workflowFiles: [],
    declaration: judged.declaration,
  });
}

/** What happens to a release that changes the agent instructions, said the same way wherever it is said. */
const ADOPT_NOTE =
  "This release changes what the agents are instructed by. `engineer` is started on it to take the changes into " +
  "this repository's definitions (a project with no `engineer` definition is told instead), and a person merges it.";

/** What happens instead while the definitions' diff is not all on the pull request. */
const MISSING_DIFF_NOTE =
  "The definitions' diff is not all on the pull request, so `engineer` is not started on it and the machinery " +
  "does not merge it: a person compares the two releases, takes in what this repository's definitions need, and merges it.";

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
  instructionsChanged: boolean,
  diffIncomplete: boolean,
): string {
  const adoption = diffIncomplete ? MISSING_DIFF_NOTE : instructionsChanged ? ADOPT_NOTE : "";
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
            `them go on #${prNumber}, and the merge follows those commits.` +
            (adoption && ` ${adoption}`)
          : adoption
            ? adoption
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
      `This one is a person's to finish on the branch: review what is on it, resolve what is left on it, and ` +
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
      "That is somebody's commit on the branch, or an application from a different base. Either way the branch " +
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
 * the branch. `unsaidOn` below reads the thread before the write.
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
  const unsaid = unsaidOn(repo, thread, said);
  if (unsaid.said) {
    log(`${branch}: this stand-down is already reported on #${thread}; nothing more was posted`);
    return;
  }
  const told = unsaid.view ? commentFromView(unsaid.view, said) : commentOnDetailed(repo, thread, said);
  if (!told.ok) log(`WARN could not report the stand-down in #${thread}: ${told.stderr.trim()}`);
}

/**
 * Post `said` on `thread`, unless the identical comment is already there.
 *
 * `unsaidOn` below is the guard, and it is the same one a stand-down uses: the
 * body is built from facts a re-dispatch keeps, so an exact match is the same report
 * arriving twice rather than a second piece of news.
 */
function reportOnce(repo: string, thread: number, said: string): void {
  const unsaid = unsaidOn(repo, thread, said);
  if (unsaid.said) {
    log(`#${thread} already carries this report; nothing more was posted`);
    return;
  }
  const told = unsaid.view ? commentFromView(unsaid.view, said) : commentOnDetailed(repo, thread, said);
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
function unsaidOn(repo: string, number: number, said: string): { readonly said: boolean; readonly view?: Fresh<NodeThread> } {
  try {
    const view = restandThread(repo, number);
    return { said: view.comments.some((comment) => (comment.body ?? "") === said), view };
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    log(`WARN could not read #${number} to check whether the stand-down was already reported: ${why}`);
    return { said: false };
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
 * — and this workflow runs with `contents: read`, so that push is a 403. An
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
 * chains to would never run. This URL is the one place that credential exists as text.
 */
export function pushArgs(url: string, token: UpdateToken, branch: string): string[] {
  const github = /^https:\/\/github\.com\/(.+?)(?:\.git)?$/.exec(url);
  if (!github) return ["push", "--force", url, `HEAD:refs/heads/${branch}`];
  return [
    "-c", "http.extraheader=",
    "-c", "http.https://github.com/.extraheader=",
    "push", "--force", `https://x-access-token:${token}@github.com/${github[1]}`, `HEAD:refs/heads/${branch}`,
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
 * The push is forced: the branch is this run's own plan from a base it computed
 * alone — two runs for one release produce the same tree, and the stand-down above
 * already refused the case where it does not.
 */
function pushBranch(branch: string, token: UpdateToken): { ok: true } | { fail: string } {
  const origin = gitOrFail(["remote", "get-url", "origin"], "read the origin remote");
  if ("fail" in origin) return origin;
  const pushed = gitOrFail(pushArgs(origin.stdout.trim(), token, branch), `push ${branch}`);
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
): { tree: string | null } | { fail: string } {
  const fetched = git(["fetch", "--quiet", "--no-tags", "origin", `refs/heads/${branch}`]);
  if (fetched.code !== 0) {
    if (/find remote ref/i.test(fetched.stderr)) return { tree: null };
    return { fail: `could not read ${branch} from origin: ${fetched.stderr.trim() || `git exited ${fetched.code}`}` };
  }
  const tree = gitOrFail(["rev-parse", "FETCH_HEAD^{tree}"], "read the fetched branch's tree");
  if ("fail" in tree) return tree;
  return { tree: tree.stdout.trim() };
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

/** What an entrance asks of `openUpdatePullRequest`. */
export interface UpdateRun {
  repo: string;
  /** The thread to answer in; 0 when nobody asked. */
  source: number;
  /** The release to take; "" for the newest one upstream has. */
  tag: string;
  token: UpdateToken;
  /**
   * Stop, before anything is written, when a pull request already stands on this
   * version's branch. The workflow resumes it (an hourly re-dispatch is the ordinary
   * case); a person running the update by hand is told where it is instead.
   */
  stopIfOpen: boolean;
}

/** Why a run ended without a pull request of its own to carry on with. */
export interface StoppedUpdate {
  readonly stopped: "up-to-date" | "nothing-to-change" | "declined" | "pr-open" | "branch-differs";
  /** The pull request the stop is about, when there is one. */
  readonly pr?: number;
  readonly why: string;
}

/** The pull request the update stands on, and what the rest of the run decides the merge from. */
export interface OpenedUpdate {
  readonly prNumber: number;
  readonly branch: string;
  readonly plan: UpdatePlan;
  readonly checks: ChecksVerdict;
  readonly localDifferences: number;
  readonly instructionsChanged: boolean;
  /** The pull request could not be confirmed to carry the whole definitions' diff, and only it. */
  readonly diffIncomplete: boolean;
  /** Whether validation was already dispatched here, the pull request entry being absent. */
  readonly validationStarted: boolean;
  /** The open notice, or null/0 when there is none. */
  readonly notice: number | null;
}

/**
 * Refuse a tree that is not clean, before anything is written.
 *
 * The update writes whole files and pushes a branch; uncommitted work would be mixed
 * into its commit. Exported for the local entrance, which asks it before switching
 * branches.
 */
export function requireCleanTree(): void {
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
}

/**
 * Everything up to and including the pull request: read the releases, plan, overwrite,
 * commit, push, open (or edit) the pull request. What follows it -- waiting for the
 * checks, merging, the notices -- is the workflow's own (`main`); the local entrance
 * stops here.
 */
export function openUpdatePullRequest(run: UpdateRun): OpenedUpdate | StoppedUpdate {
  const { repo, source, token } = run;
  const local = readLocalManifest();
  if (!("manifest" in local)) {
    console.error(`::error::${local.why}. An update cannot be applied to a tree that cannot say what it is on.`);
    process.exit(1);
  }

  const targetTag = run.tag.trim() || latestReleaseTag();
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
    return { stopped: "up-to-date", why: `already on ${targetTag}` };
  }

  // The run is about to write to the checkout and push a branch. A dirty tree
  // would mix a person's or another run's work into the update's commit — refuse
  // before anything is written, not after.
  requireCleanTree();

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
  // This repository's side of every comparison below is the commit the update starts from,
  // not the files on disk (`treeContents`). All of it is read before anything is written,
  // and a read that fails stops the run: an unread file must not count as an edited one.
  const root = machineryPath(".");
  const unreadable = (why: string): never => {
    console.error(`::error::this repository's own files could not be read: ${why}. Nothing was written.`);
    process.exit(1);
  };
  const head = commitId(root, "HEAD");
  if ("why" in head) return unreadable(head.why);
  const tree = treeContents(root, head.id, paths);
  if ("why" in tree) return unreadable(tree.why);
  // `plan` is the machinery's: what this branch writes, and what it replaced. The
  // definitions are never written, only shown: the diff between the two releases.
  const plan = overwritePlan(local.manifest.version, targetTag, baseRelease.files.files, targetRelease.files.files, tree);
  const definitionsDiff = definitionDiff(baseRelease.files.files, targetRelease.files.files);
  const configProblemList = configProblemsOf(targetTag, targetRelease.files);
  // No proposal AND no local difference: with a difference the overwrite has something
  // to say even where it would write the same bytes.
  if (
    plan.take.length + plan.add.length + plan.delete.length + plan.merge.length === 0 &&
    plan.localDifferences.length === 0
  ) {
    log(`${targetTag} changes nothing here; nothing to apply`);
    if (source > 0) {
      const said = commentOnDetailed(repo, source,
        withLLMContext("exclude", `${targetTag} differs from ${local.manifest.version} by name only: applying it would change nothing on this tree.`));
      if (!said.ok) log(`WARN could not answer in #${source}: ${said.stderr.trim()}`);
    }
    return { stopped: "nothing-to-change", why: `${targetTag} changes nothing here` };
  }

  // A pull request a person closed without merging is a decision about THIS version:
  // no second pull request is opened and no update is started for it. Reopening the pull
  // request is the way back, and needs no state of its own: an open one on the branch is
  // what the ordinary path below resumes on.
  const branch = updateBranchFor(targetTag);
  const standDownDeclined = (closed: number): StoppedUpdate => {
    log(
      `pull request #${closed} on ${branch} was closed without being merged, so ${targetTag} is declined: ` +
        "no pull request is opened for it and no update is started",
    );
    reportDeclinedUpdate(repo, { tag: targetTag, branch, pr: closed, source });
    return { stopped: "declined", pr: closed, why: `${targetTag} was declined on #${closed}` };
  };

  // Asked here, before the plan is written into the tree, so a declined version does not
  // rewrite the branch the person just closed the pull request of.
  const onHead = prOnHead(repo, branch, token);
  if (onHead.kind === "closed") return standDownDeclined(onHead.number);
  if (onHead.kind === "open" && run.stopIfOpen) {
    return { stopped: "pr-open", pr: onHead.number, why: `a pull request for ${targetTag} is already open` };
  }

  // Leftovers are sorted by the release the tree came from: what it shipped and the tree
  // still holds unedited is removed with the rest; the paths are `.github/` ones, workflows
  // included. Its files are already read, so this downloads nothing.
  const listed = committedPaths(root, head.id, ".github");
  if ("why" in listed) return unreadable(listed.why);
  const leftovers = leftoversOf(targetRelease.files.manifest, listed.paths);
  const leftoverContents = treeContents(root, head.id, leftovers);
  if ("why" in leftoverContents) return unreadable(leftoverContents.why);
  const { abandoned, modified } = classifyLeftovers(leftovers, baseRelease.files.files, leftoverContents);
  const notice = findOpenNotice(repo);
  // The machinery, and only the machinery. Handing `applyPlan` the whole release would
  // write the definitions over this tree's own, so both sides of the apply are the overwrite class: the plan that
  // decided what to write and the map of what there is to write.
  const applied = applyPlan(
    root,
    plan,
    new Map([...targetRelease.files.files].filter(([path]) => isOverwrittenByUpdate(path))),
    abandoned,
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
  // Built once for the commit and again for the amend that drops refused deletions, so
  // the two cannot disagree about what the message carries.
  const commitArgs = (refused: readonly string[], amend: boolean): string[] => [
    "-c", `user.name=${COMMIT_NAME}`, "-c", `user.email=${COMMIT_EMAIL}`, "commit",
    ...(amend ? ["--amend"] : []),
    "-m", updateTitle(targetTag), "-m",
    [
      `The delivery tree, overwritten by the update machinery from ${plan.base}: ` +
        `${overwritten.length} path(s) written, ${removed.length - refused.length} removed. The definitions are not touched.`,
      "",
      // The trailers the first-stage check reads back: which release this tree
      // became, and which one it came from. They are one paragraph of their own, so
      // git reads them as trailers, and the pair is what picks an overwrite commit
      // out of a branch's history — with `Atomaton-From` naming the release whose
      // asset the local differences are recomputed against. `Atomaton-Refused` is how
      // the follow-up issue, filed by another process, learns what the push refused.
      `Atomaton-Overwrite: ${targetTag}`,
      `Atomaton-From: ${plan.base}`,
      ...refused.map((path) => `${REFUSED_TRAILER}: ${path}`),
    ].join("\n"),
  ];
  const committed = gitOrFail(commitArgs([], false), "commit the applied plan");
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
  // Abandoned deletions the token's scope refused; they stay on the branch.
  let refused: string[] = [];
  if (remote.tree === null) {
    let pushed = pushBranch(branch, token);
    if ("fail" in pushed) {
      // The push is all-or-nothing, so one refused deletion keeps the whole branch from
      // validation. Only a refusal naming an abandoned path is retried, without those
      // paths; any other failure is red as before.
      refused = refusedAbandonedPaths(pushed.fail, abandoned);
      if (refused.length > 0) {
        log(`the push refused the deletion of ${refused.join(", ")}; keeping them and pushing again`);
        const restored = gitOrFail(["checkout", "HEAD^", "--", ...refused], "restore the refused paths");
        const amended = "fail" in restored ? restored : gitOrFail(commitArgs(refused, true), "amend the overwrite commit");
        pushed = "fail" in amended ? amended : pushBranch(branch, token);
      }
    }
    if ("fail" in pushed) {
      console.error(`::error::${pushed.fail}. The commit exists locally as ${branch}; nothing has been opened upstream.`);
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
    } else {
      // Somebody's committed work, or an application from a different base. The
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
      return { stopped: "branch-differs", why: `${branch} holds a tree this run did not produce`, ...(openPr > 0 ? { pr: openPr } : {}) };
    }
  }

  const base = defaultBranch(repo);
  if (base === null) {
    console.error(`::error::could not read ${repo}'s default branch, so no pull request can be opened against it.`);
    process.exit(1);
  }

  const report: UpdateReport = {
    plan,
    overwritten,
    removed: removed.filter((path) => !refused.includes(path)),
    abandoned: abandoned.filter((path) => !refused.includes(path)),
    modified: modified.filter((path) => !removed.includes(path)),
    checks,
    definitionsDiff,
    instructionsChanged: changesAgentInstructions(baseRelease.files.files, targetRelease.files.files),
    configProblems: configProblemList,
    setupLinesToMove: setupLinesToMove([treeConfig()?.environment?.setup_commands ?? []].flat()),
    hasEngineer: definedAgents().includes("engineer"),
  };
  // Asked AGAIN here, and not carried down from the top: that answer was from before the
  // tree was applied, committed and pushed, and two runs for one release is this script's
  // ordinary case (see the push above) -- the other one can have opened this branch's
  // pull request in that window, and a person can have closed it, so the reuse would be a
  // second `pr create` refused as a duplicate, or an edit of a pull request that was just
  // declined. The edit-or-open decision is about now.
  const atUse = prOnHead(repo, branch, token);
  if (atUse.kind === "closed") return standDownDeclined(atUse.number);
  const existing = atUse.kind === "open" ? atUse.number : 0;
  let prNumber: number;
  if (existing > 0) {
    // Ambient on purpose: this rewrites the title and body of a pull request that
    // already exists, and the identity making that change starts nothing either way. The
    // token matters for the read above, the create below and the merge later.
    const edited = editPullRequest(repo, existing, { title: updateTitle(targetTag), body: updateBody(report) });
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
    // Opened with the workflow's own token, so the author is a bot: the auto-merge job
    // merges only a bot-authored pull request (`autoMergeEligibility`). That token's
    // events start nothing, which is why `main` dispatches the validation itself.
    const created = createPullRequest(repo, { title: updateTitle(targetTag), head: branch, base, body: updateBody(report) });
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

  // The body written above says the diff is not all here, so a run that dies from here on
  // leaves that said. Both the comments and the body that takes it back come before
  // validation: whoever validation starts reads them.
  const rest = splitDefinitionDiff(definitionsDiff).comments;
  // A pull request that already stood may hold comments of a longer diff, so it is looked at
  // even when this one needs none.
  let diffIncomplete = false;
  if (rest.length > 0 || existing > 0) {
    const posted = postDiffComments(repo, prNumber, rest, log);
    diffIncomplete = !posted;
    // With no part to post, the body as written says complete; it changes only if that is wrong.
    if (posted ? rest.length > 0 : rest.length === 0) {
      const marked = editPullRequest(repo, prNumber, { body: updateBody(report, posted ? "confirmed" : "stale") });
      if (marked.code !== 0) {
        log(`WARN could not rewrite #${prNumber}'s body about its diff: ${marked.stderr.trim()}`);
        diffIncomplete ||= posted;
      }
    }
  }

  supersedeOlderUpdates({ repo, pr: prNumber, tag: targetTag, machineryEmail: COMMIT_EMAIL, log });

  // The one window where no event can start this pull request's check: the release that
  // adds `atomaton-pr-entry.yml`.
  const validationStarted = startValidationIfNoEntryWould(repo, prNumber, branch);

  const { instructionsChanged } = report;
  return { prNumber, branch, plan, checks, instructionsChanged, diffIncomplete, validationStarted, localDifferences: localDifferences.length, notice };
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

  const opened = openUpdatePullRequest({ repo, source, tag: values.tag ?? "", token, stopIfOpen: false });
  if ("stopped" in opened) return;
  const { prNumber, branch, plan, checks, instructionsChanged, diffIncomplete, localDifferences, notice } = opened;

  // The merge is the `auto-merge` job's, after a green verdict on this head. This run
  // only vouches for the pull request: the provenance status says this workflow wrote
  // the head, and it is written only on a verdict that merges (`updateMergeVerdict`:
  // nothing of this repository's was replaced, and the green covers the tree). A verdict
  // that does not merge leaves no status, so validation does not take the pull request for
  // the job's and a person merges.
  const decision = updateMergeVerdict({ localDifferences, instructionsChanged, diffIncomplete, checks });
  const head = readPullRequest<{ headRefOid?: string }>(repo, prNumber, "headRefOid");
  const sha = head.known ? head.value.headRefOid ?? "" : "";
  let merging = false;
  if (!decision.merge) {
    log(`#${prNumber} stands unmerged: ${decision.why}`);
  } else if (sha !== "" && writeProvenance(repo, sha, "Opened by the update workflow")) {
    merging = true;
  } else {
    log(`WARN could not write the ${PROVENANCE_CONTEXT} status on #${prNumber} — the pull request stands for a person to merge.`);
  }
  // Dispatched on an unmerged verdict too: no event of this token's starts validation, and it
  // is what runs CI and starts whoever the update is owed to. A merge needs one after its
  // provenance status.
  if (merging || !opened.validationStarted) {
    if (!dispatchPrValidation(repo, prNumber, branch, { askedByPerson: false, head: sha || undefined })) {
      log(`WARN could not dispatch validation for #${prNumber} — it waits for a validation to run.`);
    }
  }
  // The notice closes only on a pull request the auto-merge job is to merge, and the
  // thread that asked hears where things stand.
  const said = doneComment(plan, prNumber, merging, checks, instructionsChanged, diffIncomplete);
  if (merging && notice !== null && notice !== 0) {
    const closed = closeIssue(repo, notice, {
      comment: `${NOTICE_MARKER}\n${LLM_CONTEXT_TAG.write("exclude")}\n${said}`,
    });
    if (closed.code !== 0) log(`WARN could not close the notice #${notice}: ${closed.stderr.trim()}`);
  }
  // A pull request standing on a replaced path is the one verdict a person has to act
  // on, and the notice is that person's thread: in `issue` mode the notice re-dispatches
  // this update hourly, and when the update was asked for from the notice itself
  // (`!upgrade` on it) the thread below is the same one and would have been skipped.
  // Posted once per tree, because the hourly re-dispatch is the same news; the restoring
  // commits move the PR's head and change the count, so a second report is a real one.
  if (!merging && (plan.localDifferences.length > 0 || instructionsChanged) && notice !== null && notice !== 0) {
    reportOnce(repo, notice, said);
  }
  if (source > 0 && source !== notice) {
    const told = commentOnDetailed(repo, source, said);
    if (!told.ok) log(`WARN could not answer in #${source}: ${told.stderr.trim()}`);
  }
  log(`update to ${plan.target} is on #${prNumber}${merging ? ", and merges once the repository's checks pass" : ""}`);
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
 * what used to start it. Without this the required check never registers, and nothing
 * ever merges the pull request.
 *
 * Validation, not the check workflow directly: it is what writes the mirrored
 * `atomaton-check` context a ruleset requires, and what every other entrance to an agent
 * on a pull request already goes through.

 */
function startValidationIfNoEntryWould(repo: string, prNumber: number, branch: string): boolean {
  if (defaultBranchHasPullRequestEntry(repo)) return false;
  const started = dispatchPrValidation(repo, prNumber, branch, { askedByPerson: false });
  log(
    started
      ? `dispatched validation for #${prNumber}: the default branch carries no ${PR_ENTRY_WORKFLOW} to hand it over`
      : `WARN could not dispatch validation for #${prNumber}, and the default branch carries no ${PR_ENTRY_WORKFLOW} to hand it over — its required check will not register by itself`,
  );
  return started;
}

if (import.meta.main) main();
