/**
 * handback.ts — the one judgment every person-ward handover passes before it writes
 * (#998).
 *
 * ## The rule
 *
 * A path that is about to move a node's turn to a person — an expiry notice for a wait
 * that never concluded, a run's own `waiting` or `stopped` ending, a refusal's label
 * move, a stop's stranded-ask exit — re-reads the current holder first. The handover
 * was decided on a read that is already seconds old by the time it writes, and the
 * state it hands over ("nothing is running and nothing is queued; the turn is yours")
 * is false the moment something newer took the turn. So the write stands down when the
 * thread as it stands NOW says any of:
 *
 *   - a newer CLAIM holds the turn — a run took up an ask after this handover's word;
 *   - a newer DISPATCH is on the thread — a marker or a person's command newer than
 *     this handover's word, which a run is on its way to claim;
 *   - the head's required CHECKS have their conclusion — the verdict that wrote them
 *     owns the hand-off, and a handover beside a concluded check answers a question
 *     that already has its answer;
 *   - the node is CLOSED — an issue closed, a pull request merged or dropped; a closed
 *     node is nobody's turn to take;
 *   - this handover's own word is no longer the thread's newest turn event.
 *
 * Any of those: post nothing, move no labels. A held node a later event can still
 * reach costs less than a node handed to a person over a state nobody could read.
 *
 * ## What the caller gathers, and what it passes
 *
 * Pure, in the shape `wrapUpHandover` set: the reads are the caller's, so a read that
 * failed is a fact the caller passes rather than an exception this folds on. Every
 * read here is best-effort in the hand-over direction — an answer that cannot be got
 * leaves the handover standing, except where named below.
 *
 *   - `thread` — the node's comments, oldest first, as `readRunWatchThread`'s entries:
 *     id, body, who wrote them. `undefined` when the read failed, which stands the
 *     handover down: nobody can tell whether it is still the newest word.
 *   - `readers` — the `TurnReaders` the thread's own vocabulary is read through
 *     (`adapters/github/thread.ts` exports one). The judgment shapes the thread with
 *     them, so it cannot disagree with the readers that act on the answer.
 *   - `checks` — the head's required checks, one verdict per context the base branch
 *     requires (`lib/handoff-validation.ts`'s `checksOnHead` for a machinery script).
 *     `undefined` when they could not be read, which is "not concluded" and leaves the
 *     handover standing.
 *   - `checksScope` — what a conclusion on the head does to THIS handover: `"none"`
 *     when nothing machinery-side stands behind the checks (an expiry for a wait no
 *     validation ever ran for: CI concluded on its own, and the hand-back is the state
 *     #937 exists to produce), `"passing"` when only a green verdict's flow owns the
 *     hand-off (an expiry whose own verdict wrote the head's failing mirror: the
 *     failing mirror is the state that expiry follows up on, so only passing stands it
 *     down), `"concluded"` when a verdict's flow owns the hand-off whichever way it
 *     concluded (a run parking the turn on the checks, which are the wait itself).
 *   - `nodeClosed` — the caller's read of the node's state: `true` when it closed,
 *     `false` when it is open or the read failed (an unreadable state is not a closed
 *     one, and the handover stands).
 *   - `anchor` — how the caller names its own words on the thread; see below.
 *   - `justWritten` — whether the caller vouches its own words were written moments
 *     ago. It answers the one corner where the anchor cannot do the work: a handover
 *     that names no anchor id at all cannot be checked against the thread, and whether
 *     that absence is read lag or an unidentified handover is a fact about the CALLER,
 *     not the thread. An expiry fired seconds after the ending it ends was written
 *     passes `true` (the words are the newest even though it was not told their id);
 *     one that ran for a while first passes `false` and stands down.
 *
 * ## The anchor: how a handover names its own words
 *
 * The vocabulary is #285's: an ask comment id, a run id, and the comment a word was
 * written on. Every path knows some of the three, and each field it knows is a check
 * the judgment can make; a field left out skips its check rather than guessing.
 *
 *   - `newest` — the comment id that must still be the thread's newest turn event:
 *     an ending already on the thread (an expiry's parked `waiting` ending, a refusal
 *     record), or the ask a run claimed when the ending it is ABOUT to write does not
 *     exist yet (an inner writer posting its own ending — its claim's ask is its word,
 *     because the claim keeps the turn and nothing after it may have moved it).
 *   - `ask` and `run` — the ask whose claim must still name this handover's run: the
 *     turn's identity, `atomaton:took=<ask> run=<run>`. A run that ended the turn is
 *     handing over the turn IT claimed, and the ask it claimed must still be its: a
 *     newer run that took the ask over — in place on the marker, or beside it with the
 *     sweep's supersede record (#827) — is the newer claim the rule stands down for.
 *     An inner writer passes its own #285 identity here (`post-result-comment.ts`'s
 *     `ask` and `run-id` arguments are exactly it); an expiry reads the pair off the
 *     anchor ending's own tag (`ended=... answers=<ask> run=<run>`).
 *
 * ## What a newer claim looks like, and why it takes three readings
 *
 * A claim is not a turn event — `shapedThread` folds claims into the holder, not into
 * the event list — so "a newer claim" cannot be read off the newest event, and it is
 * written three ways, each caught where it is visible:
 *
 *   - in place on the ask's marker, which holds ONE took line: the ask comment's body
 *     now names the run that holds the turn, and a run other than the anchor's is a
 *     takeover;
 *   - beside a person's ask, which keeps its own command and gains the sweep's
 *     supersede record (#827) naming the ask the newer claim replaced;
 *   - as a separate claim comment posted after this handover's word — a claim is not
 *     an event, so the newest-event rule cannot see it, and position is what orders
 *     it: any kept comment after the anchor word carrying a claim names a run that
 *     took the turn after this handover spoke.
 *
 * A claim by the anchor's OWN run is not a takeover — a separate claim on a person's
 * ask is how a run records taking it, and it sits after the ask by construction — so
 * the run comparison is what keeps a handover from standing down on its own identity.
 *
 * ## Read lag, in the one direction the old behaviour went
 *
 * GitHub does not guarantee read-after-write: an anchor written seconds ago may be
 * absent from the listing this read got back. An anchor NAMED but not visible is the
 * read being behind, not the thread having moved, and the handover stands. An anchor
 * that is visible but is not the newest event, or an ask whose claim names another
 * run, is the thread having moved, and it stands down. The asymmetry is deliberate:
 * a seconds-wide window stands a handover down only on EVIDENCE the thread carries,
 * never on an absence this read could have caused.
 *
 * What the caller does with a stand-down is its own: an expiry posts nothing and
 * leaves the labels (or strips them, over a closed node); a writer skips its post; a
 * label move moves nothing. This module answers one question — does the handover
 * still stand — and the writes around it stay with the paths.
 */
import { newestEventEntry, shapedThread, type IdentifiedComment, type TurnReaders } from "./thread.ts";

/**
 * What the judgment reads of one required check — `delivery`'s `StandingVerdict` is a
 * superset of it. A separate shape rather than an import, because the layering this
 * repository declares runs `work → work` only: `delivery` depends on `work`, so the
 * arrow cannot turn back here, and the rule below reads one field anyway.
 */
export interface CheckStanding {
  readonly standing: "pending" | "passing" | "failing" | "absent";
}

/** What a conclusion on the head's required checks does to the handover. */
export type ChecksScope =
  /** Nothing machinery-side stands behind the checks; a conclusion stands nothing down. */
  | "none"
  /** Only a green verdict's flow owns the hand-off; passing stands it down. */
  | "passing"
  /** A verdict's flow owns the hand-off whichever way it concluded. */
  | "concluded";

/**
 * How the caller names its own words on the thread. Every field known is a check the
 * judgment makes; a field left out skips its check rather than guessing — see the
 * module comment for which check each field buys.
 */
export interface HandoverAnchor {
  /** The comment id that must still be the thread's newest turn event. */
  readonly newest?: number;
  /** The ask whose claim must still name `run`. */
  readonly ask?: number;
  /** The run whose claim on `ask` makes this handover the outstanding one. */
  readonly run?: number;
}

/** Everything the judgment reads, gathered by the caller. */
export interface HandbackState {
  /**
   * The node's comments, oldest first, as `readRunWatchThread`'s entries — or
   * `undefined` when the read failed. A thread nobody can read is not a thread whose
   * newest word is this handover.
   */
  readonly thread: readonly IdentifiedComment[] | undefined;
  /** The vocabulary the thread is read through; the same one `adapters/github/thread.ts` acts with. */
  readonly readers: TurnReaders;
  /** The head's required checks, or `undefined` when they could not be read. */
  readonly checks: readonly CheckStanding[] | undefined;
  /** What a conclusion on the head does to this handover. */
  readonly checksScope: ChecksScope;
  /** Whether the node closed; `false` when it is open or the state could not be read. */
  readonly nodeClosed: boolean;
  /** How this handover names its own words on the thread. */
  readonly anchor: HandoverAnchor;
  /** Whether the caller vouches its own words were written moments ago. */
  readonly justWritten: boolean;
}

/**
 * What the judgment says. `stands: true` is the handover proceeding — the caller
 * writes what it came to write. `stands: false` is the stand-down, with the `why` in
 * words a run's log can carry: post nothing, move no labels.
 */
export type Handback =
  | { readonly stands: true }
  | { readonly stands: false; readonly why: string };

/** The ask comment's claim names a run other than the handover's own. */
const NEWER_CLAIM = "a newer claim holds the turn";

/**
 * Whether the handover still stands, from the thread as it reads now (#998).
 *
 * The rules, in the order they are asked — each one a fact the thread carries, so a
 * caller cannot come to a different answer than the readers that act on it:
 *
 *   1. An unreadable thread stands down — the conservative answer when nobody can
 *      tell, the same rule `threadHold`'s `unreadable` arm holds.
 *   2. A closed node stands down — a closed node is nobody's turn to take.
 *   3. Concluded checks stand down, on the scope the caller declared — a verdict flow
 *      owns the hand-off over a check that has its answer.
 *   4. An anchor that names nothing stands down, unless the caller vouches its words
 *      were written moments ago — see `justWritten` above.
 *   5. An anchor named but absent from the listing stands — read lag, not movement.
 *   6. An anchor that is not the thread's newest turn event stands down — a newer ask,
 *      dispatch, hand-off, return, or a newer turn's own ending.
 *   7. A newer claim stands down, in each of the three shapes it is written in.
 */
export function handbackStands(state: HandbackState): Handback {
  if (state.thread === undefined) {
    return {
      stands: false,
      why: "the thread could not be read, so whether this handover is still the newest word could not be judged",
    };
  }
  if (state.nodeClosed) {
    return { stands: false, why: "the node is closed, and a closed node is nobody's turn to hand to a person" };
  }
  const shaped = shapedThread(state.thread, state.readers);
  if (state.checksScope !== "none" && state.checks !== undefined && state.checks.length > 0) {
    const owned = state.checks.every((verdict) =>
      state.checksScope === "concluded"
        ? verdict.standing === "passing" || verdict.standing === "failing"
        : verdict.standing === "passing",
    );
    if (owned) {
      return {
        stands: false,
        why:
          state.checksScope === "passing"
            ? "the head's required checks have concluded passing, so the verdict that wrote them owns the hand-off"
            : "the head's required checks have their conclusion, and the verdict that wrote it owns the hand-off",
      };
    }
  }
  if (state.anchor.newest === undefined) {
    if (state.justWritten) return { stands: true };
    return {
      stands: false,
      why: "the handover names no anchor on the thread, so it cannot be identified as the thread's newest word",
    };
  }
  const anchorIndex = shaped.comments.findIndex((entry) => entry.id === state.anchor.newest);
  if (anchorIndex < 0) {
    // The anchor is named but not in the listing — the read is behind a write made
    // seconds ago, not the thread having moved.
    return { stands: true };
  }
  const newest = newestEventEntry(shaped.comments, state.readers);
  if (newest === undefined || newest.id !== state.anchor.newest) {
    return { stands: false, why: "the thread's newest turn event is newer than this handover's own word" };
  }
  if (state.anchor.ask !== undefined) {
    // In place on the marker: a marker holds one took line, so the ask comment's body
    // names whichever run holds the turn now.
    if (state.anchor.run !== undefined) {
      const askEntry = shaped.comments.find((entry) => entry.id === state.anchor.ask);
      if (askEntry !== undefined && !askEntry.quoted) {
        const claim = state.readers.claim(askEntry.body);
        if (claim !== undefined && claim.run !== state.anchor.run) return { stands: false, why: NEWER_CLAIM };
      }
    }
    // Beside a person's ask: the sweep's supersede record (#827) names the ask the
    // newer claim replaced. Read before any quotation skip, like `askStanding` — the
    // record rides on a body that is also a quotation.
    if (shaped.comments.some((entry) => state.readers.supersededAsk(entry.body) === state.anchor.ask)) {
      return { stands: false, why: NEWER_CLAIM };
    }
  }
  // A separate claim comment after the handover's word: a claim is not an event, so
  // the newest-event rule cannot see it, and position is what orders it.
  for (const entry of shaped.comments.slice(anchorIndex + 1)) {
    if (entry.quoted) continue;
    const claim = state.readers.claim(entry.body);
    if (claim !== undefined && claim.run !== state.anchor.run) return { stands: false, why: NEWER_CLAIM };
  }
  return { stands: true };
}
