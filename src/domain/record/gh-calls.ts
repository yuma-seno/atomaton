/**
 * gh-calls.ts — who spent the GitHub quota, per run and per hour.
 *
 * Pure: records in, markdown out. The standard token's limit is shared by every run of
 * a repository, so the hour table sums across runs; the run table answers "which run".
 * `now` is passed in, as in `within`, so the same input renders the same output.
 */

/** The identities a `gh` call is made as: the workflow's own token, and the update's personal access token. */
export const LIMIT_TOKENS = ["github.token", "ATOMATON_UPDATE_TOKEN"] as const;
export type LimitToken = (typeof LIMIT_TOKENS)[number];

/** The `rate_limit` resources this project's calls spend. */
export const LIMIT_BUCKETS = ["core", "graphql", "search", "code_search"] as const;
export type LimitBucket = (typeof LIMIT_BUCKETS)[number];

/** What GitHub said one quota of one token had, at one moment. */
export interface LimitReading {
  token: LimitToken;
  bucket: LimitBucket;
  /** ISO time of the reading. A job can outlive a clock hour, so the record's `at` cannot say it. */
  at: string;
  limit: number;
  remaining: number;
}

/** Of the buckets `rate_limit` reported, those this project spends, as readings of `token`. */
export function limitReadings(
  buckets: readonly { name: string; limit: number; remaining: number }[],
  token: LimitToken,
  at: string,
): LimitReading[] {
  return LIMIT_BUCKETS.flatMap((bucket) =>
    buckets.filter((b) => b.name === bucket).map(({ limit, remaining }) => ({ token, bucket, at, limit, remaining })),
  );
}

/** What one job of one run asked GitHub for. Written by the job, read by the metrics report. */
export interface GhCallRecord {
  runId: string; // GITHUB_RUN_ID
  attempt: string; // GITHUB_RUN_ATTEMPT
  workflow: string; // GITHUB_WORKFLOW
  job: string; // GITHUB_JOB
  /** ISO time of the record, passed in because `domain/` does not read a clock. */
  at: string;
  /** `endpointKey` -> number of calls. */
  counts: Record<string, number>;
  /** `core.used` at the start and end of the job, to check the counts against. */
  coreUsed?: { start?: number; end?: number };
  /** Of `counts`, the calls GitHub answered 304: made, but not spent from `core`. Absent when none. */
  notModified?: number;
  /**
   * `graphql.used` (points) at the start and end of the job. GraphQL is its own
   * bucket, and a query costs points rather than one call, so the calls counted above
   * cannot say how much of it a job spent.
   */
  graphqlUsed?: { start?: number; end?: number };
  /** `server/tool` -> what that MCP tool did. Absent when no tool was called. */
  tools?: Record<string, ToolUsage>;
  /** The reading with the lowest `remaining` of each token and quota in each clock hour. Absent when none. */
  limits?: LimitReading[];
}

/** How often one MCP tool was called, and what it asked GitHub for while it ran. */
export interface ToolUsage {
  calls: number;
  /** `endpointKey` -> number of calls. Also counted in the record's `counts`. */
  counts: Record<string, number>;
}

/** Marks the row of a tool's calls that were read from the untrusted file. */
export const UNTRUSTED_SUFFIX = "@untrusted";

/**
 * The shape of `server/tool`, without `UNTRUSTED_SUFFIX`. A name is rendered into the
 * report, so nothing else is kept.
 */
export const TOOL_NAME = /^[\w.-]{1,100}\/[\w.-]{1,100}$/;

/**
 * One line of a job's `gh-calls.jsonl`. A `gh` process writes `counts` as each call is
 * made, `notModified` as each 304 comes back and `limits` when it reads `rate_limit`, and
 * `log-rate-limit.ts` writes `coreUsed`, `graphqlUsed` and `limits`; any may be absent. An MCP
 * server writes `toolCall` as a tool call arrives, and the `counts` made during it carry `tool`.
 */
export interface GhCallLine {
  counts?: Record<string, number>;
  notModified?: number;
  coreUsed?: { start?: number; end?: number };
  graphqlUsed?: { start?: number; end?: number };
  toolCall?: string;
  tool?: string;
  limits?: LimitReading[];
}

/** The env name of the file every process in a job appends its `GhCallLine` to. */
export const GH_CALLS_FILE_ENV = "ATOMATON_GH_CALLS_FILE";

/**
 * Where a server that may not write the job's file leaves its tool calls: the servers on
 * the untrusted uid can only read the run directory, and the runner opens this one file
 * to them.
 */
export function untrustedCallsFile(file: string): string {
  return `${file}.untrusted`;
}

/** One JSONL line. */
export function ghCallLine(line: GhCallLine): string {
  return JSON.stringify(line);
}

/**
 * Sum a job's JSONL lines into one record. A line that is not JSON is skipped: an
 * MCP process killed mid-write must not lose the rest of the job's counts. When
 * several lines carry the same side of `coreUsed` or `graphqlUsed`, the last one wins.
 *
 * `untrustedLines` can be written by any shell command of the run, so only tool calls
 * are read from them, under a name ending in `UNTRUSTED_SUFFIX`: they cannot add to a row
 * of the job's own file, and a sub-run's `files` calls are kept beside the parent's.
 */
export function buildGhCallRecord(
  lines: readonly string[],
  env: Readonly<Record<string, string | undefined>>,
  at: string,
  untrustedLines: readonly string[] = [],
): GhCallRecord {
  const counts: Record<string, number> = {};
  const coreUsed: { start?: number; end?: number } = {};
  const graphqlUsed: { start?: number; end?: number } = {};
  const limits = new Map<string, LimitReading>();
  let notModified = 0;
  const tools: Record<string, ToolUsage> = {};
  const toolUsage = (name: string): ToolUsage => (tools[name] ??= { calls: 0, counts: {} });
  for (const line of parseLines(lines)) {
    if (line.toolCall !== undefined) toolUsage(line.toolCall).calls += 1;
    if (line.tool !== undefined) add(toolUsage(line.tool).counts, line.counts ?? {});
    for (const reading of line.limits ?? []) {
      const key = `${reading.token} ${reading.bucket} ${reading.at.slice(0, "YYYY-MM-DDTHH".length)}`;
      const kept = limits.get(key);
      if (!kept || reading.remaining < kept.remaining) limits.set(key, reading);
    }
    for (const [key, n] of Object.entries(line.counts ?? {})) counts[key] = (counts[key] ?? 0) + n;
    if (typeof line.notModified === "number") notModified += line.notModified;
    if (line.coreUsed?.start !== undefined) coreUsed.start = line.coreUsed.start;
    if (line.coreUsed?.end !== undefined) coreUsed.end = line.coreUsed.end;
    if (line.graphqlUsed?.start !== undefined) graphqlUsed.start = line.graphqlUsed.start;
    if (line.graphqlUsed?.end !== undefined) graphqlUsed.end = line.graphqlUsed.end;
  }
  for (const { toolCall } of parseLines(untrustedLines)) {
    if (typeof toolCall === "string" && TOOL_NAME.test(toolCall)) toolUsage(`${toolCall}${UNTRUSTED_SUFFIX}`).calls += 1;
  }
  return {
    runId: env.GITHUB_RUN_ID ?? "",
    attempt: env.GITHUB_RUN_ATTEMPT ?? "",
    workflow: env.GITHUB_WORKFLOW ?? "",
    job: env.GITHUB_JOB ?? "",
    at,
    counts,
    ...(Object.keys(coreUsed).length > 0 ? { coreUsed } : {}),
    ...(limits.size > 0 ? { limits: [...limits.values()] } : {}),
    ...(notModified > 0 ? { notModified } : {}),
    ...(Object.keys(graphqlUsed).length > 0 ? { graphqlUsed } : {}),
    ...(Object.keys(tools).length > 0 ? { tools } : {}),
  };
}

/** The lines that are JSON objects. */
function parseLines(lines: readonly string[]): GhCallLine[] {
  return lines.flatMap((text) => {
    try {
      const line: unknown = JSON.parse(text);
      return line !== null && typeof line === "object" ? [line as GhCallLine] : [];
    } catch {
      return [];
    }
  });
}

/** Total calls in a record. */
export function ghCallTotal(record: GhCallRecord): number {
  return Object.values(record.counts).reduce((a, b) => a + b, 0);
}

/** The job's line for the log: `[gh-calls] workflow=… job=… total=…` (and `not-modified=…`, `graphql=…` when known). */
export function ghCallRecordLine(record: GhCallRecord): string {
  const free = record.notModified ? ` not-modified=${record.notModified}` : "";
  const { start, end } = record.graphqlUsed ?? {};
  const graphql = start !== undefined && end !== undefined ? ` graphql=${end - start}` : "";
  return `[gh-calls] workflow=${record.workflow} job=${record.job} total=${ghCallTotal(record)}${free}${graphql}`;
}

const HOUR_MS = 3_600_000;

/**
 * How many hours back the report looks. The collection's first pass over the artifacts
 * downloads nothing older, so this is the one place the window is set. Each download is a
 * call against the quota being measured, which is why it is not a day.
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
  /** `graphql.used` end - start, summed the same way. */
  graphqlUsedDelta?: number;
  /** Of `total`, the calls GitHub answered 304: made, but not spent from `core`. */
  notModified: number;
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
      run = { runId: r.runId, attempt: r.attempt, total: 0, byStage: {}, notModified: 0 };
      runs.set(key, run);
    }
    run.total += total(r.counts);
    add((run.byStage[stageOf(r)] ??= {}), r.counts);
    const { start, end } = r.coreUsed ?? {};
    if (start !== undefined && end !== undefined) run.coreUsedDelta = (run.coreUsedDelta ?? 0) + (end - start);
    const graphql = r.graphqlUsed ?? {};
    if (graphql.start !== undefined && graphql.end !== undefined) run.graphqlUsedDelta = (run.graphqlUsedDelta ?? 0) + (graphql.end - graphql.start);
    run.notModified += r.notModified ?? 0;
  }
  return [...runs.values()];
}

export interface HourUsage {
  /** Start of the hour, epoch milliseconds. */
  hour: number;
  total: number;
  byWorkflow: Record<string, Record<string, number>>;
  runs: number;
  /** Of `total`, the calls GitHub answered 304. */
  notModified: number;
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
      h = { usage: { hour: start, total: 0, byWorkflow: {}, runs: 0, notModified: 0 }, runs: new Set() };
      hours.set(start, h);
    }
    h.usage.total += total(r.counts);
    h.usage.notModified += r.notModified ?? 0;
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

/** Over every record the report holds, since what to batch first is decided by the sum. */
function toolTable(records: readonly GhCallRecord[]): string[] {
  const tools: Record<string, ToolUsage> = {};
  for (const r of records) {
    for (const [name, used] of Object.entries(r.tools ?? {})) {
      const sum = (tools[name] ??= { calls: 0, counts: {} });
      sum.calls += used.calls;
      add(sum.counts, used.counts);
    }
  }
  const out = ["### By MCP tool, all records", ""];
  const sorted = Object.entries(tools).sort(
    ([a, x], [b, y]) => total(y.counts) - total(x.counts) || y.calls - x.calls || a.localeCompare(b),
  );
  if (sorted.length === 0) return [...out, "No tool call was recorded.", ""];
  out.push(`A \`${UNTRUSTED_SUFFIX}\` row is counted from a file the run's shell commands can write.`, "");
  const rows = sorted.map(([name, { calls, counts }]) => [
    `\`${name}\``,
    calls,
    total(counts),
    calls > 0 ? (total(counts) / calls).toFixed(1) : "",
    sortedRows(counts).map(([key, n]) => `\`${key}\` ${n}`).join(", "),
  ]);
  return [...out, ...table(["tool", "times called", "API calls", "per call", "by endpoint"], rows), ""];
}

/** The quotas some call of this project spends, one column each. The update token never searches. */
const QUOTA_COLUMNS: readonly (readonly [LimitToken, LimitBucket])[] = [
  ...LIMIT_BUCKETS.map((bucket) => ["github.token", bucket] as const),
  ["ATOMATON_UPDATE_TOKEN", "core"],
  ["ATOMATON_UPDATE_TOKEN", "graphql"],
];

/**
 * Per clock hour and quota, the lowest `remaining` any job read, beside the `limit` GitHub
 * returned with it. Never summed: `remaining` already counts everyone who spends that quota.
 */
function quotaTable(records: readonly GhCallRecord[], now: Date): string[] {
  const lowest = new Map<number, Map<string, LimitReading>>();
  for (const r of records) {
    for (const reading of r.limits ?? []) {
      const hour = Math.floor(Date.parse(reading.at) / HOUR_MS) * HOUR_MS;
      let row = lowest.get(hour);
      if (!row) lowest.set(hour, (row = new Map()));
      const column = `${reading.token} ${reading.bucket}`;
      const kept = row.get(column);
      if (!kept || reading.remaining < kept.remaining) row.set(column, reading);
    }
  }
  // An hour with calls and no reading is listed too, so that it reads as unknown rather than as absent.
  const hours = [...new Set([...usageByHour(records).map((h) => h.hour), ...lowest.keys()])]
    .filter((hour) => hour >= now.getTime() - GH_CALLS_HOURS_SHOWN * HOUR_MS)
    .sort((a, b) => a - b);
  return [
    "### Quotas by hour",
    "",
    "Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, " +
      "so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses " +
      "its token, so figures of two repositories are not to be added.",
    "",
    ...table(["hour (UTC)", ...QUOTA_COLUMNS.map(([token, bucket]) => `${token} ${bucket}`)], hours.map((hour) => [
      hourLabel(hour),
      ...QUOTA_COLUMNS.map(([token, bucket]) => {
        const reading = lowest.get(hour)?.get(`${token} ${bucket}`);
        return reading ? `${reading.remaining} / ${reading.limit}` : "unknown";
      }),
    ])),
    "",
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

  out.push(...toolTable(records));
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
  out.push(...table(["hour (UTC)", "runs", "calls", "304", "by workflow"], hours.map((h) => [
    hourLabel(h.hour),
    h.runs,
    h.total,
    h.notModified,
    Object.entries(h.byWorkflow).map(([wf, c]) => `${wf}: ${total(c)}`).join(", "),
  ])));
  out.push("");

  out.push(...quotaTable(records, now));

  out.push(`### By run (latest ${RUNS_SHOWN})`, "");
  // The input is in the order it was read, not in time order.
  const oldestFirst = [...records].sort((a, b) => a.at.localeCompare(b.at));
  const runs = usageByRun(oldestFirst).slice(-RUNS_SHOWN);
  const rows: (string | number)[][] = [];
  for (const run of runs) {
    rows.push([`**${run.runId}#${run.attempt}**`, "", "", run.total, run.notModified, run.coreUsedDelta ?? "", run.graphqlUsedDelta ?? ""]);
    for (const [stage, counts] of Object.entries(run.byStage)) {
      for (const [key, n] of sortedRows(counts)) rows.push([run.runId, stage, `\`${key}\``, n, "", "", ""]);
    }
  }
  out.push(...table(["run", "workflow / job", "endpoint", "calls", "304", "core.used Δ", "graphql.used Δ"], rows));
  out.push("");
  return out;
}
