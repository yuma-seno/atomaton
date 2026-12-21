/**
 * api-usage.ts — what one process asked GitHub for, and what the token has left.
 *
 * Pure: counting and formatting only. `adapters/github/gh.ts` feeds it every `gh`
 * argv and prints the line at process exit; `log-rate-limit.ts` prints the quota.
 * Both lines carry a fixed prefix so a run's log can be searched for them.
 */

/** `gh` flags that take a separate value, so the value is not mistaken for the endpoint. */
const VALUE_FLAGS = new Set([
  "-X", "--method", "-f", "--raw-field", "-F", "--field", "-H", "--header",
  "-q", "--jq", "-t", "--template", "--input", "-R", "--repo", "--cache", "--hostname",
]);

/**
 * The name one `gh` call is counted under.
 *
 * `gh api` is the endpoint path with the query dropped, the owner/repo pair written
 * `:repo` and every number `:n`, so two calls that differ only in the issue number
 * or the page are one row. Any other subcommand is its first two words (`pr view`).
 */
export function endpointKey(args: readonly string[]): string {
  const positional: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg.startsWith("-")) {
      if (VALUE_FLAGS.has(arg)) i++;
      continue;
    }
    positional.push(arg);
  }
  if (positional[0] !== "api") return positional.slice(0, 2).join(" ") || "(none)";
  const path = (positional[1] ?? "(none)").split(/[?#]/)[0]!.replace(/^\//, "");
  return `api ${path
    .replace(/^repos\/[^/]+\/[^/]+/, "repos/:repo")
    .replace(/\/\d+(?=\/|$)/g, "/:n")}`;
}

/** A tally of calls by `endpointKey`. */
export class CallCounter {
  private readonly counts = new Map<string, number>();

  record(args: readonly string[]): void {
    const key = endpointKey(args);
    this.counts.set(key, (this.counts.get(key) ?? 0) + 1);
  }

  /** The tally as a plain object, for the JSONL line a process leaves behind. */
  snapshot(): Record<string, number> {
    return Object.fromEntries(this.counts);
  }

  get total(): number {
    let sum = 0;
    for (const n of this.counts.values()) sum += n;
    return sum;
  }

  /** One line, most-called first; empty when nothing was called. */
  summary(): string {
    if (this.total === 0) return "";
    const rows = [...this.counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    return `[gh-calls] total=${this.total} ${rows.map(([key, n]) => `${key}=${n}`).join(" ")}`;
  }
}

/** The `core` bucket of `gh api rate_limit`, which is the one a workflow token spends. */
export interface CoreRateLimit {
  limit: number;
  used: number;
  remaining: number;
  reset: number;
}

/** The `core` bucket out of the `rate_limit` response, or null when it is not there. */
export function parseCoreRateLimit(response: unknown): CoreRateLimit | null {
  const core = (response as { resources?: { core?: Partial<CoreRateLimit> } } | null)?.resources?.core;
  if (core === undefined) return null;
  const { limit, used, remaining, reset } = core;
  if ([limit, used, remaining, reset].some((v) => typeof v !== "number")) return null;
  return { limit: limit!, used: used!, remaining: remaining!, reset: reset! };
}

/**
 * One line for a job's `phase` ("start" or "end"). `resetAt` is `core.reset` (epoch seconds)
 * as ISO text, formatted by the caller because `domain/` may not read a clock or a Date.
 */
export function rateLimitLine(phase: string, core: CoreRateLimit, resetAt: string): string {
  return `[rate-limit] ${phase} core.limit=${core.limit} core.used=${core.used} core.remaining=${core.remaining} core.reset=${resetAt}`;
}

/** Whether deferrable work should wait: `remaining` is under `threshold`. A threshold of 0 never defers. */
export function quotaLow(core: CoreRateLimit, threshold: number): boolean {
  return core.remaining < threshold;
}

/**
 * One job's calls, as the records a reader aggregates over. Shared with the metrics
 * breakdown, so a change to this shape is written on the thread that owns it.
 */
export interface GhCallRecord {
  runId: string; // GITHUB_RUN_ID
  attempt: string; // GITHUB_RUN_ATTEMPT
  workflow: string; // GITHUB_WORKFLOW
  job: string; // GITHUB_JOB
  step?: string;
  /** ISO time of the record, passed in because `domain/` does not read a clock. */
  at: string;
  /** `endpointKey` -> number of calls. */
  counts: Record<string, number>;
  /** `core.used` at the start and end of the job, to check the counts against. */
  coreUsed?: { start?: number; end?: number };
}

/**
 * One line of a job's `gh-calls.jsonl`. A `gh` process writes `counts` at exit and
 * `log-rate-limit.ts` writes `coreUsed`; either may be absent.
 */
export interface GhCallLine {
  counts?: Record<string, number>;
  coreUsed?: { start?: number; end?: number };
}

/** The env name of the file every process in a job appends its `GhCallLine` to. */
export const GH_CALLS_FILE_ENV = "ATOMATON_GH_CALLS_FILE";

/** One JSONL line. */
export function ghCallLine(line: GhCallLine): string {
  return JSON.stringify(line);
}

/**
 * Sum a job's JSONL lines into one record. A line that is not JSON is skipped: an
 * MCP process killed mid-write must not lose the rest of the job's counts. When
 * several lines carry the same `coreUsed` side, the last one wins.
 */
export function buildGhCallRecord(
  lines: readonly string[],
  env: Readonly<Record<string, string | undefined>>,
  at: string,
): GhCallRecord {
  const counts: Record<string, number> = {};
  const coreUsed: { start?: number; end?: number } = {};
  for (const text of lines) {
    if (text.trim() === "") continue;
    let line: GhCallLine;
    try {
      line = JSON.parse(text) as GhCallLine;
    } catch {
      continue;
    }
    for (const [key, n] of Object.entries(line.counts ?? {})) counts[key] = (counts[key] ?? 0) + n;
    if (line.coreUsed?.start !== undefined) coreUsed.start = line.coreUsed.start;
    if (line.coreUsed?.end !== undefined) coreUsed.end = line.coreUsed.end;
  }
  const step = env.GITHUB_STEP_NAME;
  return {
    runId: env.GITHUB_RUN_ID ?? "",
    attempt: env.GITHUB_RUN_ATTEMPT ?? "",
    workflow: env.GITHUB_WORKFLOW ?? "",
    job: env.GITHUB_JOB ?? "",
    ...(step ? { step } : {}),
    at,
    counts,
    ...(Object.keys(coreUsed).length > 0 ? { coreUsed } : {}),
  };
}

/** Total calls in a record. */
export function ghCallTotal(record: GhCallRecord): number {
  return Object.values(record.counts).reduce((a, b) => a + b, 0);
}

/** The job's line for the log: `[gh-calls] workflow=… job=… total=…`. */
export function ghCallRecordLine(record: GhCallRecord): string {
  return `[gh-calls] workflow=${record.workflow} job=${record.job} total=${ghCallTotal(record)}`;
}
