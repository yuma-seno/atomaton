/**
 * stranded-retry.ts — whether the request on a node is one the patrol will restart, for the
 * exits of a run, which ask before the thread shows their own ending. The patrol itself
 * judges with `standNode`; these callers are to move to it (#2397).
 */
import { authorCanWrite } from "../../../adapters/github/author-can-write.ts";
import { openUnderOf } from "../../../adapters/github/issue-links.ts";
import { liveRunForNode, runLivenessOn, standingAskVerdict } from "../../../adapters/github/node-lock.ts";
import { readRequest } from "../../../adapters/github/request-thread.ts";
import { listLiveRuns, type LiveRunListing } from "../../../adapters/github/run-status.ts";
import { AGGREGATED_TAG, HOLD_TAG } from "../../../adapters/github/tags.ts";
import { listComments, readers, shapeComment } from "../../../adapters/github/thread.ts";
import { getPatrolMode } from "../../../adapters/runner/config.ts";
import { PATROL_OFF } from "../../../domain/delivery/declared-config.ts";
import type { RestartFacts } from "../../../domain/work/patrol-restart.ts";
import type { Request } from "../../../domain/work/request.ts";
import { askExpired } from "../../../domain/work/stale-lock.ts";
import type { ReadableStanding } from "../../../domain/work/thread-standing.ts";
import { patrolRecords, restartFacts, workingUnderOf } from "./restart-facts.ts";

/**
 * One comment as the walks read it, shaped away or not: the standing thread drops a
 * person's command written under a wait, and the judgement can name one once the wait is dead.
 */
function commentEntry(repo: string, number: number, id: number) {
  const comment = listComments(repo, number).find((entry) => entry.id === id);
  return comment === undefined ? undefined : shapeComment(comment);
}

/**
 * What `strandedAsk` decided to act on: an ask to restart, or `contradictory`, a wait on
 * children with none open, which the caller tells a person about.
 */
type StrandedAsk =
  | { readonly ask: number; readonly agent: string; readonly checks?: string }
  | { readonly contradictory: Request };


/**
 * The request nothing can take up, and the agent it names, when this pass is the one to
 * restart it; otherwise the verdict that says why not. Shared with `reconcileLabels`, so
 * the label says a retry is waiting exactly when this pass would make one. Writes nothing.
 */
function strandedAsk(
  repo: string,
  node: { number: number; state?: string },
  standing: ReadableStanding,
  runs: () => LiveRunListing,
): StrandedAsk | "skipped" | "waiting-on-children" {
  const number = node.number;
  // An expired wait on children with no children is a state that contradicts itself, not a
  // normal expiry: it is not given back as `returned`, and `patrolNode` tells a person (#1974).
  const contradictory = contradictoryWait(repo, node);
  if (contradictory === "skipped") return "skipped";
  if (contradictory !== undefined) return { contradictory };

  // Nothing is written on the request here: the restart's marker (`dispatches=`) is what moves
  // it on. Giving it back first would leave a restart that failed with nothing to retry.
  //
  // A request `requestOf` still returns as waiting for an agent, past the stale-ask grace,
  // with no run for the node: nothing is coming for it. It is read before the dispatch
  // hold's judgement below, which only knows asks that a marker or a command made.
  const waiting = expiredWaitingRequest(repo, number, runs);
  if (waiting === "skipped") return "skipped";

  // The dispatch hold's own judgement, from its own read: `release` means nothing can
  // still take this ask up. It owns the rest of the rules on its own — an unclaimed,
  // answered or settled ask is `fresh`, a live run is `fresh`, a claimed ask is `fresh` unless its run
  // ended `failure` and left no ending (that run vanished, and only a restart answers it), a
  // machinery hold leaves no standing ask at all, and a run listing that failed is
  // `undetermined` rather than stale.
  const judgement =
    waiting === undefined ? standingAskVerdict(repo, number, runLivenessOn(repo, Number(number), undefined, runs()), undefined, runs()) : undefined;
  if (waiting === undefined && (judgement?.standing === undefined || judgement.verdict !== "release")) return "skipped";
  const ask = waiting?.ask ?? judgement!.standing!.ask;
  const checks = waiting?.when.kind === "checks" ? waiting.when.sha : undefined;

  // The ask the judgement named, as the read above saw it. Missing means the thread moved
  // between two reads, and a node whose state cannot be pinned down is not one to start.
  const entry = commentEntry(repo, number, ask);
  if (entry === undefined) return "skipped";
  // A waiting request names its agent in the hand-off tag, which holds however the call
  // line was spelled.
  const agent = waiting?.addressee ?? readers.requestedAgent(entry.body);
  if (!agent) return "skipped";
  // A request starts a run only from the machinery or from somebody with write access
  // here. The entry points gate the same question in a job's `if:`
  // (`atomaton-manual-comment.wac.ts`); this pass is a third way into the same dispatch,
  // and a comment on a thread is the one way an outside contributor could reach it —
  // they may open and comment freely, and nothing of theirs may spend this repository's
  // budget or hand an agent instructions. See `domain/work/author-membership.ts`.
  if (entry.isHuman && !authorCanWrite(repo, entry.authorLogin)) return "skipped";

  // A node whose own turn is parked on the work under it is WAITING, not stranded
  // (#1176). Its request is already somebody's: the park it holds until the last child
  // closes, and the child's turn is what the collection belongs to. Restarting the
  // parent puts a second turn on it, whose runs can only hand off on the parent, while
  // the child's own request is collected on the child — the same work twice, and only
  // the child-side copy can finish it.
  //
  // A person's own command is not judged here: it is theirs to spend, and what they
  // asked for is what they get.
  if (!entry.isHuman) {
    // An aggregation marker was written over children nobody had started yet (a later
    // phase the woken parent hands out), so only work under way holds it back (#2299).
    const openUnder = AGGREGATED_TAG.hasProse(entry.body) ? workingUnderOf(repo, number) : openUnderOf(repo, number);
    if (openUnder === undefined) {
      console.log(`[stranded-retry] #${number}: the work under this node could not be read, so its turn is not one to restart`);
      return "skipped";
    }
    if (openUnder > 0) {
      console.log(`[stranded-retry] #${number}: ${openUnder} open item(s) under this node, so its turn waits on them — not restarted here`);
      return "waiting-on-children";
    }
  }
  return { ask, agent, ...(checks === undefined ? {} : { checks }) };
}

/**
 * The request `requestOf` returns as waiting on the subtree, past the stale-ask grace, while
 * nothing is open under the node. `"skipped"` when the links could not be read: an unreadable
 * count is not zero.
 */
function contradictoryWait(repo: string, node: { number: number; state?: string }): Request | "skipped" | undefined {
  const request = readRequest(repo, node.number);
  if (request === undefined || request.state !== "waiting" || request.to !== "subtree") return undefined;
  const comments = listComments(repo, node.number);
  const index = comments.findIndex((comment) => comment.id === request.ask);
  const entry = comments[index];
  // A validation's hold is an ending of the same shape that waits on no children; the passes
  // above own it.
  const body = entry?.body ?? "";
  if (HOLD_TAG.hasProse(body)) return undefined;
  if (!askExpired(entry?.created_at, Date.now())) return undefined;
  const openUnder = openUnderOf(repo, node.number);
  if (openUnder === undefined) return "skipped";
  return openUnder === 0 ? request : undefined;
}

/**
 * The newest request when `requestOf` returns it as waiting for an agent, it is past the
 * stale-ask grace and no run for the node is live. A person's command is a request like any
 * other, so a newer one is what this returns (#2141, #2206). `undefined` when no request
 * qualifies. `"skipped"` when the run listing did not answer, because a failed listing
 * is not an empty one.
 */
function expiredWaitingRequest(repo: string, number: number, runs: () => LiveRunListing): Request | "skipped" | undefined {
  const request = readRequest(repo, number);
  if (request === undefined || request.state !== "waiting" || request.to !== "agent") return undefined;
  const comments = listComments(repo, number);
  const index = comments.findIndex((comment) => comment.id === request.ask);
  if (!askExpired(comments[index]?.created_at, Date.now())) return undefined;
  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read) return "skipped";
  return live.live ? "skipped" : request;
}

/**
 * What the patrol would judge about the request stranded on `node`, for a caller that is
 * deciding the labels or whether to tell a person: the run that held it is over, so the run
 * listing answers. `undefined` where the patrol would not act at all — a person holds the
 * turn, the node is closed, the patrol is off, a person has already been told, or no request
 * is stranded. Exported so the exits of a run read the same facts the patrol acts on.
 */
export function strandedRetryFacts(
  repo: string,
  node: { number: number; state?: string },
  standing: ReadableStanding,
  runs: () => LiveRunListing,
): RestartFacts | undefined {
  if (standing.nodeClosed || standing.holder === "person" || getPatrolMode() === PATROL_OFF) return undefined;
  const stranded = strandedAsk(repo, node, standing, runs);
  const records = patrolRecords(standing.comments);
  if (typeof stranded === "string" || "contradictory" in stranded || records.escalated) return undefined;
  return restartFacts(listComments(repo, node.number), node.state === "closed", node.number, stranded.ask, records, runs);
}

/**
 * The same facts for a run that is still inside its own failing job and named the request
 * it was started for. The run listing cannot call its own request stranded (it is live
 * itself), so the ask is the caller's word; the checks `strandedAsk` makes on the request's
 * author and agent are made here too, because a restart nobody will make must not be left
 * unsaid. `cancelled` is the caller's word that GitHub cancelled its job — a stop the patrol
 * leaves alone, which the listing cannot show while the job is still running. `undefined`
 * when the patrol would not act on the request at all.
 */
export function restartFactsForAsk(
  repo: string,
  number: number,
  standing: ReadableStanding,
  ask: number,
  cancelled = false,
): RestartFacts | undefined {
  if (ask <= 0 || standing.nodeClosed || getPatrolMode() === PATROL_OFF) return undefined;
  const entry = commentEntry(repo, number, ask);
  if (entry === undefined || !readers.requestedAgent(entry.body)) return undefined;
  if (entry.isHuman && !authorCanWrite(repo, entry.authorLogin)) return undefined;
  const records = patrolRecords(standing.comments);
  if (records.escalated) return undefined;
  let listing: LiveRunListing | undefined;
  const facts = restartFacts(listComments(repo, number), false, number, ask, records, () => (listing ??= listLiveRuns(repo)));
  return cancelled ? { ...facts, runOutcome: { kind: "cancelled", url: "" } } : facts;
}
