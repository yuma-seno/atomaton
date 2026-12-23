/**
 * sibling-check.ts — Count the sub-issues (siblings) still working under a parent
 * issue. The one canonical implementation, used directly (no more subprocess spawn) by
 * adapters/aggregation.ts's shared dispatch gate.
 *
 * ## Where the children come from
 *
 * GitHub's own sub-issue links, through `issueLinks`, which is also where the tree,
 * the tools and the aggregation gate get them. It used to be a search for
 * `atomaton:parent=N in:body` — a second answer to "what is under this issue", read
 * out of a marker the sub-issue tool wrote once and nothing ever rewrote -- `create_issue`
 * then, `create_sub_issue` now. A person re-parenting a sub-issue in the web UI moved
 * the native link and not the marker, so this gate went on counting under the old parent
 * while `parentIssueOf` followed the new one. Both confident, neither aware of the
 * other. See `adapters/github/parent-issue.ts`.
 *
 * ## What counts as done (#1149)
 *
 * A child is finished when the record says so, not when a caller says it knows:
 *
 *   - its completion report stands on the parent's thread — the child's own closing run
 *     wrote what it did, and that is the one statement of completion anywhere in the
 *     system that the child made itself;
 *   - or its own pull request merged. A sub-issue's pull request merges into its parent's
 *     branch, and a reopened or not-yet-auto-closed child whose change is already in that
 *     branch is not work anybody should wait for.
 *
 * The three facts are folded by `childStillWorking` (`domain/work/thread-standing.ts`),
 * the one definition of "a child the parent still waits for": the park's own read of the
 * same tree asks it too, so the label and this gate cannot answer it differently (#1278).
 *
 * The gate used to be told, instead, to drop one specific child (`exclude`), because it
 * was called from the pull request's close event and native "Closes #N" auto-close is
 * unreliable under the Actions `GITHUB_TOKEN`: the caller knew the child's work was done
 * while GitHub still reported it open. That made completion a fact of WHICH EVENT woke the
 * gate — so a close that arrived by another route (a person merging, a re-invocation that
 * closed the issue) found the same child counted as working, and a merge event that fired
 * before the child existed found nothing to exclude. Both are now read where they stand.
 *
 * ## Why "launched" is read from the thread
 *
 * A sub-issue that was never dispatched must not block the count, or the atomaton is
 * never re-invoked. That used to be the `atomaton/launched` label, which
 * `dispatch-sub-agent` wrote BEFORE it attempted the dispatch — so a dispatch that was
 * refused (a closed target, a request already outstanding) left the label saying
 * "launched" while nothing had been. The dispatch marker is written by `dispatchRunner`
 * only when it is about to start a run, so the thread is the accurate record.
 *
 * The cost is one comment read per open child, plus one for the parent's own thread. The
 * labels used to arrive free with the links, but a label that can be wrong is not free.
 */
import { childStillWorking } from "../../domain/work/thread-standing.ts";
import { actorOfUserType } from "./actor.ts";
import { readBaseSyncHolds } from "./base-sync-hold.ts";
import { issueLinks } from "./issue-links.ts";
import { reportedChildren } from "./sub-issue-report.ts";
import {
  listComments,
  openClaimOn,
  readers,
  requestOutstandingOn,
  wasLaunchedByAgentOn,
  wasLaunchedOn,
} from "./thread.ts";
import { gateEntries } from "./launch-gate-thread.ts";
import { commitCiStranded } from "./run-status.ts";
import { gateStanding } from "../../domain/work/launch-gate.ts";

export interface CountOpenSiblingsOptions {
  repo: string;
  parent: number;
}

/**
 * The sub-issues the parent's newest unsettled launch-gate record holds (none when there
 * is no record, and none when the CI it waits for is stranded: nothing will ever answer it, and
 * counting it keeps the parent from being woken to collect its children).
 */
export function heldLaunchTasks(repo: string, parent: number): number[] {
  const standing = gateStanding(gateEntries(listComments(repo, parent)));
  if (standing === undefined || standing.done !== undefined) return [];
  return commitCiStranded(repo, standing.record.sha) ? [] : standing.record.tasks.map((task) => task.issue);
}

/**
 * How many sub-issues under `parent` are still the parent's to wait for.
 *
 * Throws when the children could not be read, and that is the point: this number
 * decides whether the atomaton is re-invoked, and a list nobody could read
 * counted as zero would dispatch it while its children are still working. The same rule
 * one level down: a report or a pull request that could not be read is not one that
 * said "done", so the child stays counted — the direction that starts nothing rather
 * than the one that starts a run over work that is still going.
 */
export function countOpenSiblings(opts: CountOpenSiblingsOptions): number {
  const links = issueLinks(opts.repo, opts.parent);
  if (links.unavailable) {
    throw new Error(`countOpenSiblings: could not read the sub-issues of #${opts.parent}: ${links.unavailable}`);
  }

  // A launch held for CI has children no run was started on yet, so nothing below counts
  // them -- and with every earlier child closed the count would reach zero and wake the
  // parent into concluding over work it has not handed out. Its tasks count as working.
  return heldLaunchTasks(opts.repo, opts.parent).length + unfinishedChildren(links.children, opts).length;
}

/**
 * The linked children the parent still waits for: open, and `childStillWorking`.
 * `finishedByMerge` says whether a child's merged pull request is the end of its work.
 */
function unfinishedChildren(
  children: readonly { number: number; state: string }[],
  opts: CountOpenSiblingsOptions,
  finishedByMerge = (child: number) => mergedPullRequestOf(opts.repo, child),
): number[] {
  const open = children.filter((child) => child.state === "open");
  // Nothing to ask about, so nothing is read: a parent whose children are all closed
  // costs one request, not one per child plus its own thread.
  if (open.length === 0) return [];

  const reported = reportedChildren(opts.repo, opts.parent);

  return open.filter((child) =>
    childStillWorking({
      // Only a child this issue started is one it waits for (#1283). A child a person
      // started by hand is running on their account: counting it here would hold the
      // parent's aggregation on work nothing will aggregate, and its close does not wake
      // the parent (`adapters/aggregation.ts` reads the same fact).
      launched: wasLaunchedByAgentOn(opts.repo, child.number),
      reported: reported.has(child.number),
      merged: finishedByMerge(child.number),
    }),
  ).map((child) => child.number);
}

/**
 * The sub-issues whose work is under way below `issue`, which is what forbids waking it
 * (#2073). Empty for an issue with none.
 *
 * Not the number `countOpenSiblings` answers, in both directions:
 *
 *   - a child waiting only for `issue`'s own branch to take the base (`base-sync-hold`), on
 *     itself or on everything under it, is not counted: counting it would refuse the one
 *     run that can release it, the conflict resolution on `issue`;
 *   - a merged pull request alone does not end a child here. A run may be judging the merge,
 *     or a second pull request may be open. A merged child with none of that is finished in
 *     both, so the count never wakes a parent only to have this refuse it for good.
 *
 * A launch still held for CI on `issue` is not counted: nothing is running under it yet.
 *
 * Throws when the children could not be read: "none" must not be the answer to that.
 */
export function workingChildren(repo: string, issue: number): number[] {
  return childrenAtWork(repo, issue, issue);
}

/** The children of `parent` at work, leaving out those that only wait for `heldOn`'s branch. */
function childrenAtWork(repo: string, parent: number, heldOn: number): number[] {
  const links = issueLinks(repo, parent);
  if (links.unavailable) throw new Error(`could not read the sub-issues of #${parent}: ${links.unavailable}`);
  const unfinished = unfinishedChildren(
    links.children,
    { repo, parent },
    (child) => mergedPullRequestOf(repo, child) && !goingOnAfterMerge(repo, child, heldOn),
  );
  return unfinished.filter((child) => !waitsOnlyOn(repo, child, heldOn));
}

/** Whether a run holds the turn on `node`. A park keeps its claim open and runs nothing. */
function runsOn(repo: string, node: number): boolean {
  const claim = openClaimOn(repo, node);
  return claim !== undefined && !claim.parked;
}

/** Whether a child whose pull request merged still has work going. */
function goingOnAfterMerge(repo: string, child: number, heldOn: number): boolean {
  return (
    runsOn(repo, child) ||
    requestOutstandingOn(repo, child) ||
    issueLinks(repo, child).pullRequests.some((pr) => pr.state === "open") ||
    childrenAtWork(repo, child, heldOn).length > 0
  );
}

/**
 * Whether everything `node` is doing is waiting for `heldOn`'s branch: it was held itself,
 * or it runs nothing and each unfinished sub-issue under it waits the same way.
 */
function waitsOnlyOn(repo: string, node: number, heldOn: number): boolean {
  if (isHeldOn(repo, node, heldOn)) return true;
  // Not the requests: a sub-issue's start lands on its parent's thread and reads there as one.
  if (runsOn(repo, node) || heldLaunchTasks(repo, node).length > 0) return false;
  const links = issueLinks(repo, node);
  if (links.unavailable) throw new Error(`could not read the sub-issues of #${node}: ${links.unavailable}`);
  if (unfinishedChildren(links.children, { repo, parent: node }).length === 0) return false;
  return childrenAtWork(repo, node, heldOn).length === 0;
}

/**
 * Whether the run of `node` is still held on `heldOn`'s branch. The record stays on the
 * thread when something other than the waker starts the node again (a person's command),
 * so a claim after it ends the hold: a held run takes none.
 */
function isHeldOn(repo: string, node: number, heldOn: number): boolean {
  const comments = listComments(repo, node);
  const held = comments.findLastIndex(
    (comment) =>
      actorOfUserType(comment.user?.type) !== "person" &&
      readBaseSyncHolds(comment.body ?? "").some((hold) => hold.on === heldOn),
  );
  if (held < 0) return false;
  return !comments.slice(held + 1).some((comment) => readers.claim(comment.body ?? "") !== undefined);
}

/**
 * The open sub-issues under `parent` that hold its close (#1283, #1703): the ones no run
 * was ever started on, and the ones a run was started on by somebody other than the parent.
 *
 * A child the parent still means to hand out is not work it can have finished, and the
 * aggregation gate cannot say so: an unlaunched child is deliberately not counted by
 * `countOpenSiblings` — the gate has to re-invoke the parent so it CAN launch it. A child a
 * person started is not counted there either (nothing will wake the parent when it ends),
 * but the parent's work is still not complete while it runs, and closing the parent closes
 * it with the rest of the subtree. This is the other half, read at the close
 * (`entrypoints/tools/lib/conclude-issue.ts`).
 *
 * Every linked child counts, whatever labels it wears: the link is the parent-child edge.
 * A child that reported its completion itself, or whose pull request merged, is settled
 * however its state reads, and is named in neither list.
 *
 * Throws when the children could not be read, like the count: a parent whose children
 * nobody could look at is not a parent with none.
 */
export function siblingsHoldingClose(opts: CountOpenSiblingsOptions): {
  unlaunched: number[];
  startedElsewhere: number[];
} {
  const links = issueLinks(opts.repo, opts.parent);
  if (links.unavailable) {
    throw new Error(
      `siblingsHoldingClose: could not read the sub-issues of #${opts.parent}: ${links.unavailable}`,
    );
  }

  const open = links.children.filter((child) => child.state === "open");
  const held = { unlaunched: [] as number[], startedElsewhere: [] as number[] };
  if (open.length === 0) return held;
  const reported = reportedChildren(opts.repo, opts.parent);

  for (const child of open) {
    if (reported.has(child.number) || mergedPullRequestOf(opts.repo, child.number)) continue;
    if (!wasLaunchedOn(opts.repo, child.number)) held.unlaunched.push(child.number);
    else if (!wasLaunchedByAgentOn(opts.repo, child.number)) held.startedElsewhere.push(child.number);
  }
  return held;
}

/**
 * Whether the child's own pull request merged.
 *
 * Read from the child's links rather than from its state, because the two disagree for as
 * long as it takes native auto-close to land — and under the Actions `GITHUB_TOKEN` that
 * can be forever. An unreadable link list answers `false`: the child then stays counted,
 * and the gate waits instead of releasing a parent whose child may still be working.
 *
 * Exported because the park's own read asks the same question of the same child
 * (`entrypoints/machinery/lib/thread-standing.ts`, for `SiblingStanding.merged`).
 */
export function mergedPullRequestOf(repo: string, child: number): boolean {
  const links = issueLinks(repo, child);
  if (links.unavailable !== undefined) return false;
  return links.pullRequests.some((pr) => pr.state === "done");
}
