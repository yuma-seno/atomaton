/**
 * environment-setup.ts — the steps that make a project's declared
 * environment exist, for every job that then depends on it.
 *
 * There are three jobs that run a project's own commands: the agent's, the
 * checks, and the deployment. Only the agent's used to run
 * `environment.setup_commands`, so the environment the agent worked in and the
 * environment CI verified in were different machines with different software on
 * them.
 *
 * The consequence was not a broken build, which would at least be legible. It was
 * a build that passes for the agent and fails in CI, and the failure comes back to
 * an engineer who cannot reproduce it -- and to a person who then has to decide,
 * run by run, whether the pull request can work at all.
 *
 * The workaround, which this repository was itself using, is to put the setup at
 * the front of a check's own `commands` — `bun install --frozen-lockfile` before
 * the tests — and remember to keep it in step with
 * `environment.setup_commands`. Two statements of one fact, either of which can
 * be updated alone.
 *
 * So the steps are functions rather than three copies of the same lines. A job that
 * runs a project's commands includes them; that is the whole rule.
 *
 * ## Two stages
 *
 * `system_commands` and the selected extras need privileges, so they run first, as the
 * job's own user, in the tree the configuration came from. `setup_commands` installs what
 * a tree declares, so it runs in the job's working tree. The agent's run puts its user
 * separation between the two and runs the second as the user without sudo; checks and
 * deployments run both as the same user, one after the other.
 *
 * ## What each job reads
 *
 * The `MachineryTree` its caller passes decides, and it differs on purpose:
 *
 *   the agent's run    the default branch. A pull request must not choose how the
 *                      agent reviewing it is set up.
 *   checks, tools      the default branch. The commands come from there because a
 *                      pull request must not choose what runs, and the setup is part
 *                      of what runs: an entry that added a dependency would otherwise
 *                      install it into a tree the commands are not allowed to use.
 *                      The one job that works IN the pull request -- the checks that
 *                      named no secret -- gets the machinery as a second checkout
 *                      instead, so the setup it runs is still the released one while
 *                      the commands it precedes see the change.
 *   deployment         the tag or the default branch, both of them post-merge.
 *
 * That choice is an argument rather than a variable the step resolves, so a job
 * cannot forget to export one and get its own checkout instead — see
 * `script-call.ts`.
 *
 * ## The path is the deployed one, exactly
 *
 * The workflow text and the machinery root are two different trees, and both of
 * them now come from the same release: the check a pull request is judged by runs
 * from the default branch, so the root this step resolves is the root this text
 * shipped with. The path is therefore derived from the script's own `ref` and
 * nothing is guessed from what a checkout happens to hold.
 *
 * A root that does not have it fails the step on the `bun run`, which is the loud
 * shape this wants: without the setup the project's commands would run in an
 * environment nobody configured, and that failure reads as the project's rather
 * than the machinery's.
 *
 * ## Extras
 *
 * `environment.extras` are named additions a job opts into, so a heavy install does
 * not make every job heavy. The job's selection is a plan step, then a cache step keyed
 * by the selected commands' hash, then the setup itself: the plan comes first because
 * the key is a hash of config the workflow expression language cannot read. A job that
 * selects nothing gets an empty key, and the cache step is skipped.
 *
 * ## No credentials
 *
 * Both stages run before any secret enters the environment, in every one of them. That
 * is deliberate in the agent's case -- see the ordering in
 * `atomaton-runner.wac.ts` -- and it falls out of step order in the others: the
 * slot-renaming shell that exports a check's credentials runs after this step.
 */
import { Step } from "@github-actions-workflow-ts/lib";
import { CacheRestoreAction, CacheSaveAction } from "./cache.ts";
import { Condition, TypedOutputsStep } from "./base.ts";
import { scriptCommand, scriptCommandWithArgs, type MachineryTree } from "./script-call.ts";
import { ref as planEnvironmentExtrasRef } from "../../entrypoints/machinery/plan-environment-extras.ts";
import { ref as runEnvironmentSetupRef } from "../../entrypoints/machinery/run-environment-setup.ts";

/** What a job asks of `environment.extras`. Neither is the same as naming none: see below. */
export interface ExtrasSelection {
  /** An expression yielding a JSON array of extras names — a check entry's `extras`. */
  readonly names?: string;
  /** The agent whose definition's `extras` are installed — the runner's own agent. */
  readonly agent?: string;
}

const PLAN_STEP_ID = "environment-extras";

/**
 * The first stage: plan the selected extras, restore their cache, run
 * `environment.system_commands` then the extras' commands.
 *
 * `tree` is the machinery this job reads — decided at the call site, where the
 * checkout is visible, rather than here. A job that selects no extras (deployment, a
 * check entry without `extras`) runs `system_commands` alone.
 *
 * Fresh instances per call: a step object belongs to the job it is added to, and the plan
 * step's id is fixed, so a job includes this once.
 *
 * The cache is saved as soon as the setup has run, before any code of the job's tree.
 * `restoreOnly` leaves the save out, for a job that may only read the cache.
 */
export function systemSetupSteps(
  tree: MachineryTree,
  selection: ExtrasSelection = {},
  { restoreOnly = false }: { readonly restoreOnly?: boolean } = {},
): Step[] {
  const plan = new TypedOutputsStep<"names" | "cache-paths" | "cache-key">(
    {
      name: "Plan the environment extras",
      id: PLAN_STEP_ID,
      shell: "bash",
      env: {
        ATOMATON_EXTRAS: selection.names ?? "[]",
        ATOMATON_EXTRAS_AGENT: selection.agent ?? "",
      },
      run: `${scriptCommand(tree, planEnvironmentExtrasRef)}\n`,
    },
    ["names", "cache-paths", "cache-key"],
  );
  const cached = { path: plan.outputs["cache-paths"], key: plan.outputs["cache-key"] };
  const cache = new CacheRestoreAction({
    name: "Restore the environment extras' cache",
    id: "environment-extras-cache",
    if: `${plan.rawOutputs["cache-key"]} != ''`,
    with: cached,
  });
  const setup = new TypedOutputsStep<"names">({
    name: "Run configured system setup",
    shell: "bash",
    env: { ATOMATON_EXTRAS: plan.outputs.names },
    run: `${scriptCommandWithArgs(tree, runEnvironmentSetupRef, { stage: "system" })}\n`,
  });
  if (restoreOnly) return [plan, cache, setup];
  // The key is asked too: a skipped restore leaves `cache-hit` empty, which is not 'true'.
  const save = new CacheSaveAction({
    name: "Save the environment extras' cache",
    if: Condition.isNot(plan.rawOutputs["cache-key"], "").and(Condition.isNot(cache.rawOutputs["cache-hit"], "true")),
    with: cached,
  });
  return [plan, cache, setup, save];
}

/**
 * The second stage: `environment.setup_commands`, in the job's working tree. `env` is how
 * the agent's run names the user to drop to.
 */
export function projectSetupStep(tree: MachineryTree, env?: Record<string, string>): Step {
  return new TypedOutputsStep({
    name: "Run configured environment setup",
    shell: "bash",
    ...(env ? { env } : {}),
    run: `${scriptCommandWithArgs(tree, runEnvironmentSetupRef, { stage: "project" })}\n`,
  });
}

/** Both stages back to back, for a job that runs them as one user. */
export function environmentSetupSteps(
  tree: MachineryTree,
  selection: ExtrasSelection = {},
  options: { readonly restoreOnly?: boolean } = {},
): Step[] {
  return [...systemSetupSteps(tree, selection, options), projectSetupStep(tree)];
}
