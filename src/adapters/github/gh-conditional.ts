/**
 * gh-conditional.ts — a REST read asked again with `If-None-Match`, so an answer of
 * "unchanged" (HTTP 304) does not spend the token's quota.
 *
 * GitHub's REST API answers a conditional request whose ETag still matches with 304,
 * and a 304 is not counted against the primary rate limit. A run reads the same thread,
 * issue and pull request again in every step -- each step is its own process -- and the
 * workflow token is shared by every run of the installation, so the reads that come
 * back unchanged are most of what a run spends.
 *
 * ## Still a read at the moment of the act
 *
 * Every call still goes to GitHub, and GitHub says whether the thing changed. What is
 * kept is only the body GitHub last sent for exactly this request, and it is handed back
 * only when GitHub answers that it is still that body. So a decision that must read at
 * the moment it acts (#1066, #1146) still does: nothing here is a snapshot reused on
 * this side's say-so.
 *
 * ## Which reads
 *
 * `gh api <path>` that is not GraphQL, with no flag beyond `--jq`/`-q`, `-H` and
 * `--paginate`, run with the ambient `GH_TOKEN` (a call given its own environment is
 * not one), and only while the job's store exists and passes `openStore`. Anything else
 * runs exactly as it did, argv included.
 *
 * `--paginate` is taken only without `--jq`, and only for as long as the answer is one
 * page that is not full: then it is the whole list, and a new item would change that
 * page, so a 304 cannot hide one. The first answer that is full, or that names a next
 * page, turns that request back to the plain `--paginate` for the rest of the job.
 *
 * ## The store
 *
 * One directory per job, `ATOMATON_GH_ETAG_DIR`, made `0700` by the job's first step. A
 * body kept here is handed to a decision on the next 304, so whoever can write here can
 * choose what a decision reads: the directory must be this uid's, `0700` and not a
 * symlink, or it is not used. A process of the same uid in the same job is trusted, as
 * it is with `ATOMATON_GH_CALLS_FILE` -- it can already write `GITHUB_ENV`. The check and
 * deploy jobs that run a project's own commands, and the tool job, are not given the
 * directory at all; the runner's environment setup is, for the reason that test gives
 * (`tests/contract/gh-etag-dir.test.ts`). The agent's shell runs as another user.
 */
import { createHash, randomBytes } from "node:crypto";
import { existsSync, lstatSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** The env name of the job's store; set by the job's first step, unset everywhere else. */
export const GH_ETAG_DIR_ENV = "ATOMATON_GH_ETAG_DIR";

/** What one request was last answered with. */
export interface KeptRead {
  etag: string;
  stdout: string;
}

/** Where kept answers live. A file store in a job, a map in a test. */
export interface ReadStore {
  get(key: string): KeptRead | null;
  put(key: string, read: KeptRead): void;
  drop(key: string): void;
  /** This request has been answered with more than one page in this job: read it plainly. */
  isPlain(key: string): boolean;
  markPlain(key: string): void;
}

/** The page size gh asks for when it paginates and the path names none. */
export const PAGE_SIZE = 100;

export type ReadPlan =
  | { kind: "plain" }
  | {
      kind: "conditional";
      key: string;
      /** The argv actually run: one page, with `-i`, and `If-None-Match` when something is kept. */
      argv: string[];
      kept: KeptRead | null;
      /** The caller asked for `--paginate`; the answer is kept only while it is one short page. */
      paginate: boolean;
    };

const VALUE_FLAGS = new Set(["--jq", "-q", "-H", "--header"]);

/**
 * Whether `args` is a read this module takes, and if so how to ask it.
 *
 * `identity` is what else decides the answer besides argv: the repository `gh` resolves
 * `{owner}/{repo}` against and the token it reads as. It goes into the key and nowhere
 * else -- the token is hashed, never written.
 */
export function planRead(
  args: readonly string[],
  store: ReadStore | null,
  identity: { repo: string; token: string },
): ReadPlan {
  if (store === null || args[0] !== "api") return { kind: "plain" };
  let path: string | undefined;
  let paginate = false;
  let jq = false;
  const kept: string[] = [];
  for (let i = 1; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === "--paginate") {
      paginate = true;
      continue;
    }
    if (VALUE_FLAGS.has(arg)) {
      const value = args[i + 1];
      if (value === undefined) return { kind: "plain" };
      // A request that already says what it expects is the caller's own conditional read.
      if ((arg === "-H" || arg === "--header") && /^\s*if-(none-match|modified-since)\s*:/i.test(value)) {
        return { kind: "plain" };
      }
      if (arg === "--jq" || arg === "-q") jq = true;
      kept.push(arg, value);
      i++;
      continue;
    }
    if (arg.startsWith("-")) return { kind: "plain" };
    if (path !== undefined) return { kind: "plain" };
    path = arg;
  }
  if (path === undefined) return { kind: "plain" };
  const bare = path.replace(/^\//, "").split(/[?#]/)[0];
  // `rate_limit` is what a job measures itself by: an answer kept from earlier would be a wrong measurement.
  if (bare === "graphql" || bare === "rate_limit") return { kind: "plain" };
  if (paginate && jq) return { kind: "plain" };
  // A short page is judged against `PAGE_SIZE`: under a smaller page size, a full page would look like the whole list.
  if (paginate && !asksPageSizeOrNone(path)) return { kind: "plain" };

  const key = createHash("sha256")
    .update(JSON.stringify([args, identity.repo, identity.token]))
    .digest("hex");
  if (paginate && store.isPlain(key)) return { kind: "plain" };

  const askedPath = paginate ? withPageSize(path) : path;
  const read = store.get(key);
  const argv = ["api", askedPath, ...kept, "-i"];
  if (read !== null) argv.push("-H", `If-None-Match: ${read.etag}`);
  return { kind: "conditional", key, argv, kept: read, paginate };
}

/** `path` with `per_page=100` when it names no page size, as `gh --paginate` sends it. */
export function withPageSize(path: string): string {
  const [base, query = ""] = splitQuery(path);
  if (pageSizes(query).length > 0) return path;
  return `${base}?${query === "" ? "" : `${query}&`}per_page=${PAGE_SIZE}`;
}

/** Whether `path` names no page size, or names only `PAGE_SIZE`. */
function asksPageSizeOrNone(path: string): boolean {
  return pageSizes(splitQuery(path)[1] ?? "").every((size) => size === String(PAGE_SIZE));
}

function pageSizes(query: string): string[] {
  return query === "" ? [] : query.split("&").filter((part) => part.startsWith("per_page=")).map((part) => part.slice("per_page=".length));
}

function splitQuery(path: string): [string, string?] {
  const at = path.indexOf("?");
  return at === -1 ? [path] : [path.slice(0, at), path.slice(at + 1)];
}

/** What `gh -i` printed, taken apart. Null when it does not start with a status line. */
export interface Included {
  status: number;
  headers: Map<string, string>;
  body: string;
}

/**
 * Split `gh api -i` output into its status, headers and body.
 *
 * `-i` prints the status line, the headers, a blank line and then the body (after
 * `--jq`, when there is one). Output that does not start with a status line is not
 * this shape, and is left to the caller as it came.
 */
export function splitIncluded(stdout: string): Included | null {
  const status = /^HTTP\/[0-9.]+ ([0-9]{3})\b/.exec(stdout);
  if (status === null) return null;
  const end = /\r?\n\r?\n/.exec(stdout);
  const head = end === null ? stdout : stdout.slice(0, end.index);
  const body = end === null ? "" : stdout.slice(end.index + end[0].length);
  const headers = new Map<string, string>();
  for (const line of head.split(/\r?\n/).slice(1)) {
    const colon = line.indexOf(":");
    if (colon <= 0) continue;
    headers.set(line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim());
  }
  return { status: Number(status[1]), headers, body: body.trim() };
}

/** Whether a `Link` header names a next page. */
export function hasNextPage(link: string | undefined): boolean {
  return link !== undefined && /rel="next"/.test(link);
}

export interface RunOutcome {
  code: number;
  stdout: string;
  stderr: string;
}

/**
 * What to hand back for a conditional read, given what `gh` said.
 *
 * `reread` means: this answer cannot stand for the request, run the caller's own argv
 * as it was. It is the answer for a 304 with nothing kept, and for `--paginate` whose
 * answer is not one short page.
 *
 * Only a 200 that `gh` also exited 0 on is kept: a 200 with a non-zero exit is a `--jq`
 * that failed, and keeping it would turn that failure into a success next time.
 */
export function settleRead(
  plan: Extract<ReadPlan, { kind: "conditional" }>,
  result: RunOutcome,
  store: ReadStore,
): { kind: "done"; result: RunOutcome; notModified?: true } | { kind: "reread" } {
  // `gh` exits 1 on a 304 and says so on stderr; the status line is the first witness,
  // stderr the second, so a 304 printed without headers is still not read as a failure.
  const included = splitIncluded(result.stdout) ?? (/\bHTTP 304\b/.test(result.stderr) ? notModified() : null);
  if (included === null) {
    // A failure with no status line (no network, no repository) is handed back for the
    // caller's retry; only an answer gh called a success but did not shape is read plainly.
    if (plan.paginate && result.code === 0) {
      store.markPlain(plan.key);
      return { kind: "reread" };
    }
    return { kind: "done", result };
  }
  if (included.status === 304) {
    if (plan.kept === null) return { kind: "reread" };
    return { kind: "done", result: { code: 0, stdout: plan.kept.stdout, stderr: "" }, notModified: true };
  }
  const answered: RunOutcome = { code: result.code, stdout: included.body, stderr: result.stderr };
  if (included.status !== 200) return { kind: "done", result: answered };
  if (result.code !== 0) {
    if (!plan.paginate) return { kind: "done", result: answered };
    store.markPlain(plan.key);
    return { kind: "reread" };
  }
  if (plan.paginate && !isShortPage(included)) {
    store.markPlain(plan.key);
    store.drop(plan.key);
    return { kind: "reread" };
  }
  const etag = included.headers.get("etag");
  if (etag === undefined || etag === "") store.drop(plan.key);
  else store.put(plan.key, { etag, stdout: included.body });
  return { kind: "done", result: answered };
}

function notModified(): Included {
  return { status: 304, headers: new Map(), body: "" };
}

/** One page that is the whole list: no next page, an array, and fewer items than a page holds. */
function isShortPage(included: Included): boolean {
  if (hasNextPage(included.headers.get("link"))) return false;
  let parsed: unknown;
  try {
    parsed = JSON.parse(included.body === "" ? "null" : included.body);
  } catch {
    return false;
  }
  return Array.isArray(parsed) && parsed.length < PAGE_SIZE;
}

/**
 * The job's store, or null when there is none this process may trust.
 *
 * Checked with `lstat`, not by trying to write: a process of this uid can always write a
 * directory it owns, so a write proves nothing. Without `process.getuid` (Windows) there
 * is no owner to compare, and nothing is used.
 */
export function openStore(
  env: Readonly<Record<string, string | undefined>> = process.env,
  uid: number | null = process.getuid?.() ?? null,
): ReadStore | null {
  const dir = (env[GH_ETAG_DIR_ENV] ?? "").trim();
  if (dir === "") return null;
  try {
    const stat = lstatSync(dir);
    if (stat.isSymbolicLink() || !stat.isDirectory()) return null;
    if (stat.uid !== uid) return null;
    if ((stat.mode & 0o777) !== 0o700) return null;
  } catch {
    return null;
  }
  return fileStore(dir);
}

/** The file store over `dir`. Never throws: a store that fails is a read that is not kept. */
export function fileStore(dir: string): ReadStore {
  const file = (key: string) => join(dir, `${key}.json`);
  const plain = (key: string) => join(dir, `${key}.plain`);
  return {
    get(key) {
      try {
        const read = JSON.parse(readFileSync(file(key), "utf8")) as Partial<KeptRead>;
        return typeof read.etag === "string" && typeof read.stdout === "string" ? { etag: read.etag, stdout: read.stdout } : null;
      } catch {
        return null;
      }
    },
    put(key, read) {
      // Written aside and renamed, so a reader in another step never sees half a body.
      const aside = join(dir, `${key}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`);
      try {
        writeFileSync(aside, JSON.stringify(read), { mode: 0o600 });
        renameSync(aside, file(key));
      } catch {
        try {
          rmSync(aside, { force: true });
        } catch {
          // Left behind in a directory the job throws away.
        }
      }
    },
    drop(key) {
      try {
        rmSync(file(key), { force: true });
      } catch {
        // Left behind, it is still only ever returned on a 304 for its own ETag.
      }
    },
    isPlain(key) {
      return existsSync(plain(key));
    },
    markPlain(key) {
      try {
        writeFileSync(plain(key), "", { mode: 0o600 });
      } catch {
        // Unmarked, the next call reads one page again and comes back here.
      }
    },
  };
}
