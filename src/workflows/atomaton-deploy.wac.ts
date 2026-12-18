import { CONFIG_READER_RUNS_ON, PLAN_RUNS_ON_ENV, runsOn } from "./actions/runs-on.ts";
import { Workflow, type GeneratedWorkflowTypes as GWT } from "@github-actions-workflow-ts/lib";
import { ActionsCheckoutV4 } from "@github-actions-workflow-ts/actions";
import { DefinedJob, JobCondition, TypedOutputsStep } from "./actions/base.ts";
import {
  COMMANDS_VAR,
  matrixJob,
  matrixSecretEnv,
  RUN_DECLARED_COMMANDS,
} from "./actions/declared-job.ts";
import {
  DEFAULT_DEPLOY_TIMEOUT_MINUTES,
  DEFAULT_DEPLOY_WAIT_MINUTES,
  WAVE_SLOTS,
  waitAttempts,
  waveOutput,
} from "../domain/delivery/wave-plan.ts";
import { waveFallbackRun } from "./actions/wave-fallback.ts";
import { WORKTREE_MACHINERY, scriptCommandWithArgs, scriptFile } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { renameSecretSlots } from "./actions/secret-slots.ts";
import { SetupBunAction } from "./actions/third-party.ts";
import { environmentSetupSteps } from "./actions/environment-setup.ts";
import { ref as dispatchNewTagsRef, TAGS_BEFORE_VAR } from "../entrypoints/machinery/dispatch-new-tags.ts";
import { ref as planDeployRef } from "../entrypoints/machinery/plan-deploy.ts";

// Runs whatever config.yaml's `deploy` says this project ships.
//
// Same reason as atomaton-check: GITHUB_TOKEN cannot write `.github/workflows/**`,
// so a deployment an agent is expected to author has to be configuration. This
// is the fixed shell; the deployments, the events that start them and their
// commands are all in config.yaml.
//
// ## One job per deployment, and why
//
// It was one job running every selected deployment in order. That made a release
// and a cloud rollout the same job: one runner, one set of credentials, and a
// failure reported as "deploy" whichever of them broke. Now each entry is its own
// GitHub job, so it picks its own machine and is handed the secrets it named and no
// others -- the arrangement `checks` already had.
//
// ## Waves, which is what replaced declared order
//
// Parallel jobs lost the two things the single job did provide — an order, and a stop at
// the first failure — and both came back as configuration. `wave` groups the entries:
// everything in one wave runs at the same time, and the next wave starts when that one
// has finished, so an entry that has to ship after another says so by being in a later
// wave. A run repacks the waves it selected, so a run that deploys only wave 2 does not
// wait for a wave 1 it does not have.
//
// `fail-fast: false`, deliberately, and it is the opposite of what the single job did.
// One deployment failing in a wave must not cancel its siblings: a release and a cloud
// rollout in the same wave are independent, and a cancelled sibling is a half-shipped
// estate nobody chose. What the single job's failure did provide — nothing after it
// runs — is the wave boundary's job now: the next wave does not start, and
// `dispatch-new-tags` does not run either.
//
// ## One trigger, started at the default branch
//
// A pushed tag or branch used to arrive here as a `push`, and `on:` takes no
// expression -- a pattern an agent can edit cannot live there -- so this listened for
// every tag and every branch and `plan-deploy.ts` decided whether any entry wanted
// that ref. What that cost is the rule #672 states: a `push` run takes its workflow
// file, and every script the file names, from the PUSHED tree. So a branch could
// carry a modified deployment -- this job holds `contents: write`, an OIDC identity
// and every credential an entry named -- and deploy with it, whatever the
// configuration on the default branch said.
//
// The push is received one layer out now, by `atomaton-deploy-entry.yml`: it holds a
// read-only token, runs one merged script, and starts THIS workflow with the ref as
// data. So the run has one trigger, `workflow_dispatch`, and `gh workflow run`
// without `--ref` starts it at the default branch -- the file and every script are
// merged ones, and the tree being deployed is only ever what the commands operate on.
// The same is true of the other two callers: `dispatchCd` after an agent's merge
// (GITHUB_TOKEN fires no `push` at all) and `dispatchTagDeploy` for a tag a
// deployment created (its own token fires none either).
//
// `--ref` for the ref under deploy, not the ref of the run, is what makes the two
// separable. `push_before`/`push_after` are the two ends of what a push delivered:
// present only on that path, and what tells the planner a commit arrived and which
// commits they were -- a tag a merge made reachable is found from that pair rather
// than from anything remembered between runs.
//
// Nothing here reads an event payload: a dispatch carries none, so the two values
// every path needs -- the ref and the delta -- are inputs. A push nobody deploys
// still plans an empty matrix and is green; that decision is now made before the run
// is started (`dispatch-deploy-entry.ts`), so an unrelated push costs a job of a few
// seconds rather than a deployment run.
//
// The two halves land together. The entry workflow and these inputs are one release,
// applied by one update pull request, so a repository is never left with this workflow
// stopped and no entry file to start it: before the update the old file still listens
// for a push, and after it the entry does. `dispatchCd` covers the one caller that runs
// a source tree newer than the tree the default branch has applied -- `release.yml`, in
// the minutes between its own merge and the update (see `deployDispatch`).
//
// Schedules are absent on purpose: a cron expression can only be written in `on:`,
// so it cannot come from configuration, and a fixed daily cron that checks the time
// in a script burns 24 runs a day to do nothing.

const PLAN_JOB = "plan-deploy";
const DEPLOY_JOB = "deploy";

/**
 * The wave slots the deployment jobs are written out for.
 *
 * Written out because a workflow cannot open a job per item of data it does not have.
 * `domain/delivery/wave-plan.ts` holds the count, and a `wave` past the last slot is
 * refused at configuration time rather than silently dropped.
 */
type DeployWaveOutput = `w${1 | 2 | 3 | 4 | 5}`;

/** The plan output one wave slot's job reads. */
function deployOutput(slot: number): DeployWaveOutput {
  return waveOutput(slot) as DeployWaveOutput;
}
const DISPATCH_TAGS_JOB = "dispatch-new-tags";
const PLAN_STEP_ID = "plan";

/**
 * What the plan step does when the default branch's planner predates the waves.
 *
 * Its one list becomes wave 1, with the timeout the single-job arrangement gave every
 * deployment, and the slots after it are empty — so every entry an older planner
 * selected still gets a job, and the wave jobs read values instead of the empty string.
 * One wave is NOT the pre-wave deploy job's own arrangement: that job was serial with
 * `fail-fast: true`, and a wave job is concurrent with `fail-fast: false` — see
 * `actions/wave-fallback.ts` for what that costs, and for why this is repacked rather
 * than degraded. Why the step asks its own output file is there too.
 *
 * `wait_minutes` is `DEFAULT_DEPLOY_WAIT_MINUTES` because that is the wait the previous
 * release wrote into its own tag-dispatch job — it had the number in the file rather than
 * deriving it from the entries, so a flat plan waits exactly as long as it used to.
 * `wait_attempts` is that wait as the poll budget the tag dispatch spends, which a
 * wave-capable planner derives because a workflow expression cannot multiply; a pre-wave
 * one has no such output, and the dispatch job's `fromJSON` of the empty string would
 * fail the update run this exists to keep green.
 */
function deployWaveFallback(): string {
  return waveFallbackRun({
    probe: deployOutput(WAVE_SLOTS[0]),
    slots: WAVE_SLOTS.map((slot) => ({
      output: deployOutput(slot),
      repack:
        slot === WAVE_SLOTS[0]
          ? `map(. + {timeout_minutes: (.timeout_minutes // ${DEFAULT_DEPLOY_TIMEOUT_MINUTES})})`
          : undefined,
    })),
    fixed: {
      wait_minutes: String(DEFAULT_DEPLOY_WAIT_MINUTES),
      wait_attempts: String(waitAttempts(DEFAULT_DEPLOY_WAIT_MINUTES)),
    },
    repacked:
      "The planner on the default branch predates the wave outputs; its one list was repacked as wave 1, so these deployments run at the same time in an order GitHub picks rather than one at a time as the previous release ran them, and one failing does not stop the others. This clears once the upgrade reaches the default branch.",
    unrepackable:
      "The planner on the default branch predates the wave outputs and published no list to repack, so nothing could be planned and nothing was deployed. This clears once the upgrade reaches the default branch.",
  });
}

/**
 * Read `deploy` from the DEFAULT BRANCH and publish what this run deploys.
 *
 * Its own job with its own checkout, and that separation is the security story of
 * this workflow. The run below holds `contents: write`, an OIDC identity and every
 * credential its entry named; the branch that STARTED it must not also be the branch
 * that says what it may do. Since this workflow now starts for a push to any branch
 * — it has to, or a project could not deploy from one — that would otherwise be a
 * pushed branch choosing its own deployment and its own secrets.
 *
 * So: what deploys comes from the branch a person approved, and the tree being
 * deployed supplies only what the commands operate on. It is the same split
 * `plan-checks` makes, for the same reason.
 */
const planJob = new DefinedJob<Record<DeployWaveOutput | "tags_before" | "wait_minutes" | "wait_attempts", string>>(
  PLAN_JOB,
  {
    "runs-on": CONFIG_READER_RUNS_ON,
    "timeout-minutes": 5,
    permissions: { contents: "read" },
    outputs: {
      // One matrix per wave slot, so each wave is a job of its own and the waves run in
      // the order they were declared. A slot nothing was selected for is published as
      // `[]`, which is what makes its job skip.
      ...(Object.fromEntries(
        WAVE_SLOTS.map((slot) => [
          deployOutput(slot),
          `\${{ steps.${PLAN_STEP_ID}.outputs.${deployOutput(slot)} }}`,
        ]),
      ) as Record<DeployWaveOutput, string>),
      // The tags that existed before anything deployed. Empty when there is nothing
      // to watch for, which is what skips the job below.
      tags_before: `\${{ steps.${PLAN_STEP_ID}.outputs.tags_before }}`,
      // How long a job waiting on a deployment run must allow, derived from the
      // timeouts the entries declared rather than written here — a project that raises
      // one would otherwise have the wait give up while the deployment is still running.
      // Read by the tag dispatch below, for both its own ceiling and its poll budget.
      wait_minutes: `\${{ steps.${PLAN_STEP_ID}.outputs.wait_minutes }}`,
      // The poll budget the tag dispatch spends, already multiplied out: a GitHub
      // expression has no arithmetic, so `wait_minutes * 6` in the workflow file would
      // fail the whole file to parse (#1330). Derived where `wait_minutes` is.
      wait_attempts: `\${{ steps.${PLAN_STEP_ID}.outputs.wait_attempts }}`,
    },
  },
  [
    defaultBranchCheckout("Checkout the default branch, which decides what may be deployed"),
    new SetupBunAction({ name: "Setup Bun" }),
    new TypedOutputsStep({
      name: "Read `deploy` and select what this run is for",
      id: PLAN_STEP_ID,
      shell: "bash",
      env: {
        // The ref to deploy, which is NOT the ref this run is on: the run is at the
        // default branch, and the branch or tag being deployed is data. Empty means
        // the ref the run was started at, which is what a person picking a branch in
        // the Actions tab is choosing.
        ATOMATON_DEPLOY_REF: "${{ inputs.ref || github.ref }}",
        ATOMATON_RUNS_ON: PLAN_RUNS_ON_ENV,
        ATOMATON_DEPLOY_TRIGGER: "${{ inputs.trigger }}",
        ATOMATON_DEPLOY_TARGET_INPUT: "${{ inputs.target }}",
        ATOMATON_DEFAULT_BRANCH: "${{ github.event.repository.default_branch }}",
        ATOMATON_REPO: "${{ github.repository }}",
        // No poll budget here: this step is what WRITES `wait_minutes`, and a job with no
        // `needs` has no `needs.plan-deploy` to read — the expression would resolve to
        // the empty string and `fromJSON` would fail before the planner ever ran. The
        // budget belongs to the step that waits, below.
        // The two ends of what a push delivered. A tag can become deployable without
        // any event naming it -- tag a commit on a branch, merge the branch, and the
        // tag now points inside the protected branch -- and `before...after` is
        // exactly the commits that arrived, so nothing has to be remembered between
        // runs. Both empty for a dispatch, which added no commits: that pair is what
        // tells the planner a push is what it is looking at.
        ATOMATON_PUSH_BEFORE: "${{ inputs.push_before }}",
        ATOMATON_PUSH_AFTER: "${{ inputs.push_after }}",
        // To read the branch's rules, which is how this job finds out whether the
        // commit being deployed had to pass through a pull request. Nothing declared
        // reaches this job, so there is no credential here to shadow.
        GH_TOKEN: "${{ github.token }}",
      },
      // The default branch may predate this script, and says so rather than answering
      // as though it had looked. It happens during an upgrade: a branch carrying the
      // new workflow is pushed before the release reaches the default branch, and the
      // workflow file comes from the branch while this checkout comes from the default
      // branch.
      //
      // `[]` is what it publishes, because there is nothing it can plan — for EVERY wave
      // slot, not one list: an output left unwritten is an empty string, and the wave
      // jobs read `!= '[]'` as "there is something to run", so a missing slot would run a
      // matrix over `fromJSON('')` and fail the run this path exists to keep green. The
      // warning is what keeps the skip from being silent: "no entry wanted this ref" and
      // "the question could not be asked" look identical afterwards, and only one of them
      // is a repository that deploys nothing here.
      run: [
        `PLANNER=${scriptFile(WORKTREE_MACHINERY, planDeployRef)}`,
        'if [ ! -f "$PLANNER" ]; then',
        '  echo "::warning::$PLANNER is not on the default branch yet, so nothing could be planned and nothing was deployed. This is expected once, on the upgrade that adds it."',
        ...WAVE_SLOTS.map((slot) => `  echo "${deployOutput(slot)}=[]" >> "\$GITHUB_OUTPUT"`),
        // Read by the tag dispatch's `timeout-minutes` even when that job is skipped, so it
        // cannot be left out. A default project's wait: nothing was planned, so there is
        // nothing to derive it from, and nothing to wait for either.
        `  echo "wait_minutes=${DEFAULT_DEPLOY_WAIT_MINUTES}" >> "\$GITHUB_OUTPUT"`,
        `  echo "wait_attempts=${waitAttempts(DEFAULT_DEPLOY_WAIT_MINUTES)}" >> "\$GITHUB_OUTPUT"`,
        "  exit 0",
        "fi",
        scriptCommandWithArgs(WORKTREE_MACHINERY, planDeployRef, {
          ref: "${ATOMATON_DEPLOY_REF}",
          "default-branch": "${ATOMATON_DEFAULT_BRANCH}",
          trigger: "${ATOMATON_DEPLOY_TRIGGER}",
          target: "${ATOMATON_DEPLOY_TARGET_INPUT}",
          repo: "${ATOMATON_REPO}",
          before: "${ATOMATON_PUSH_BEFORE}",
          after: "${ATOMATON_PUSH_AFTER}",
        }),
        // The planner is read from the default branch and this file is not, so during
        // an upgrade the two can be different releases. See `deployWaveFallback`.
        deployWaveFallback(),
      ].join("\n"),
    }),
  ],
);

/**
 * One deployment's commands, with the credentials that one entry named.
 *
 * The checkout is the ref being deployed, not the default branch the plan came from.
 * A tag deployment builds and ships THAT tag; the commands say what to do and the
 * tree says what to do it to.
 */
const runStep = new TypedOutputsStep({
  name: "Run this deployment's commands",
  shell: "bash",
  env: {
    ...matrixSecretEnv(),
    [COMMANDS_VAR]: "${{ toJSON(matrix.commands) }}",
    // Lets a command tell which deployment it is running under, so one script can
    // serve several entries without each repeating its own name in every line.
    ATOMATON_DEPLOY_TARGET: "${{ matrix.name }}",
    // The other half of `contents: write`. That permission is what lets a deployment
    // create a release or a tag, and this is what it uses to do it -- granting the
    // one without the other is a permission nothing can reach.
    GH_TOKEN: "${{ github.token }}",
  },
  run: renameSecretSlots() + "\n" + RUN_DECLARED_COMMANDS,
});

/**
 * One deployment's job, as this list runs it: the entry's commands on the entry's
 * machine, with the entry's credentials and nobody else's.
 */
function deploySteps(): readonly unknown[] {
  return [
    // Each entry says which tree it operates on, because they can differ within one
    // run: a merge that makes a tag reachable deploys both that branch's entries and
    // that tag's, and the tag's commands must see the TAG. Empty means the ref that
    // started the run, which is what `actions/checkout` does when given no `ref`.
    new ActionsCheckoutV4({
      name: "Checkout the tree this deployment ships",
      with: { ref: "${{ matrix.ref }}" },
    }),
    new SetupBunAction({ name: "Setup Bun" }),
    ...environmentSetupSteps(WORKTREE_MACHINERY),
    runStep,
  ];
}

/** The permissions one deployment job needs, whatever wave it is in. */
const DEPLOY_PERMISSIONS = {
  // Write because cutting a release is a deployment, and the commonest thing a
  // deployment does on GitHub itself is create a release or a tag. Read would
  // mean every project that ships that way needs a personal access token in its
  // entry's `secrets` instead -- a long-lived credential, manually rotated,
  // usually scoped wider than this. The weaker-looking permission produces the
  // worse arrangement.
  contents: "write",
  // So a deployment can exchange the run's identity for short-lived cloud
  // credentials instead of a long-lived key in a repository secret. Declared
  // here because a job's `permissions:` is one of the few things a command
  // genuinely cannot express -- unused, it grants nothing.
  "id-token": "write",
} as const;

/**
 * The wave jobs: one per slot, each waiting for the slot before it.
 *
 * `fail-fast: false` and no `max-parallel`: everything a wave selected runs at the same
 * time, and one failure does not cancel its siblings — the wave boundary is what stops
 * the run. See the header for why that is the deliberate opposite of what the single
 * deployment job did.
 *
 * Each job's `timeout-minutes` is its entry's own, read from the matrix, because one
 * list can hold a two-minute tag cut and a forty-minute cloud rollout.
 */
const deployWaveJobs: DefinedJob[] = [];
{
  let after: readonly DefinedJob<Record<string, string>>[] = [];
  for (const slot of WAVE_SLOTS) {
    const job = matrixJob(
      `${DEPLOY_JOB}-w${slot}`,
      planJob,
      {
        output: deployOutput(slot),
        after,
        failFast: false,
        permissions: DEPLOY_PERMISSIONS,
      },
      deploySteps(),
    );
    deployWaveJobs.push(job);
    after = [job];
  }
}

/**
 * Why the tag dispatch may run: nothing before it failed, and there is a tag to watch.
 *
 * Two terms, where the per-slot form needed a pair of references per wave. A wave that was
 * selected, ran and failed stops the dispatch, and so does a wave that was selected and
 * never ran because the chain stopped behind a failure — the two cases the per-slot form
 * existed to tell apart from an empty wave. `!failure()` covers both and is neither of the
 * others: `failure()` is GitHub's own aggregation over the CHAIN, documented as returning
 * true "if any ancestor job fails", so a wave the chain stopped is behind a failure this
 * sees. An unselected wave is `skipped`, which is not a failure, so it still passes.
 *
 * There is deliberately no plan output saying so. A `waves_succeeded` published by the
 * planning job cannot exist: the planner runs BEFORE the waves, so nothing it writes can
 * say how they went. The near miss is `!contains(toJSON(needs), 'failure')`, which is a
 * substring test over the whole context — a job's name or an output holding the word
 * would satisfy it — and a job-level condition reading `failure()` is the only place this
 * answer exists in a form the workflow engine evaluates.
 *
 * `always()` is what makes the job evaluated at all rather than skipped on a
 * dependency's result; `!cancelled()` keeps a cancelled run from starting a dispatch.
 */
function deployWavesSucceeded(): JobCondition {
  return JobCondition.of("always() && !cancelled() && !failure()").and(
    JobCondition.isNot(planJob.rawOutputs.tags_before, ""),
  );
}

/**
 * Start a deploy run for each tag the deployments above created, and wait for it.
 *
 * A deployment that cuts a release creates its tag with GITHUB_TOKEN, and GitHub
 * starts no workflow run for its own token's events — so `on_tag` never fired for a
 * project's own release tags. The run that made the tag is the only thing that knows
 * it is new, so that run dispatches. `scripts/dispatch-new-tags.ts` has the whole
 * argument, including why this is a job of its own: dispatching needs
 * `actions: write`, and the job that runs a project's deployment commands must not
 * have it.
 *
 * It also waits for the dispatched run to finish, because a dispatch is not a
 * deployment. Without the wait this job went green as soon as GitHub accepted the
 * request, and the release it was supposed to publish did not exist yet; whatever
 * ran next failed looking for it.
 *
 * So both numbers come from the planning job: `wait_minutes` is derived from the
 * timeouts the deployment entries declared (see `domain/delivery/wave-plan.ts`), and it
 * bounds the job and the poll budget the script spends. Written here instead, either one
 * would be a number that a project could outgrow by raising a `timeout_minutes`, and the
 * wait would then report a still-running deployment as a failed one.
 *
 * Skipped when `tags_before` is empty, which is how the planning job says there is
 * nothing to watch for — no `on_tag` entry, nothing deploying, or a run that was
 * itself started by a tag and so must not start another.
 *
 * Skipped too when any wave did not finish — `deployWavesSucceeded` is the whole of that
 * condition, and it reads `!failure()`, which covers every wave before this job rather
 * than a named one: a tag from a run that did not finish is not one to build on, and a
 * wave the chain stopped behind a failure is behind a failure this sees.
 */
const dispatchNewTagsJob = new DefinedJob(
  DISPATCH_TAGS_JOB,
  {
    needs: [planJob, ...deployWaveJobs],
    if: deployWavesSucceeded(),
    "runs-on": runsOn("default"),
    // Exactly what the deployment the wait is for may last. This job only polls, so it
    // needs nothing beyond that — but a wait shorter than the thing it waits for reports
    // a timeout as a publish failure.
    "timeout-minutes": `\${{ fromJSON(needs.${PLAN_JOB}.outputs.wait_minutes) }}` as unknown as number,
    // The one job here that may start a workflow, and it runs nothing a project
    // wrote. `contents: read` is for the checkout that brings the script.
    permissions: { contents: "read", actions: "write" },
  },
  [
    defaultBranchCheckout("Checkout the default branch, for the script"),
    new SetupBunAction({ name: "Setup Bun" }),
    new TypedOutputsStep({
      name: "Deploy any tag these deployments created",
      shell: "bash",
      env: {
        GH_TOKEN: "${{ github.token }}",
        ATOMATON_REPO: "${{ github.repository }}",
        // The script's own poll budget, from the same number the job's ceiling is: a
        // budget written here would stop asking while the deployment was still running,
        // and `adapters/github/workflow-runs.ts` would report a wait that gave up as an
        // unreadable run. One read every ten seconds.
        ATOMATON_RUN_WAIT_ATTEMPTS: `\${{ fromJSON(needs.${PLAN_JOB}.outputs.wait_attempts) }}`,
        // Read from here rather than passed as an argument: it is a list, and a
        // repository with five hundred tags would otherwise be a five-hundred
        // element argv. See the script.
        [TAGS_BEFORE_VAR]: `\${{ needs.${PLAN_JOB}.outputs.tags_before }}`,
      },
      run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, dispatchNewTagsRef, { repo: "${ATOMATON_REPO}" })}\n`,
    }),
  ],
);

export const atomatonDeploy = new Workflow("atomaton-deploy", {
  name: "Atomaton Deploy",
  // Which ref this run is about, in the run's own name. That is how a dispatch is
  // found again: every run of this workflow records the default branch as its head,
  // so `dispatchTagDeploy` -- which waits for the deployment it started -- has the
  // name to match on and nothing else. The ref is last, and matches from the end.
  "run-name": "Atomaton Deploy ${{ inputs.trigger }} ${{ inputs.ref || github.ref }}",
  on: {
    workflow_dispatch: {
      inputs: {
        target: {
          description:
            "Name of the deployment to run, as written under `deploy` in config.yaml. " +
            "Leaving it empty deploys nothing.",
          required: false,
          type: "string",
          default: "",
        },
        trigger: {
          // Shown to a person, because `workflow_dispatch` shows every input. Its
          // default is the safe one, so a human who leaves it alone gets what leaving
          // it alone should mean.
          description: "Leave this alone. Atomaton sets it when it starts this workflow itself.",
          required: false,
          type: "string",
          default: "demand",
        },
        ref: {
          description:
            "The branch or tag to deploy, as `refs/heads/<branch>` or `refs/tags/<tag>`. " +
            "Leave it empty to deploy the ref this run was started at.",
          required: false,
          type: "string",
          default: "",
        },
        push_before: {
          description: "Leave this alone. The commit a push started from, on the run Atomaton starts for one.",
          required: false,
          type: "string",
          default: "",
        },
        push_after: {
          description: "Leave this alone. The commit a push delivered, on the run Atomaton starts for one.",
          required: false,
          type: "string",
          default: "",
        },
      },
    },
  } as unknown as GWT.Workflow["on"],
  // Deployments queue rather than cancel. Cancelling one half way through leaves the
  // target in a state nobody chose, which is worse than waiting. At the workflow
  // level rather than the job's, because the job is a matrix now: a group evaluated
  // per entry would have the entries queueing behind each other, which is what
  // `max-parallel` is for and not what this is for.
  //
  // Grouped by the ref being deployed rather than by the ref the run is on: every
  // dispatch runs at the default branch, so `github.ref` alone would put one queue in
  // front of every branch's and every tag's deployment. A tag deploy waiting behind a
  // merge deploy of an unrelated branch is a wait nobody chose.
  concurrency: { group: "atomaton-deploy-${{ inputs.ref || github.ref }}", "cancel-in-progress": false },
  permissions: { contents: "read" },
} as unknown as GWT.Workflow).addJobs([planJob, ...deployWaveJobs, dispatchNewTagsJob]);
