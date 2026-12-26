import { runsOn } from "./actions/runs-on.ts";
import { Workflow, type GeneratedWorkflowTypes as GWT } from "@github-actions-workflow-ts/lib";
import { DefinedJob, JobCondition, SCRIPT_JOB_TIMEOUT_MINUTES, startJob, TypedOutputsStep } from "./actions/base.ts";
import { ATOMATON_WORKFLOW_PERMISSIONS } from "./actions/permissions.ts";
import { AGENT_DEFINITIONS_DIR } from "../domain/machinery/machinery-layout.ts";
import { WORKTREE_MACHINERY, machineryPath, machineryRoot, scriptCommandWithArgs } from "./actions/script-call.ts";
import { dataCheckout, defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { DownloadArtifactAction, UploadArtifactAction } from "./actions/third-party.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ATOMA_DEFAULT_VERSION, installAtomaCliSteps } from "./actions/atoma-cli.ts";
import { RUN_DIR_EXPR } from "./runner/paths.ts";
import { ref as expireChecksWaitRef } from "../entrypoints/machinery/expire-checks-wait.ts";
import { ref as reportValidationFailureRef } from "../entrypoints/machinery/report-validation-failure.ts";
import { ref as warnRunsOnRef } from "../entrypoints/machinery/warn-runs-on.ts";
import { ref as validatePullRequestRef } from "../entrypoints/machinery/validate-pull-request.ts";
import { ref as validateDeliverableRef } from "../entrypoints/machinery/validate-deliverable.ts";
import { ref as verifyUpdateOverwriteRef } from "../entrypoints/machinery/verify-update-overwrite.ts";
import { ref as releaseVerifyEntryRef } from "../entrypoints/machinery/release-verify-entry.ts";
import { ref as verifyFollowedDefinitionsRef } from "../entrypoints/machinery/verify-followed-definitions.ts";
import { ref as autoMergeRef } from "../entrypoints/machinery/auto-merge.ts";
import { ref as dispatchAgentRef } from "../entrypoints/machinery/dispatch-agent.ts";
import { ref as manageTurnLabelsRef } from "../entrypoints/machinery/manage-turn-labels.ts";
import { WAIT_CEILING_MINUTES, WAIT_MARGIN_MINUTES } from "../domain/delivery/wave-plan.ts";

// Runs CI against an agent's pull request and decides who works next.
//
// It is a workflow of its own rather than steps at the end of the engineer's
// run, which holds the `atomaton/in-progress` label and the per-issue concurrency
// group, so waiting for CI there would stall everything else queued behind that
// issue. This job holds neither. With the shipped CI it does not wait either: it
// records the wait and ends, and CI's last job dispatches it again (`ci-wait.ts`).
// A project's own CI workflow has no such job and is polled here.
//
// `workflow_dispatch` is the only trigger. It cannot listen for the pull request instead: GitHub starts no workflow run
// for events GITHUB_TOKEN triggers, and an agent's pull request is created with
// GITHUB_TOKEN. Dispatch is the documented exception.
//
// See `scripts/validate-pull-request.ts` for why the check has to be written
// through the Checks API, and what must not be tidied away.
//
// It also checks the deliverable the pull request would merge, before asking CI to
// run at all. An agent editing its own tool surface is ordinary work, and until now
// it could merge a `.github/atomaton/` that stops the next run from starting: atoma
// resolves every name in an agent's `mcp_servers` against tools.yaml and aborts
// before a single server starts, so the failure landed on whoever triggered the
// next run rather than on this pull request. See `scripts/validate-deliverable.ts`.

/**
 * Where the pull request's own tree is checked out, beside the default-branch one.
 *
 * This job runs on the default branch — `gh workflow run` with no `--ref` — so its
 * first checkout is the machinery: the scripts, and the atoma binary's version. The
 * content being judged is the pull request's, and it has to be fetched separately.
 *
 * That separation is the whole security story of this step. Everything under here is
 * DATA: a YAML file parsed, agent definitions and a tools file handed to a binary
 * downloaded from a release. Nothing in it is executed, nothing in it decides how
 * the validation behaves, and no script is loaded from it — which matters because
 * this job holds `checks: write` and could otherwise be made to write its own
 * passing check.
 *
 * The head branch this runs against is always one of this repository's own, and each
 * entrance is what makes that true. A person's `/<agent>` comment on a pull request
 * goes through `dispatch-pr-validation.ts`, which resolves the head branch with the
 * same three gates a `pr` run uses (`entrypoints/machinery/lib/pr-head-branch.ts`) and
 * refuses a fork's head with a comment instead of dispatching it; `create_pr` and the
 * push re-validation pass a branch the agent itself pushed here. A fork's head
 * therefore does not arrive here — and a name that did would fail `--ref` to resolve
 * rather than validate anything of this repository's.
 */
const PR_HEAD_DIR = "pr-head";

/**
 * The file the two steps below pass between them, one problem per line.
 *
 * A file rather than a step output because it is a list, and a step output is one
 * line: `$GITHUB_OUTPUT` takes a multi-line value only through a delimiter block,
 * and the engineer needs every problem at once rather than one per round trip.
 *
 * Outside the workspace, so neither checkout can have placed it and nothing commits
 * it.
 */
const DELIVERABLE_REPORT = "${RUNNER_TEMP}/atomaton-deliverable-problems.txt";

/**
 * The file saying why the deliverable check could not be performed at all, when it could
 * not (#1185).
 *
 * A second file rather than a marker line in the first one, because the two are different
 * answers and the verdict script renders them differently: the report is a problem list
 * about the pull request's `.github/atomaton/`, and this is the sentence that nothing about
 * that tree was checked. Written empty whenever the check ran, so — like the report —
 * absence is "the step did not run".
 */
const CANNOT_CHECK_REPORT = "${RUNNER_TEMP}/atomaton-deliverable-cannot-check.txt";

/**
 * Where the update-overwrite check writes what it found, before the deliverable check
 * is either run or skipped.
 *
 * Two files, both written on every path the check reaches, for the reason the two above
 * are files: one of them is a list of paths, and an absent file means the step did not
 * run. They are handed to `validate-pull-request.ts`, which is what turns them into
 * failing checks and a comment — so the step that writes them must not be the step that
 * decides to stop the job.
 */
const UPDATE_REPORT = "${RUNNER_TEMP}/atomaton-update-overwrite-problems.txt";
const UPDATE_EXEMPT = "${RUNNER_TEMP}/atomaton-update-exempt.txt";
/**
 * Where the release's program is extracted, by the job that downloaded the asset, and where
 * the job that runs it receives it as an artifact.
 *
 * Outside the workspace, so it can never be the pull request's tree or sit inside it.
 */
const RELEASE_DIR = "${RUNNER_TEMP}/atomaton-release-verifier";
const RELEASE_DIR_EXPRESSION = "${{ runner.temp }}/atomaton-release-verifier";
const RELEASE_ARTIFACT = "atomaton-release-verifier";

/**
 * Ask the one question the base's machinery CAN answer about a tree from another
 * release: would the code it deploys be that release's code?
 *
 * An update pull request's `.github/atomaton/` is a newer release's definitions, and the
 * validator on the default branch is the older one — it cannot know what the newer
 * release added, so it stops on every update and the alternative was a branch-name
 * exemption any pull request could claim. `scripts/verify-update-overwrite.ts` answers
 * from the pull request's own tree instead: the tree's `.github/atomaton-release.json` names a tag, and the head's machinery paths
 * are compared byte for byte against that tag's release asset, which must be newer than
 * the base's. Matching, and the deliverable check does not apply; not matching, and the
 * differences are named.
 *
 * Ordinary pull requests are unaffected: a tree naming either the default branch's own
 * release or the one its branch was cut from writes nothing in either file, and the step
 * below runs exactly as it always has.
 *
 * `--repo`/`--number` are there for the second of those two comparisons. Which branch a
 * pull request is based on is a fact about the pull request, not about either tree, so it
 * is read from the pull request rather than passed in by the dispatcher — a dispatch
 * argument would be a second answer that goes stale the moment the pull request is
 * validated again. Without them the check compares the default branch alone, which is
 * what it did before the cut-from read existed.
 *
 * `--base` is this job's own checkout, and it is not decoration: the default branch's
 * manifest is the baseline "newer" is measured from, and its ambient config files are the
 * ones the head must not differ from. Without it a pull request could claim the older tag
 * and be exempted against machinery that is not newer than what the base already runs.
 *
 * The exit code is handled the way `deliverableStep`'s is, and for its reason: 1 is a
 * verdict about the pull request and must reach the script that writes the check run,
 * while a non-zero exit with nothing written is this step having failed, which fails the
 * job rather than being reported as a tree nobody could judge.
 */
const overwriteStep = new TypedOutputsStep(
  {
    name: "Check an update pull request's machinery against the release it overwrote from",
    id: "overwrite",
    shell: "bash",
    // A release asset of the tag the tree names, from this repository's releases. Nothing
    // under the pull request's tree is executed, and the tag is only a claim: the asset
    // binds itself to the tag it was downloaded by. See `scripts/verify-update-overwrite.ts`.
    env: { GH_TOKEN: "${{ github.token }}" },
    run: `STATUS=0
${scriptCommandWithArgs(WORKTREE_MACHINERY, verifyUpdateOverwriteRef, {
    root: PR_HEAD_DIR,
    base: machineryRoot(WORKTREE_MACHINERY),
    repo: "${{ github.repository }}",
    number: "${{ inputs.number }}",
    report: UPDATE_REPORT,
    exempt: UPDATE_EXEMPT,
  })} || STATUS=\$?
if [ "\$STATUS" -ne 0 ] && [ ! -s "${UPDATE_REPORT}" ]; then
  echo "::error::the update overwrite check did not run and gave no reason; see the log above"
  exit 1
fi
if [ -s "${UPDATE_EXEMPT}" ] || [ -s "${UPDATE_REPORT}" ]; then
  echo "deliverable=false" >> "\$GITHUB_OUTPUT"
else
  echo "deliverable=true" >> "\$GITHUB_OUTPUT"
fi
`,
  },
  ["deliverable"] as const,
);

/**
 * Check the deliverable, and let both of its answers through to the next step.
 *
 * The distinction the exit code carries is the point. 1 means the deliverable is
 * inconsistent, which is a verdict about the pull request and belongs on the check
 * run `validate-pull-request.ts` writes — failing the job here would leave the
 * required context pending forever and dispatch nobody, so an ordinary mistake
 * would need a human every time. Above 1 means the check did not happen, and that
 * must not be able to look like a clean one.
 *
 * It does not fail the job any more (#1185). A job that dies here never reaches the
 * verdict script, so nothing is written on the pull request: no failing check, no
 * comment saying why, and — the residue the reporter found on an old tree — a person's
 * `/<agent>` command still on the thread with nothing behind it. The reason travels on
 * `--cannot-check` instead and the verdict script makes of it what it makes of every
 * other answer: failing checks, a comment, and the take-down of a command no run is
 * coming for. What still fails the job is 2 with no reason written, because that is the
 * script saying the check did not happen and not saying why — an answer nobody can act on.
 */
/**
 * Warnings about the runner variables, on the pull request's own config. Never fails the
 * job: a bad value already stops every workflow at start-up through `fromJSON`, so this
 * only makes the reason readable.
 */
const runsOnWarningsStep = new TypedOutputsStep({
  name: "Warn about runner variables that are invalid or ignored",
  shell: "bash",
  env: {
    ATOMATON_RUNS_ON: "${{ vars.ATOMATON_RUNS_ON }}",
    ATOMATON_RUNS_ON_AGENT: "${{ vars.ATOMATON_RUNS_ON_AGENT }}",
    ATOMATON_RUNS_ON_WATCH: "${{ vars.ATOMATON_RUNS_ON_WATCH }}",
    REPO_PRIVATE: "${{ github.event.repository.private }}",
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, warnRunsOnRef, {
    config: `${PR_HEAD_DIR}/.github/atomaton/config.yaml`,
  })} || true
`,
});

const deliverableStep = new TypedOutputsStep({
  name: "Validate the deliverable this pull request would merge",
  shell: "bash",
  // Skipped for an update pull request, and for one of the two answers the step above
  // gives: exempted, where the machinery is a newer release's and so are the definitions
  // this script's rules are too old to judge; refused, where the differing paths are the
  // verdict instead. `validate-pull-request.ts` reads the same two files, so the skip is a
  // recorded answer rather than an absence it has to guess at — and the condition reads
  // that step and nothing else, so no project setting decides whether this runs.
  if: `${overwriteStep.rawOutputs.deliverable} == 'true'`,
  // The one credential this step needs, and the only thing it is for: a tree from
  // another release is judged by that release's own config declaration, which the
  // script downloads from the release asset of the version the tree names. Nothing
  // here is read from the tree but which version that is, and nothing under it is
  // executed -- see `scripts/validate-deliverable.ts`.
  env: { GH_TOKEN: "${{ github.token }}" },
  run: `STATUS=0
${scriptCommandWithArgs(WORKTREE_MACHINERY, validateDeliverableRef, {
    root: PR_HEAD_DIR,
    report: DELIVERABLE_REPORT,
    "cannot-check": CANNOT_CHECK_REPORT,
  })} || STATUS=\$?
if [ "\$STATUS" -gt 1 ] && [ ! -s "${CANNOT_CHECK_REPORT}" ]; then
  echo "::error::the deliverable could not be validated and gave no reason; see the log above"
  exit 1
fi
`,
});

/**
 * Where the second stage's answers live, one file each. `$RUNNER_TEMP` is per runner, so
 * these are not a channel between jobs: what crosses is one string per answer, and the job
 * that has to read a list gets it encoded.
 */
const VERIFY_ENTRY = "${RUNNER_TEMP}/atomaton-verify-entry.txt";
const DEFINITIONS_REPORT = "${RUNNER_TEMP}/atomaton-definitions-problems.txt";

/**
 * The first stage's answer, and the second stage's question, in one step — because they run
 * in one job and the second is only askable when the first said yes.
 *
 * The exemption is a sentence in a file, and a job output is a sentence: it is published
 * here rather than read from the verdict job, which has its own runner and would have to run
 * the whole comparison again to get it. `deliverable` cannot stand in for it — false covers a
 * refusal as well as an exemption — so the two states are read apart, and the entry is only
 * asked for when the tree was exempted. A refusal therefore publishes no entry, and the job
 * below never starts: there is nothing it may run.
 */
const entryStep = new TypedOutputsStep(
  {
    name: "Read which program the release names to judge these definitions",
    id: "entry",
    shell: "bash",
    // The release asset of the tag the tree names, read by the step above. Nothing under the
    // pull request's tree is executed here. See `scripts/release-verify-entry.ts`.
    env: { GH_TOKEN: "${{ github.token }}" },
    run: `NOTE="$(tr '\\n' ' ' < "${UPDATE_EXEMPT}")"
echo "exempt=\${NOTE}" >> "\$GITHUB_OUTPUT"
if [ -z "\${NOTE}" ]; then
  echo "entry=" >> "\$GITHUB_OUTPUT"
  exit 0
fi
${scriptCommandWithArgs(WORKTREE_MACHINERY, releaseVerifyEntryRef, {
  root: PR_HEAD_DIR,
  entry: VERIFY_ENTRY,
  dir: RELEASE_DIR,
})}
echo "entry=\$(cat "${VERIFY_ENTRY}")" >> "\$GITHUB_OUTPUT"
`,
  },
  ["exempt", "entry"] as const,
);

/**
 * Hand the extracted release to the job that runs it.
 *
 * Only where the tree was exempted: a refusal publishes no entry, and the job below never
 * starts, so there is no directory to upload.
 */
const uploadReleaseStep = new UploadArtifactAction({
  name: "Hand the release's program to the job that runs it",
  if: `steps.entry.outputs.exempt != ''`,
  with: {
    name: RELEASE_ARTIFACT,
    path: RELEASE_DIR_EXPRESSION,
    "if-no-files-found": "error",
    "include-hidden-files": true,
    overwrite: true,
  },
});

/**
 * The job that decides whether a release's own program may be run against this tree.
 *
 * It holds the release download and nothing else — no check run, no comment, no write — and
 * it publishes two facts: that the machinery matched the release, and which program the
 * release appoints, whose files it also hands over as an artifact. Everything after it
 * needs no credential.
 *
 * The first stage runs here as the same step the verdict job runs, against this job's own
 * checkout and its own `${RUNNER_TEMP}`: an update pull request pays for the comparison and
 * the asset twice in one validation, which is the price of the answer having to exist before
 * a job with no credential can be started from it. Nothing but the two published strings
 * crosses.
 *
 * `contents: read`, and the job below it the same. The narrowing is the point of splitting
 * the work: the release's program is code this repository did not write on this commit, and
 * the job that runs it cannot reach a token even if that code asks for one.
 *
 * `pull-requests: read` is the one thing added to that, and it is for `overwriteStep`'s
 * single question about the pull request rather than either tree: which branch it is based
 * on. Declaring any permission sets every other one to `none`, and a private repository
 * refuses the read without it — measured in `permissions.ts`'s note. It is a read, and it
 * is the narrowest scope that answers the question.
 */
const machineryJob = new DefinedJob(
  "machinery",
  {
    "runs-on": runsOn("default"),
    // A full clone of the branch plus one release asset. Minutes, not a wait.
    "timeout-minutes": WAIT_MARGIN_MINUTES,
    permissions: { contents: "read", "pull-requests": "read" },
    outputs: {
      exempt: entryStep.outputs.exempt,
      entry: entryStep.outputs.entry,
    },
  },
  [
    defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
    // Full history: the merge base with the pull request's base is read out of the clone,
    // and a depth-1 checkout may not reach it.
    dataCheckout("Checkout the pull request's own tree, as data", {
      ref: "${{ inputs.branch }}",
      path: PR_HEAD_DIR,
      "fetch-depth": 0,
    }),
    ...setupBunSteps(),
    overwriteStep,
    entryStep,
    uploadReleaseStep,
  ],
);

/**
 * Judge the definitions this tree carries, with the release's own verifier.
 *
 * This is the hole the deliverable exemption left (#1373), closed. A pull request whose
 * machinery is the release's is waived from the deliverable check — the validator on the
 * default branch is the older release and cannot read the newer definitions. Nothing in that
 * waiver looks at the follow-up commits #1374 opens an issue for, and this is what looks: the
 * program the release appoints, run against the tree as it now stands.
 *
 * ## Why it is a job and not a step
 *
 * A step would run it in the job that writes the mirrored check run, holding `checks: write`
 * and `GH_TOKEN`. The program is a release's, and the tree it is run from was assembled by a
 * pull request; neither should be able to reach what that job holds. So the job has
 * `contents: read` and no secret of any kind, and the verdict waits for it.
 */
const definitionsStep = new TypedOutputsStep(
  {
    name: "Judge this tree's definitions with the release's own verifier",
    id: "definitions",
    shell: "bash",
    // The entry and the directory the release's program arrived in, and nothing else. The
    // runner executes the entry from that directory against `pr-head`: what executes
    // is what the first stage compared, and what it reads is the tree under judgement.
    run: `STATUS=0
${scriptCommandWithArgs(WORKTREE_MACHINERY, verifyFollowedDefinitionsRef, {
  root: PR_HEAD_DIR,
  entry: machineryJob.outputs.entry,
  "release-dir": RELEASE_DIR,
  report: DEFINITIONS_REPORT,
})} || STATUS=\$?
if [ ! -s "${DEFINITIONS_REPORT}" ] && [ "\$STATUS" -ne 0 ]; then
  printf '%s\\n' "the release's own check did not run: see the log above" > "${DEFINITIONS_REPORT}"
fi
echo "problems=\$(base64 -w0 < "${DEFINITIONS_REPORT}")" >> "\$GITHUB_OUTPUT"
exit \$STATUS
`,
  },
  ["problems"] as const,
);

const definitionsJob = new DefinedJob(
  "definitions",
  {
    "runs-on": runsOn("default"),
    // Not the bound a script job gets: this one installs the atoma CLI as well, and
    // that step's own retry loop documents a worst case of about twelve minutes on a bad
    // day. Timing out here is safe — the verdict reads it as "did not complete" and goes red
    // — but it makes a network hiccup a red update pull request, so the budget is the thirty
    // minutes every other job that installs the CLI gives itself.
    "timeout-minutes": 30,
    // Only where the first stage found the machinery to be the release's. The release's
    // program is not meant to judge a tree whose machinery nobody compared.
    if: JobCondition.isNot(machineryJob.rawOutputs.exempt, ""),
    needs: [machineryJob],
    // The whole of the requirement (#1375): read the repository and nothing else, and no
    // secret in reach. `tests/contract/second-stage-definitions.test.ts` pins both.
    permissions: { contents: "read" },
    // A problem list is lines, and `needs.<job>.outputs.<name>` is one value per name. Base64
    // rather than a `$GITHUB_OUTPUT` delimiter block: a delimiter is a line the content could
    // contain, and this content is paths out of a tree nobody here wrote.
    outputs: { problems: definitionsStep.outputs.problems },
  },
  [
    // The runner is machinery and runs from the default branch's checkout, like every other
    // script here; `pr-head` beside it is the tree it judges, read as data and never run, and
    // the release's program is the artifact the first job extracted from the asset.
    defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
    dataCheckout("Checkout the pull request's own tree, as data", {
      ref: "${{ inputs.branch }}",
      path: PR_HEAD_DIR,
    }),
    new DownloadArtifactAction({
      name: "Receive the release's program, extracted from its asset",
      with: { name: RELEASE_ARTIFACT, path: RELEASE_DIR_EXPRESSION },
    }),
    ...setupBunSteps(),
    ...installAtomaCliSteps(ATOMA_DEFAULT_VERSION),
    definitionsStep,
  ],
);

/**
 * The shell that puts the two jobs' answers where the verdict reads them.
 *
 * Written before the script runs rather than exported as a flag, because a file is what this
 * script reads for every other check and because the absent/empty distinction is the whole of
 * what keeps "did not run" apart from "found nothing". Two of the paths below are failures of
 * the machinery rather than verdicts about the tree, and both say so in the file the verdict
 * renders instead of failing the job: a job that dies here writes no check run and leaves the
 * pull request with a required context that never moves.
 */
const DEFINITIONS_SHELL = `if [ "\$MACHINERY_RESULT" != "success" ]; then
  printf '%s\\n' "the release's definitions were not judged: the step that establishes which program judges them did not finish (\$MACHINERY_RESULT)" > "${DEFINITIONS_REPORT}"
else
  printf '%s' "\$DEFINITIONS_PROBLEMS" | base64 -d > "${DEFINITIONS_REPORT}"
  if [ ! -s "${DEFINITIONS_REPORT}" ] && [ "\$DEFINITIONS_RESULT" != "success" ] && [ "\$DEFINITIONS_RESULT" != "skipped" ]; then
    printf '%s\\n' "the release's own check did not complete (\$DEFINITIONS_RESULT): see the run's log" > "${DEFINITIONS_REPORT}"
  fi
fi
`;

const validateStep = new TypedOutputsStep(
  {
    name: "Run CI and write its result where the ruleset looks",
    id: "validate",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      // The two jobs ahead of this one, as the three strings a runner boundary can carry: a
      // result each (so "passed with nothing to judge" and "never got there" stay apart) and
      // the encoded problem list, empty when the stage that would have written it was skipped.
      MACHINERY_RESULT: `\${{ ${machineryJob.rawResult} }}`,
      DEFINITIONS_RESULT: `\${{ ${definitionsJob.rawResult} }}`,
      DEFINITIONS_PROBLEMS: definitionsJob.outputs.problems,
    },
    run: `${DEFINITIONS_SHELL}${scriptCommandWithArgs(WORKTREE_MACHINERY, validatePullRequestRef, {
      repo: "${{ github.repository }}",
      number: "${{ inputs.number }}",
      branch: "${{ inputs.branch }}",
      // The definitions the pull request's own `/<agent>` line is resolved against.
      // The machinery's, not the pull request's: a name is checked against what
      // this repository can actually dispatch, and a pull request that renamed an
      // agent in its own tree has not renamed it here yet.
      "def-dir": machineryPath(WORKTREE_MACHINERY, AGENT_DEFINITIONS_DIR),
      "asked-by-person": "${{ inputs.asked_by_person }}",
      // The ask this validation was started for (#822): the person's command, the push
      // comment, the `waiting` ending that opened the pull request. Two things are judged
      // against it — a verdict that dispatches nobody takes that command down, and the
      // label anchor reads it — and it is also the identity of the run the verdict starts
      // while it exists (#285). It is NOT what decides anything when it is empty: the
      // request a body-only pull request carries is read off the thread (#1230).
      ask: "${{ inputs.ask }}",
      "ci-run": "${{ inputs.ci_run }}",
      "deliverable-report": DELIVERABLE_REPORT,
      // Why the check could not be performed, when it could not: a verdict of its own,
      // and the one that stops a person's command being left with nothing behind it.
      "cannot-check": CANNOT_CHECK_REPORT,
      // The pull request's own tree, read here for conflict markers. A tree carrying
      // them is waiting for somebody to resolve it rather than failing at the work, and
      // this is where the pull request is told which of the two it is (#674).
      "head-tree": PR_HEAD_DIR,
      // What the step above found. A refusal is a red verdict of its own, and an
      // exemption is what makes the deliverable check's absence a decision rather than a
      // step that died: with neither, the check ran and its report is the whole answer.
      // What the release's own verifier said about this tree's definitions (#1375), folded
      // into the same verdict list the deliverable check's problems go into.
      "definitions-report": DEFINITIONS_REPORT,
      "update-report": UPDATE_REPORT,
      "update-exempt": UPDATE_EXEMPT,
    })}\n`,
  },
  // `ci_run` is the run this wait was on, and one reader below needs it: the expiry that
  // follows a no-conclusion verdict reads that run again at its own moment, because this
  // step's read is already seconds old by then (#1158).
  //
  // `cannot_check` is the other absence (#1185): `conclusion` is empty for a verdict that
  // could not judge the tree as well as one whose run never finished, and the expiry step
  // reads this to stay away from the half it has nothing to say about.
  [
    "next_agent",
    // How the thread carries the request that names the next agent (#1230): a comment
    // by id, or the pull request's own body. The dispatch verifies THAT request before
    // it starts anything, and an empty ask is no longer a state it can be in.
    "next_claim_kind",
    "next_claim_id",
    "conclusion",
    "verdict_passed",
    "hand_to_person",
    // Marked for auto-merge and green: the `auto-merge` job's condition, and the reason
    // the dispatch and the label steps below see no next agent and no hand-off.
    "auto_merge",
    "summary",
    "ci_run",
    "cannot_check",
    // The record this verdict wrote over the park it ended (#1347), empty when there was
    // no park to write off. The label move below anchors on it: it is newer than the park
    // by construction, and a hand-back anchored on the park would read its own verdict's
    // word as the thread having moved.
    "park_record",
    // The validation stopped to wait for CI, so it reached no verdict for the expiry to act on.
    "parked",
    // The script already said on the pull request why it reached no verdict.
    "failure_reported",
  ] as const,
);

/**
 * Merge a pull request the machinery marked for its own merge, once its verdict is green.
 *
 * Built the way `launchGateJob` is (`atomaton-check.wac.ts`): a job after the verdict that
 * holds the permissions and the secret, so the `validate` job — which checks out the pull
 * request's tree and runs its checks — holds neither. It checks out the default branch's
 * machinery only; nothing of the branch under test runs here.
 *
 * `ATOMATON_UPDATE_TOKEN` is here because an update merges as that identity (its merge is
 * a `push`, which starts the deploy); a release merges with the workflow's own token and
 * `executeMerge` bridges the deploy. Which one a merge uses, and whether it may be made
 * at all, is `executeMerge`'s — see `entrypoints/machinery/auto-merge.ts`.
 *
 * `statuses: read` is what the provenance status on the head is read with; this job holds
 * no `statuses: write`, which is exactly what makes that status proof of who wrote it.
 *
 * Serialised per pull request and never cancelled: a merge that is cut off half way is
 * the one outcome nobody decided.
 */
function autoMergeJob(validateJob: DefinedJob<Record<"auto_merge", string>>): DefinedJob {
  return new DefinedJob(
    "auto-merge",
    {
      ghCalls: "data-branch",
      needs: [validateJob],
      // A status function is required. Without one GitHub adds `success()`, which is false
      // when ANY ancestor was skipped, and `definitions` is skipped on an ordinary pull
      // request. The result check keeps what `success()` was for: a verdict whose job
      // failed is not merged.
      if: JobCondition.of("!cancelled()")
        .and(JobCondition.is(validateJob.rawResult, "success"))
        .and(JobCondition.is(validateJob.rawOutputs.auto_merge, "true")),
      "runs-on": runsOn("default"),
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
      permissions: {
        contents: "write",
        "pull-requests": "write",
        issues: "write",
        actions: "write",
        checks: "read",
        statuses: "read",
      },
      concurrency: { group: "atomaton-auto-merge-${{ inputs.number }}", "cancel-in-progress": false },
    },
    [
      defaultBranchCheckout("Checkout the default branch, which holds the machinery"),
      ...setupBunSteps(),
      new TypedOutputsStep({
        name: "Merge the pull request, or leave it to a person with the reason",
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          ATOMATON_UPDATE_TOKEN: "${{ secrets.ATOMATON_UPDATE_TOKEN }}",
          REPO: "${{ github.repository }}",
          NUMBER: "${{ inputs.number }}",
        },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, autoMergeRef, { repo: "\${REPO}", number: "\${NUMBER}" })}\n`,
      }),
    ],
  );
}

export const atomatonValidatePr = new Workflow("atomaton-validate-pr", {
  name: "Atomaton Validate PR",
  // The run's own name, carrying the pull request it is validating (#1318).
  //
  // This run is one of the runs `liveRunForNode` counts (`adapters/github/run-status.ts`),
  // and that read learns the node from the display title — so without this, a validation
  // in flight was invisible to every "is anything running for this node" question, and the
  // expiry for a wait that never concluded told a person nothing was running while this
  // workflow was running. `#N` alone is the shape the entry workflows write, because the
  // title cannot carry anything `run-name` cannot read before a job starts, and the agent
  // this validation dispatches is decided at its end.
  "run-name": "#${{ inputs.number }}",
  // Cast for the same upstream reason atomaton-runner.wac.ts casts: the generated
  // `WorkflowDispatchInput.default` type is a json-schema-to-typescript quirk.
  // Structurally this is valid `workflow_dispatch` YAML.
  on: {
    workflow_dispatch: {
      inputs: {
        number: { description: "Pull request number", required: true, type: "string" },
        branch: { description: "Head branch of the pull request", required: true, type: "string" },
        // No `reviewer` and no `engineer`. Both names are read from the pull
        // request itself -- the `/<agent>` line in its body, and the
        // `atomaton:origin-agent` tag naming whoever opened it -- so a dispatch
        // argument would be a second answer that goes stale the moment the pull
        // request is validated again. See `validate-pull-request.ts`.
        ask: {
          description:
            "Ask comment id this validation was started for — the person's command, the push comment, the parked ending (#822). Empty when a merge or a body-named request started it; the request the dispatched run answers is read from the pull request itself (#1230)",
          required: false,
          type: "string",
          default: "",
        },
        asked_by_person: {
          description: "Whether a person asked for this run, which decides whether the CI-waiting comment is posted for them",
          required: false,
          type: "string",
          default: "false",
        },
        ci_run: {
          description:
            "CI run id that resumes a validation waiting on the shipped CI, set by that run's last job or by the patrol. Empty otherwise",
          required: false,
          type: "string",
          default: "",
        },
      },
    },
  } as unknown as GWT.Workflow["on"],
  permissions: {
    ...ATOMATON_WORKFLOW_PERMISSIONS,
    // Writing the mirrored check run. Without this the pull request can never
    // satisfy a required status check -- see validate-pull-request.ts.
    checks: "write",
  },
}).addJobs([
  machineryJob,
  definitionsJob,
  ...startJob(
    "validate",
    {
      ghCalls: "data-branch",
      "runs-on": runsOn("default"),
      // The longest wait a check plan can be given, plus what this job does either side
      // of it. Both numbers are `domain/delivery/wave-plan.ts`'s: the script's own
      // deadline is derived from `checks.jobs` and clamped to `WAIT_CEILING_MINUTES`, so
      // this is always the longer of the two and the wait is reported as "no
      // conclusion" (with a failing check written) rather than the job being killed here
      // with nothing recorded.
      "timeout-minutes": WAIT_CEILING_MINUTES + WAIT_MARGIN_MINUTES,
      // One validation per pull request at a time. A second push while the first
      // is still polling would otherwise race to write the same check.
      concurrency: {
        group: "atomaton-validate-${{ inputs.number }}",
        "cancel-in-progress": true,
      },
      // `statuses: read` for the provenance status that decides whether this is the
      // auto-merge job's. Never `write`: this job runs the pull request's tree.
      permissions: { ...ATOMATON_WORKFLOW_PERMISSIONS, checks: "write", statuses: "read" },
      outputs: { auto_merge: validateStep.outputs.auto_merge },
      // The verdict is the last word, so it waits for both stages — and runs whatever they
      // concluded, because the one thing this job must never do is leave the pull request with
      // a required context that never moves. A stage that failed is folded into the report
      // above rather than ending the run here (#1375).
      needs: [machineryJob, definitionsJob],
      if: JobCondition.always(),
    },
    [
      defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
      // With its history, unlike every other data checkout: the overwrite check reads
      // the commit that wrote this tree out of the branch's log, and a shallow clone
      // would answer "no such commit" about every genuine update.
      dataCheckout("Checkout the pull request's own tree, as data", {
        ref: "${{ inputs.branch }}",
        path: PR_HEAD_DIR,
        "fetch-depth": 0,
      }),
      ...setupBunSteps(),
      // The version the runner would install by default. A dispatch that overrides
      // `atoma_version` for a RUN is not reflected here, so the validation reads the
      // deliverable as the default-version binary does — which is what a repository
      // that never overrides it gets, and what an adopter's next run will use.
      ...installAtomaCliSteps(ATOMA_DEFAULT_VERSION),
      overwriteStep,
      runsOnWarningsStep,
      deliverableStep,
      validateStep,
      // Through `scripts/dispatch-agent.ts`, and so through `adapters/actions/dispatch.ts`, rather
      // than the `gh workflow run atomaton-runner.yml` written here before. That copy
      // refused no closed target and wrote no ops-log entry — the guarantees
      // `dispatchRunner` exists to make unforgettable, and this was one of the two
      // call sites that had forgotten them.
      //
      // Nothing is echoed afterwards. The old line said "Dispatched ..." whether or
      // not anything had been, and a refusal now says so itself.
      new TypedOutputsStep({
        name: "Dispatch the agent the result calls for",
        // Empty when the verdict dispatches nobody: CI never reported (there is no
        // defect to hand anyone, so the failing check stands and a human picks it
        // up), the thread names no agent, or the thread's ball is somewhere other
        // than a call waiting for this answer -- a run in flight, a chain already
        // carrying the call, a turn handed back to a person. Nothing is posted on
        // those verdicts either: the run that holds the turn says the next word,
        // and a red verdict has already left its failure comment.
        if: `${validateStep.rawOutputs.next_agent} != ''`,
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          // Where the dispatch writes its ops entry: the same path the runner gives its
          // own steps, so the record lands in a run directory rather than in `/tmp`,
          // where `adapters/runner/ops-log.ts` puts it when nobody says otherwise.
          // Unset, this dispatch — and the `dispatch-attempt` entries a refused one
          // writes (#938) — went to a path nobody reads, on a machine that keeps none of
          // it. This job has no run directory of its own, so the step creates one.
          ATOMATON_OPS_LOG: `${RUN_DIR_EXPR}/atomaton_ops.log`,
          AGENT: validateStep.outputs.next_agent,
          NUMBER: "${{ inputs.number }}",
          SUMMARY: validateStep.outputs.summary,
          VERDICT_PASSED: validateStep.outputs.verdict_passed,
          REPO: "${{ github.repository }}",
          // The request the run this step starts answers (#1230), as the verdict read it
          // off the thread: a comment's id, or the pull request's own body. It replaces
          // `inputs.ask` here — that input names what THIS validation was started for
          // (the person's command, the push comment, the `awaiting-checks` result), which
          // is a different question from what the pull request asks for now, and reading
          // it as the dispatch's ask is what left a body-named reviewer unstarted.
          CLAIM_KIND: validateStep.outputs.next_claim_kind,
          CLAIM_ID: validateStep.outputs.next_claim_id,
        },
        run: `mkdir -p "${RUN_DIR_EXPR}"
${scriptCommandWithArgs(WORKTREE_MACHINERY, dispatchAgentRef, {
          agent: "\${AGENT}",
          number: "\${NUMBER}",
          type: "pr",
          repo: "\${REPO}",
          // This dispatch fulfils the request the pull request carries — the command a
          // person typed, the push comment, or the reviewer line its body was opened
          // with (#1230). Naming it is what replaces the outstanding-request check
          // (the request's own claim is verified instead, #283) and what stops an
          // ask-less dispatch being refused in silence: the claim is a value, not an
          // id that may be empty, so "answers a request but names none" cannot be
          // written. A thread whose ball moved while CI ran — a reviewer already
          // dispatched and finished — refuses quietly.
          "claim-kind": "\${CLAIM_KIND}",
          "claim-id": "\${CLAIM_ID}",
          // This workflow run's id (#194): a refusal here — the pull request closed
          // while CI ran — ends the wait it was fulfilling, and the refused ending
          // written on the notice is what tells the thread so. Without it the ask
          // would stay an open promise nothing answers.
          "run-id": "${{ github.run_id }}",
          // What this run's verdict said about the work, so the claim's verification
          // can tell a verdict it would re-deliver (#282) from the fix push it exists
          // to hand back to the reviewer: green confirms the thread's newest
          // `returned` verdict, red refutes it and the retry goes.
          "verdict-passed": "\${VERDICT_PASSED}",
          context: "validation of #\${NUMBER} finished: \${SUMMARY}",
        })}
`,
      }),
      // The other half of the dispatch above, and the reason #821 exists: a pull
      // request opened with `reviewer: ""` names nobody, so the green verdict
      // dispatches nobody and the pull request sat with no label saying it was a
      // person's turn. `unattendedNotice` told them on the pull request; the label is
      // the same fact where a board or a filter reads it.
      //
      // The conditions are this step's whole safety argument, so both are on the
      // verdict rather than re-read here. `next_agent == ''` is "nobody was
      // dispatched"; `hand_to_person == 'true'` is the script's own answer that the
      // verdict was GREEN and the thread's ball was free or parked. Red is excluded
      // deliberately: `applyTurnLabels("with-person")` runs the hand-off check
      // (#632), which dispatches a validation for a required check that is missing or
      // failing on the head — on red, every time — and that validation's verdict would
      // land back here. Green means the mirror this run just wrote is passing, so the
      // check skips. See `handsToPerson` for the whole rule.
      //
      // The label write is `manage-turn-labels`'s own, not a second copy: it removes
      // `in-progress` as it adds `waiting-for-person`, and it writes nothing on a node
      // that closed while CI ran (#352).
      //
      // The anchor rides with it (#1043): without `--ask` the script's shared handover
      // judgment is never asked, so a person's `/reviewer` written while the dispatch
      // step was deciding, or a parallel validation that claimed the same ask, got
      // `waiting-for-person` written under a run that is already going. `--ask` is the
      // comment this validation was started for and `--run-id` this workflow run's own
      // id, the same pair the expiry step below carries.
      new TypedOutputsStep({
        name: "Move the turn labels: a green verdict with nobody to start hands the pull request to a person",
        if:
          `${validateStep.rawOutputs.next_agent} == '' && ` +
          `${validateStep.rawOutputs.hand_to_person} == 'true'`,
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          NUMBER: "${{ inputs.number }}",
          ASK: "${{ inputs.ask }}",
          RUN_ID: "${{ github.run_id }}",
          // The ending the verdict wrote moments ago, when it wrote one (#1347). A park the
          // green verdict wrote off leaves a turn event newer than the ask the anchor would
          // otherwise name, and a hand-back reads a newer turn event as the thread having
          // moved — so the move anchors on the ending that is this validation's own word.
          // Empty when the verdict wrote nothing, and the anchor falls back to the ask.
          PARK_RECORD: validateStep.outputs.park_record,
        },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, manageTurnLabelsRef, { act: "giving-back", number: "\${NUMBER}", repo: "\${{ github.repository }}", ask: "\${ASK}", "run-id": "\${RUN_ID}", "ending-comment-id": "\${PARK_RECORD}" })}\n`,
      }),
      // The one verdict that leaves nobody to run and a node held for a wait that will
      // not finish (#937): a validation whose CI never concluded. A machinery-asked
      // validation is holding a node that ended `awaiting-checks` — the guard is on and
      // the thread's newest word is `waiting` — so "nobody was dispatched" here means the
      // wait expires, and the turn is a person's.
      //
      // `next_agent == ''` is the fact the notice claims, and it is what keeps the other
      // two verdicts that reached no CI answer out of here. `conclusion` is empty for
      // them too — `deliverable-invalid` never ran CI at all and `dispatch-refused` is
      // what it says — but both of them carry a next agent and the dispatch step above
      // starts it. Telling a person "nothing is running now" while that run starts, and
      // writing `waiting-for-person` under a run that is about to write `running`, is two
      // labels settling in whichever order the runs finish.
      //
      // `handsToPerson` is `passed`-only on purpose (red dispatches the fix, and the
      // hand-off check would loop — see above), so this is where that rule's other side
      // lives: `expire-checks-wait.ts` hands back with `handoffCheck: false`, for the same
      // reason red is excluded there.
      //
      // Not for a person's command either: `asked_by_person` means somebody typed
      // `/<agent>`, and #822's take-down already names them — a second notice would be
      // the same fact twice, with the labels moved under a run that person just asked
      // for.
      //
      // The ask rides along (#961): the wait's own ending is the comment it names, and
      // the expiry re-reads the thread against it before it says a person's turn came —
      // a wait that went stale behind a newer dispatch, claim or verdict stands down
      // instead of posting a notice nothing running disagrees with.
      new TypedOutputsStep({
        name: "Hand the node back: the checks this wait was for never concluded",
        if:
          `${validateStep.rawOutputs.next_agent} == '' && ` +
          `${validateStep.rawOutputs.conclusion} == '' && ` +
          `${validateStep.rawOutputs.cannot_check} != 'true' && ` +
          // A validation that stopped to wait for CI reached no conclusion on purpose.
          `${validateStep.rawOutputs.parked} != 'true' && ` +
          "inputs.asked_by_person != 'true'",
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          REPO: "${{ github.repository }}",
          NUMBER: "${{ inputs.number }}",
          ASK: "${{ inputs.ask }}",
          // The run the validation waited on. The expiry reads it again at the moment it
          // writes, so the notice says what that run is doing then — the validation's own
          // read is seconds old by the time this step runs, and a notice that described
          // what waits usually do was wrong about a run still sitting in the queue
          // (#1158).
          CI_RUN: validateStep.outputs.ci_run,
        },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, expireChecksWaitRef, {
          repo: "\${REPO}",
          number: "\${NUMBER}",
          why: "no-conclusion",
          ask: "\${ASK}",
          "ci-run": "\${CI_RUN}",
        })}\n`,
      }),
      // Any step above failing would otherwise leave the turn with nobody (#2195). Read off
      // `job.status`, so a failed job this one `needs` and a superseded (cancelled) run do not
      // start it.
      new TypedOutputsStep({
        name: "Hand the node back: the validation failed",
        // Not after a parked wait, which CI's end resumes. A verdict is no such promise: the
        // step that acts on it may be the one that failed.
        if: `always() && job.status == 'failure' && ${validateStep.rawOutputs.failure_reported} != 'true' && ${validateStep.rawOutputs.parked} != 'true'`,
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          REPO: "${{ github.repository }}",
          NUMBER: "${{ inputs.number }}",
          ASK: "${{ inputs.ask }}",
        },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, reportValidationFailureRef, {
          repo: "\${REPO}",
          number: "\${NUMBER}",
          ask: "\${ASK}",
        })}\n`,
      }),
    ],
  )
    .then((validateJob) => autoMergeJob(validateJob))
    .jobs(),
]);
