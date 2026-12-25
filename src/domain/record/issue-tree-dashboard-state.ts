/**
 * issue-tree-dashboard-state.ts — what the dashboard branch knows, and how a reading lands on it.
 *
 * `state.json`, beside `index.html` and `data.json` on the dashboard branch, is what
 * `data.json` is built from. It holds every issue and pull request flat, each with the time it was read
 * (`readAt`), and an issue's parent with the time that was read (`parentReadAt`): the parent
 * comes from another request (the replayed link history), so it is older or newer on its own.
 * The times are internal, which is why they are not in `data.json` (`docs/concepts/issue-tree.md`).
 *
 * ## Newer reads win, whatever order they land in
 *
 * A run reads a few issues around its own and lands them on the branch; another run, started
 * later, may land first. `applyReading` keeps, per item, the one read later — not the one
 * `updatedAt` says is newer, because a CI result does not move `updatedAt`. So a push that was
 * refused re-applies the same reading to the new tip, and nothing it lands is older than what
 * it replaces.
 *
 * A person's comment also lands from its event, with no reading (`applyHumanComment`). It moves
 * no `readAt`, or the item's other facts from a reading under way would be dropped; so
 * `applyReading` keeps the comment itself against a reading begun before it was posted.
 *
 * ## Only a read of everything removes anything
 *
 * A reading of a few items says nothing about the rest. A read of everything that reached the
 * end of a list removes that list's items it did not see — but only those read before it began,
 * so an item a run landed meanwhile stays. One that stopped at its page bound removes nothing.
 */
import type { IssueRecord, LinkedPr, Snapshot } from "./issue-tree-dashboard-data.ts";
import type { HumanComment } from "./issue-tree-dashboard.ts";

export const DASHBOARD_STATE_SCHEMA_VERSION = 1;

/** How old the last read of everything may be before the patrol reads everything again. */
export const FULL_READ_MAX_AGE_MS = 45 * 60_000;

/** At most this many issues and pull requests are read by number around one node. */
export const AROUND_MAX = 50;

export interface StateIssue extends IssueRecord {
  /** ISO 8601: when the request that read this issue was about to be sent. */
  readAt: string;
  /** ISO 8601: when its parent was read; absent when it has not been. */
  parentReadAt?: string;
}

export interface StatePr extends LinkedPr {
  readAt: string;
}

export interface DashboardState {
  schemaVersion: number;
  repo: string;
  /** ISO 8601: when the last read of everything began. */
  fullReadAt?: string;
  /** Which lists the last read of everything could not finish: `issues`, `pullRequests`. */
  truncated: readonly string[];
  issues: readonly StateIssue[];
  prs: readonly StatePr[];
}

/** What one write read from GitHub, all of it at (or after) `readAt`. */
export interface Reading {
  readAt: string;
  /** Issues as read; their `parentNumber` is not used — the parents are in `parents`. */
  issues: readonly IssueRecord[];
  prs: readonly LinkedPr[];
  /** The issues whose parent was replayed: the parent, or `undefined` for under nobody. */
  parents: ReadonlyMap<number, number | undefined>;
  /** Set on a read of everything: which lists stopped at their bound. */
  full?: { truncated: readonly string[] };
}

export function emptyState(repo: string): DashboardState {
  return { schemaVersion: DASHBOARD_STATE_SCHEMA_VERSION, repo, truncated: [], issues: [], prs: [] };
}

const timeOf = (iso: string | undefined): number => (iso === undefined ? Number.NEGATIVE_INFINITY : Date.parse(iso));
const byNumber = (a: { number: number }, b: { number: number }): number => a.number - b.number;

type Commented = { lastHumanComment?: HumanComment | null };

/**
 * A read that could not see far enough back leaves the field out, which says nothing either way.
 * A read begun before the kept comment was posted cannot say it is gone, unless it saw a newer
 * one. GitHub dates a comment to the second, so the second the read began in counts as after it.
 */
function keptHumanComment(read: Commented, kept: Commented | undefined, readAtMs: number): Commented {
  const posted = timeOf(kept?.lastHumanComment?.at);
  const unseen = posted >= Math.floor(readAtMs / 1000) * 1000 && posted > timeOf(read.lastHumanComment?.at);
  const lastHumanComment = read.lastHumanComment === undefined || unseen ? kept?.lastHumanComment : read.lastHumanComment;
  return lastHumanComment === undefined ? {} : { lastHumanComment };
}

/** `state` with `reading` landed on it. Pure: the same two give the same state in any process. */
export function applyReading(state: DashboardState, reading: Reading): DashboardState {
  const at = Date.parse(reading.readAt);
  const issues = new Map(state.issues.map((issue) => [issue.number, issue]));
  for (const read of reading.issues) {
    const kept = issues.get(read.number);
    if (kept && timeOf(kept.readAt) > at) continue;
    const { parentNumber: _ignored, ...facts } = read;
    issues.set(read.number, {
      ...facts,
      ...keptHumanComment(facts, kept, at),
      readAt: reading.readAt,
      ...(kept?.parentNumber === undefined ? {} : { parentNumber: kept.parentNumber }),
      ...(kept?.parentReadAt === undefined ? {} : { parentReadAt: kept.parentReadAt }),
    });
  }
  for (const [number, parent] of reading.parents) {
    const kept = issues.get(number);
    if (!kept || timeOf(kept.parentReadAt) > at) continue;
    const { parentNumber: _old, ...rest } = kept;
    issues.set(number, { ...rest, ...(parent === undefined ? {} : { parentNumber: parent }), parentReadAt: reading.readAt });
  }

  const prs = new Map(state.prs.map((pr) => [pr.number, pr]));
  for (const read of reading.prs) {
    const kept = prs.get(read.number);
    if (kept && timeOf(kept.readAt) > at) continue;
    prs.set(read.number, { ...read, ...keptHumanComment(read, kept, at), readAt: reading.readAt });
  }

  if (reading.full) {
    const seenIssues = new Set(reading.issues.map((i) => i.number));
    const seenPrs = new Set(reading.prs.map((p) => p.number));
    if (!reading.full.truncated.includes("issues")) {
      for (const [number, issue] of issues) if (!seenIssues.has(number) && timeOf(issue.readAt) < at) issues.delete(number);
    }
    if (!reading.full.truncated.includes("pullRequests")) {
      for (const [number, pr] of prs) if (!seenPrs.has(number) && timeOf(pr.readAt) < at) prs.delete(number);
    }
  }

  const fullReadAt = reading.full && timeOf(state.fullReadAt) < at ? reading.readAt : state.fullReadAt;
  return {
    schemaVersion: DASHBOARD_STATE_SCHEMA_VERSION,
    repo: state.repo,
    ...(fullReadAt === undefined ? {} : { fullReadAt }),
    truncated: reading.full ? reading.full.truncated : state.truncated,
    issues: [...issues.values()].sort(byNumber),
    prs: [...prs.values()].sort(byNumber),
  };
}

/** `state` with a person's comment on `number`, or `undefined` when that changes nothing. */
export function applyHumanComment(state: DashboardState, number: number, comment: HumanComment): DashboardState | undefined {
  let changed = false;
  const land = <T extends Commented & { number: number }>(item: T): T => {
    // Events can arrive out of order, so an older comment never replaces a newer one.
    if (item.number !== number || timeOf(comment.at) <= timeOf(item.lastHumanComment?.at)) return item;
    changed = true;
    return { ...item, lastHumanComment: comment };
  };
  const next = { ...state, issues: state.issues.map(land), prs: state.prs.map(land) };
  return changed ? next : undefined;
}

/** What `data.json` is built from: the state without its read times. */
export function snapshotOf(state: DashboardState): Snapshot {
  return {
    issues: state.issues.map(({ readAt: _r, parentReadAt: _p, ...issue }) => issue),
    prs: state.prs.map(({ readAt: _r, ...pr }) => pr),
    truncated: state.truncated,
  };
}

const isTime = (value: unknown): value is string => typeof value === "string" && !Number.isNaN(Date.parse(value));

/** A `state.json` read back, or `undefined` when it cannot be built on: not JSON, another version or repository, or not this shape. */
export function parseState(text: string | undefined, repo: string): DashboardState | undefined {
  if (text === undefined) return undefined;
  try {
    const state = JSON.parse(text) as DashboardState;
    if (state.schemaVersion !== DASHBOARD_STATE_SCHEMA_VERSION || state.repo !== repo) return undefined;
    if (!Array.isArray(state.issues) || !Array.isArray(state.prs) || !Array.isArray(state.truncated)) return undefined;
    if (state.fullReadAt !== undefined && !isTime(state.fullReadAt)) return undefined;
    const fine = (item: { number?: unknown; readAt?: unknown }) => typeof item?.number === "number" && isTime(item.readAt);
    if (!state.issues.every(fine) || !state.prs.every(fine)) return undefined;
    return state;
  } catch {
    return undefined;
  }
}

/** Whether the patrol should read everything again. No clock here: the caller passes `now`. */
export function fullReadIsDue(state: DashboardState | undefined, nowMs: number): boolean {
  if (state?.fullReadAt === undefined) return true;
  return nowMs - Date.parse(state.fullReadAt) >= FULL_READ_MAX_AGE_MS;
}

/**
 * The numbers a write for `node` reads by number, most wanted first: the node, its pull
 * requests, its parent, its open children — or, for a pull request, the issues it names.
 * What the state does not know yet (a child or a pull request the run just made) is not
 * here; it is in the recently updated page the write reads first.
 */
export function numbersAround(state: DashboardState, node: number): number[] {
  const wanted: number[] = [node];
  const issue = state.issues.find((i) => i.number === node);
  if (issue) {
    for (const pr of state.prs) if (pr.issues.includes(node) && pr.state === "OPEN") wanted.push(pr.number);
    if (issue.parentNumber !== undefined) wanted.push(issue.parentNumber);
    for (const child of state.issues) if (child.parentNumber === node && child.state === "OPEN") wanted.push(child.number);
  }
  const pr = state.prs.find((p) => p.number === node);
  if (pr) wanted.push(...pr.issues);
  return [...new Set(wanted)].slice(0, AROUND_MAX);
}
