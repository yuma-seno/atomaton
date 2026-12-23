/**
 * busy-descendants.ts — whether anything under a node is running or asked for (#2083).
 *
 * A parent's agent is never started while its descendants work, whoever asks. This is the
 * one answer to "are they working", for every caller that has to ask it.
 *
 * Not `countOpenSiblings`: that counts work the parent still waits for, and a stopped child
 * is one of those while nothing runs on it. Here such a child holds nothing back.
 */
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import { askFreshness } from "../../domain/work/stale-lock.ts";
import { issueLinks } from "./issue-links.ts";
import { standingAskOn } from "./node-lock.ts";
import { askingRunId, listLiveRuns, liveRunForNode, liveValidationRun, readRunStatus, type LiveRunListing } from "./run-status.ts";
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
 * completion or whose pull request merged is finished for the same reason. Anything that
 * could not be read answers `unreadable`, which callers treat as "do not start".
 */
export function busyDescendants(repo: string, root: number, ownRunId: number | undefined = askingRunId()): Descendants {
  try {
    let listing: LiveRunListing | undefined;
    const runs = (): LiveRunListing => (listing ??= listLiveRuns(repo));
    const busy = new Set<number>();
    const seen = new Set<number>([root]);
    const queue = [{ number: root, open: true }];
    for (let at = 0; at < queue.length; at += 1) {
      const node = queue[at]!;
      const links = issueLinks(repo, node.number);
      if (links.unavailable !== undefined) throw new Error(`the links of #${node.number}: ${links.unavailable}`);
      // A launch held for CI is asked for and has no run or marker yet.
      if (node.open) for (const task of heldLaunchTasks(repo, node.number)) busy.add(task);
      for (const pr of links.pullRequests) {
        if (pr.state !== "open" || seen.has(pr.number)) continue;
        seen.add(pr.number);
        if (working(repo, pr.number, ownRunId, runs)) busy.add(pr.number);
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
        if (working(repo, child.number, ownRunId, runs) && !merged(repo, child.number)) busy.add(child.number);
      }
    }
    return busy.size === 0 ? { kind: "idle" } : { kind: "busy", numbers: [...busy].sort((a, b) => a - b) };
  } catch (error) {
    return { kind: "unreadable", why: (error as Error).message };
  }
}

function merged(repo: string, number: number): boolean {
  return issueLinks(repo, number).pullRequests.some((pr) => pr.state === "done");
}

/** Whether a run is running or asked for on one node. Throws when that cannot be read. */
function working(repo: string, number: number, ownRunId: number | undefined, runs: () => LiveRunListing): boolean {
  const standing = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(repo, number),
    stopRequested: (body) => STOP_TAG.hasProse(body),
  });
  if (!standing.readable) throw new Error(`the thread of #${number} could not be read`);

  // A claimed turn is judged by its run, stop or no stop: a stopped run finishes its step.
  const claim = standing.openClaim;
  if (claim !== undefined && claim.run !== ownRunId) {
    const status = readRunStatus(repo, claim.run);
    if (!status.read) throw new Error(`run ${claim.run} of #${number}: ${status.why}`);
    if (!status.finished) return true;
  }

  const presence = liveRunForNode(repo, number, ownRunId, runs());
  if (!presence.read) throw new Error(`the runs of #${number}: ${presence.why}`);
  // A run that started from the node's body has nothing on the thread until it claims.
  if (presence.live && standing.newestTurnEvent === undefined) return true;

  // A validation decides which agent runs next, so it is an agent asked for.
  if (standing.machineryHold !== undefined && standing.machineryHold === standing.newestTurnEvent?.id) {
    const validation = liveValidationRun(repo, number, ownRunId);
    if (!validation.read) throw new Error(`the validation of #${number}: ${validation.why}`);
    return validation.live;
  }

  const ask = standingAskOn(repo, number, presence);
  if (ask === undefined || ask.claimed || ask.answered || ask.settled) return false;
  if (presence.live) return true;
  // With no run behind it, a request made before a stop is one the stop withdrew.
  return standing.standingStop === undefined && askFreshness(ask, Date.now()) === "fresh";
}
