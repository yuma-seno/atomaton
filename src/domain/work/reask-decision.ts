/**
 * reask-decision.ts — whether this run gets the one second turn it is allowed, and why
 * (#1161).
 *
 * ## One function, two kinds of fact
 *
 * The three failures that look alike from outside — a closing message that calls more
 * than one thing, a run that stopped on a sentence having changed nothing, and a run
 * the loop guard stopped — were decided in three places: `check-ending.ts` for the
 * first, `should-continue-stalled.ts` (a spawned process, reading the session a second
 * time) for the second, and an inline read of the session's verdict for the third. Here
 * they are one ordered decision over two inputs the caller cannot confuse:
 *
 *   - `ThreadStanding` — whose the turn is, now. The thread's facts.
 *   - `RunRecord` — how this run ended. The run's own record, `source: "run-record"`.
 *
 * Neither decides alone, and that is the point of the split. The record says the run
 * stopped short; the thread says whether this run is still the one that may act on that
 * — a person who stopped it, a node that closed, a claim a later run took all say no,
 * and the record cannot see any of them.
 *
 * ## Where the thread's facts are used, and only there
 *
 * They gate the turn, and they answer nothing about the reason. A re-ask is asked for
 * when the thread says this run still holds the claim it took (`atomaton:took=<ask>
 * run=<id>`), the ball is with an agent, and the node is open. An unreadable thread asks
 * nothing: this is a machine deciding to run the model again, and one that cannot tell
 * whether the work was already stopped should not.
 *
 * The predicates themselves are reused, not restated: `shouldAskToContinue` for the
 * stalled shape and `loopAbortFromSession` (via `RunRecord`) for the guard's verdict.
 * The rules and the reasons behind each condition live in those modules.
 *
 * ## What changed about a stop
 *
 * The stop used to be a file (`atoma run --stop-file`), tested for existence here. It is
 * now these thread facts. A run a person stopped exits `2`, which the exit code below
 * already refuses, and a stop on a parked node writes an ending that answers the claim —
 * so `openClaim` is gone and this refuses too.
 *
 * The third shape is the one the file caught and the thread could not (#1232): a stop that
 * lands after the turn finished and exited `0`. A stop does not close the claim — the claim
 * is the run's, and only an ending answers it — so the ball still reads `agent` and
 * `openClaim` stays open; the thread's own word about it is `standingStop`, and this
 * refuses on that. All three shapes are refused here today, and the third one is read from
 * the thread rather than from the file.
 *
 * What that leaves, as the boundary: nothing closes the claim for a run that is gone, and
 * the scheduled pass does not close it either — `patrol-turns.ts` skips only a node whose
 * ball is a person's, so it goes on to the dispatch hold, which reads a claimed ask as
 * `fresh`. The label stays `in-progress` and no ending is written for a run nobody will
 * hear from again. This decision is what reacts in that window, and it reacts only for the
 * run that has just ended.
 */
import { callCount, endingCallProblem } from "./ending-calls.ts";
import type { RunRecord } from "./run-record.ts";
import { shouldAskToContinue } from "./stalled-continuation.ts";
import type { ThreadStanding } from "./thread-standing.ts";

/**
 * The reason the caller asks again, or `""` for not asking.
 *
 * A string rather than a boolean because the note the run is handed depends on it:
 * `inject-*` puts a different message in the session for each, and the comment a run
 * with no time left publishes says a different thing about each.
 */
export type ReaskReason = "" | "ending" | "stalled" | "loop";

/** What the decision reads: the thread as it stands, and the record this run left. */
export interface ReaskSubject {
  readonly standing: ThreadStanding;
  readonly record: RunRecord;
}

/**
 * Whether this run should be asked once more, and for which of the three reasons.
 *
 * Order is the judgement and stays as it was: a broken ending outranks a stalled one
 * (the message must be written again anyway, and its calls are refused until it is),
 * and neither is reachable for a run that did not exit 0 — a run that failed or was
 * stopped was cut off, and the loop guard's verdict is the one abort that is still
 * worth a turn.
 */
export function decideReask({ standing, record }: ReaskSubject): ReaskReason {
  if (!thisRunHoldsTheTurn(standing, record.run)) return "";
  if (record.exitCode === "0") {
    if (endingCallProblem(record.calls) !== undefined) return "ending";
    return shouldAskToContinue({
      endedBecause: record.endedBecause,
      lastTurnCalledTools: record.lastTurnCalledTools,
      changed: record.changed,
      calledSomeone: callCount(record.calls) > 0,
    })
      ? "stalled"
      : "";
  }
  return record.loopAbort === undefined ? "" : "loop";
}

/**
 * Whether the thread still says this run may act: it holds the open claim, the ball is
 * with an agent, the node has not closed, and no person has stopped it since.
 *
 * The claim is the identity test, and it is why the run id is in the record: a claim
 * another run took is that run's turn, and asking this one again would put two reports
 * on a thread that has moved on.
 *
 * `standingStop` is the stop the run's own record cannot see (#1232): a `!stop` that
 * landed after this run's last poll. The person's word is on the thread, the run exited
 * `0` before it arrived, and the claim it was aimed at is still open — so nothing here
 * asks again for a run somebody has stopped.
 */
function thisRunHoldsTheTurn(standing: ThreadStanding, run: string): boolean {
  if (!standing.readable) return false;
  if (standing.nodeClosed) return false;
  if (standing.holder !== "agent") return false;
  if (standing.standingStop !== undefined) return false;
  return standing.openClaim !== undefined && String(standing.openClaim.run) === run;
}
