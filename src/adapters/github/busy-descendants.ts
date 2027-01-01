/**
 * busy-descendants.ts — whether anything under a node is running or asked for (#2083).
 *
 * A parent's agent is never started while its descendants work, whoever asks. This is the
 * one answer to "are they working", for every caller that has to ask it.
 *
 * Not `countOpenSiblings`: that counts work the parent still waits for, and a stopped child
 * is one of those while nothing runs on it. Here such a child holds nothing back.
 */
import { handedBelow, standNode } from "../../domain/work/node-standing.ts";
import { requestOf } from "../../domain/work/request.ts";
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import type { IssueLinks } from "../../domain/work/issue-links.ts";
import { issueLinks } from "./issue-links.ts";
import { readNodeSnapshot, rememberingRuns, type LiveRun, type SnapshotOptions } from "./node-snapshot.ts";
import { askingRunId, listLiveRuns, liveRunForNode, liveValidationRun, type LiveRunListing } from "./run-status.ts";
import { heldLaunchTasks } from "./sibling-check.ts";
import { reportedChildren } from "./sub-issue-report.ts";
import { STOP_TAG } from "./tags.ts";
import { readers, threadOrUnreadable } from "./thread.ts";

export type Descendants =
  | { readonly kind: "idle" }
  | { readonly kind: "busy"; readonly numbers: readonly number[] }
  | { readonly kind: "unreadable"; readonly why: string };

/**
 * The descendants of `root` with a run running or asked for.
 *
 * `ownRunId` is the asking run, which is never counted: a child's run that hands its own
 * conclusion to the parent is still running while it does so. A child that reported its
 * completion is finished for the same reason. A merged pull request does not finish one: a
 * run may still be judging the merge, and for a child a person started this is the only
 * check that sees it (#2073). Anything that could not be read answers `unreadable`, which
 * callers treat as "do not start".
 */
export function busyDescendants(
  repo: string,
  root: number,
  ownRunId: number | undefined = askingRunId(),
  readLinks = issueLinks,
): Descendants {
  try {
    let listing: LiveRunListing | undefined;
    const runs = (): LiveRunListing => (listing ??= listLiveRuns(repo));
    const busy = new Set<number>();
    const seen = new Set<number>([root]);
    const queue = [{ number: root, open: true }];
    // A node's links are read once, by whichever of the walk and `standNode` asks first.
    const known = new Map<number, IssueLinks>();
    const linksOf = (number: number): IssueLinks => {
      const links = known.get(number) ?? readLinks(repo, number);
      known.set(number, links);
      return links;
    };
    const remembered = rememberingRuns(repo, "finished");
    // The asking run's own claim is not work under anybody.
    const liveRun: LiveRun = (claimed) => remembered(claimed.filter((run) => run !== ownRunId));
    for (let at = 0; at < queue.length; at += 1) {
      const node = queue[at]!;
      const links = linksOf(node.number);
      if (links.unavailable !== undefined) throw new Error(`the links of #${node.number}: ${links.unavailable}`);
      // A launch held for CI is asked for and has no run or marker yet.
      if (node.open) for (const task of heldLaunchTasks(repo, node.number)) busy.add(task);
      for (const pr of links.pullRequests) {
        if (pr.state !== "open" || seen.has(pr.number)) continue;
        seen.add(pr.number);
        if (working(repo, pr.number, ownRunId, runs, { liveRun })) busy.add(pr.number);
      }
      const reported = links.children.some((child) => child.state === "open")
        ? reportedChildren(repo, node.number)
        : new Set<number>();
      for (const child of links.children) {
        if (seen.has(child.number)) continue;
        seen.add(child.number);
        // Closed children are walked too: a grandchild can outlive the close above it.
        queue.push({ number: child.number, open: child.state === "open" });
        if (child.state !== "open" || reported.has(child.number)) continue;
        if (working(repo, child.number, ownRunId, runs, { liveRun, links: linksOf(child.number) })) busy.add(child.number);
      }
    }
    return busy.size === 0 ? { kind: "idle" } : { kind: "busy", numbers: [...busy].sort((a, b) => a - b) };
  } catch (error) {
    return { kind: "unreadable", why: (error as Error).message };
  }
}

/** Whether a run is running or asked for on one node. Throws when that cannot be read. */
function working(
  repo: string,
  number: number,
  ownRunId: number | undefined,
  runs: () => LiveRunListing,
  options: SnapshotOptions,
): boolean {
  const read = readNodeSnapshot(repo, number, options);
  const judged = standNode(read, Date.now());
  if (!read.read || judged.kind === "unreadable") {
    throw new Error(`#${number}: ${judged.kind === "unreadable" ? judged.why : "it could not be read"}`);
  }
  const { turn } = judged;
  if (turn.holder === "machine" && turn.on === "run") return true;
  // A wait on its own children asks for no agent: the walk judges those children itself,
  // and the aggregation gate calls a node whose pull request merged finished.
  const parked = read.node.heldLaunch !== undefined || handedBelow(read.node.comments) >= 0;
  if (parked && requestOf(read.node.comments)?.state !== "waiting") return false;

  // The two facts `standNode` does not see, asked of the same read of the thread.
  const thread = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(repo, number, () => read.found.thread),
    stopRequested: (body) => STOP_TAG.hasProse(body),
  });
  if (!thread.readable) throw new Error(`the thread of #${number} could not be read`);

  // A run that started from the node's body has nothing on the thread until it claims, and
  // `standNode` judges only what the thread asks for, so it would answer a person (#2073).
  if (thread.newestTurnEvent === undefined) {
    const presence = liveRunForNode(repo, number, ownRunId, runs());
    if (!presence.read) throw new Error(`the runs of #${number}: ${presence.why}`);
    if (presence.live) return true;
  }

  // A validation decides which agent runs next, so it is an agent asked for. Its run is
  // created before the hold that records it, and `standNode` looks only for runs created
  // since the request, so it would miss a validation that outlives the ask grace.
  if (thread.machineryHold !== undefined && thread.machineryHold === thread.newestTurnEvent?.id) {
    const validation = liveValidationRun(repo, number, ownRunId);
    if (!validation.read) throw new Error(`the validation of #${number}: ${validation.why}`);
    return validation.live;
  }

  // A claimed run that is going has answered above, stop or no stop: it finishes its step.
  // Past a stop nothing else counts. The request was withdrawn, and a run that is live but
  // has not claimed yet is stopped by `startBlocker` as soon as it claims.
  return turn.holder === "machine" && thread.standingStop === undefined;
}
