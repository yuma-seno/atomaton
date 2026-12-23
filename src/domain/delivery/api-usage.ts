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
  /** Of the calls recorded, how many GitHub answered 304: still calls, not spent from the quota. */
  notModified = 0;

  record(args: readonly string[]): void {
    const key = endpointKey(args);
    this.counts.set(key, (this.counts.get(key) ?? 0) + 1);
  }

  /** One of the recorded calls came back 304 (`adapters/github/gh-conditional.ts`). */
  recordNotModified(): void {
    this.notModified++;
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
    const free = this.notModified > 0 ? ` not-modified=${this.notModified}` : "";
    return `[gh-calls] total=${this.total}${free} ${rows.map(([key, n]) => `${key}=${n}`).join(" ")}`;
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
  return parseBucket(response, "core");
}

/**
 * The `graphql` bucket. It is spent in points, not calls, so what a job spent there is
 * read from it rather than counted from its `gh api graphql` calls.
 */
export function parseGraphqlRateLimit(response: unknown): CoreRateLimit | null {
  return parseBucket(response, "graphql");
}

function parseBucket(response: unknown, bucket: "core" | "graphql"): CoreRateLimit | null {
  const resources = (response as { resources?: Record<string, Partial<CoreRateLimit> | undefined> } | null)?.resources;
  const core = resources?.[bucket];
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
