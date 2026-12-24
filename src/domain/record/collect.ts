/**
 * collect.ts — what the patrol's collection decides, apart from what it reads and writes.
 *
 * A collection brings three kinds of record into the ledger's current day: the record
 * files jobs committed to `atomaton-data`, the token line of each result comment, and the
 * `gh-calls-<key>` artifacts of the jobs that could not commit. Each is joined by key with
 * what the ledger already holds, so a record collected twice is one record, and the next
 * collection starts from `since` rather than from the beginning.
 *
 * ## Why the artifact listing stops late
 *
 * GitHub lists artifacts by id, newest first, and an id is not the order of `created_at`:
 * measured on this repository, an artifact created 40 minutes after another was listed
 * behind it. A listing that stopped at the first artifact older than `since` would leave
 * the ones behind it unread, and the next collection, starting from a later `since`, would
 * never reach them. So a page only ends the listing once even its newest artifact is an
 * hour older than where the read starts; what that re-reads is dropped by key.
 *
 * ## Why `since` stops a day back
 *
 * A read that keeps failing would otherwise keep `since` where it was, widen the window
 * every half hour and end at the page limit for good. A day back is where a collection
 * gives up instead, and says so.
 */
import { GH_CALLS_HOURS_SHOWN, type GhCallRecord } from "./gh-calls.ts";
import {
  type Ledger,
  callKey,
  ledgerDay,
  parseCallRecord,
  parseCallsArtifactName,
  reconcile,
  tokenKey,
} from "./metric-records.ts";
import type { TokenRecord } from "./metrics.ts";
import { parseTokenLine } from "./token-line.ts";

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;

/** How far behind where the read starts a listing page must be to end the listing. */
export const LISTING_SLACK_MS = HOUR_MS;
/** How far back of the read's own start the next one starts: a comment edited as it is read is read again. */
export const SINCE_MARGIN_MS = 5 * MINUTE_MS;
/** The furthest back a collection reads. */
export const LOOKBACK_LIMIT_MS = 24 * HOUR_MS;
/** The most artifacts one collection downloads; the rest are left for the next. */
export const MAX_DOWNLOADS = 150;
/**
 * The most listing pages one collection reads. Two cover a half hour in a busy repository;
 * thirty cover the day and an hour a collection reads back to at most, at about 90 artifacts
 * an hour, so a collection that fell a day behind can still finish its listing and move on.
 */
export const MAX_LIST_PAGES = 30;

/** One artifact as the listing gives it. */
export interface ListedArtifact {
  id: number;
  name: string;
  createdAt: string;
  /** The run that uploaded it, from GitHub rather than from the name. */
  runId: number | undefined;
}

/** One issue comment as the listing gives it. */
export interface RepoComment {
  id: number;
  body: string;
  /** The number of the issue or pull request the comment is on. */
  issue: number;
  createdAt: string;
}

/**
 * Where `since` actually puts a read, in ms: a day back at most, and nowhere -- from the
 * beginning -- for a collection that has none. Times here are ms; the caller writes them out.
 */
export function readStart(since: string | undefined, t0: number): { since?: number; clamped: boolean } {
  if (since === undefined) return { clamped: false };
  const limit = t0 - LOOKBACK_LIMIT_MS;
  const at = Date.parse(since);
  return at < limit ? { since: limit, clamped: true } : { since: at, clamped: false };
}

/**
 * The time a listing has to read back to, in ms. A first collection reads back as far as
 * the report's cache, which it imports, holds: everything older is in that cache already.
 */
export function listingFrom(start: number | undefined, t0: number): number {
  return (start ?? t0 - GH_CALLS_HOURS_SHOWN * HOUR_MS) - LISTING_SLACK_MS;
}

/** Whether a page, the `last` one or not, ends the listing. */
export function listingEnds(page: readonly ListedArtifact[], last: boolean, from: number): boolean {
  if (last || page.length === 0) return true;
  return Math.max(...page.map((a) => Date.parse(a.createdAt))) < from;
}

/** The days whose ledger files say what is already collected: every day a read can reach back into. */
export function heldDays(t0: number): string[] {
  const days = new Set<string>();
  for (let t = t0 - LOOKBACK_LIMIT_MS - LISTING_SLACK_MS; t < t0; t += HOUR_MS) days.add(ledgerDay(t));
  days.add(ledgerDay(t0));
  return [...days];
}

/** The keys the ledger files hold, whichever day's file holds them. */
export function heldKeys(ledgers: readonly Ledger[]): Ledger {
  const held: Ledger = { tokens: {}, calls: {} };
  for (const l of ledgers) {
    Object.assign(held.tokens, l.tokens);
    Object.assign(held.calls, l.calls);
  }
  return held;
}

/** `today` with `record` under `key`, unless some day already holds the key. Whether it was added. */
function add<T>(today: Record<string, T>, held: Record<string, T>, key: string, record: T): boolean {
  if (key in held || key in today) return false;
  today[key] = record;
  return true;
}

export interface Absorbed {
  /** Records the current day did not hold before. */
  added: number;
  /** Record files the ledger now accounts for, to remove in the commit that writes it. */
  folded: string[];
  rejected: string[];
}

/** The record files, into the current day. A file whose key an earlier day holds is folded without adding. */
export function absorbFiles(today: Ledger, held: Ledger, files: readonly { path: string; content: string }[]): Absorbed {
  const all = heldKeys([held, today]);
  const out = reconcile(all, files);
  let added = 0;
  for (const [key, record] of Object.entries(out.ledger.tokens)) if (add(today.tokens, all.tokens, key, record)) added++;
  for (const [key, record] of Object.entries(out.ledger.calls)) if (add(today.calls, all.calls, key, record)) added++;
  return { added, folded: out.folded, rejected: out.rejected };
}

/** The token lines of result comments, keyed by comment id. How many the current day did not hold. */
export function absorbComments(today: Ledger, held: Ledger, comments: readonly RepoComment[]): number {
  let added = 0;
  for (const comment of comments) {
    const key = tokenKey(String(comment.id));
    const figures = parseTokenLine(comment.body);
    if (key === undefined || figures === undefined) continue;
    const record: TokenRecord = {
      issue: comment.issue,
      total: figures.total,
      prompt: figures.prompt,
      completion: figures.completion,
      ...(figures.cached === undefined ? {} : { cached: figures.cached }),
      // The comment's own time, which is what puts the tokens in a report's window.
      at: comment.createdAt,
    };
    if (add(today.tokens, held.tokens, key, record)) added++;
  }
  return added;
}

/**
 * The report's cached records (`rows.json`'s `ghCalls`), for a first collection. Most came
 * from artifacts named without a key, so the key is made here, with the artifact's id in
 * it: a matrix job's runs share one `GITHUB_JOB`, and their records would share a key
 * without it. The content is checked like any artifact's.
 *
 * Some came from artifacts named WITH a key, which the listing will offer again under
 * that key. The id at the end of this key is what `pickArtifacts` refuses them by.
 */
export function absorbCachedCalls(today: Ledger, held: Ledger, rows: string): { added: number; dropped: number } {
  let cached: unknown;
  try {
    cached = (JSON.parse(rows) as { ghCalls?: unknown }).ghCalls;
  } catch {
    return { added: 0, dropped: 0 };
  }
  let added = 0;
  let dropped = 0;
  for (const r of Array.isArray(cached) ? cached : []) {
    const { runId, attempt, job, artifactId } = (r ?? {}) as Record<string, unknown>;
    const key =
      typeof runId === "string" && typeof attempt === "string" && typeof job === "string" && typeof artifactId === "number"
        ? callKey({ runId, attempt, job: `${job}-a${artifactId}` })
        : undefined;
    const record = key === undefined ? undefined : parseCallRecord(key, JSON.stringify(r));
    if (key === undefined || record === undefined) {
      dropped++;
      continue;
    }
    if (add(today.calls, held.calls, key, record)) added++;
  }
  return { added, dropped };
}

export interface Picked {
  take: { key: string; artifact: ListedArtifact }[];
  /** Left for the next collection by the download limit. */
  unread: ListedArtifact[];
  /** Named for a run other than the one that uploaded it. */
  refused: ListedArtifact[];
}

/** The key a cached record is kept under ends in its artifact's id; see `absorbCachedCalls`. */
const CACHED_ARTIFACT = /-a(\d+)$/;

/**
 * The artifacts to download: in the window, named with a key, uploaded by the run the
 * name says, and holding a key no day of the ledger holds yet -- which is what makes an
 * artifact listed again, by this collection or the next, a download that does not happen.
 * An artifact the report's cache was read from is held too, under its id.
 */
export function pickArtifacts(held: Ledger, listed: readonly ListedArtifact[], from: number, max = MAX_DOWNLOADS): Picked {
  const picked: Picked = { take: [], unread: [], refused: [] };
  const seen = new Set<string>();
  const cachedIds = new Set(Object.keys(held.calls).map((key) => CACHED_ARTIFACT.exec(key)?.[1]));
  for (const artifact of listed) {
    if (Date.parse(artifact.createdAt) < from || cachedIds.has(String(artifact.id))) continue;
    const id = parseCallsArtifactName(artifact.name);
    if (id === undefined) continue;
    if (String(artifact.runId) !== id.runId) {
      picked.refused.push(artifact);
      continue;
    }
    if (id.key in held.calls || seen.has(id.key)) continue;
    seen.add(id.key);
    if (picked.take.length < max) picked.take.push({ key: id.key, artifact });
    else picked.unread.push(artifact);
  }
  return picked;
}

/** The call record an artifact holds: its one `.json` file, read as a record. Undefined for anything else. */
export function artifactRecord(key: string, texts: readonly string[]): GhCallRecord | undefined {
  return texts.length === 1 ? parseCallRecord(key, texts[0]!) : undefined;
}

export interface NextSince {
  /** In ms; undefined when it stays where it was and that was nowhere. */
  since?: number;
  /** Unread artifacts too old to hold `since` back for: the collection gives them up. */
  givenUp: ListedArtifact[];
}

/**
 * Where the next collection reads from. A read that did not finish keeps `since` where
 * it was, so what it missed is read again. One that did moves it to just before it began
 * -- or back to the oldest artifact it could not download, as long as that is within a
 * day: an artifact that never downloads must not hold every later collection back.
 */
export function nextSince(input: {
  since: number | undefined;
  t0: number;
  complete: boolean;
  unread: readonly ListedArtifact[];
}): NextSince {
  if (!input.complete) return { since: input.since, givenUp: [] };
  const limit = input.t0 - LOOKBACK_LIMIT_MS;
  let next = input.t0 - SINCE_MARGIN_MS;
  const givenUp: ListedArtifact[] = [];
  for (const a of input.unread) {
    const at = Date.parse(a.createdAt);
    if (at < limit) givenUp.push(a);
    else next = Math.min(next, at);
  }
  return { since: next, givenUp };
}
