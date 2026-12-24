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

/**
 * Splits stalled runs into those with jobs (waiting for a runner) and those GitHub never
 * gave a job (`joblessIds`, read by the caller). A run absent from `joblessIds` is waiting:
 * an unreadable job count must fall to the old behaviour, not hide a real stall.
 */
export function splitStalledRuns(
  stalled: readonly StalledRun[],
  joblessIds: ReadonlySet<number>,
): { waiting: StalledRun[]; jobless: StalledRun[] } {
  return {
    waiting: stalled.filter((run) => !joblessIds.has(run.id)),
    jobless: stalled.filter((run) => joblessIds.has(run.id)),
  };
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

/** Marks the issue kept for queued runs that have no job and that GitHub will not clear. */
export const JOBLESS_RUN_MARKER = "<!-- atomaton:jobless-runs -->";

export const JOBLESS_RUN_TITLE = "Atomaton: workflow runs with no jobs are stuck and cannot be cleared";

const KNOWN_IDS_PATTERN = /<!-- atomaton:jobless-run-ids ([\d,]*) -->/;

/** The run IDs a jobless-run notice already names; empty when the body carries none. */
export function knownJoblessRunIds(body: string): Set<number> {
  const raw = KNOWN_IDS_PATTERN.exec(body)?.[1] ?? "";
  return new Set(raw.split(",").filter(Boolean).map(Number));
}

const joblessLine = (run: StalledRun) => `- ${run.url ? `[${run.name}](${run.url})` : run.name} (run ID ${run.id})`;

/** A line `joblessLine` wrote, read back: a kept run may no longer be in any listing. */
const LISTED_LINE_PATTERN = /^- .*\(run ID (\d+)\)$/;

/**
 * The jobless-run notice after a pass: the runs `existingBody` lists, less `recovered`,
 * plus the newly jobless ones. `null` means the notice already reads that way (or there is
 * nothing to open one for), so the caller must not write.
 *
 * `recovered` is named by the caller instead of inferred from absence in `jobless`: a run
 * can be missing from a pass because it could not be read, or fell outside the listing.
 *
 * The text around the list is written afresh each time, so a standing notice does not keep
 * the wording of the release that opened it. The IDs live in the body, so "already listed"
 * survives without any state outside the issue.
 */
export function joblessRunsBody(
  jobless: readonly StalledRun[],
  existingBody: string | null,
  recovered: ReadonlySet<number> = new Set(),
): string | null {
  const known = existingBody === null ? new Set<number>() : knownJoblessRunIds(existingBody);
  const listed = new Map<number, string>();
  for (const line of (existingBody ?? "").split("\n")) {
    const match = LISTED_LINE_PATTERN.exec(line.trimEnd());
    if (match) listed.set(Number(match[1]), line.trimEnd());
  }
  const lines = new Map<number, string>();
  for (const id of known) {
    if (!recovered.has(id)) lines.set(id, listed.get(id) ?? `- run ${id} (run ID ${id})`);
  }
  for (const run of jobless) {
    if (!lines.has(run.id)) lines.set(run.id, joblessLine(run));
  }
  if (existingBody === null && lines.size === 0) return null;
  const body = [
    JOBLESS_RUN_MARKER,
    `<!-- atomaton:jobless-run-ids ${[...lines.keys()].join(",")} -->`,
    "",
    "These workflow runs have been queued for more than " + `${QUEUED_ALERT_MINUTES} minutes and have no jobs. ` +
      "This is not a missing runner: GitHub accepted the run and never created a job for it, so no runner can pick it up.",
    "",
    "They cannot be cleaned up from here. GitHub refuses to cancel them, to force-cancel them, and to delete them.",
    "",
    "What to do: contact GitHub Support (https://support.github.com/contact) and give the run IDs and URLs below, " +
      "asking them to remove the runs. Nothing else is needed on the repository side.",
    "",
    "The patrol keeps this list up to date: a run that is no longer queued, has jobs, or no longer exists is removed, " +
      "a listed run it cannot read stays, and the issue is closed when the list is empty.",
    "",
    "Runs:",
    ...lines.values(),
  ].join("\n");
  return body === existingBody ? null : body;
}
