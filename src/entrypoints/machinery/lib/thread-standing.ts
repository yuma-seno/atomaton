/**
 * thread-standing.ts — the canonical read, wired to GitHub (#1066, #1144).
 *
 * `domain/work/thread-standing.ts` is the shape and the fold; this is the same entry
 * with real readers behind it. Every person-ward judgment asks this one function at the
 * moment of the act, so "the path re-read the thread immediately before it judged" is a
 * grep for `threadStandingOn` rather than eight call sites each assembling its own view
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
 *     stands behind them, and `undefined` when the pull request could not be read.
 *
 * And the facts beside the thread (#1144), each left out unless the path asks:
 *
 *   - `runLiveness` — `readRunStatus` for the run the claim names and `liveRunForNode`
 *     for the node, the two reads `domain/work/stale-lock.ts` already judges on;
 *   - `sessions` — `listSessionRefs`, which lists a directory on the ledger and never
 *     reads a session;
 *   - `mergeSignals` — `gatherMergeSignals`, whose failures throw by design and are
 *     carried as the read's own `read: false` by the canonical read above;
 *   - `siblings` — `issueLinks` for how the children stand and `findSubIssueReport` for
 *     whether each has posted its report here.
 */
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import { gatherMergeSignals } from "../../../adapters/github/merge-signals.ts";
import { askingRunId, liveRunForNode } from "../../../adapters/github/node-lock.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { readRunStatus } from "../../../adapters/github/run-status.ts";
import { findSubIssueReport } from "../../../adapters/github/sub-issue-report.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import { readRunWatchThread, readers } from "../../../adapters/github/thread.ts";
import { sessionDir } from "../../../domain/machinery/data-layout.ts";
import type { NodeType } from "../../../domain/work/node-type.ts";
import type { WatchComment } from "../../../domain/work/run-report.ts";
import {
  readThreadStanding,
  type CheckStanding,
  type MergeSignalsRead,
  type RunLiveness,
  type SessionLedger,
  type SiblingsRead,
  type ThreadFacts,
  type ThreadStanding,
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
  /** Read the node's children and whether each posted its completion report here (#1144). */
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
  const number = String(source.number);
  const sessions = source.sessions;
  return readThreadStanding({
    readers,
    thread: () => readThread(source.repo, number),
    ...(source.nodeClosed === false ? {} : { nodeClosed: () => nodeIsClosed(source.repo, number) }),
    ...(source.checks === true ? { checks: () => checksHaveConclusion(source.repo, number) } : {}),
    ...(source.runLiveness === true
      ? { runLiveness: (facts: ThreadFacts) => livenessOn(source.repo, Number(number), facts) }
      : {}),
    ...(sessions !== undefined ? { sessions: () => sessionsOn(sessions, number) } : {}),
    ...(source.mergeSignals === true
      ? { mergeSignals: () => mergeStandingOn(source.repo, Number(number)) }
      : {}),
    ...(source.siblings === true ? { siblings: () => siblingsOn(source.repo, Number(number)) } : {}),
  });
}

/** The node's comments, or `undefined` with the reason in the log when the read failed. */
function readThread(repo: string, number: string): readonly WatchComment[] | undefined {
  try {
    return readRunWatchThread(repo, number).entries;
  } catch (error) {
    console.error(`::warning::could not read the thread on #${number}: ${(error as Error).message}`);
    return undefined;
  }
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

/**
 * The runs' answer about the claim this thread leaves open, and about the node.
 *
 * The pointer is the thread's and the liveness is the infrastructure's — the split the
 * shape's `source` field makes visible. A claim naming no run lands on "could not read"
 * rather than on a run id of 0: there is nothing to ask about, and the judgment's
 * fallback for that is its own (`stale-lock.ts`'s timer), not this read's guess.
 */
function livenessOn(repo: string, number: number, facts: ThreadFacts): RunLiveness {
  const claim = facts.openClaim;
  return {
    source: "run-infrastructure",
    ...(claim === undefined
      ? {}
      : { claim: claim.run > 0 ? readRunStatus(repo, claim.run) : { read: false, why: "the claim names no run" } }),
    node: liveRunForNode(repo, number, askingRunId()),
  };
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
  const { signals, refs } = gatherMergeSignals(repo, number, (why) => {
    throw new Error(why);
  });
  return {
    source: "merge-signals",
    read: true,
    signals: {
      verdict: signals.verdict,
      isOpen: signals.isOpen,
      isDraft: signals.isDraft,
      authoredByAgent: signals.authoredByAgent,
      // Carried whole: the judgment matches a required context by NAME, and a standing
      // with no name can only be counted (#1145 review).
      checks: signals.checks.map((check) => ({ name: check.name, standing: check.standing, stale: check.stale })),
      activeRuns: signals.activeRuns,
      requiredChecks: signals.requiredChecks,
      requiredChecksEnforceable: signals.requiredChecksEnforceable,
      labels: refs.labels,
    },
  };
}

/**
 * How the children stand, whether each has posted its report here, and what pull requests
 * are attached under the node.
 *
 * Both lists because a turn parks on either — a child it started, or the pull request it
 * opened — and the reader this replaces folded the two (`openUnderOf`). The pull requests
 * are the same `issueLinks` answer, reduced to the two facts a park reads.
 *
 * `issueLinks` reports a failed read as `unavailable` instead of throwing, which is its
 * answer and not this one's to invent: it becomes the read's own "could not look", so a
 * judgment cannot read an unanswered tree as a node with no children. A report read that
 * throws is left to the canonical read for the same reason `mergeStandingOn` does.
 */
function siblingsOn(repo: string, parent: number): SiblingsRead {
  const links = issueLinks(repo, parent);
  if (links.unavailable !== undefined) {
    return { source: "issue-tree", read: false, why: links.unavailable };
  }
  return {
    source: "issue-tree",
    read: true,
    children: links.children.map((child) => ({
      number: child.number,
      state: child.state,
      reported: findSubIssueReport(repo, parent, child.number) !== undefined,
    })),
    pullRequests: links.pullRequests.map((pr) => ({ number: pr.number, state: pr.state })),
  };
}
