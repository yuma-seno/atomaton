/**
 * thread-standing.ts — the canonical read, wired to GitHub (#1066, #1144).
 *
 * `domain/work/thread-standing.ts` is the shape and the fold; this is the same entry
 * with real readers behind it. Every person-ward judgment asks this one function at the
 * moment of the act, so "the path re-read the thread immediately before it judged" is a
 * grep for `threadStandingOn` and `recordStandingOn` rather than eight call sites each assembling its own view
 * of the node — a snapshot from the top of the script, a read folded into its own shape,
 * or its word about what it had just written.
 *
 * The reads and their failures:
 *
 *   - the thread — `readRunWatchThread`, whose failure is logged and handed on as
 *     `undefined`, which the canonical read answers `readable: false`;
 *   - the node's closure — `readTargetState`, left out where a closed node is the
 *     caller's own label bend (#352);
 *   - the head's required checks — `checksOnHead`, left out where nothing machinery-side
 *     stands behind them, and `undefined` when the pull request could not be read;
 *   - the stop — `holdSource` (#1232): the receipts of a person's `!stop` and what lifts
 *     it, up to the root, because a stop is not a turn event.
 *
 * And the facts beside the thread (#1144), each left out unless the path asks:
 *
 *   - `runLiveness` — `runLivenessOn`, the one assembly of the two reads (the run the
 *     claim names, and whether a run for the node has not finished) that
 *     `domain/work/stale-lock.ts` already judges on;
 *   - `sessions` — `listSessionRefs`, which lists a directory on the ledger and never
 *     reads a session;
 *   - `mergeSignals` — `gatherMergeSignals`, whose failures throw by design and are
 *     carried as the read's own `read: false` by the canonical read above;
 *   - `siblings` — `issueLinks`, for the children and pull requests under the node and
 *     whether each is open.
 */
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import { awaitedOpenOn } from "../../../adapters/github/awaited-issues.ts";
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import type { Standing } from "../../../domain/work/node-standing.ts";
import { readNodeSnapshot, standFound, type NodeSnapshotRead } from "../../../adapters/github/node-snapshot.ts";
import { gatherMergeSignals } from "../../../adapters/github/merge-signals.ts";
import { runLivenessOn } from "../../../adapters/github/node-lock.ts";
import type { LiveRunListing } from "../../../adapters/github/run-status.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import { requestFieldsOf } from "../../../adapters/github/request-fields.ts";
import { holdSource } from "../../../adapters/github/start-chain.ts";
import { readers, threadOrUnreadable } from "../../../adapters/github/thread.ts";
import { sessionDir } from "../../../domain/machinery/data-layout.ts";
import { requestOf } from "../../../domain/work/request.ts";
import type { NodeType } from "../../../domain/work/node-type.ts";
import type { WatchComment } from "../../../domain/work/run-report.ts";
import {
  readThreadStanding,
  withFactsBeside,
  type CheckStanding,
  type MergeSignalsRead,
  type ReadableStanding,
  type SessionLedger,
  type SiblingsRead,
  type ThreadFacts,
  type ThreadStanding,
  type ThreadStandingReads,
} from "../../../domain/work/thread-standing.ts";
import { listSessionRefs } from "./atomaton-data.ts";
import { checksOnHead } from "./handoff-validation.ts";

/** The node a handover is judged on, and which of the reads beside the thread are its question. */
export interface ThreadStandingSource {
  readonly repo: string;
  readonly number: string | number;
  /**
   * Read the head's required checks. The paths that park a turn on a verdict need it;
   * a handover with nothing machinery-side behind the checks leaves it out.
   */
  readonly checks?: boolean;
  /**
   * Read the node's closure — the default. A path whose closed case is its own label
   * bend (#352: `applyTurnLabels` strips both labels off a closed target) passes
   * `false`, because standing its handover down over closure would leave the guard on a
   * node nobody will ever work.
   */
  readonly nodeClosed?: boolean;
  /**
   * Read whether a run is still doing something (#1144). A path that gates an act on a
   * run's life needs it; one that only reads the thread leaves it out.
   */
  readonly runLiveness?: boolean;
  /** A run listing already read, so a sweep over many nodes reads it once (`runLivenessOn`). */
  readonly runListing?: LiveRunListing;
  /**
   * Read the session ledger's references for this node (#1144).
   *
   * The node's kind rather than a flag, because the kind is what names the directory —
   * `sessions/<type>-<number>` — and only the caller has it. A boolean here would leave
   * this side to guess a fact the caller already knew.
   */
  readonly sessions?: NodeType;
  /** Read what the node's pull request says of itself and its head (#1144). */
  readonly mergeSignals?: boolean;
  /** Read the node's sub-issues and pull requests, and whether each is open (#1144). */
  readonly siblings?: boolean;
}

/**
 * What the thread says now, read from GitHub by this call.
 *
 * The reads happen here and not at the caller's top: a caller that read first and handed
 * the snapshot over is answering about a thread that may have moved, which is the
 * residue #1066 removes.
 */
export function threadStandingOn(source: ThreadStandingSource): ThreadStanding {
  return standingFrom(source, () => threadOrUnreadable(source.repo, source.number), () => nodeIsClosed(source.repo, String(source.number)));
}

/** `threadStandingOn`, as a view a write may be decided from. */
export function restandThreadStanding(source: ThreadStandingSource): Fresh<NodeRef & { readonly standing: ThreadStanding }> {
  return { repo: source.repo, number: String(source.number), standing: threadStandingOn(source), fresh: true };
}

/**
 * The same facts, with the thread and whether the node is closed both from the one query
 * `standNode`'s snapshot is read by, which is one call less. A node that could not be read
 * is an unreadable thread.
 *
 * What is judged from them is the record, not whose turn it is: a pull request in the merge
 * queue is the machinery's turn, and a run stopped on it still has its own claim to close.
 */
export function recordStandingOn(source: ThreadStandingSource): ThreadStanding {
  return recordFrom(source, readNodeSnapshot(source.repo, Number(source.number)));
}

/** `recordStandingOn`, as a view a write may be decided from. */
export function restandRecordStanding(source: ThreadStandingSource): Fresh<NodeRef & { readonly standing: ThreadStanding }> {
  return { repo: source.repo, number: String(source.number), standing: recordStandingOn(source), fresh: true };
}

/**
 * `recordStandingOn`, and whose turn the node is by `standNode`, from the one query. For a
 * run writing or watching an ending: `endingRun` counts as over, not as a run that is coming.
 * `turn` is judged when first read, because judging may read runs and children.
 */
export function recordAndTurnOn(
  source: ThreadStandingSource,
  endingRun: number,
): Fresh<NodeRef & { readonly standing: ThreadStanding; readonly turn: Standing }> {
  const read = readNodeSnapshot(source.repo, Number(source.number));
  let turn: Standing | undefined;
  return {
    repo: source.repo,
    number: String(source.number),
    fresh: true,
    standing: recordFrom(source, read),
    get turn() {
      return (turn ??= standFound(source.repo, read.read ? read.found : { why: read.why }, { endingRun }));
    },
  };
}

function recordFrom(source: ThreadStandingSource, read: NodeSnapshotRead): ThreadStanding {
  const thread = () =>
    threadOrUnreadable(source.repo, source.number, () => {
      if (!read.read) throw new Error(read.why);
      return read.found.thread;
    });
  return standingFrom(source, thread, () => read.read && !read.found.open);
}

function standingFrom(
  source: ThreadStandingSource,
  thread: ThreadStandingReads["thread"],
  closed: () => boolean,
): ThreadStanding {
  const number = String(source.number);
  const sessions = source.sessions;
  return readThreadStanding({
    readers,
    thread,
    hold: holdSource(source.repo, Number(source.number)),
    ...(source.nodeClosed === false ? {} : { nodeClosed: closed }),
    ...(source.checks === true ? { checks: () => checksHaveConclusion(source.repo, number) } : {}),
    ...besideReads(source),
    ...(sessions !== undefined ? { sessions: () => sessionsOn(sessions, number) } : {}),
    ...(source.mergeSignals === true
      ? { mergeSignals: () => mergeStandingOn(source.repo, Number(number)) }
      : {}),
    request: (facts: ThreadFacts) =>
      requestOf(facts.comments.map((c) => ({ id: c.id, ...requestFieldsOf(c.body, { isHuman: c.isHuman, login: c.authorLogin }, source.repo) }))),
  });
}

/**
 * The same standing with a run's life or the children read now, the thread not read again
 * (`withFactsBeside`). For a path whose own reading of the thread decides whether it needs
 * them — a run's life only matters to a turn an agent claimed, the children only to a
 * hand-back — so the listing and the link reads are made where they are consulted.
 */
export function standingBeside(
  standing: ReadableStanding,
  source: Pick<ThreadStandingSource, "repo" | "number" | "runLiveness" | "runListing" | "siblings">,
): ReadableStanding {
  return withFactsBeside(standing, besideReads(source));
}

/** The two reads beside the thread that a path asks for by flag, wired to GitHub. */
function besideReads(
  source: Pick<ThreadStandingSource, "repo" | "number" | "runLiveness" | "runListing" | "siblings">,
): Pick<ThreadStandingReads, "runLiveness" | "siblings"> {
  const number = Number(source.number);
  return {
    ...(source.runLiveness === true
      ? { runLiveness: (facts: ThreadFacts) => runLivenessOn(source.repo, number, facts.openClaim, source.runListing) }
      : {}),
    ...(source.siblings === true ? { siblings: () => siblingsOn(source.repo, number) } : {}),
  };
}

/** Whether the node closed. An unreadable state is not a closed one. */
function nodeIsClosed(repo: string, number: string): boolean {
  const state = readTargetState(number, repo);
  return state.known && state.state !== "open";
}

/** The head's required checks, or `undefined` when the pull request could not be read. */
function checksHaveConclusion(repo: string, number: string): readonly CheckStanding[] | undefined {
  const pr = readPullRequest<{ headRefOid?: string; baseRefName?: string }>(repo, Number(number), [
    "headRefOid",
    "baseRefName",
  ]);
  if (!pr.known) return undefined;
  return checksOnHead(repo, pr.value);
}

/** The ledger's references for this node, and never a session's content. */
function sessionsOn(type: NodeType, number: string): SessionLedger {
  const listed = listSessionRefs(sessionDir(type, number));
  return listed.kind === "failed"
    ? { source: "session-store", read: false, why: listed.why }
    : { source: "session-store", read: true, refs: listed.refs };
}

/**
 * What the pull request says of itself and its head, read now.
 *
 * `gatherMergeSignals` refuses through its injected `throwOnFailure` rather than
 * answering, so this passes a throw: the canonical read is what turns a refusal into the
 * fact "could not be read", and a second conversion here would be a second spelling of
 * the same rule.
 */
function mergeStandingOn(repo: string, number: number): MergeSignalsRead {
  const { standing } = gatherMergeSignals(repo, number, (why) => {
    throw new Error(why);
  });
  return { source: "merge-signals", read: true, signals: standing };
}

/**
 * The children and pull requests under a node, and whether each is open.
 *
 * `issueLinks` reports a failed read as `unavailable` instead of throwing, which is its
 * answer and not this one's to invent: it becomes the read's own "could not look", so a
 * judgment cannot read an unanswered tree as a node with no children.
 */
function siblingsOn(repo: string, parent: number): SiblingsRead {
  const links = issueLinks(repo, parent);
  if (links.unavailable !== undefined) {
    return { source: "issue-tree", read: false, why: links.unavailable };
  }
  return {
    source: "issue-tree",
    read: true,
    awaited: awaitedOpenOn(repo, parent),
    children: links.children.map((child) => ({ number: child.number, state: child.state })),
    // The pull requests attached under the node, which a turn parks on just as it parks
    // on a child (`create_pr` waits on what it opened, #1145 review).
    pullRequests: links.pullRequests.map((pr) => ({ number: pr.number, state: pr.state })),
  };
}
