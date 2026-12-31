import { PLAN_RUNS_ON_ENV, runsOn } from "./actions/runs-on.ts";
import { Workflow, type GeneratedWorkflowTypes as GWT } from "@github-actions-workflow-ts/lib";
import { ActionsCheckoutV4 } from "@github-actions-workflow-ts/actions";
import { Condition, countGhCallLine, DefinedJob, JobCondition, SCRIPT_JOB_TIMEOUT_MINUTES, TypedOutputsStep } from "./actions/base.ts";
import {
  COMMANDS_VAR,
  matrixJob,
  matrixSecretEnv,
  RUN_DECLARED_COMMANDS,
} from "./actions/declared-job.ts";
import { DEFAULT_CHECK_TIMEOUT_MINUTES, WAVE_SLOTS, waveOutput } from "../domain/delivery/wave-plan.ts";
import { waveFallbackRun } from "./actions/wave-fallback.ts";
import { EXPORTED_MACHINERY, scriptCommand, scriptCommandWithArgs, scriptFile, WORKTREE_MACHINERY } from "./actions/script-call.ts";
import { dataCheckout, defaultBranchCheckout, machinerySteps } from "./actions/machinery-checkout.ts";
import { scriptArrivalRun } from "./actions/script-arrival.ts";
import { ATOMA_DEFAULT_VERSION, installAtomaCliSteps } from "./actions/atoma-cli.ts";
import { renameSecretSlots } from "./actions/secret-slots.ts";
import { PR_TREE_VAR } from "../domain/delivery/declared-secrets.ts";
import { CHECK_JOB_NAME } from "../domain/delivery/required-check.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { environmentSetupSteps } from "./actions/environment-setup.ts";
import { ref as checkLiveToolsRef } from "../entrypoints/machinery/check-live-tools.ts";
import { ref as scanSecretsRef } from "../entrypoints/machinery/scan-secrets.ts";
import { ref as planChecksRef } from "../entrypoints/machinery/plan-checks.ts";
import { ref as checkVerdictRef } from "../entrypoints/machinery/check-verdict.ts";
import { ref as launchGateRef } from "../entrypoints/machinery/launch-gate.ts";
import { ref as launchGateWaitingRef } from "../entrypoints/machinery/launch-gate-waiting.ts";
import { ref as signalValidationRef } from "../entrypoints/machinery/signal-validation.ts";

/** The step of the verdict job that finds the parent branch, and the job that settles its launch. */
const LAUNCH_PARENT_STEP_ID = "launch_parent";
const LAUNCH_GATE_JOB = "launch-gate";

// Runs whatever config.yaml's `checks` says verifies this project.
//
// It exists so that a project's verification is something an agent can write.
// GITHUB_TOKEN is refused on `.github/workflows/**` by identity -- on every path
// and every branch, measured -- so an agent asked to set up CI for a new
// repository cannot author a workflow. It can author configuration, and this
// workflow is the fixed shell that runs it. Nothing here changes per project;
// everything that does lives in config.yaml.
//
// A repository that already has CI does not need this: name that workflow in
// `checks.your_workflow` instead, and the jobs say so and pass rather than failing
// over an empty list. The two are alternatives -- declaring both is a configuration
// error, not a precedence rule.
//
// ## One list, read from the default branch, run in two kinds of job
//
// The commands always come from the default branch, and nothing here DECIDES anything
// from the pull request's tree: a pull request cannot add a check, rename one, or
// widen the secrets one receives. What that tree IS depends on what the entry named,
// and the two paragraphs below are the whole of the difference.
//
// An entry that named none becomes a matrix entry in a `checks-w<n>` job: the pull
// request is its working tree, so a command reads the change in place, and its step has
// nowhere to put a credential at all -- not an empty slot list, which is a fact about
// today's configuration rather than a property of the workflow. See
// `runWithoutCredentials`.
//
// An entry that named `secrets` becomes a matrix entry in `credentialled-checks-w<n>`,
// and there the working tree is the DEFAULT BRANCH and the pull request is a path to
// read at `$ATOMATON_PR_TREE`. The asymmetry is the whole of the rule: a credential beside a
// command means that command must be one a person released, so `./scripts/x.sh`
// resolves to the released file rather than to whatever the pull request put at that
// path. An entry that wants to execute the change is an entry that names no secret.
//
// ## Waves, and why the split happens inside one
//
// `<n>` is the entry's `wave`: entries in one wave run at the same time, and a wave
// starts when the one before it has finished, so a check that has to see what another
// one produced says so instead of joining one long command. The two kinds of check are
// therefore split WITHIN a wave — one job each per slot, chained to the slot before —
// rather than once across the list, which would have put every credentialled check in
// one job racing every uncredentialled one whatever the waves said.
//
// Five slots, because a workflow cannot open a job per item of data it does not have;
// `wave` above five is refused when the configuration is read. A run packs its own
// selection again, so a wave nobody selected is not a hole to wait in.
//
// ## One trigger, dispatched from this branch, checking that branch's pull request
//
// `workflow_dispatch` is the only trigger, and where it is dispatched from is the
// rule this workflow rests on: the default branch, with the pull request's head
// commit handed in as `pr_head`. A `workflow_dispatch` run takes its
// workflow file from the ref it was dispatched at, so dispatching at the pull
// request's branch would put that branch's copy of this file -- and of every script
// it calls -- in charge of judging itself. That is what a self-applied release broke
// on once already: the rename landed on both sides at different times, and the
// pull request's text called the default branch's tool by a name it no longer had.
// Here the machinery and this file are always the same tree, and the pull request is
// only ever a `ref:` to check out.
//
// So the pull request's tree is DATA. Three of the jobs below check it out at
// `inputs.pr_head` to run a project's commands in it, and none of them reads a
// decision out of it; the planning job never checks it out at all. It asks that commit
// one question -- what happened to a script the machinery does not have -- by reading
// one blob out of the object database (`scriptArrivalRun`), which is a fetch and a
// `cat-file`, not a checkout and not a command.
//
// ## How a person's pull request arrives
//
// An agent's pull request is opened with GITHUB_TOKEN, and GitHub holds the
// `pull_request` run such an event would start at `action_required` -- so nothing
// dispatches this workflow for one, and `create_pr` and `commit_and_push` dispatch
// validation themselves. A person's pull request has no such dispatch behind it, so
// `atomaton-pr-entry` listens on `pull_request_target` and hands it to
// `dispatch-pr-validation.ts`; validation is what starts this workflow, from the
// default branch, for both kinds of pull request. Nothing here needs to tell them
// apart.

/** The job name a wave's `checks` job is built from: `checks-w1`, `checks-w2`, … */
const CHECKS_JOB_PREFIX = "checks";
/** And the same for the entries that named their own secrets. */
const CREDENTIALLED_CHECKS_JOB_PREFIX = "credentialled-checks";

/**
 * The wave slots the two matrix jobs are written out for, and the plan outputs they read.
 *
 * Written out because a workflow cannot open a job per item of data it does not have:
 * five slots are five jobs in the file, and the sixth wave a project could declare has
 * no job to run in — which is why `wave` above five is refused at configuration time
 * rather than silently dropped. `domain/delivery/wave-plan.ts` holds the number.
 */
const waveOutputNames = WAVE_SLOTS.flatMap((slot) => [
  checkOutput(slot, "PLAIN"),
  checkOutput(slot, "SECRET"),
]);

/** The `jq` over a pre-wave list that keeps the entries of one kind, with a timeout. */
const legacyKind = (named: "== 0" | "> 0"): string =>
  `[.[] | select((.secrets // []) | length ${named})] | map(. + {timeout_minutes: (.timeout_minutes // ${DEFAULT_CHECK_TIMEOUT_MINUTES})})`;

/**
 * What the plan step does when the default branch's planner predates the waves.
 *
 * The pre-wave planner published one list and the workflow split it by whether an entry
 * named a secret — the rule `CHECK_SPLITS` applies to a wave-capable planner's entries,
 * written here as `jq` again because the list arrives from a release this tree cannot
 * call into, and `jq` is what the pre-wave workflow split it with. Both say the same
 * thing: no secret slots means the pull request's own tree, a named secret means the
 * default branch's. See `actions/wave-fallback.ts` for the rest.
 */
function checkWaveFallback(): string {
  return waveFallbackRun({
    probe: checkOutput(WAVE_SLOTS[0], "PLAIN"),
    slots: [
      { output: checkOutput(WAVE_SLOTS[0], "PLAIN"), repack: legacyKind("== 0") },
      { output: checkOutput(WAVE_SLOTS[0], "SECRET"), repack: legacyKind("> 0") },
      ...WAVE_SLOTS.slice(1).flatMap((slot) => [
        { output: checkOutput(slot, "PLAIN") },
        { output: checkOutput(slot, "SECRET") },
      ]),
    ],
    degraded: {
      output: "degraded",
      // Counted by the verdict, whose wording this continues: what did not run, and why.
      value: "the default branch's planner predates the wave outputs and published no list to repack",
    },
    repacked:
      "The planner on the default branch predates the wave outputs; its one list was repacked into wave 1, split by whether an entry named a secret, and the checks run as the previous release ran them. This clears once the upgrade reaches the default branch.",
    unrepackable:
      "The planner on the default branch predates the wave outputs and published no list to repack, so no check could be planned. The verdict counts this run as degraded, and it clears once the upgrade reaches the default branch.",
  });
}

/** One output per wave slot and kind, plus the degrade record. */
type CheckWaveOutput =
  | `w${1 | 2 | 3 | 4 | 5}_uncredentialled`
  | `w${1 | 2 | 3 | 4 | 5}_credentialled`;

/** The plan output one wave slot's job reads, for the two kinds of check. */
type CheckKind = "PLAIN" | "SECRET";
function checkOutput(slot: number, kind: CheckKind): CheckWaveOutput {
  return waveOutput(slot, kind === "PLAIN" ? "uncredentialled" : "credentialled") as CheckWaveOutput;
}
/** Atomaton's own check, which is nobody's configuration to remove. */
const TOOLS_JOB_NAME = "atomaton-tools";
/** The step inside it that runs the guard, which is what a degrade is recorded on. */
const TOOLS_CHECK_STEP_ID = "check-tools";

/** Publishes both matrices. One job, because there is one list to read. */
const PLAN_JOB = "plan-checks";
const PLAN_STEP_ID = "plan";

/**
 * The pull request's head commit, as the dispatch names it.
 *
 * A commit SHA rather than a branch name, and that is the containment: the tree
 * checked out is a fixed thing, it is fetched by `actions/checkout` and nothing else,
 * and no job here can be pointed at a branch that has since moved.
 *
 * Empty is not a hole: `actions/checkout` treats an empty `ref:` as the ref the run was
 * dispatched at -- the branch this workflow was started from before the input existed --
 * and the one dispatch that arrives without the input is a person's manual one. See the
 * input's own comment.
 */
const PR_HEAD_REF = "${{ inputs.pr_head }}";

/**
 * Where that head is read from inside a `run:`.
 *
 * The same value the checkouts take as their `ref:`, handed to a step as a variable so
 * the shell can ask whether that commit carries a script the machinery is missing. Empty
 * is an inputless dispatch (a person's manual run), which is a failure rather than a
 * skip -- see `scriptArrivalRun`.
 */
const PR_HEAD_VAR = "PR_HEAD";

/** Where the pull request is put for a credentialed check's commands to read. */
const PR_TREE_DIR = ".atomaton-pull-request";

/**
 * Read `checks` from the default branch and publish it as a step output.
 *
 * The planner is the machinery's, from the same checkout the config comes from --
 * both the default branch's, because that is the ref this workflow is dispatched at.
 * The pull request's own copy of the planner is never reached: this job does not
 * check the pull request out at all.
 *
 * The one run where the planner is not on the default branch is the pull request that
 * CARRIES it: here, and in every adopter applying a release, the change is judged by a
 * default branch older than the file. `scriptArrivalRun` measures that claim against the
 * pull request's own commit rather than taking it on trust -- a change that has the
 * script at its deployed path may skip with an empty list, and any other change fails --
 * and the skip is published as `degraded` for the verdict to count. An empty answer and
 * an unaskable question used to look identical afterwards; only one of them is a project
 * with no such check.
 */
const planStep = new TypedOutputsStep(
  {
    name: "Read `checks`",
    id: PLAN_STEP_ID,
    shell: "bash",
    env: { [PR_HEAD_VAR]: PR_HEAD_REF, ATOMATON_RUNS_ON: PLAN_RUNS_ON_ENV },
    run:
      scriptArrivalRun(WORKTREE_MACHINERY, planChecksRef, {
        prHeadVar: PR_HEAD_VAR,
        blocked: "no check could be planned",
        reason: "this change carries it",
        output: "degraded",
        // The permitted skip publishes every slot as empty, not only the degrade: the
        // wave jobs read those outputs to decide whether they run, and `fromJSON` of a
        // value that was never written is not an empty matrix.
        degraded: waveOutputNames.map((name) => `echo "${name}=[]" >> "\$GITHUB_OUTPUT"`),
      }) +
      // The planner is read from the default branch and this file is not, so during an
      // upgrade the two can be different releases. See `checkWaveFallback`.
      checkWaveFallback(),
  },
  [...waveOutputNames, "degraded"],
);

/**
 * Publishes each wave's two matrices. A separate job, because `strategy` is read before
 * any step runs.
 *
 * One output per slot rather than one list: the wave a job reads is the wave it runs,
 * and which entries are in it — including the split by whether an entry named a
 * secret — was decided by the planner, from the tree that owns the list.
 */
const planChecksJob = new DefinedJob<Record<CheckWaveOutput | "degraded", string>>(
  PLAN_JOB,
  {
    "runs-on": runsOn("default"),
    "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
    permissions: { contents: "read" },
    outputs: {
      ...(Object.fromEntries(
        waveOutputNames.map((name) => [name, `\${{ steps.${PLAN_STEP_ID}.outputs.${name} }}`]),
      ) as Record<CheckWaveOutput, string>),
      // Carried out of the job so the verdict can count it. A job output is the only
      // surface another job reads, and a degrade recorded nowhere else is a warning.
      degraded: `\${{ steps.${PLAN_STEP_ID}.outputs.degraded }}`,
    },
  },
  [
    defaultBranchCheckout("Checkout the default branch, which decides what runs"),
    ...setupBunSteps(),
    planStep,
  ],
);

const CHECK_ENV = {
  [COMMANDS_VAR]: "${{ toJSON(matrix.commands) }}",
};

/** The `environment.extras` this entry's `extras` names, and only those. */
const CHECK_EXTRAS = { names: "${{ toJSON(matrix.extras) }}" } as const;

/**
 * An entry that named no secret, and a step with nowhere to put one.
 *
 * Two steps rather than one shared by both kinds of entry, and the duplication is the
 * point. A single step carrying the secret slots would have held them empty here,
 * because this entry named none — which makes the guarantee "the list happens to be
 * empty" instead of "there is nowhere to write one". The first is a fact about today's
 * configuration; the second is a property of the workflow, and it is the one
 * `reserved-names.test.ts` holds this to.
 */
function runWithoutCredentials() {
  return new TypedOutputsStep({
    name: "Run this check's commands",
    shell: "bash",
    // No `GH_TOKEN`: these commands are the pull request's own code. The default branch's
    // name is what `scan-secrets.ts` cannot ask a private origin for without one.
    env: { ...CHECK_ENV, ATOMATON_DEFAULT_BRANCH: "${{ github.event.repository.default_branch }}" },
    run: RUN_DECLARED_COMMANDS,
  });
}

/**
 * An entry that named secrets, handed those and no others.
 *
 * Its commands run in the default branch's tree, which is why a relative path in one of
 * them cannot be a file the pull request wrote. The pull request is here instead — as a
 * path, `$ATOMATON_PR_TREE`, under the same rule `validate-deliverable.ts` states about
 * `--root`: data, never code.
 */
function runCredentialledChecks() {
  return new TypedOutputsStep({
    name: "Run this check's commands",
    shell: "bash",
    env: {
      ...matrixSecretEnv(),
      [PR_TREE_VAR]: `\${{ github.workspace }}/${PR_TREE_DIR}`,
      ...CHECK_ENV,
      // Checks routinely need a token (`gh`, an authenticating registry), and here the
      // commands are the default branch's. It grants `contents: read` and no more.
      GH_TOKEN: "${{ github.token }}",
    },
    run: renameSecretSlots() + "\n" + RUN_DECLARED_COMMANDS,
  });
}

/** One check's problem should not hide another's, so no wave stops at the first failure. */
const CHECK_MATRIX = { failFast: false, permissions: { contents: "read" } } as const;

/**
 * The secret scan's history, on a repository a tokenless check cannot fetch from.
 *
 * A public one needs no step: the scan fetches for itself. The token is this step's
 * alone, and the flags keep bun from loading the pull request's `bunfig.toml` and `.env`
 * into a process that holds it.
 */
function fetchHistoryOfPrivateRepository() {
  return new TypedOutputsStep({
    name: "Fetch the history the secret scan reads",
    if: Condition.of("github.event.repository.private"),
    // A job that reads no history must not fail on this; the scan fails by itself without it.
    "continue-on-error": true,
    shell: "bash",
    env: {
      ATOMATON_FETCH_TOKEN: "${{ github.token }}",
      ATOMATON_DEFAULT_BRANCH: "${{ github.event.repository.default_branch }}",
    },
    run: `bun --config=/dev/null --no-env-file run ${scriptFile(EXPORTED_MACHINERY, scanSecretsRef)} --fetch-only\n`,
  });
}

/**
 * The plain checks move the machinery out of the pull request's tree; see `plainCheckSteps`.
 * They run its code on the default branch's run, so they may only read the cache (#2503).
 */
const PLAIN_CHECK_MATRIX = { ...CHECK_MATRIX, machinery: EXPORTED_MACHINERY, cacheMode: "read" } as const;

/** What a check that named no secret runs: the pull request's tree, and no credential slot. */
function plainCheckSteps(): readonly unknown[] {
  return [
    // One commit. A command that reads history fetches what it reads (`scan-secrets.ts`).
    new ActionsCheckoutV4({
      name: "Checkout the pull request",
      with: { ref: PR_HEAD_REF, "fetch-depth": 1, "persist-credentials": false },
    }),
    // Two trees, because the two play two parts: the pull request's is where the
    // project's commands run, and the default branch's -- the machinery -- is what
    // `environment.setup_commands` are read from and where the tool servers' own files
    // live. Which of the two every script below comes from is an argument at its call
    // site, so this job cannot read a script out of the tree it is judging.
    ...machinerySteps({ persistCredentials: false }),
    ...setupBunSteps(),
    // Before the first step that runs the pull request's code, which is the next one.
    fetchHistoryOfPrivateRepository(),
    ...environmentSetupSteps(EXPORTED_MACHINERY, CHECK_EXTRAS, { restoreOnly: true }),
    runWithoutCredentials(),
  ];
}

/**
 * What a check that named secrets runs: the default branch's tree, plus those secrets.
 *
 * The tree is the difference, and it is the one that matters. Commands here resolve
 * against what a person released, so a pull request editing `scripts/check-cloud.sh`
 * cannot have that edit run with a credential in the environment; the pull request is
 * checked out beside them as data and named by `$ATOMATON_PR_TREE`.
 */
function credentialledCheckSteps(): readonly unknown[] {
  return [
    defaultBranchCheckout("Checkout the default branch, whose commands these are"),
    dataCheckout("Checkout the pull request, as data", { ref: PR_HEAD_REF, path: PR_TREE_DIR }),
    ...setupBunSteps(),
    ...environmentSetupSteps(WORKTREE_MACHINERY, CHECK_EXTRAS),
    runCredentialledChecks(),
  ];
}

/**
 * The wave jobs: two per slot, each waiting for the slot before it.
 *
 * The two kinds of check have to split WITHIN a wave rather than once across the list.
 * Called once, the split would put every uncredentialled check in one job and every
 * credentialled one in another, and the two would run at the same time however the
 * waves were numbered — a check in wave 2 would start before wave 1 had finished.
 *
 * `after` is the previous slot's pair, so a wave starts when both halves of the wave
 * before it have passed or been empty. See `matrixJob` for why a skipped wave has to be
 * allowed through rather than treated as a failed dependency.
 */
const waveJobs: DefinedJob[] = [];
{
  let after: readonly DefinedJob<Record<string, string>>[] = [];
  for (const slot of WAVE_SLOTS) {
    const plain = matrixJob(
      `${CHECKS_JOB_PREFIX}-w${slot}`,
      planChecksJob,
      { output: checkOutput(slot, "PLAIN"), after, ...PLAIN_CHECK_MATRIX },
      plainCheckSteps(),
    );
    const credentialled = matrixJob(
      `${CREDENTIALLED_CHECKS_JOB_PREFIX}-w${slot}`,
      planChecksJob,
      { output: checkOutput(slot, "SECRET"), after, ...CHECK_MATRIX },
      credentialledCheckSteps(),
    );
    waveJobs.push(plain, credentialled);
    after = [plain, credentialled];
  }
}

/**
 * A wave's two jobs, in the order `waveJobs` holds them.
 *
 * The verdict reads a job's result and the plan output that says whether it had anything
 * to run, and the pairing is positional: slot 1 is the first two, slot 2 the next two.
 */
function waveJobAt(slot: number, kind: CheckKind): DefinedJob {
  return waveJobs[(slot - 1) * 2 + (kind === "PLAIN" ? 0 : 1)] as DefinedJob;
}

/**
 * Atomaton's own check: start the tool servers this repository's agents would use and
 * ask what they offer, so a guard that has stopped guarding fails here rather than
 * going unnoticed.
 *
 * Its own job rather than a step in the checks' matrix, and the reason is the matrix:
 * it would otherwise run once per declared check, installing the CLI each time, to ask
 * a question that has one answer. It is also not the project's check --
 * `validate-deliverable.ts` is separate for the same reason. A project that could
 * delete it would be a project that can stop being told.
 *
 * The servers it starts are the ones `.github/atomaton/tools/` holds on the DEFAULT
 * BRANCH: the pull request's tools file, config and definitions are the change being
 * judged, and starting them would be the change deciding what this check is allowed to
 * see. The pull request's tree is checked out beside it because the end-to-end suite
 * below runs there.
 *
 * `degraded` is published so the verdict counts a run in which the guard could not run
 * at all: the job is not a matrix, so a step output and a job output are the only way
 * that state reaches the job that decides the required context.
 */
const toolsJob = new DefinedJob<{ degraded: string }>(
  TOOLS_JOB_NAME,
  {
    "runs-on": runsOn("default"),
    "timeout-minutes": 30,
    permissions: { contents: "read" },
    machinery: EXPORTED_MACHINERY,
    "cache-mode": "read",
    // Runs the end-to-end suite of the tree under test, as this user; see `DefinedJobProps.keptReads`.
    keptReads: false,
    outputs: { degraded: `\${{ steps.${TOOLS_CHECK_STEP_ID}.outputs.degraded }}` },
  },
  [
    new ActionsCheckoutV4({
      name: "Checkout the pull request, as the tree under test",
      with: { ref: PR_HEAD_REF, "persist-credentials": false },
    }),
    ...machinerySteps({ persistCredentials: false }),
    ...setupBunSteps(),
    ...environmentSetupSteps(EXPORTED_MACHINERY, {}, { restoreOnly: true }),
    ...installAtomaCliSteps(ATOMA_DEFAULT_VERSION, { restoreOnly: true }),
    new TypedOutputsStep<"degraded">(
      {
        name: "Check the tool servers against their guards",
        id: TOOLS_CHECK_STEP_ID,
        shell: "bash",
        env: { [PR_HEAD_VAR]: PR_HEAD_REF },
        // The same one-release disagreement the plan step resolves, measured the same
        // way. Here the machinery is the moved checkout: `machinerySteps()` above put
        // its path in `ATOMATON_MACHINERY_ROOT`, and `scriptArrivalRun` measures against
        // that tree, which may predate this script entirely, with the pull request
        // being where the script arrives.
        run: scriptArrivalRun(EXPORTED_MACHINERY, checkLiveToolsRef, {
          prHeadVar: PR_HEAD_VAR,
          blocked: "the tool-server guard could not run",
          reason: "this change carries it",
          output: "degraded",
        }),
      },
      ["degraded"],
    ),
    // The end-to-end suite, in the one job that has the CLI installed.
    //
    // `bun run test` does not include `tests/e2e`, and until this step NOTHING ran it:
    // the suite skips itself without `ATOMA_BIN`, `atoma-cli.ts` installs to
    // `/usr/local/bin`, and the helper looks beside the checkout. So the one part of
    // the suite that starts a real sub-run and reads a real tool result had never run
    // anywhere -- which is why #25 (a delegate that could not read a file) could only
    // be argued about from the outside.
    //
    // Here rather than in the checks' own matrix, and for the reason this job exists at
    // all: it is the one job that installs the CLI, and the matrix would install it once
    // per declared check to run the same suite against the same tree. This job holds no
    // repository secret, so nothing here is a credential a pull request could reach.
    //
    // Guarded, because this workflow SHIPS. The suite and its `test:e2e` script are
    // this template's own, and an adopter's tree usually has neither -- Rust, Go,
    // Python, anything not bun -- where `bun run test:e2e` fails with `Script not
    // found` and turns the required context red over a suite that is not theirs. So
    // the step reports what was verified instead of assuming: the suite where the
    // script exists, and a stated skip where it does not.
    //
    // `grep` rather than `bun run --dry-run`, so a repository with no bun at all is
    // answered by the same shell test rather than failing on a missing binary.
    new TypedOutputsStep({
      name: "Run the end-to-end suite against the real CLI",
      shell: "bash",
      // `ATOMA_BIN` is what the helper looks for, and `/usr/local/bin/atoma` is where
      // the install step puts it. Both platforms: the helper's default is the
      // sibling checkout, which only exists on a developer's machine.
      env: { ATOMA_BIN: "/usr/local/bin/atoma" },
      run: [
        `if [ -f package.json ] && grep -q '"test:e2e"' package.json; then`,
        "  bun run test:e2e",
        "else",
        `  echo "this repository does not carry the template's e2e suite (no test:e2e script in package.json); Atomaton's own suite is verified upstream, not here"`,
        "fi",
        "",
      ].join("\n"),
    }),
    // Nothing here runs `.github/atomaton/scripts/check-live-tools.sh`, and that is a
    // decision rather than an omission. The script builds `dist/` from the checkout,
    // so on a pull request it was the one step that checked the tree a release would
    // ship -- but it lives in a directory no release delivers, so a shipped workflow
    // naming it fails on every adopter with `No such file or directory`. Dropping it
    // costs this repository the pull-request-time answer and nothing else: the
    // release-time run in `publish-release.sh` covers the tree after the merge, and
    // that cost is stated in `CONTRIBUTING.md`. An adopter loses nothing, because on
    // their tree the step above reads the deliverable itself.
  ],
);

/**
 * The one job a ruleset names, and all it does is agree with the jobs before it.
 *
 * A required context has to be a fixed string, and the jobs doing the work are not:
 * a matrix entry is reported as `credentialled-checks (cloud-names)`. A required
 * context that stops existing is not a check that fails — it is every pull request
 * waiting on a name nothing reports, and an administrator is needed to undo it. So
 * the name is a constant this job is keyed by, and the shipped ruleset is written
 * from the same one (`domain/delivery/required-check.ts`).
 *
 * `if: always()`, because a job skipped by a failed dependency reports nothing, which
 * a required check cannot distinguish from success that has not arrived yet. The
 * verdict is read from the results instead.
 *
 * ## `skipped` is two states, and only one of them is a pass
 *
 * An empty wave's job is skipped: a project that declared no such check, or a wave this
 * run's selection did not reach. That is a pass.
 *
 * A wave AFTER a failure is skipped too — GitHub stops the chain — and its result is
 * the same word. Read as a pass, a run in which wave 1 failed and waves 2 and 3 never
 * ran would report a green required check with a failing check job in it. So the
 * verdict does not read the word alone: each wave job is paired with the plan output
 * that says whether it had entries to run, and a wave that was planned and did not
 * report `success` fails this job. The failing wave itself reports `failure`, which is
 * the other half of the same answer.
 *
 * What it adds to that is the count. A job that skipped because a script was not on the
 * machinery root publishes `degraded`, and the numbers below are how many jobs did —
 * zero on an ordinary run, which is what makes "none of this ran" a state that can be
 * read rather than a warning to be remembered.
 *
 * The decision itself is `entrypoints/machinery/check-verdict.ts`, which is why this job
 * checks a tree out where it used to need none: the branch structure above is not
 * expressible in an expression, and a step is the one place it could not be tested.
 */
export const checkResultJob = new DefinedJob<Record<"parent", string>>(
  CHECK_JOB_NAME,
  {
    // The planning job too. A list that could not be read is not a project with no
    // checks: the wave jobs are skipped either way, and a verdict that read only them
    // would call a malformed `checks` a pass.
    needs: [planChecksJob, ...waveJobs, toolsJob],
    if: JobCondition.always(),
    "runs-on": runsOn("default"),
    "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
    // `issues: read` is for the launch record on the parent's thread. A public repository
    // answers that read without it; a private one refuses it, and the held launch stayed held.
    permissions: { contents: "read", issues: "read" },
    // The parent whose launch this run's commit may be holding up, for `launch-gate`.
    outputs: { parent: `\${{ steps.${LAUNCH_PARENT_STEP_ID}.outputs.parent }}` },
  },
  [
    defaultBranchCheckout("Checkout the default branch, which holds the verdict"),
    ...setupBunSteps(),
    // Which parent branch has this commit as its head, if any. It is a lookup, not a
    // decision: a branch name is the only thing read, from the API and never from the
    // tree, and the step only reads (the branches, then the parent's thread). It runs BEFORE the verdict
    // because a red verdict fails the job and skips every later step. `launch-gate`
    // does the rest, in a job of its own so that `actions: write` and `issues: write`
    // are held by a job that runs none of the branch's code.
    //
    // Any run answers, whoever dispatched it: a launch waiting on this commit is found by
    // its SHA, so a person's rerun or a pull request's validation clears it as well.
    new TypedOutputsStep(
      {
        name: "Find the parent branch whose head this commit is",
        id: LAUNCH_PARENT_STEP_ID,
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}", [PR_HEAD_VAR]: PR_HEAD_REF },
        run: [
          'parent=""',
          'if [ -n "${PR_HEAD}" ]; then',
          `  ${countGhCallLine(["api", "repos/o/r/commits/:sha/branches-where-head"])}`,
          '  parent=$(gh api "repos/${GITHUB_REPOSITORY}/commits/${PR_HEAD}/branches-where-head" \\',
          // stderr goes to a file so that a notice `gh` prints on success cannot end up in `parent`.
          `    --jq '[.[].name | select(test("^atomaton/issue-[0-9]+$")) | ltrimstr("atomaton/issue-")] | .[0] // ""' 2>"\${RUNNER_TEMP}/launch-parent.err") || {`,
          '    echo "::warning::launch-gate was not opened, because the branches at ${PR_HEAD} could not be read: $(tr \'\\n\' \' \' < "${RUNNER_TEMP}/launch-parent.err")"',
          '    parent=""',
          "  }",
          "fi",
          // Only a parent whose thread carries a launch record is worth a job. Every agent's
          // pull request has its own `atomaton/issue-N` as its head, so without this the
          // launch-gate job -- and its concurrency group, which cancels a queued run -- would
          // be part of every pull request's CI. An unreadable thread skips the job with a warning
          // on the run (the script's own); the patrol settles a record nothing else did.
          'if [ -n "${parent}" ]; then',
          `  ${scriptCommandWithArgs(WORKTREE_MACHINERY, launchGateWaitingRef, { repo: "\${GITHUB_REPOSITORY}", parent: "\${parent}" })} || parent=""`,
          "fi",
          'echo "parent=${parent}" >> "${GITHUB_OUTPUT}"',
          "",
        ].join("\n"),
      },
      ["parent"],
    ),
    new TypedOutputsStep(
      {
        name: "Report the verdict of every check job",
        id: "verdict",
        shell: "bash",
        env: {
          PLAN_RESULT: `\${{ needs.${PLAN_JOB}.result }}`,
          TOOLS_RESULT: `\${{ needs.${TOOLS_JOB_NAME}.result }}`,
          // Empty unless that job skipped for a measured reason, so the two numbers it
          // prints are zero on every ordinary run and one on exactly the runs that
          // degraded.
          PLAN_DEGRADED: planChecksJob.outputs.degraded,
          TOOLS_DEGRADED: toolsJob.outputs.degraded,
          // Per wave and kind: was there anything to run (`PLANNED`), and what did the
          // job report (`RESULT`). Read together, because the result alone cannot tell an
          // empty wave from one the chain stopped.
          ...Object.fromEntries(
            WAVE_SLOTS.flatMap((slot) =>
              (["PLAIN", "SECRET"] as const).flatMap((kind) => {
                const job = waveJobAt(slot, kind);
                return [
                  [`W${slot}_${kind}_PLANNED`, `\${{ ${planChecksJob.rawOutputs[checkOutput(slot, kind)]} != '[]' }}`],
                  [`W${slot}_${kind}_RESULT`, `\${{ ${job.rawResult} }}`],
                ] as const;
              }),
            ),
          ),
        },
        // The verdict itself is `check-verdict.ts`: which of these states is a pass is a
        // decision with branches, and a step is the one place it cannot be tested in.
        //
        // Not `scriptArrivalRun`, which the two steps above use: a degrade there is counted
        // by this verdict, and a verdict that cannot be given has nothing above it to count
        // it. A missing script fails the step instead — the file and this checkout are the
        // same tree by construction (`ciDispatchArgs` refuses a dispatch that would make
        // them differ), so the absence is a fault and not the release window.
        run: scriptCommand(WORKTREE_MACHINERY, checkVerdictRef),
      },
    ),
  ],
);

/**
 * Settles the launch a parent branch was holding for this commit's CI.
 *
 * `launch_sub_agent` records a launch on the parent and ends its run; nothing waits for
 * CI. This job is where the record is read: green launches every child, red starts the
 * parent again with what failed. A workflow_run listener cannot do it, because a run the
 * machinery's own token started does not fire one (`atomaton-run-watch.wac.ts`).
 *
 * ## Why a job here, and why this job is what holds the permissions
 *
 * It runs only when the previous job found a parent whose thread holds a launch record,
 * so the great majority of runs -- every pull request's, an agent's own included -- skip it
 * and pay nothing. The script never fails the job (`settleWithoutFailing`): the run's
 * conclusion is the pull request's verdict. `actions: write` and `issues: write`
 * are on this job alone, and it checks out the default branch's machinery only: nothing
 * of the branch under test runs in it, so a branch's code cannot reach those permissions.
 *
 * Not after a cancel: the record stays unsettled and the patrol (`patrol-turns.ts`) finds
 * it. The same goes for a CI that is not this workflow, which has no such job.
 *
 * Serialised per parent and never cancelled, so two runs of one commit finishing together
 * take turns, and the second reads what the first wrote. That is only the first of three
 * guards against a double launch; see `settleLaunchGate`.
 */
export const launchGateJob = new DefinedJob(
  LAUNCH_GATE_JOB,
  {
    needs: [checkResultJob],
    if: JobCondition.of("!cancelled()").and(JobCondition.isNot(checkResultJob.rawOutputs.parent, "")),
    "runs-on": runsOn("default"),
    "timeout-minutes": 15,
    // `pull-requests: read`: starting a child first asks whether anything under it is busy,
    // which reads its linked pull requests, and an unreadable answer there refuses the start.
    permissions: { contents: "read", actions: "write", issues: "write", "pull-requests": "read" },
    concurrency: {
      group: `atomaton-launch-gate-\${{ ${checkResultJob.rawOutputs.parent} }}`,
      "cancel-in-progress": false,
    },
  },
  [
    defaultBranchCheckout("Checkout the default branch, which holds the machinery"),
    ...setupBunSteps(),
    new TypedOutputsStep({
      name: "Launch the children this commit's CI was holding, or tell the parent why not",
      shell: "bash",
      env: {
        GH_TOKEN: "${{ github.token }}",
        REPO: "${{ github.repository }}",
      },
      run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, launchGateRef, {
        repo: "\${REPO}",
        parent: checkResultJob.outputs.parent,
        sha: PR_HEAD_REF,
        result: `\${{ ${checkResultJob.rawResult} }}`,
        "run-id": "${{ github.run_id }}",
      })}\n`,
    }),
  ],
);

/**
 * Starts the validation that stopped to wait for this run.
 *
 * The last job, so the verdict it resumes to read is already in: validation dispatches this
 * workflow, leaves a record on the head commit (`ci-wait.ts`) and ends. Whether anything is
 * waiting is read from that record rather than from an input, because a run this workflow's
 * other starters began can be the one a validation adopted.
 *
 * `always()`, so a red or cancelled run is reported like a green one. A job of its own for
 * the reason `launch-gate` is: `actions: write` with none of the branch's code. The script
 * never fails, because the run's conclusion is the pull request's verdict; a signal that
 * does not arrive is found by the patrol.
 */
export const signalValidationJob = new DefinedJob(
  "signal-validation",
  {
    needs: [checkResultJob],
    if: JobCondition.of("always() && inputs.pr_head != ''"),
    "runs-on": runsOn("default"),
    "timeout-minutes": 15,
    permissions: { contents: "read", actions: "write", checks: "read", "pull-requests": "read" },
  },
  [
    defaultBranchCheckout("Checkout the default branch, which holds the machinery"),
    ...setupBunSteps(),
    new TypedOutputsStep({
      name: "Start the validation waiting on this commit's CI",
      shell: "bash",
      env: { GH_TOKEN: "${{ github.token }}", [PR_HEAD_VAR]: PR_HEAD_REF },
      run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, signalValidationRef, {
        repo: "\${GITHUB_REPOSITORY}",
        head: `\${${PR_HEAD_VAR}}`,
        "run-id": "${{ github.run_id }}",
      })}\n`,
    }),
  ],
);

export const atomatonCheck = new Workflow("atomaton-check", {
  name: "Atomaton Check",
  // The pull request this run judges, in the run's own title.
  //
  // A dispatch at the default branch leaves the run's `head_sha` naming the default
  // branch's head, so the commit under test is not readable from the run record any
  // more -- and the validation that started it has to recognise the run it started.
  // `gh workflow run` returns nothing identifying, so the title is where the one
  // value that says which pull request this is goes. `run-name` is evaluated before
  // any job runs and may read `inputs` (GitHub Actions docs, "Defining run-name").
  "run-name": "Atomaton Check on ${{ inputs.pr_head }}",
  on: {
    workflow_dispatch: {
      inputs: {
        pr_head: {
          // NOT `required`. Every machine dispatch names this input: `ciDispatchArgs`
          // starts the shipped workflow only in its head form, `-f pr_head=<sha>`, and
          // refuses outright when the default branch's copy predates the input -- the
          // route that dispatched a carrying pull request at its own branch with no
          // inputs is closed. The one dispatch that can arrive without the input is a
          // person's, from the Actions tab. Empty therefore means "the ref this was
          // dispatched at", which is what `actions/checkout` does with an empty `ref:` --
          // the behaviour this workflow had before the input existed.
          description:
            "The pull request's head commit SHA. The tree this run checks, checked out " +
            "as data -- never the branch the workflow itself is read from. Empty checks " +
            "out the ref the run was dispatched at.",
          type: "string",
        },
      },
    },
  } as unknown as GWT.Workflow["on"],
  // Reading the repository and running commands in it. Nothing here writes to
  // GitHub: the check run a ruleset reads is written by atomaton-validate-pr, which
  // holds `checks: write` for that one purpose.
  permissions: { contents: "read" },
}).addJobs([planChecksJob, ...waveJobs, toolsJob, checkResultJob, launchGateJob, signalValidationJob]);
