/**
 * issue-index.ts — keeps the searchable copy of this repository's issues.
 *
 * The index is a cache, not a source of truth: everything in it came from
 * GitHub and can be fetched again. What makes it worth keeping is that
 * rebuilding it from nothing costs one request per hundred issues plus one per
 * hundred comments, and a repository that has been running for a while has
 * thousands of both.
 *
 * Refreshing is cheap because GitHub answers the only question that matters.
 * `?since=<timestamp>` returns just what changed, on both the issue list and
 * the comment list, so an index that is already current costs two requests to
 * confirm. There is no separate refresh workflow, no schedule, and no
 * invalidation logic — the search catches itself up when it is called, or it
 * does nothing.
 */
import { ghPaginated } from "./gh.ts";
import { commentBodies } from "./thread.ts";
import { buildIndex, splitBody, type Bm25Index, type Chunk } from "../../shared/bm25.ts";
import { safeEnd } from "../../shared/safe-end.ts";

/**
 * The branch the index lives on, which is its own and holds one commit.
 *
 * It used to be a path on `atomaton-data` beside the sessions, and the two want opposite
 * things. A session is appended to, so git's delta compression works on it, and its
 * old versions are worth keeping -- `/resume` restores one. The index is rewritten
 * whole, its old versions are worth nothing (they are snapshots of a repository with
 * fewer issues in it), and it cannot be lost: with no stored index the search fetches
 * every issue and builds one.
 *
 * Measured on this repository before the split: ten versions of the index, 53.8 MB
 * uncompressed, **4.12 MB packed -- 46% of the whole branch's 9 MB history**, for
 * data nothing would ever read again.
 *
 * So it is written as the only commit on its own branch, force-pushed each time. The
 * history cannot grow, and the force-push cannot disturb a session because no session
 * is on this branch. Two runs racing means the later one wins, which costs nothing:
 * each carries a complete index, and the loser's additions come back on the next
 * refresh through `?since=`.
 */
export const INDEX_BRANCH = "atomaton-index";

/** The file that says what the index is made of, at the root because only the index is there. */
export const INDEX_PATH = "issue-index.json";

/**
 * How many issue numbers one `issue-index-<k>.json` covers.
 *
 * GitHub refuses a file over 100 MB, so no file may grow with the repository. A
 * range of numbers, not a byte budget: an issue never moves between files.
 */
const SHARD_SPAN = 1000;

const shardPath = (shard: number): string => `issue-index-${shard}.json`;

/**
 * Everything needed to search, and to know what to fetch next time.
 *
 * `version` is a format stamp, not a migration target: a stored index whose
 * version does not match is discarded and rebuilt, which costs the seconds a
 * full build costs and never leaves a half-converted index behind. Version 2
 * added the source tag on every chunk and fixed the comment loss described on
 * `fetchIssues`, so a version 1 index has comments missing from it and no way
 * to say which comment a passage came from.
 *
 * Version 3 is the same repair for a second loss: an index built while a
 * comment read failed holds those issues with an empty `comments`, and nothing
 * would ever fetch them again — the stored `updated_at` matches GitHub's, so
 * neither the `?since=` cursor nor the sweep sees them as stale. Bumping the
 * version is what rebuilds them.
 *
 * Version 4 forces the same rebuild after the tokenizer and the chunker stopped
 * cutting surrogate pairs in half (bm25.ts). An index built before that fix can
 * hold tokens and passages with lone surrogate halves, which JSON.stringify
 * writes as bare `\udXXX` escapes that strict parsers — jq, Python — refuse on
 * the published file. Rebuilding re-reads every issue and comment once, which is
 * the cost that makes the file readable to everyone the branch publishes it for.
 *
 * Version 5 split the issues into numbered files and stopped storing what is
 * derived from them.
 */
export const INDEX_VERSION = 5;

/** What is kept between runs. Everything else is rebuilt from `issues` by `withDerived`. */
export interface StoredIndex {
  version: number;
  /** The newest `updated_at` seen, and the `since` for the next refresh. */
  updatedThrough: string;
  /**
   * When the last full metadata sweep ran, or absent if none has.
   *
   * The `?since=` cursor can skip an issue. GitHub's listing is index-backed and can
   * lag a write, so an issue updated at T1 can be missing from a read that already
   * returned one updated at T2 > T1 -- and the cursor then advances past T1 and never
   * asks for it again. The sweep is the backstop: list every issue's metadata and
   * re-fetch any the index is missing or has stale. It is cheap enough to run
   * periodically and too expensive to run on every search, so this records when it
   * last ran.
   */
  lastSweep?: string;
  issues: IndexedIssue[];
}

/**
 * A stored index made searchable. The derived parts are never written: they were
 * most of the bytes, and rebuilding them costs seconds once per server start.
 */
export interface IssueIndex extends StoredIndex {
  bm25: Bm25Index;
  chunks: Chunk[];
}

export interface IndexedIssue {
  number: number;
  title: string;
  body: string;
  state: string;
  updatedAt: string;
  comments: string[];
}

interface ApiIssue {
  number: number;
  title: string;
  body: string | null;
  state: string;
  updated_at: string;
  pull_request?: unknown;
}

interface ApiComment {
  issue_url: string;
  body: string | null;
  updated_at: string;
}

function log(message: string): void {
  console.error(`[atomaton-search] ${message}`);
}

/** Longest issue body kept. Beyond this an issue is a document, not a discussion. */
const MAX_BODY = 6000;
const MAX_COMMENT = 3000;
const MAX_COMMENTS_PER_ISSUE = 40;

/**
 * `gh api --paginate`, with this module's own policy for a failure: log it and
 * index nothing, rather than stopping the run.
 *
 * The paging itself is `ghPaginated`, not a second implementation. This used to
 * split the concatenated per-page documents with
 * `stdout.replace(/\]\s*\[/g, "],[")`, which is not string-aware — a body or a
 * comment containing the literal characters `] [`, which a Markdown line like
 * `[draft] [blocked]` is enough to produce, was rewritten *inside* the JSON
 * string and silently went into the search index corrupted. `gh.ts` already owns
 * this problem and solves it with a scanner that tracks quoting and escapes.
 *
 * Only the error policy is local, and only the error policy should be.
 */
function ghJsonPaged<T>(path: string): T[] {
  try {
    return ghPaginated<T>("api", path);
  } catch (error) {
    log(`WARN could not read ${path}: ${(error as Error).message}`);
    return [];
  }
}

/**
 * Fetch issues and their comments, optionally only what changed.
 *
 * Pull requests are excluded. GitHub returns them from the issues endpoint and
 * they are real work with real discussion, but their bodies are largely
 * generated summaries of the issue they close — indexing both puts two entries
 * in front of a reader for one piece of work.
 *
 * The comments are read two different ways on purpose, because the endpoint
 * that is right for a full build is wrong for a refresh. `/issues/comments`
 * returns every comment in the repository in one paginated sweep, which is the
 * only affordable way to build from nothing; but with `?since=` it returns just
 * the comments that changed, and an issue that gained its fifth comment comes
 * back holding only that one. Storing that as the issue's comments deletes the
 * other four — silently, and a little more on every refresh. So a refresh
 * re-reads the whole conversation of each issue it touches, one request each.
 * Deltas are a handful of issues, and this is the difference between comment
 * positions that mean something and an index that decays.
 */
export function fetchIssues(repo: string, since?: string): IndexedIssue[] {
  const sinceParam = since ? `&since=${encodeURIComponent(since)}` : "";
  const raw = ghJsonPaged<ApiIssue>(`repos/${repo}/issues?state=all&per_page=100${sinceParam}`);
  const issues = raw.filter((issue) => issue.pull_request === undefined);
  if (issues.length === 0) return [];

  const byIssue = since
    ? new Map(issues.map((issue) => [issue.number, commentsOf(repo, issue.number)]))
    : allComments(repo);

  const fresh: IndexedIssue[] = [];
  for (const issue of issues) {
    const comments = byIssue.get(issue.number);
    // A conversation that could not be read is not an empty one. Answering `[]` here
    // replaced the comments the index already had for this issue with nothing, and the
    // issue then came up empty in a comment search until it was updated again. Left out
    // of the result instead, so the stored entry survives and the next refresh asks for
    // the issue again — it was returned by this read because its `updated_at` is newer
    // than the cursor, and the cursor does not move past it unless a LATER issue arrived
    // in the same read. The daily sweep is the backstop for that case: it re-fetches by
    // `updated_at` rather than by the cursor (`sweepIssues`), so a stored entry that is
    // still the old one asks for itself again.
    if (comments === null) continue;
    fresh.push({
      number: issue.number,
      title: issue.title,
      body: (issue.body ?? "").slice(0, safeEnd(issue.body ?? "", MAX_BODY)),
      state: issue.state,
      updatedAt: issue.updated_at,
      comments: comments ?? [],
    });
  }
  return fresh;
}

/** Every comment in the repository, grouped by issue. One sweep, for a full build. */
function allComments(repo: string): Map<number, string[]> {
  const comments = ghJsonPaged<ApiComment>(`repos/${repo}/issues/comments?per_page=100`);
  const byIssue = new Map<number, string[]>();
  for (const comment of comments) {
    const number = Number(comment.issue_url.split("/").pop());
    if (!Number.isInteger(number) || !comment.body) continue;
    const list = byIssue.get(number) ?? [];
    if (list.length < MAX_COMMENTS_PER_ISSUE) list.push(comment.body.slice(0, safeEnd(comment.body, MAX_COMMENT)));
    byIssue.set(number, list);
  }
  return byIssue;
}

/**
 * One issue's whole conversation, in GitHub's order, for a refresh — or `null` when it
 * could not be read.
 *
 * `null` rather than `[]` because the two are different answers: an empty list says the
 * conversation is empty (a deleted comment, or never a comment), and storing it over an
 * issue that HAS comments deletes them from the index until that issue is updated again.
 * A reader that cannot tell the two apart cannot keep the difference.
 *
 * The failure policy is still this module's (log it and carry on, not stop the run), and
 * both callers handle the `null` by leaving the stored entry alone.
 */
function commentsOf(repo: string, issue: number): string[] | null {
  // A tenth independent read of the same question, found while the nine were being
  // unified: the shared reader, with this module's own failure policy kept at the call.
  try {
    return commentBodies(repo, issue)
      .filter((body) => body)
      .slice(0, MAX_COMMENTS_PER_ISSUE)
      .map((body) => body.slice(0, safeEnd(body, MAX_COMMENT)));
  } catch (error) {
    log(`WARN could not read #${issue}'s comments: ${(error as Error).message}`);
    return null;
  }
}

/**
 * How long between full metadata sweeps.
 *
 * A day. The sweep exists to catch an issue the `?since=` cursor skipped, and a
 * skipped issue is one nobody can search for until the next sweep -- so the interval
 * is the longest a search can be wrong. A day is short enough that a missed issue is
 * found while it still matters, and long enough that the sweep is not a cost anybody
 * notices.
 */
export const SWEEP_INTERVAL_MS = 24 * 60 * 60 * 1000;

/**
 * Whether a full sweep is due, given when the last one ran.
 *
 * `now` is a parameter rather than `Date.now()` so this is a function of its inputs
 * and can be tested without a clock. An absent or unparseable `lastSweep` is due: a
 * sweep that has never run, or whose record is corrupt, is one to run now.
 */
export function sweepDue(lastSweep: string | undefined, now: Date): boolean {
  if (lastSweep === undefined) return true;
  const last = Date.parse(lastSweep);
  return Number.isNaN(last) || now.getTime() - last >= SWEEP_INTERVAL_MS;
}

/**
 * What a load of the index does about the two expensive readings: the full build (no
 * stored index) and the daily sweep. `?since=` refreshes are not part of the plan; they
 * cost two requests and always run.
 *
 * - `empty`: nothing stored and the build is deferred. The caller answers with an empty
 *   index and saves nothing, so the next search builds it.
 * - `refresh`: `sweep` says whether to run the sweep. A deferred sweep leaves `lastSweep`
 *   untouched, so it is still due on the next load. `deferred` is the reason to log.
 *
 * `defer` is injected (it is `deferReason`, which reads `rate_limit`) so this stays a
 * function of its inputs.
 */
export type IndexLoadPlan =
  | { kind: "empty"; deferred: string }
  | { kind: "refresh"; sweep: boolean; deferred?: string };

export function planIndexLoad(
  previous: Pick<IssueIndex, "lastSweep"> | undefined,
  now: Date,
  defer: (what: string) => string | undefined,
): IndexLoadPlan {
  if (previous === undefined) {
    const deferred = defer("the full index build");
    return deferred === undefined ? { kind: "refresh", sweep: false } : { kind: "empty", deferred };
  }
  if (!sweepDue(previous.lastSweep, now)) return { kind: "refresh", sweep: false };
  const deferred = defer("the index sweep");
  return deferred === undefined ? { kind: "refresh", sweep: true } : { kind: "refresh", sweep: false, deferred };
}

/**
 * Every issue's metadata and body, without conversations. One request per hundred.
 *
 * The bodies come along in the same listing, so they cost nothing extra -- and they
 * are what a stale issue is re-indexed from, so the sweep does not re-fetch the issue
 * itself. Only the conversations are separate requests, and only for the issues that
 * turn out to be stale.
 */
function fetchIssueBodies(repo: string): IndexedIssue[] {
  const raw = ghJsonPaged<ApiIssue>(`repos/${repo}/issues?state=all&per_page=100`);
  return raw
    .filter((issue) => issue.pull_request === undefined)
    .map((issue) => ({
      number: issue.number,
      title: issue.title,
      body: (issue.body ?? "").slice(0, safeEnd(issue.body ?? "", MAX_BODY)),
      state: issue.state,
      updatedAt: issue.updated_at,
      comments: [],
    }));
}

/**
 * The backstop for the `?since=` cursor: list every issue and re-fetch the ones the
 * index is missing or has stale.
 *
 * An issue whose `updated_at` differs from the stored one has changed since it was
 * indexed; one that is absent was never indexed at all. Both are re-fetched in full,
 * conversation included. Everything else is left as it is.
 *
 * This does not use the cursor, which is the point: the cursor is what can skip an
 * issue, so the thing that catches a skipped issue must not depend on it. A full
 * listing is also far less likely to lag than a delta, and even if one sweep's listing
 * lags, the next sweep lists the issue again and finds it missing from the index.
 */
export function sweepIssues(repo: string, stored: readonly IndexedIssue[]): IndexedIssue[] {
  const listed = fetchIssueBodies(repo);
  const byNumber = new Map(stored.map((issue) => [issue.number, issue]));
  for (const issue of listed) {
    const existing = byNumber.get(issue.number);
    if (existing !== undefined && existing.updatedAt === issue.updatedAt) continue;
    const comments = commentsOf(repo, issue.number);
    // Unreadable: keep the stored entry rather than replacing its comments with nothing.
    // The entry stays visibly stale (`updatedAt` is the old one), so the next sweep asks
    // for it again -- which is what makes "could not read it" a delay rather than a loss.
    if (comments === null) continue;
    byNumber.set(issue.number, { ...issue, comments });
  }
  return [...byNumber.values()].sort((a, b) => b.number - a.number);
}

/**
 * Merge freshly fetched issues over the stored ones.
 *
 * An issue that changed replaces its old entry outright rather than merging
 * field by field, because a partial refresh would leave an edited body beside
 * comments fetched at a different time.
 *
 * That includes the comments, which `fetchIssues` now reads in full for every
 * issue it returns. An empty list means the conversation is empty — a comment
 * was deleted, or there never was one — and keeping the stored comments to
 * avoid "losing" them would preserve exactly the entries GitHub says are gone.
 * An issue whose conversation could not be read is not among `fresh` at all, so
 * a failed read cannot arrive here as an empty list.
 */
export function mergeIssues(stored: IndexedIssue[], fresh: IndexedIssue[]): IndexedIssue[] {
  const byNumber = new Map(stored.map((issue) => [issue.number, issue]));
  for (const issue of fresh) byNumber.set(issue.number, issue);
  return [...byNumber.values()].sort((a, b) => b.number - a.number);
}

/**
 * The passages to search: the title alone, each section of the body, each
 * section of each comment — every one tagged with where it came from.
 *
 * `text` is the passage by itself. The title is prepended only when the passage
 * becomes a BM25 document (see `withDerived`), because a passage that repeats
 * its own title back to the reader wastes the excerpt it is shown in, while a
 * document that omits it loses the words the issue is about.
 */
function chunksFor(issues: IndexedIssue[]): Chunk[] {
  const chunks: Chunk[] = [];
  for (const issue of issues) {
    chunks.push({ issue: issue.number, source: "title", text: issue.title });
    for (const part of splitBody(issue.body)) {
      chunks.push({ issue: issue.number, source: "body", text: part });
    }
    issue.comments.forEach((comment, i) => {
      for (const part of splitBody(comment)) {
        chunks.push({ issue: issue.number, source: i + 1, text: part });
      }
    });
  }
  return chunks;
}

/** The newest `updated_at` across the set, which becomes the next `since`. */
export function newestTimestamp(issues: IndexedIssue[], fallback: string): string {
  let newest = fallback;
  for (const issue of issues) if (issue.updatedAt > newest) newest = issue.updatedAt;
  return newest;
}

/**
 * The files an index is saved as, by path.
 *
 * Each object is written field by field, so a caller handing over a searchable
 * `IssueIndex` still cannot get its derived parts stored.
 */
export function indexFiles(index: StoredIndex): Map<string, string> {
  const shards = new Map<number, IndexedIssue[]>();
  for (const issue of index.issues) {
    const shard = Math.floor(issue.number / SHARD_SPAN);
    const held = shards.get(shard);
    if (held) held.push(issue);
    else shards.set(shard, [issue]);
  }
  const { version, updatedThrough, lastSweep } = index;
  // `shards` is what lets a reader tell a missing file from a range with no issues.
  const files = new Map([[INDEX_PATH, JSON.stringify({ version, updatedThrough, lastSweep, shards: [...shards.keys()] })]]);
  for (const [shard, issues] of shards) files.set(shardPath(shard), JSON.stringify({ issues }));
  return files;
}

/**
 * The inverse of `indexFiles`: the whole stored index, or why it cannot be used.
 * Never a part of one -- the `?since=` cursor would not ask for the rest again.
 */
export function readIndexFiles(read: (path: string) => string | undefined): StoredIndex | { unusable: string } {
  const parse = (path: string): Record<string, unknown> => {
    const text = read(path);
    if (text === undefined) throw new Error(`${path} could not be read`);
    try {
      return JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new Error(`${path} was not valid JSON`);
    }
  };
  try {
    const meta = parse(INDEX_PATH);
    if (meta.version !== INDEX_VERSION) return { unusable: `index format ${meta.version} is not ${INDEX_VERSION}` };
    const issues = (meta.shards as number[]).flatMap((shard) => {
      const path = shardPath(shard);
      const held = parse(path).issues;
      if (!Array.isArray(held)) throw new Error(`${path} holds no issue list`);
      return held as IndexedIssue[];
    });
    return {
      version: INDEX_VERSION,
      updatedThrough: meta.updatedThrough as string,
      ...(meta.lastSweep ? { lastSweep: meta.lastSweep as string } : {}),
      issues: issues.sort((a, b) => b.number - a.number),
    };
  } catch (error) {
    return { unusable: (error as Error).message };
  }
}

/** Build the parts a search needs and the branch does not keep. */
export function withDerived(index: StoredIndex): IssueIndex {
  const chunks = chunksFor(index.issues);
  const titles = new Map(index.issues.map((issue) => [issue.number, issue.title]));
  const documents = chunks.map((chunk) =>
    chunk.source === "title" ? chunk.text : `${titles.get(chunk.issue) ?? ""}\n${chunk.text}`,
  );
  return { ...index, chunks, bm25: buildIndex(documents) };
}
