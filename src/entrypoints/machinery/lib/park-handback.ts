/**
 * park-handback.ts — what a hand-back's ending does about the claim a park left open
 * (#1265), and how that ending names the word it is written over (#1347).
 *
 * A park is a `waiting` ending, and it does not close the claim it answers (#208): the
 * thread goes on saying the machinery holds the node until something answers that ask.
 * An ending that writes `done answers=0` therefore answers nothing, and the two readers
 * then disagree — the notice tells a person the turn is theirs while the thread still
 * says the machinery holds it, and the guard takes down the very comment the notice
 * invited (palm PR #110). So a hand-back ANSWERS the parked claim whenever it can name
 * it, and says so when it cannot.
 *
 * Two writers end a park from OUTSIDE the run that made it: the expiry for a wait that
 * never finished (`expire-checks-wait.ts`) and the green verdict for the wait that has
 * (`validate-pull-request.ts`, #1347). Both owe the same two readings — which ask their
 * ending may answer, and which comment their word stands on — so they are here rather
 * than twice. The reading decides whether a person's next comment is kept or taken down
 * (`lockOf` and `shapedThread` both read the claim), and a second copy of it is a second
 * answer waiting to disagree with the first.
 */
import { ENDED_TAG } from "../../../adapters/github/tags.ts";
import type { HandoverAnchor } from "../../../domain/work/handback.ts";
import { standingComments, type OpenClaim, type ThreadStanding } from "../../../domain/work/thread-standing.ts";

/**
 * What the thread's claim is to the ending a hand-back is about to write (#1265).
 *
 * "The turn is yours" is true only once nothing holds the turn, and an ending that names
 * no ask leaves the claim standing — the guard then takes down the comment the notice
 * just invited (palm PR #110). Three states, because the identity decides and never a
 * guess:
 *
 *   - `answered` — the parked claim's own ask: the hand-back's ending names it and the
 *     thread still holds that exact claim, so this ending closes it;
 *   - `open` — a claim the thread holds that this hand-back cannot name (the ask-less
 *     expiry arm): nothing is fabricated for it, and the notice says what stands;
 *   - `none` — nothing is claimed, so the person's next comment starts the next turn.
 */
export type ParkClaim =
  | { readonly state: "answered"; readonly ask: number }
  | { readonly state: "open" }
  | { readonly state: "none" };

/**
 * The claim this hand-back's ending may answer, from the anchor it names its own word by.
 *
 * The claim it may answer is the one the park left, and both halves are required: the
 * ask/run pair off the park's own `waiting` ending, which makes the claim this
 * hand-back's business, and the standing's `openClaim`, which says the thread still
 * holds exactly that pair. A claim another run took over (the same ask under a newer
 * run, an ask of its own) is never answered by a word written for this park, and neither
 * is a claim the hand-back cannot name at all: an ending with no id tying it to any ask
 * would close a claim on a comment it was never given.
 *
 * The pair identifies the claim; the ending carries its ASK and `run=0`, because that
 * field names the run that wrote the ending and no run wrote this one — the same honest
 * zero `request-stop.ts` gives the ending that ends a park. Writing the parked run's id
 * there would make the hand-back read as that run's own report (#1265): `askUnanswered`
 * and `endingLeftBy` are both read by run id, and a run re-claiming the ask would then
 * be told the work was already done.
 */
export function claimAftermath(standing: ThreadStanding, anchor: HandoverAnchor): ParkClaim {
  const open: OpenClaim | undefined = standing.readable ? standing.openClaim : undefined;
  if (open === undefined) return { state: "none" };
  return anchor.ask === open.ask && anchor.run === open.run
    ? { state: "answered", ask: open.ask }
    : { state: "open" };
}

/**
 * The anchor an ending on the thread gives: itself as the newest word, and the ask/run
 * pair it answers when it names one.
 *
 * `newest` is the ending the hand-back is written over — the comment that must still be
 * the thread's newest turn event, which for a park is the park itself. The pair is read
 * off that comment's own ending tag, where the run that wrote the park named the ask it
 * was answering; an ending that is not in the listing yet, or that names no ask
 * (`answers=0`), leaves the pair out. Those checks are skipped rather than guessed, the
 * rule every anchor field follows — see `domain/work/handback.ts`.
 */
export function endingAnchor(standing: ThreadStanding, ending: number): HandoverAnchor {
  const entry = standingComments(standing).find((comment) => comment.id === ending);
  const identity = entry === undefined ? undefined : ENDED_TAG.readProse(entry.body);
  return {
    newest: ending,
    ...(identity !== undefined && identity.answers > 0 ? { ask: identity.answers } : {}),
    ...(identity !== undefined && identity.run > 0 ? { run: identity.run } : {}),
  };
}
