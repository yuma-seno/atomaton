/**
 * runs-on.ts — where every generated job runs, chosen by repository variables.
 *
 * `runs-on` cannot read a file: a `config.yaml` key would need a job to read it first,
 * and that job could not be placed by it. So the runner is a repository VARIABLE
 * (`ATOMATON_RUNS_ON`, a JSON array of labels), which `runs-on` reads before any job
 * starts, and every job is placed by it -- the planning jobs that read `config.yaml`
 * included. They used to stay on a hosted runner, a leftover of the `config.yaml`
 * design; that put every run on two machine layouts at once, and what the two share
 * (the Actions cache) crossed between them. The
 * generated files are the same for every adopter; an unset variable evaluates to
 * `["ubuntu-latest"]`, which is what every workflow ran on before this existed.
 *
 * A public repository never reads the variables: a self-hosted runner there would run
 * a stranger's pull request code, so `github.event.repository.private` gates them.
 */

/** The runner an unset variable, and every public repository, gets. */
const HOSTED = '["ubuntu-latest"]';

/** Jobs of the same kind share a variable; each falls back to the one for everything. */
export type RunnerKind = "agent" | "watch" | "default";

const ALL = "vars.ATOMATON_RUNS_ON";

const VARIABLE: Record<RunnerKind, string> = {
  default: ALL,
  agent: `(vars.ATOMATON_RUNS_ON_AGENT || ${ALL})`,
  watch: `(vars.ATOMATON_RUNS_ON_WATCH || ${ALL})`,
};

/**
 * The `runs-on` expression for a job of this kind. Typed as `string` because the
 * generator's type for `runs-on` does not admit an expression that yields an array.
 */
export function runsOn(kind: RunnerKind): string {
  return `\${{ fromJSON(github.event.repository.private && ${VARIABLE[kind]} || '${HOSTED}') }}`;
}

/**
 * The value a planning job's environment carries as `ATOMATON_RUNS_ON`: the variable
 * on a private repository, empty otherwise, so the planner gives an entry with no
 * `runs_on` of its own the same runner every other job gets.
 */
export const PLAN_RUNS_ON_ENV = "${{ github.event.repository.private && vars.ATOMATON_RUNS_ON || '' }}";
