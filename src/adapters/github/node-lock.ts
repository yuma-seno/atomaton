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
 * itself is `domain/work/stale-lock.ts`'s; this is the I/O that feeds it. `lockAbandoned`
 * is the guard's door into it, and it is the whole verdict: with the outside sweep gone,
 * the guard is where a missed park recovers on read, so a narrower reading of the verdict
 * here would leave the guard and the dispatch hold answering differently about parks.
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
import { openUnderOf } from "./issue-links.ts";
import { reopenedAfter } from "./reopened.ts";
import { awaitingChecksGraceMinutes } from "../runner/config.ts";
import { askLeftForPatrol, readers, readAskState, endingWalkReaders, threadLockOn, type AskComment, type ThreadLock } from "./thread.ts";
import { askStanding, isRequest, newestEventEntry } from "../../domain/work/thread.ts";
import { handoverOf } from "../../domain/work/handover.ts";
import { claimFreshness, lockVerdict, type LockVerdict, type RunPresenceRead, type StandingAsk } from "../../domain/work/stale-lock.ts";
import type { RunLiveness } from "../../domain/work/thread-standing.ts";
import { claimLivenessOn } from "./run-status.ts";

/**
 * The run infrastructure's reads live beside `readRunStatus` now (#1146), and the fact
 * every judgement here takes — `runLivenessOn` — is made from them there.
 *
 * Re-exported because the canonical read's wiring
 * (`entrypoints/machinery/lib/thread-standing.ts`, #1144) imports `askingRunId` and
 * `liveRunForNode` from this module, and moving that file is not this issue's to do.
 */
export { askingRunId, claimLivenessOn, liveRunForNode, runLivenessOn } from "./run-status.ts";
import type { LiveRunListing } from "./run-status.ts";

/** What the guard asks: the lock it already read, and whether nobody is coming back for it. */
export function lockAbandoned(
  repo: string,
  number: string | number,
  lock: ThreadLock,
  /** The canonical fact about this lock, made at the call — see `runLivenessOn` (#1146). */
  liveness: RunLiveness,
  nowMs: number,
  /** The caller's own just-written comment, when it must not be read as the ask (#986). */
  excludeCommentId?: string | number,
): boolean {
  // Nothing claims the turn and nothing is parked on it: the node is a person's, or the
  // machinery's on a request no run took up. The second is the state a dispatch that
  // never fired leaves behind (#984), and `standingAskVerdict` is the one judgement
  // about it — read here rather than in each caller, so the guard and the dispatch
  // cannot come to different answers about the same node.
  if (lock.claim === undefined && lock.park === undefined) {
    return standingAskVerdict(repo, number, liveness, excludeCommentId).verdict === "release";
  }
  const openUnder = lock.park !== undefined ? openUnderOf(repo, number) : 0;
  return (
    lockVerdict({
      claim: lock.claim,
      parked: lock.park !== undefined,
      parkedSince: lock.park?.at ?? "",
      awaitingChecks: lock.park?.awaitingChecks === true,
      // The wait is the project's own: a check given more than the default 30 minutes
      // is waited for longer, and a grace written here would release a live
      // validation's lock while it was still polling.
      awaitingChecksGraceMinutes: awaitingChecksGraceMinutes(),
      openUnder,
      // Read only for a park with nothing open: the one case the answer can change.
      reopenedSincePark:
        lock.park !== undefined && openUnder === 0 && reopenedAfter(repo, Number(number), lock.park.at),
      liveness,
      nowMs,
    }) === "release"
  );
}

/** Whether a run is still working a closed node. */
export type ClosedNodeRun = { kind: "running" } | { kind: "idle" } | { kind: "unreadable"; why: string };

/**
 * Asked of the claim alone, not of `runInFlight`: a request nobody took up reads there as
 * a run coming, but `claim-turn.ts` starts no agent on a closed node. For an open node that
 * reasoning does not hold, so do not ask this about one.
 */
export function closedNodeRun(repo: string, number: number): ClosedNodeRun {
  let claim: ThreadLock["claim"];
  try {
    claim = threadLockOn(repo, number).claim;
  } catch (e) {
    return { kind: "unreadable", why: `could not read the thread on #${number}: ${(e as Error).message}` };
  }
  if (claim === undefined) return { kind: "idle" };
  const liveness = claimLivenessOn(repo, claim.run);
  const freshness = claimFreshness(claim, liveness, Date.now());
  if (freshness === "unknown") {
    const why = liveness.claim?.read === false ? liveness.claim.why : "the claim's age is unknown";
    return { kind: "unreadable", why: `could not tell whether the run on #${number} is over: ${why}` };
  }
  return { kind: freshness === "fresh" ? "running" : "idle" };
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
): StandingAsk | undefined {
  const comments = readAskState(repo, number, undefined, runListing).comments;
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
 * The stranded-ask half of the lock judgement, and the ask it is about (#986).
 *
 * `lockAbandoned` answers the same question as a boolean, which is all the guard needs; a
 * dispatch needs the ask's id too, because going ahead past a dead request means taking it
 * off the thread — a person's command down through the take-down (#822), the machinery's
 * ask settled with the `wrapped-up` record its one writer owns. Both callers go through
 * the `lockVerdict` call here, so the answer comes from `domain/work/stale-lock.ts` once
 * and neither of them spells the judgement again.
 *
 * `standing` absent means nothing asks for a run on the node, which `lockVerdict` answers
 * as a person's turn: there is nothing stranded and nothing to settle.
 */
export function standingAskVerdict(
  repo: string,
  number: string | number,
  /** The canonical fact about this node, made at the call — see `runLivenessOn` (#1146). */
  liveness: RunLiveness,
  excludeCommentId?: string | number,
  /** The listing `liveness` was made from, when the caller read one — see `standingAskOn`. */
  runListing?: LiveRunListing,
): { readonly standing: StandingAsk | undefined; readonly verdict: LockVerdict } {
  const standing = standingAskOn(repo, number, liveness.node, excludeCommentId, runListing);
  return {
    standing,
    verdict: lockVerdict({
      claim: undefined,
      parked: false,
      parkedSince: "",
      openUnder: 0,
      ...(standing === undefined ? {} : { standing }),
      // No claim was read, so there is no run of one to ask GitHub about. The node's
      // presence, carried by `standing.run`, is the whole outside question this shape has.
      liveness,
      nowMs: Date.now(),
    }),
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
