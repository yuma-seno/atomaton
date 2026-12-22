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
 *     stands behind them, and `undefined` when the pull request could not be read;
 *   - the stop — `STOP_TAG`'s receipt for a person's `!stop` (#1232), read here because a
 *     stop is not a turn event and the shaping has no reader for it.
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
 *   - `siblings` — `issueLinks` for how the children stand, `wasLaunchedByAgentOn` for
 *     whether an AGENT started a run on each, `findSubIssueReport` for whether each has
 *     posted its report here, and `mergedPullRequestOf` for whether its own pull request
 *     merged — the three facts `childStillWorking` folds (#1278, #1283).
 */
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import { gatherMergeSignals } from "../../../adapters/github/merge-signals.ts";
import { runLivenessOn } from "../../../adapters/github/node-lock.ts";
import type { LiveRunListing } from "../../../adapters/github/run-status.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { findSubIssueReport } from "../../../adapters/github/sub-issue-report.ts";
import { mergedPullRequestOf } from "../../../adapters/github/sibling-check.ts";
import { readTargetState } from "../../../adapters/github/target-state.ts";
import { PARENT_ISSUE_TAG, STOP_TAG } from "../../../adapters/github/tags.ts";
import { readers, threadOrUnreadable, wasLaunchedByAgentOn } from "../../../adapters/github/thread.ts";
import { getLabel } from "../../../adapters/runner/config.ts";
import { sessionDir } from "../../../domain/machinery/data-layout.ts";
import type { NodeType } from "../../../domain/work/node-type.ts";
import type { WatchComment } from "../../../domain/work/run-report.ts";
import {
  readThreadStanding,
  type CheckStanding,
  type MergeSignalsRead,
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
    thread: () => threadOrUnreadable(source.repo, number),
    stopRequested: (body) => STOP_TAG.hasProse(body),
    ...(source.nodeClosed === false ? {} : { nodeClosed: () => nodeIsClosed(source.repo, number) }),
    ...(source.checks === true ? { checks: () => checksHaveConclusion(source.repo, number) } : {}),
    ...(source.runLiveness === true
      ? { runLiveness: (facts: ThreadFacts) => runLivenessOn(source.repo, Number(number), facts.openClaim, source.runListing) }
      : {}),
    ...(sessions !== undefined ? { sessions: () => sessionsOn(sessions, number) } : {}),
    ...(source.mergeSignals === true
      ? { mergeSignals: () => mergeStandingOn(source.repo, Number(number)) }
      : {}),
    ...(source.siblings === true ? { siblings: () => siblingsOn(source.repo, Number(number)) } : {}),
  });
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
 * How the children stand, whether each was started, and whether each is finished.
 *
 * The three finished-or-not facts are `domain/work/thread-standing.ts`'s
 * `childStillWorking`, which the aggregation gate asks of the same children
 * (`adapters/github/sibling-check.ts`): a child no AGENT started is not work in progress
 * — a later phase waits unlaunched, and a child a person started is running on their
 * account — so a parent holding on either waits for a turn nothing sends (#1278, #1283).
 *
 * `issueLinks` reports a failed read as `unavailable` instead of throwing, which is its
 * answer and not this one's to invent: it becomes the read's own "could not look", so a
 * judgment cannot read an unanswered tree as a node with no children. A report or a
 * launch read that throws is left to the canonical read for the same reason
 * `mergeStandingOn` does — and `mergedPullRequestOf` answers `false` for a link list it
 * could not read, which keeps the child counted, the direction that holds the node.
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
      launched: wasLaunchedByAgentOn(repo, child.number),
      reported: findSubIssueReport(repo, parent, child.number) !== undefined,
      merged: mergedPullRequestOf(repo, child.number),
    })),
    // The pull requests attached under the node, which a turn parks on just as it parks
    // on a child (`create_pr` waits on what it opened, #1145 review).
    pullRequests: links.pullRequests.map((pr) => ({
      number: pr.number,
      state: pr.state,
      working: pr.state === "open" && pullRequestWorking(repo, parent, pr.number),
    })),
  };
}

/**
 * `LinkedPullStanding.working`, read off the pull request itself. One that cannot be read
 * counts as working: the wrong `waiting-for-person` asks a person for nothing, and the next
 * patrol pass reads again.
 */
function pullRequestWorking(repo: string, parent: number, number: number): boolean {
  const pr = readPullRequest<{ state?: string; body?: string; labels?: { name?: string }[] }>(repo, number, [
    "state",
    "body",
    "labels",
  ]);
  if (!pr.known) {
    console.error(`::warning::could not read pull request #${number} (${pr.why}); counting it as still working`);
    return true;
  }
  // The state is read again here: the link list can still say open just after a close.
  if (pr.value.state !== "OPEN" || PARENT_ISSUE_TAG.readProse(pr.value.body ?? "") !== parent) return false;
  return !(pr.value.labels ?? []).some((label) => label.name === getLabel("waiting_for_person"));
}
