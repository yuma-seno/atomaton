/**
 * runner-health.ts — what the patrol says about runs stuck in the queue.
 *
 * Is a workflow run still `queued` long after it should have started? With every job on
 * a self-hosted pool, zero registered runners leaves jobs queued for ever: GitHub has no
 * queue timeout, and `timeout-minutes` only counts from the start. Answerable without a
 * runner of the kind in question.
 *
 * Pure: the caller reads the API. The runner variables themselves are checked on pull
 * requests by `warn-runs-on.ts`, not here.
 */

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

/** Marks the issue the patrol keeps for stalled runs, so it is found again and kept to one. */
export const RUNNER_STALL_MARKER = "<!-- atomaton:runner-stall -->";

export const RUNNER_STALL_TITLE = "Atomaton: workflow runs are stuck in the queue";

/**
 * The notice's body: the marker, what is wrong, and the runs, longest-waiting first.
 *
 * `mention` is a login to call in, passed only when the issue is being opened: only a
 * person can register a runner, and calling them again on every edit would be noise.
 */
export function stalledRunsBody(
  stalled: readonly StalledRun[],
  thresholdMinutes: number = QUEUED_ALERT_MINUTES,
  mention?: string,
): string {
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
    ...(mention
      ? [`@${mention} — only a person can bring up a runner; re-dispatching these runs would only add to the queue.`, ""]
      : []),
    "The patrol updates this issue while runs stay queued and closes it once none are.",
  ].join("\n");
}
