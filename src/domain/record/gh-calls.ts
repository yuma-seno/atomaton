/**
 * gh-calls.ts — who spent the GitHub quota, per run and per hour.
 *
 * Pure: records in, markdown out. The standard token's limit is shared by every run of
 * a repository, so the hour table sums across runs; the run table answers "which run".
 * `now` is passed in, as in `within`, so the same input renders the same output.
 */

/** What one job (or step) of one run asked GitHub for. Written by the job, read by the metrics report. */
export interface GhCallRecord {
  runId: string;
  attempt: string;
  workflow: string;
  job: string;
  /** ISO time. */
  at: string;
  /** endpointKey -> count. */
  counts: Record<string, number>;
  /** `[rate-limit]` core.used before and after. */
  coreUsed?: { start?: number; end?: number };
}

const HOUR_MS = 3_600_000;

/**
 * How many hours back the report looks. The reader of the records downloads nothing
 * older, so this is the one place the window is set. Each download is a call against
 * the quota being measured, which is why it is not a day.
 */
export const GH_CALLS_HOURS_SHOWN = 6;

const total = (counts: Record<string, number>): number =>
  Object.values(counts).reduce((a, b) => a + b, 0);

function add(into: Record<string, number>, from: Record<string, number>): void {
  for (const [key, n] of Object.entries(from)) into[key] = (into[key] ?? 0) + n;
}

export interface RunUsage {
  runId: string;
  attempt: string;
  total: number;
  /** `workflow / job` -> endpointKey -> count. */
  byStage: Record<string, Record<string, number>>;
  /** Sum of end - start over the records that carry both; undefined when none does. */
  coreUsedDelta?: number;
}

export function stageOf(r: GhCallRecord): string {
  return [r.workflow, r.job].filter((s) => s !== "").join(" / ");
}

/** One row per (run, attempt), in the order the runs were first seen. */
export function usageByRun(records: readonly GhCallRecord[]): RunUsage[] {
  const runs = new Map<string, RunUsage>();
  for (const r of records) {
    const key = `${r.runId}#${r.attempt}`;
    let run = runs.get(key);
    if (!run) {
      run = { runId: r.runId, attempt: r.attempt, total: 0, byStage: {} };
      runs.set(key, run);
    }
    run.total += total(r.counts);
    add((run.byStage[stageOf(r)] ??= {}), r.counts);
    const { start, end } = r.coreUsed ?? {};
    if (start !== undefined && end !== undefined) run.coreUsedDelta = (run.coreUsedDelta ?? 0) + (end - start);
  }
  return [...runs.values()];
}

export interface HourUsage {
  /** Start of the hour, epoch milliseconds. */
  hour: number;
  total: number;
  byWorkflow: Record<string, Record<string, number>>;
  runs: number;
}

/** Records bucketed by the clock hour their `at` falls in, oldest first. */
export function usageByHour(records: readonly GhCallRecord[]): HourUsage[] {
  const hours = new Map<number, { usage: HourUsage; runs: Set<string> }>();
  for (const r of records) {
    const at = Date.parse(r.at);
    if (Number.isNaN(at)) continue;
    const start = Math.floor(at / HOUR_MS) * HOUR_MS;
    let h = hours.get(start);
    if (!h) {
      h = { usage: { hour: start, total: 0, byWorkflow: {}, runs: 0 }, runs: new Set() };
      hours.set(start, h);
    }
    h.usage.total += total(r.counts);
    h.runs.add(`${r.runId}#${r.attempt}`);
    add((h.usage.byWorkflow[r.workflow] ??= {}), r.counts);
  }
  return [...hours.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, h]) => ({ ...h.usage, runs: h.runs.size }));
}

/** Records whose `at` is within the hour before `now`. */
export function lastHour(records: readonly GhCallRecord[], now: Date): GhCallRecord[] {
  return records.filter((r) => {
    const at = Date.parse(r.at);
    return !Number.isNaN(at) && at <= now.getTime() && now.getTime() - at <= HOUR_MS;
  });
}

/**
 * `YYYY-MM-DD HH:00`, UTC. Written by hand because the layering contract keeps clock construction
 * out of the domain; this is the civil-from-days conversion for non-negative days.
 */
export function hourLabel(ms: number): string {
  const days = Math.floor(ms / 86_400_000);
  const hh = Math.floor((ms % 86_400_000) / HOUR_MS);
  const z = days + 719_468;
  const era = Math.floor(z / 146_097);
  const doe = z - era * 146_097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36_524) - Math.floor(doe / 146_096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  const year = yoe + era * 400 + (month <= 2 ? 1 : 0);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${year}-${p(month)}-${p(day)} ${p(hh)}:00`;
}

function sortedRows(counts: Record<string, number>): [string, number][] {
  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function table(header: string[], rows: (string | number)[][]): string[] {
  return [
    `| ${header.join(" | ")} |`,
    `| ${header.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${r.join(" | ")} |`),
  ];
}

/** How many runs the per-run table lists, the latest to start last. */
const RUNS_SHOWN = 20;

export function renderGhCalls(records: readonly GhCallRecord[], now: Date): string[] {
  const out = ["## GitHub API calls", ""];
  if (records.length === 0) {
    out.push("No `gh` call records yet; jobs write them from the release that added `GhCallRecord`.", "");
    return out;
  }

  out.push("### Last hour, all runs", "");
  const recent = lastHour(records, now);
  const byWorkflow: Record<string, Record<string, number>> = {};
  for (const r of recent) add((byWorkflow[r.workflow] ??= {}), r.counts);
  if (recent.length === 0) out.push("No call was recorded in the last hour.", "");
  else {
    const rows: (string | number)[][] = [];
    for (const [wf, counts] of Object.entries(byWorkflow).sort((a, b) => total(b[1]) - total(a[1]) || a[0].localeCompare(b[0]))) {
      rows.push([`**${wf}**`, "(all)", total(counts)]);
      for (const [key, n] of sortedRows(counts)) rows.push([wf, `\`${key}\``, n]);
    }
    out.push(...table(["workflow", "endpoint", "calls"], rows));
    out.push("", `Total: ${recent.reduce((s, r) => s + total(r.counts), 0)} calls.`, "");
  }

  out.push("### By hour", "");
  const hours = usageByHour(records).filter((h) => h.hour >= now.getTime() - GH_CALLS_HOURS_SHOWN * HOUR_MS);
  out.push(...table(["hour (UTC)", "runs", "calls", "by workflow"], hours.map((h) => [
    hourLabel(h.hour),
    h.runs,
    h.total,
    Object.entries(h.byWorkflow).map(([wf, c]) => `${wf}: ${total(c)}`).join(", "),
  ])));
  out.push("");

  out.push(`### By run (latest ${RUNS_SHOWN})`, "");
  // The input is in the order it was read, not in time order.
  const oldestFirst = [...records].sort((a, b) => a.at.localeCompare(b.at));
  const runs = usageByRun(oldestFirst).slice(-RUNS_SHOWN);
  const rows: (string | number)[][] = [];
  for (const run of runs) {
    rows.push([`**${run.runId}#${run.attempt}**`, "", "", run.total, run.coreUsedDelta ?? ""]);
    for (const [stage, counts] of Object.entries(run.byStage)) {
      for (const [key, n] of sortedRows(counts)) rows.push([run.runId, stage, `\`${key}\``, n, ""]);
    }
  }
  out.push(...table(["run", "workflow / job", "endpoint", "calls", "core.used Δ"], rows));
  out.push("");
  return out;
}
