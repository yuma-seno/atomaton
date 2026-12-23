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
 * ## What counts as done
 *
 * A closed child, and nothing else (#2060). A completion report or a merged pull request on
 * a child still open does not wake the parent; the child's close does.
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
import { issueLinks } from "./issue-links.ts";
import { reportedChildren } from "./sub-issue-report.ts";
import { listComments, wasLaunchedByAgentOn, wasLaunchedOn } from "./thread.ts";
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
  const held = heldLaunchTasks(opts.repo, opts.parent).length;

  // Only a child this issue started is one it waits for (#1283). A child a person started
  // by hand is running on their account, and its close does not wake the parent
  // (`adapters/aggregation.ts` reads the same fact). A child nothing started is left out
  // too: a later phase of a plan is launched by the parent this count wakes (#1278).
  return held + links.children.filter((child) => child.state === "open" && wasLaunchedByAgentOn(opts.repo, child.number)).length;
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
 */
function mergedPullRequestOf(repo: string, child: number): boolean {
  const links = issueLinks(repo, child);
  if (links.unavailable !== undefined) return false;
  return links.pullRequests.some((pr) => pr.state === "done");
}
