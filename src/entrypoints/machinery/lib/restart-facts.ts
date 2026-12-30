/**
 * restart-facts.ts — what a restart of a request is judged on, read off its thread and the
 * run listing. Read by the patrol and by the exits of a run, so both judge the same facts.
 */
import { runOutcomeFor, type LiveRunListing } from "../../../adapters/github/run-status.ts";
import { workingChildren } from "../../../adapters/github/sibling-check.ts";
import { ENDED_TAG, PATROL_ESCALATED, PATROL_REDISPATCHED, PATROL_TAG, STOP_TAG } from "../../../adapters/github/tags.ts";
import { askLeftForPatrol, readers, shapeComment, type listComments } from "../../../adapters/github/thread.ts";
import type { RestartFacts } from "../../../domain/work/patrol-restart.ts";
import type { IdentifiedComment } from "../../../domain/work/thread.ts";

type Comment = ReturnType<typeof listComments>[number];

/** What the thread's patrol records say about this chain, oldest first. */
export interface PatrolRecords {
  /** `redispatched` records since the last thing that made progress. */
  readonly attempts: number;
  /** Whose turn it is not: a person has already been told about this chain. */
  readonly escalated: boolean;
  /** What GitHub printed the last time it refused an attempt, when the record kept it. */
  readonly lastRefusal?: string;
}

/**
 * The refusal text an attempt's record quotes, in a fence of its own.
 *
 * A fence rather than prose so the text survives whatever it contains and reads back
 * exactly: the escalation quotes it, and a paraphrase would be the one thing a person
 * could not check against GitHub's own answer.
 */
export const REFUSAL_FENCE = /```text\n([\s\S]*?)\n```/;

/**
 * The patrol's own record of its attempts, reset by anything that made progress.
 *
 * A reset point is a person's comment (they have spoken, so the budget is theirs again) or
 * an ending (a run finished). Neither is the patrol's, and a fresh dispatch marker is NOT
 * one by design: it is the same stranded chain one attempt further on, and counting it as
 * progress is what would let the patrol try forever.
 *
 * A claim is not progress either. A run that took the turn and vanished without writing an
 * ending is exactly the attempt this count exists for; resetting on its claim would let a
 * run that dies every time be restarted for ever.
 */
export function patrolRecords(comments: readonly IdentifiedComment[]): PatrolRecords {
  let attempts = 0;
  let escalated = false;
  let lastRefusal: string | undefined;
  for (const entry of comments) {
    const record = entry.quoted === true ? undefined : PATROL_TAG.readProse(entry.body);
    if (record === PATROL_REDISPATCHED) {
      attempts += 1;
      escalated = false;
      // An attempt that was not refused clears it: the last refusal is the last attempt's.
      lastRefusal = REFUSAL_FENCE.exec(entry.body)?.[1];
      continue;
    }
    if (record === PATROL_ESCALATED) {
      escalated = true;
      continue;
    }
    const progressed = entry.isHuman || readers.ending(entry.body) !== "";
    if (progressed) {
      attempts = 0;
      escalated = false;
      lastRefusal = undefined;
    }
  }
  return { attempts, escalated, lastRefusal };
}

/**
 * What a restart of the request `ask` is judged on, read off the thread and the run listing.
 *
 * What a person decided after the request is theirs, and the patrol does not undo it; and
 * what restarting can no longer fix is theirs to be told. See `restartDecision`. The one
 * function the patrol acts on and the label projection reports, so both read the same facts.
 */
export function restartFacts(
  /** The raw list, not the folded thread: that one drops a person's comments, which is where "a person spoke" is. */
  raw: readonly Comment[],
  nodeClosed: boolean,
  number: number,
  ask: number,
  records: PatrolRecords,
  runs: () => LiveRunListing,
): RestartFacts {
  const askIndex = raw.findIndex((comment) => comment.id === ask);
  const since = raw.slice(askIndex + 1).map(shapeComment);
  const askedAt = Date.parse(raw[askIndex]?.created_at ?? "");
  // A run that left its request to the patrol may still conclude `success` (#2401).
  const outcome = Number.isFinite(askedAt) ? runOutcomeFor(runs(), number, askedAt) : undefined;
  const left = outcome?.kind === "succeeded" && askLeftForPatrol(raw.map((comment) => ({ body: comment.body ?? "" })), ask);
  return {
    nodeClosed,
    stopRequested: since.some((comment) => STOP_TAG.hasProse(comment.body)),
    endedStopped: since.some((comment) => comment.quoted !== true && ENDED_TAG.readProse(comment.body)?.verb === "stopped"),
    handedBackSince: since.some(
      (comment) => comment.quoted !== true && ["done", "refused"].includes(ENDED_TAG.readProse(comment.body)?.verb ?? ""),
    ),
    // A request is not a decision: a person's `/agent` line asks for the work the patrol is
    // restarting, so it cannot be the reason to leave it (it starts its own run, see
    // `atomaton-manual-comment`).
    humanSpokeSince: raw
      .slice(askIndex + 1)
      .some((comment) => comment.user?.type !== "Bot" && !readers.requestedAgent(comment.body ?? "")),
    runOutcome: left ? undefined : outcome,
    attempts: records.attempts,
    askAgeMs: Number.isFinite(askedAt) ? Date.now() - askedAt : 0,
  };
}

/** How many children have work under way; `undefined` when that could not be read. */
export function workingUnderOf(repo: string, number: number): number | undefined {
  try {
    return workingChildren(repo, number).length;
  } catch (error) {
    console.error(`[restart-facts] #${number}: ${(error as Error).message}`);
    return undefined;
  }
}
