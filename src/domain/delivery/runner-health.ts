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

/**
 * The jobless-run notice, for runs not yet known: the whole body when `existingBody` is
 * null, otherwise `existingBody` with the new runs appended and the ID list extended.
 *
 * The IDs live in the body, so "already told" survives without any state outside the issue.
 * `null` means nothing here is new: the caller must not edit, so nobody is notified again.
 */
export function joblessRunsBody(runs: readonly StalledRun[], existingBody: string | null): string | null {
  const known = existingBody === null ? new Set<number>() : knownJoblessRunIds(existingBody);
  const fresh = runs.filter((run) => !known.has(run.id));
  if (fresh.length === 0) return null;
  const idsLine = `<!-- atomaton:jobless-run-ids ${[...known, ...fresh.map((run) => run.id)].join(",")} -->`;
  const lines = fresh.map(joblessLine);
  if (existingBody !== null) {
    const withIds = KNOWN_IDS_PATTERN.test(existingBody)
      ? existingBody.replace(KNOWN_IDS_PATTERN, idsLine)
      : `${existingBody}\n${idsLine}`;
    return [withIds, ...lines].join("\n");
  }
  return [
    JOBLESS_RUN_MARKER,
    idsLine,
    "",
    "These workflow runs have been queued for more than " + `${QUEUED_ALERT_MINUTES} minutes and have no jobs. ` +
      "This is not a missing runner: GitHub accepted the run and never created a job for it, so no runner can pick it up.",
    "",
    "They cannot be cleaned up from here. GitHub refuses to cancel them, to force-cancel them, and to delete them.",
    "",
    "What to do: contact GitHub Support (https://support.github.com/contact) and give the run IDs and URLs below, " +
      "asking them to remove the runs. Nothing else is needed on the repository side.",
    "",
    "This issue is written once per run: it is not updated or re-posted for runs it already lists, " +
      "gains a line when a new such run appears, and is closed when none remain.",
    "",
    "Runs:",
    ...lines,
  ].join("\n");
}
