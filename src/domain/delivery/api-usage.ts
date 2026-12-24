/**
 * api-usage.ts — what one process asked GitHub for, and what the token has left.
 *
 * Pure: counting and formatting only. `adapters/github/gh.ts` feeds it every `gh`
 * argv and prints the line at process exit; `log-rate-limit.ts` prints the quota; a refused
 * call prints which bucket refused it.
 * Both lines carry a fixed prefix so a run's log can be searched for them.
 */

/** Whether the call spends a search quota over REST. `issue list --search` is GraphQL and does not. */
export function isSearchCall(args: readonly string[]): boolean {
  const key = endpointKey(args);
  return key.startsWith("api search/") || key.startsWith("search ");
}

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

  /** `requests` is how many HTTP requests the argv made: more than one for `--paginate`. */
  record(args: readonly string[], requests = 1): void {
    const key = endpointKey(args);
    this.counts.set(key, (this.counts.get(key) ?? 0) + requests);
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

/** The `graphql` bucket, which GraphQL queries spend by points, apart from `core`. */
export function parseGraphqlRateLimit(response: unknown): CoreRateLimit | null {
  return parseBucket(response, "graphql");
}

function parseBucket(response: unknown, name: string): CoreRateLimit | null {
  const bucket = (response as { resources?: Record<string, Partial<CoreRateLimit> | undefined> } | null)?.resources?.[name];
  if (bucket === undefined || bucket === null) return null;
  const { limit, used, remaining, reset } = bucket;
  if ([limit, used, remaining, reset].some((v) => typeof v !== "number")) return null;
  return { limit: limit!, used: used!, remaining: remaining!, reset: reset! };
}

/**
 * One line for a job's `phase` ("start" or "end"). `resetAt` formats an epoch second as ISO
 * text, by the caller because `domain/` may not read a clock or a Date. `graphql` is added
 * when the response has it, as GraphQL is refused on its own bucket.
 */
export function rateLimitLine(phase: string, core: CoreRateLimit, resetAt: (epochSeconds: number) => string, graphql: CoreRateLimit | null = null): string {
  const part = (name: string, b: CoreRateLimit) =>
    `${name}.limit=${b.limit} ${name}.used=${b.used} ${name}.remaining=${b.remaining} ${name}.reset=${resetAt(b.reset)}`;
  return `[rate-limit] ${phase} ${part("core", core)}${graphql === null ? "" : ` ${part("graphql", graphql)}`}`;
}

/** Whether deferrable work should wait: `remaining` is under `threshold`. A threshold of 0 never defers. */
export function quotaLow(core: CoreRateLimit, threshold: number): boolean {
  return core.remaining < threshold;
}

/**
 * The lines `GH_DEBUG=1` adds to `gh`'s stderr: an `at`/`to`/`took` triple per HTTP request,
 * and the `git` commands it runs to resolve `{owner}/{repo}`.
 */
const DEBUG_LINE = /^(?:\* Request (?:at|to|took) |\[git(?:\.exe)? .*\]$)/;
const REQUEST_LINE = /^\* Request to /;

/**
 * How many HTTP requests a `GH_DEBUG=1` run of `gh` made, and its stderr without the debug lines.
 *
 * For `--paginate`, which is one argv and one process but one request -- one call against
 * the quota -- per page. The debug lines are the only place `gh` says how many pages it
 * read; they are taken out so a caller that shows or matches stderr sees what it saw before.
 */
export function splitDebugStderr(stderr: string): { requests: number; stderr: string } {
  let requests = 0;
  const kept: string[] = [];
  for (const line of stderr.split(/\r?\n/)) {
    if (REQUEST_LINE.test(line)) requests++;
    if (!DEBUG_LINE.test(line)) kept.push(line);
  }
  return { requests, stderr: kept.join("\n").trim() };
}

/** Whether `gh` failed because a quota refused it, rather than because of the call itself. */
export function looksRateLimited(text: string): boolean {
  return /rate limit|HTTP 429/i.test(text);
}

/** One bucket of `gh api rate_limit`: `core`, `graphql`, `search` and the rest. */
export interface RateBucket {
  name: string;
  limit: number;
  used: number;
  remaining: number;
  reset: number;
}

/** Every bucket of the `rate_limit` response, in its order; a bucket missing a number is left out. */
export function parseRateBuckets(response: unknown): RateBucket[] {
  const resources = (response as { resources?: unknown } | null)?.resources;
  if (resources === null || typeof resources !== "object") return [];
  const buckets: RateBucket[] = [];
  for (const [name, value] of Object.entries(resources as Record<string, Partial<RateBucket> | null>)) {
    const { limit, used, remaining, reset } = value ?? {};
    if ([limit, used, remaining, reset].some((v) => typeof v !== "number")) continue;
    buckets.push({ name, limit: limit!, used: used!, remaining: remaining!, reset: reset! });
  }
  return buckets;
}

/**
 * The line that names the bucket a refused call hit.
 *
 * The empty buckets are the answer. When none is empty the refusal was a secondary limit,
 * which `rate_limit` does not report, and the line says so. Either way it shows `core` and
 * `graphql`, the two buckets a job spends, so a refusal of one shows how much the other had
 * left. `resetAt` formats an epoch second, because `domain/` may not make a Date.
 */
export function refusalLine(error: string, buckets: readonly RateBucket[], resetAt: (epochSeconds: number) => string): string {
  const said = error.split(/\r?\n/).find((line) => line.trim() !== "")?.trim() ?? "";
  if (buckets.length === 0) return `[rate-limit] refused: ${said} -- buckets unknown`;
  const empty = buckets.filter((b) => b.remaining === 0);
  const which = empty.length > 0 ? `empty: ${empty.map((b) => b.name).join(", ")}` : "no bucket empty, so a secondary limit";
  const shown = buckets.filter((b) => b.name === "core" || b.name === "graphql" || b.remaining === 0);
  const rows = shown.map((b) => `${b.name} used=${b.used}/${b.limit} reset=${resetAt(b.reset)}`);
  return `[rate-limit] refused: ${said} -- ${which} -- ${rows.join(", ")}`;
}
