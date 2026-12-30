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
 * To the parent's wait (`countOpenSiblings`): a closed child, and nothing else (#2060). A
 * completion report or a merged pull request on a child still open does not wake the parent;
 * the child's close does.
 *
 * `workingChildren` asks a narrower question, whether a start on the parent would collide
 * with work under way, and says so where it is.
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
import { ghGraphqlRead } from "./gh.ts";
import { issueLinks } from "./issue-links.ts";
import { saysOpen } from "./outcome.ts";
import type { IssueLinks } from "../../domain/work/issue-links.ts";
import { reportedChildren } from "./sub-issue-report.ts";
import {
  listComments,
  openClaimOn,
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
 * counted as zero would dispatch it while its children are still working.
 */
export function countOpenSiblings(opts: CountOpenSiblingsOptions): number {
  return openSiblings(opts).remaining;
}

export interface OpenSiblings {
  /** What `countOpenSiblings` answers: the held tasks plus `open`. */
  remaining: number;
  /** The open children the parent is waiting for. */
  open: number[];
  /** Tasks of a launch still held for CI. */
  held: number;
  /** The children closed without being completed: the only ones that can be unfinished. */
  abandoned: number[];
}

export function openSiblings(opts: CountOpenSiblingsOptions): OpenSiblings {
  const links = issueLinks(opts.repo, opts.parent);
  if (links.unavailable) {
    throw new Error(`countOpenSiblings: could not read the sub-issues of #${opts.parent}: ${links.unavailable}`);
  }

  // A launch still held for CI (`heldLaunchTasks`) has no dispatch marker on its tasks yet,
  // so `startedOpenChildren` does not count them -- and with every earlier child closed the count would reach zero and wake the
  // parent into concluding over work it has not handed out. Its tasks count as working.
  const held = heldLaunchTasks(opts.repo, opts.parent).length;
  const open = startedOpenChildren(opts.repo, links.children);
  const abandoned = links.children.filter((child) => child.state === "abandoned").map((child) => child.number);
  return { remaining: held + open.length, open, held, abandoned };
}

/**
 * Whether GitHub still reads every one of these issues as open, in one query. It is what a
 * wait for a lagging close asks between counts: while none has closed, the count cannot
 * have reached zero. False when that could not be read, so the caller counts again in full.
 */
export function allStillOpen(repo: string, numbers: readonly number[]): boolean {
  const [owner, name] = repo.split("/");
  if (!owner || !name || numbers.length === 0) return false;
  const aliases = numbers.map((n) => `s${n}: issue(number: ${n}) { state }`).join(" ");
  try {
    const answer = ghGraphqlRead<{ repository?: Record<string, { state?: string } | null> | null }>(
      `query($owner:String!, $name:String!) { repository(owner:$owner, name:$name) { ${aliases} } }`,
      { owner, name },
    );
    return numbers.every((n) => saysOpen(answer.repository?.[`s${n}`]?.state ?? ""));
  } catch {
    return false;
  }
}

/**
 * The open children this issue's agent started. Only those are waited for (#1283): a child a
 * person started by hand is running on their account, and its close does not wake the parent
 * (`adapters/aggregation.ts` reads the same fact). A child nothing started is left out too: a
 * later phase of a plan is launched by the parent this count wakes (#1278).
 */
function startedOpenChildren(repo: string, children: readonly { number: number; state: string }[]): number[] {
  return children.filter((child) => child.state === "open" && wasLaunchedByAgentOn(repo, child.number)).map((child) => child.number);
}

/**
 * The sub-issues whose work is under way below `issue`, which is what forbids waking it
 * (#2073). Empty for an issue with none.
 *
 * Not the number `countOpenSiblings` answers: a child that posted its completion report, or
 * whose pull request merged with nothing else going, is not under way though it is still
 * open. The count keeps the parent waiting for its close; this only refuses a start that
 * would collide with work. Every child named here is counted there too, so the count never
 * wakes a parent only to have this refuse it for good.
 *
 * A merged pull request alone does not end a child: a run may be judging the merge, or a
 * second pull request may be open.
 *
 * A launch still held for CI on `issue` is not counted: nothing is running under it yet.
 *
 * Throws when the children could not be read: "none" must not be the answer to that.
 */
export function workingChildren(repo: string, parent: number, readLinks = issueLinks): number[] {
  const links = readLinks(repo, parent);
  if (links.unavailable) throw new Error(`could not read the sub-issues of #${parent}: ${links.unavailable}`);
  const started = startedOpenChildren(repo, links.children);
  if (started.length === 0) return [];
  const reported = reportedChildren(repo, parent);
  return started.filter(
    (child) => !reported.has(child) && !(mergedPullRequestOf(repo, child) && !goingOnAfterMerge(repo, child)),
  );
}

/** Whether a run holds the turn on `node`. A park keeps its claim open and runs nothing. */
function runsOn(repo: string, node: number): boolean {
  const claim = openClaimOn(repo, node);
  return claim !== undefined && !claim.parked;
}

/** Whether a child whose pull request merged still has work going. */
function goingOnAfterMerge(repo: string, child: number): boolean {
  return (
    runsOn(repo, child) ||
    requestOutstandingOn(repo, child) ||
    issueLinks(repo, child).pullRequests.some((pr) => pr.state === "open") ||
    workingChildren(repo, child).length > 0
  );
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
export function siblingsHoldingClose(
  opts: CountOpenSiblingsOptions,
  links: IssueLinks = issueLinks(opts.repo, opts.parent),
): {
  unlaunched: number[];
  startedElsewhere: number[];
} {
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
