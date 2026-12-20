/**
 * runner-health.ts — what the patrol says about the runners the repository variables name.
 *
 * Two questions, both answerable without a runner of the kind in question:
 *
 * - Is a workflow run still `queued` long after it should have started? With every job on
 *   a self-hosted pool, zero registered runners leaves jobs queued for ever: GitHub has no
 *   queue timeout, and `timeout-minutes` only counts from the start.
 * - Do `ATOMATON_RUNS_ON`, `_AGENT` and `_WATCH` hold what `runs-on` can use?
 *
 * Pure: the caller reads the API and the environment.
 */
import { resolveRunsOn } from "./runner-label.ts";

/**
 * How long a run may stay queued before the patrol says so.
 *
 * Fifteen minutes, because a hosted runner picks a job up in seconds and a busy pool in a
 * few minutes; a run queued past this is waiting on capacity that is not coming, or on a
 * pool shared with a long job. The patrol runs every half hour, so the notice lands
 * within 45 minutes of the first stalled run at worst.
 */
export const QUEUED_ALERT_MINUTES = 15;

/** The fields of a workflow run this reads, as the REST API names them. */
export interface WorkflowRunSummary {
  id: number;
  name?: string | null;
  status?: string | null;
  created_at?: string | null;
  html_url?: string | null;
}

export interface StalledRun {
  id: number;
  name: string;
  url: string;
  minutesQueued: number;
}

/**
 * The runs still `queued` for MORE than `thresholdMinutes`, longest-waiting first.
 *
 * Strictly more: a run queued for exactly the threshold is not yet over it. An entry with
 * no readable `created_at` is left out rather than guessed at, since a false alarm costs a
 * person's attention and a missed one is caught by the next pass.
 */
export function stalledQueuedRuns(
  runs: readonly WorkflowRunSummary[],
  now: Date,
  thresholdMinutes: number = QUEUED_ALERT_MINUTES,
): StalledRun[] {
  const stalled: StalledRun[] = [];
  for (const run of runs) {
    if (run.status !== "queued") continue;
    const created = Date.parse(run.created_at ?? "");
    if (Number.isNaN(created)) continue;
    const minutesQueued = (now.getTime() - created) / 60_000;
    if (minutesQueued <= thresholdMinutes) continue;
    stalled.push({
      id: run.id,
      name: run.name ?? `run ${run.id}`,
      url: run.html_url ?? "",
      minutesQueued: Math.floor(minutesQueued),
    });
  }
  return stalled.sort((a, b) => b.minutesQueued - a.minutesQueued);
}

/**
 * Leaves out runs that GitHub holds as `queued` with no job at all.
 *
 * Such a run is waiting on no runner, so no capacity change moves it, and a person cannot
 * cancel or delete it either (#1822). `jobCount` returns the run's job total, or `undefined`
 * when it could not be read: unknown stays in, since a real stall must not be hidden by a
 * failed read.
 */
export function withoutJoblessRuns(
  stalled: readonly StalledRun[],
  jobCount: (runId: number) => number | undefined,
): StalledRun[] {
  return stalled.filter((run) => jobCount(run.id) !== 0);
}

/** The three variables, in the order they are reported. */
export const RUNS_ON_VARIABLES = ["ATOMATON_RUNS_ON", "ATOMATON_RUNS_ON_AGENT", "ATOMATON_RUNS_ON_WATCH"] as const;

/**
 * Warnings about the runner variables, one sentence each.
 *
 * An unset or blank variable is fine and says nothing: that is the hosted default. The
 * value is a JSON array of labels; it is parsed here and the result handed to
 * `resolveRunsOn`, so a string form that function learns to read later is caught by the
 * same call and this parse can be dropped then.
 *
 * `isPrivate` is the repository's own answer from the API and not the event payload, which
 * may not carry it on `schedule`. A public repository ignores the variables (the
 * `runs-on` expression is gated on `private`), so a value there is a mistake worth saying.
 */
export function runnerVariableWarnings(
  env: Readonly<Record<string, string | undefined>>,
  isPrivate: boolean,
): string[] {
  const warnings: string[] = [];
  for (const name of RUNS_ON_VARIABLES) {
    const raw = env[name]?.trim();
    if (!raw) continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      warnings.push(`${name} is not valid JSON (expected an array such as ["self-hosted","linux"]): ${raw}`);
      continue;
    }
    for (const problem of resolveRunsOn(parsed).problems) warnings.push(`${name}: ${problem}`);
    if (typeof parsed === "string") warnings.push(`${name} is a JSON string; write a JSON array of labels`);
    if (!isPrivate) {
      warnings.push(`${name} is set but this repository is public, so it is ignored and every job runs on ubuntu-latest`);
    }
  }
  return warnings;
}

/** Marks the issue the patrol keeps for stalled runs, so it is found again and kept to one. */
export const RUNNER_STALL_MARKER = "<!-- atomaton:runner-stall -->";

export const RUNNER_STALL_TITLE = "Atomaton: workflow runs are stuck in the queue";

/** The notice's body: the marker, what is wrong, and the runs, longest-waiting first. */
export function stalledRunsBody(stalled: readonly StalledRun[], thresholdMinutes: number = QUEUED_ALERT_MINUTES): string {
  const lines = stalled.map((run) => `- ${run.url ? `[${run.name}](${run.url})` : run.name}: ${run.minutesQueued} min`);
  return [
    RUNNER_STALL_MARKER,
    "",
    `${stalled.length} workflow run(s) have been queued for more than ${thresholdMinutes} minutes. ` +
      "If the jobs run on a self-hosted pool, it may have no runner registered or none free; " +
      "GitHub never times a queued job out, so they wait until a runner appears or they are cancelled.",
    "",
    ...lines,
    "",
    "The patrol updates this issue while runs stay queued and closes it once none are.",
  ].join("\n");
}
