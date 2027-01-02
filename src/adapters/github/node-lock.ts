/**
 * node-lock.ts — the outside judgement about a node's lock, from the reads that answer it.
 *
 * A node's thread says an agent holds the turn. Whether that agent is still THERE is a
 * different question, answered by things the thread does not carry: whether the run the
 * claim names has finished (`actions/runs/{id}`), and — for a parked turn — whether the
 * work it waits on has closed.
 *
 * The same question exists with no claim at all (#985): the machinery put a request down
 * and no run has taken it up, so nothing can be asked about a run that never came and the
 * answer is whether one EXISTS. `standingAskOn` reads the thread for that ask and takes
 * GitHub's answer from the canonical fact; `askFreshness` decides what the pair means.
 *
 * One spelling, because the callers that ask this question must not disagree about the
 * same node — the disagreement is the cost: one read releasing what another still calls
 * live, or the guard deleting under a lock another read has written off. The judgement
 * itself is `domain/work/stale-lock.ts`'s; this is the I/O that feeds it.
 *
 * ## The run reads live in one place (#1146)
 *
 * Every judgement here takes `RunLiveness` — the canonical fact, made by `runLivenessOn`
 * from the two reads GitHub answers a run question with (`readRunStatus`,
 * `liveRunForNode`). Nothing in this module decides about a run from a read it made for
 * itself: a path that judges reads the fact, and the fact is the one the canonical read
 * (`entrypoints/machinery/lib/thread-standing.ts`) carries as `runLiveness`. That is what
 * makes "which paths read a run's life" a grep for `runLivenessOn` and `RunLiveness`
 * rather than a hunt through every judgement's own I/O.
 */
import type { listComments } from "./comment-list.ts";
import { askLeftForPatrol, readers, readAskState, endingWalkReaders, type AskComment } from "./thread.ts";
import { askStanding, isRequest, newestEventEntry } from "../../domain/work/thread.ts";
import { handoverOf } from "../../domain/work/handover.ts";
import type { RunPresenceRead, StandingAsk } from "../../domain/work/stale-lock.ts";

/**
 * The run infrastructure's reads live beside `readRunStatus` now (#1146), and the fact
 * every judgement here takes — `runLivenessOn` — is made from them there.
 *
 * Re-exported because the canonical read's wiring
 * (`entrypoints/machinery/lib/thread-standing.ts`, #1144) imports `askingRunId` and
 * `liveRunForNode` from this module, and moving that file is not this issue's to do.
 */
export { askingRunId, claimLivenessOn, liveRunForNode, runLivenessOn } from "./run-status.ts";
import { restand } from "./node-snapshot.ts";
import type { LiveRunListing } from "./run-status.ts";

/** Whether a run is still working a closed node. */
export type ClosedNodeRun = { kind: "running" } | { kind: "idle" } | { kind: "unreadable"; why: string };

/**
 * Asked of the claim alone, not of `runInFlight`: a request nobody took up reads there as
 * a run coming, but `claim-turn.ts` starts no agent on a closed node. For an open node that
 * reasoning does not hold, so do not ask this about one.
 */
export function closedNodeRun(repo: string, number: number): ClosedNodeRun {
  const standing = restand(repo, number);
  if (standing.kind === "unreadable") return { kind: "unreadable", why: standing.why };
  return { kind: standing.turn.holder === "machine" && standing.turn.on === "run" ? "running" : "idle" };
}

/** The newest request standing on a node's thread, with what became of it (#985). */
export function standingAskOn(
  repo: string,
  number: string | number,
  /**
   * Whether a run for the node has not finished — the `node` half of the canonical
   * `RunLiveness` (#1146), read by `runLivenessOn` and handed on, never read here.
   */
  presence: RunPresenceRead,
  /**
   * A comment that is not the ask, excluded from the walk (#986).
   *
   * The dispatch that asks this question has just posted its own marker, and that marker
   * is the newest request on the thread — judging it would judge this dispatch's own "a
   * run is coming" and never reach the ask it is refused by. `checkDispatchMarker`
   * excludes the same comment from its read, for the same reason.
   */
  excludeCommentId?: string | number,
  /** The pass's run listing, handed to the read so a healed hold does not list the runs again. */
  runListing?: LiveRunListing,
  list?: typeof listComments,
): StandingAsk | undefined {
  const comments = readAskState(repo, number, undefined, runListing, list).comments;
  // A machinery hold is the newest work on the node: a validation is running and its
  // verdict decides what happens next (#965). It is a turn event (`isMachineryHold`) but
  // not a `request` to `isRequest`, so the walk below would step past it to a request the
  // validation is already acting on and call that stranded while a run is on it. No ask
  // is stranded here; the caller's own `hold` answers.
  const newestEvent = newestEventEntry(comments, readers);
  if (newestEvent !== undefined && readers.isMachineryHold(newestEvent.body)) return undefined;
  const ask = newestRequest(comments, excludeCommentId);
  // Nothing on the thread asks for a run, so there is no ask to be stranded and the node
  // is a person's — which is what the callers answer before this question existed.
  if (ask === undefined) return undefined;
  const status = askStanding(comments, readers, ask.id);
  const bodies = comments.map((comment) => comment.body);
  return {
    ask: ask.id,
    agent: readers.requestedAgent(ask.body),
    human: ask.isHuman,
    at: ask.createdAt,
    claimed: status === "claimed",
    // The record itself, not `status`: that says `claimed` for an ask a run took AND
    // answered, which would leave it open to a later run's failure (#2141).
    answered: comments.some((comment) => comment.quoted !== true && readers.answeredAsk(comment.body) === ask.id),
    settled: handoverOf(bodies, endingWalkReaders, ask.id).state === "wrapped-up",
    leftForPatrol: askLeftForPatrol(comments, ask.id),
    run: presence,
  };
}

/**
 * The newest comment asking for a run, or nothing when none does.
 *
 * `isRequest` — a person's command or the machinery's marker — the same pair the
 * outstanding and superseded questions read, and it is the NEWEST one because that is the
 * request the machinery is working with. An older ask with a newer one behind it is not
 * the ball at all, so taking the newest is how "nothing newer stands" is answered here,
 * and the judgement needs no comparison of its own that could drift from this one.
 *
 * Quotations are stepped over, the rule every walk here applies: the notice preserving a
 * removed command carries its text verbatim, and a `/agent` line inside it is the deleted
 * author's words rather than a live request.
 *
 * `excludeCommentId` is the caller's own write — see `standingAskOn`.
 */
function newestRequest(comments: readonly AskComment[], excludeCommentId?: string | number): AskComment | undefined {
  const excluded = String(excludeCommentId ?? "").trim();
  for (let index = comments.length - 1; index >= 0; index -= 1) {
    const entry = comments[index]!;
    if (excluded !== "" && String(entry.id) === excluded) continue;
    if (entry.quoted === true) continue;
    if (isRequest(entry.body, readers)) return entry;
  }
  return undefined;
}
