/**
 * lost-wake.ts — the patrol's second chance at waking a parked issue (#2299).
 *
 * A parked issue is woken by one job run by one event: a child closing, its own pull request
 * merging, an awaited issue closing. When GitHub refuses that job (a spent rate limit) it may
 * leave nothing on the thread, so no standing request exists for the patrol to restart. This
 * reads the event back from what is linked to the issue and runs the job's own judgement, so
 * stops, holds, working children and double wakes are decided in one place.
 *
 * Only an event AFTER the park and older than `PARK_COLLECTION_MINUTES` counts: an earlier one
 * the parking run could see, and a younger one may still have its job running. An awaited
 * issue is not compared with the park, because the waiter is parked on it until it is settled.
 */
import { dispatchPostMergeAgent } from "../../../adapters/actions/dispatch-targets.ts";
import { dispatchOrchestratorIfReady } from "../../../adapters/aggregation.ts";
import { awaitedOn } from "../../../adapters/github/awaited-issues.ts";
import { busyDescendants } from "../../../adapters/github/busy-descendants.ts";
import { ghRead } from "../../../adapters/github/gh.ts";
import { issueLinks } from "../../../adapters/github/issue-links.ts";
import { mergedNodeOn } from "../../../adapters/github/merged-node.ts";
import { workingChildren } from "../../../adapters/github/sibling-check.ts";
import { listComments } from "../../../adapters/github/thread.ts";
import { agentResolver } from "../../../adapters/runner/agent-definitions.ts";
import { acceptedAddressee, addresseeName } from "../../../domain/work/addressee.ts";
import { decidePostMergeHandoff } from "../../../domain/work/handoff.ts";
import type { IssueLinks } from "../../../domain/work/issue-links.ts";
import { PARK_COLLECTION_MINUTES } from "../../../domain/work/stale-lock.ts";
import type { ReadableStanding } from "../../../domain/work/thread-standing.ts";
import { settleWaiter } from "../resume-waiting-issue.ts";

/**
 * What the pass did, in the patrol's words. `"nothing"`: judged, and no event would wake it.
 * `undefined`: not now, or it could not be judged.
 */
export type LostWake = "redispatched" | "escalated" | "refused" | "nothing" | undefined;

const settledSince = (at: string | undefined, after: number): boolean => {
  const time = Date.parse(at ?? "");
  return time > after && Date.now() - time >= PARK_COLLECTION_MINUTES * 60_000;
};

/** Work the dispatch would refuse to start over; unreadable counts, as it does there. */
const busyUnder = (repo: string, number: number): boolean => busyDescendants(repo, number).kind !== "idle";

/** An awaited issue that closed, settled as the job its close started would have. `"open"`: still awaited. */
function fromAwaited(repo: string, number: number): LostWake | "open" {
  let open = false;
  for (const awaited of awaitedOn(repo, number)) {
    const read = ghRead("api", `repos/${repo}/issues/${awaited}`);
    if (read.code !== 0) throw new Error(`could not read awaited issue #${awaited}: ${read.stderr || read.stdout}`);
    const issue = JSON.parse(read.stdout) as { state?: string; state_reason?: string | null; closed_at?: string };
    if (issue.state !== "closed") {
      open = true;
      continue;
    }
    if (!settledSince(issue.closed_at, 0)) continue;
    const settled = settleWaiter(repo, awaited, issue.state_reason ?? "no reason", number, { fromPatrol: true });
    if (settled === "resumed") return "redispatched";
    if (settled === "handed-over") return "escalated";
    if (settled === "failed") return "refused";
  }
  return open ? "open" : "nothing";
}

/** A pull request of this issue's that merged: the agent that opened it judges the merge. */
function fromMerge(repo: string, number: number, links: IssueLinks, parkedAt: number): LostWake {
  const merged = links.pullRequests.find((pr) => settledSince(pr.mergedAt, parkedAt));
  if (merged === undefined) return "nothing";
  const word = mergedNodeOn(repo, merged.number, (why) => {
    throw new Error(`could not read merged pull request #${merged.number}: ${why}`);
  });
  const handoff = decidePostMergeHandoff({
    parentIssue: word.parentIssue,
    parentAlreadyClosed: false,
    originAgent: acceptedAddressee(agentResolver()(word.originAgent ?? "")),
  });
  if (handoff.kind !== "reinvoke-origin-agent" || handoff.parentIssue !== number) return "nothing";
  // Both are asked before anything is posted: the dispatch refuses either one only after
  // writing its directive, and every pass would write it again. Neither covers the other.
  if (workingChildren(repo, number).length > 0 || busyUnder(repo, number)) return undefined;
  const outcome = dispatchPostMergeAgent(repo, number, addresseeName(handoff.agent), word.notify);
  return outcome === "dispatched" ? "redispatched" : "refused";
}

/** A child that closed: the aggregation its close should have run. Newest first, as not every child wakes. */
function fromChildren(repo: string, number: number, links: IssueLinks, parkedAt: number): LostWake {
  const closed = links.children
    .filter((child) => settledSince(child.closedAt, parkedAt))
    .sort((a, b) => Date.parse(b.closedAt!) - Date.parse(a.closedAt!));
  for (const child of closed) {
    const { kind } = dispatchOrchestratorIfReady({ repo, parent: number, closedNum: child.number, fromPatrol: true });
    if (kind === "not-attributed") continue;
    if (kind === "dispatched") return "redispatched";
    return kind === "dispatch-failed" ? "refused" : undefined;
  }
  return "nothing";
}

/**
 * Wake `number` when it is parked and the event that should have woken it has happened.
 * A node not parked costs no call.
 */
export function patrolLostWake(repo: string, number: number, standing: ReadableStanding, handed: boolean): LostWake {
  const park = standing.newestTurnEvent;
  // A node somebody is asked to run is not asleep.
  if (!handed || park === undefined || park.event === "asked" || standing.standingStop !== undefined) return undefined;
  try {
    const awaited = fromAwaited(repo, number);
    if (awaited !== "nothing") return awaited === "open" ? undefined : awaited;

    const parkedAt = Date.parse(listComments(repo, number).find((comment) => comment.id === park.id)?.created_at ?? "");
    if (!Number.isFinite(parkedAt)) return undefined;
    const links = issueLinks(repo, number);
    if (links.unavailable !== undefined) return undefined;
    const merged = fromMerge(repo, number, links, parkedAt);
    if (merged !== undefined && merged !== "nothing") return merged;
    const child = fromChildren(repo, number, links, parkedAt);
    return merged === undefined && child === "nothing" ? undefined : child;
  } catch (error) {
    console.error(`[patrol-turns] #${number}: a lost wake-up was not judged, left for the next pass: ${(error as Error).message}`);
    return undefined;
  }
}
