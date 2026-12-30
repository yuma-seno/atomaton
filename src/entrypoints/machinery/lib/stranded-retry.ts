/**
 * stranded-retry.ts — whether the request on a node is one the patrol will restart, for the
 * exits of a run, which ask before the thread shows their own ending. The patrol itself
 * judges with `standNode`.
 */
import type { Standing } from "../../../domain/work/node-standing.ts";
import { authorCanWrite } from "../../../adapters/github/author-can-write.ts";
import { openUnderOf } from "../../../adapters/github/issue-links.ts";
import { liveRunForNode } from "../../../adapters/github/node-lock.ts";
import { listLiveRuns, type LiveRunListing } from "../../../adapters/github/run-status.ts";
import { AGGREGATED_TAG } from "../../../adapters/github/tags.ts";
import { listComments, readers, shapeComment } from "../../../adapters/github/thread.ts";
import { getPatrolMode } from "../../../adapters/runner/config.ts";
import { PATROL_OFF } from "../../../domain/delivery/declared-config.ts";
import type { RestartFacts } from "../../../domain/work/patrol-restart.ts";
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
 * What the patrol would judge about the request `standNode` found stranded, for a caller that
 * is deciding the labels or whether to tell a person. `undefined` where the patrol would not
 * restart it at all. `endingRun` is not counted as a live run.
 */
export function strandedRetryFacts(
  repo: string,
  number: number,
  endingRun: number,
  standing: ReadableStanding,
  turn: () => Standing,
  runs: () => LiveRunListing,
): RestartFacts | undefined {
  if (standing.nodeClosed || getPatrolMode() === PATROL_OFF) return undefined;
  const records = patrolRecords(standing.comments);
  if (records.escalated) return undefined;
  const judged = turn();
  if (judged.kind !== "settled" || judged.due.kind !== "redispatch") return undefined;
  const { ask } = judged.due;
  const raw = listComments(repo, number);
  const comment = raw.find((candidate) => candidate.id === ask);
  if (comment === undefined) return undefined;
  const entry = shapeComment(comment);
  if (entry.isHuman) {
    if (!authorCanWrite(repo, entry.authorLogin)) return undefined;
  } else {
    // Work under way below this node holds its turn (#1176); a person's command is theirs to spend.
    const openUnder = AGGREGATED_TAG.hasProse(entry.body) ? workingUnderOf(repo, number) : openUnderOf(repo, number);
    if (openUnder !== 0) return undefined;
  }
  const live = liveRunForNode(repo, number, endingRun, runs());
  if (!live.read || live.live) return undefined;
  return restartFacts(raw, false, number, ask, records, runs);
}

/**
 * The same facts for a run that is still inside its own failing job and named the request
 * it was started for. The run listing cannot call its own request stranded (it is live
 * itself), so the ask is the caller's word; the checks `strandedRetryFacts` makes on the request's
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
