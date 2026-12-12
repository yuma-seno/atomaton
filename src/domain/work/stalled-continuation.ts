/**
 * stalled-continuation.ts — whether a run that ended on a text-only turn, changed
 * nothing and called nobody should be asked, once, for one more turn.
 *
 * # The two observed shapes
 *
 * #467 fixed a run that ended on the sentence introducing its next step — "Now the
 * tests:", "Committing, then a push:" — by re-asking when the final message ended on
 * a colon. Two more runs ended the same way with a full stop:
 *
 *   - "The test fails on exactly the defect the reviewer found. Running the full
 *     suite."
 *   - "CI was green on the pushed commit, but that's not the whole answer. Let me
 *     check what's actually on the branch."
 *
 * Both reported `completed` / `changed=no`, and the work the sentence announced was
 * never done. The punctuation was never the signal; it was one cheap way to see the
 * shape. The signal is that the run ended a text-only turn having changed nothing.
 *
 * # Why each condition is there
 *
 *   - `completed`: a run stopped by a person, a clock or a provider is not one to
 *     ask again — it was cut off, and asking it to finish would ignore whoever
 *     stopped it.
 *   - `!lastTurnCalledTools`: a session-ending tool leaves its call as the last
 *     assistant message while the core still records `completed`. That call was the
 *     run's ending, not a sentence that stopped short.
 *   - `!changed`: a run that pushed, opened a pull request or merged one already
 *     did something; there is no announced step to recover.
 *   - `!calledSomeone`: a closing message that names an agent or a person has handed
 *     the work on. That is a finished turn, and re-running it could post the same
 *     review or dispatch twice.
 *
 * # The cost, and why it is accepted
 *
 * A run that investigated and legitimately concluded "nothing needs changing" also
 * has all four properties, so it pays one extra turn. The note makes that turn cheap
 * and gives it a way out: say what the grounds are and stop. One turn against the
 * work a premature stop loses, and `read-run-ending.ts` already reads that loss off
 * the session when it happens.
 *
 * # What a stalled run's second message is published as
 *
 * The second message is shown beside the first rather than in place of it: the
 * machinery asked again because it could not tell a finished report from a sentence
 * announcing the next step, and it cannot tell that about the second message either.
 * What it can see -- without judging meaning, which is not a mechanical question -- is
 * whether the second message is the first one again, and that shape is what #1297
 * arrived as: a run whose report was already finished was asked to continue, answered
 * with the same report, and the result comment showed it twice.
 *
 * So `stalledReport` drops the copy, whichever side holds the whole of it, and joins
 * them otherwise. The note carries the same rule as something the run can keep
 * (`stalledContinuationMessage`), because a measure of shared trigrams can only see
 * an echo, and a restated report in other words is the run's to avoid.
 */
export interface StalledRunFacts {
  /** The core's `ended_because` for the run that just finished. */
  endedBecause: string | undefined;
  /** Whether the last assistant message carried tool calls. */
  lastTurnCalledTools: boolean;
  /** Whether the ops log recorded a commit, pull request or merge. */
  changed: boolean;
  /** Whether the closing message named an agent or a person. */
  calledSomeone: boolean;
}

export function shouldAskToContinue(facts: StalledRunFacts): boolean {
  return (
    facts.endedBecause === "completed" &&
    !facts.lastTurnCalledTools &&
    !facts.changed &&
    !facts.calledSomeone
  );
}

/**
 * The note a stalled run is handed before its one extra turn.
 *
 * It says what ended the run and what was not done, then names both ways out: make
 * the call the sentence announced, or state why no change is needed. The last line
 * is the two failures this is for, written as rules the run can keep rather than as
 * a description of what went wrong: ending on an announcement, and writing the report
 * out a second time.
 */
export function stalledContinuationMessage(): string {
  return `Your last message ended the run, and this run changed nothing: no commit was pushed, and no pull request was opened or merged.

A message that calls no tool ends the run, so a step your message announced never happened. If work remains, make that tool call now.

If the run is complete without a change -- you investigated and nothing needs editing -- say so and give the grounds: that is a finished report. Do not end on a sentence that introduces a next step. The message above is published as it stands, so do not write it again: if that report is complete, one short line saying the run is done is enough.`;
}

/**
 * How much of one message has to be in the other before the pair says the same thing
 * twice.
 *
 * Measured over the shapes this sees: a verbatim or near-verbatim restatement scores
 * 0.94 or above, and two messages about the same run with different content score 0.55
 * or below. 0.7 sits far enough from both that neither rounding nor markdown noise
 * decides it.
 *
 * What no threshold sees is a restatement in fresh words, which measures around 0.6
 * and is deliberately left alone: dropping a message that shares its subject with the
 * report but not its content loses the run's work, and that costs more than showing an
 * answer twice. The note covers that case by telling the run not to write the report
 * again.
 */
const RESTATEMENT_COVERAGE = 0.7;

/** The text with case and everything that is not a letter or a digit removed. */
function normalized(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

/** The distinct three-character runs of `text`. */
function trigrams(text: string): Set<string> {
  const runs = new Set<string>();
  for (let i = 0; i + 3 <= text.length; i++) runs.add(text.slice(i, i + 3));
  return runs;
}

/** How much of `part` also appears in `whole`, from 0 to 1. */
function coverage(part: string, whole: string): number {
  const said = normalized(part);
  if (said.length === 0) return 0;
  if (normalized(whole).includes(said)) return 1;
  const here = trigrams(said);
  if (here.size === 0) return 0;
  const there = trigrams(normalized(whole));
  let found = 0;
  for (const run of here) if (there.has(run)) found++;
  return found / here.size;
}

/**
 * What a stalled run publishes, given the first turn's message and the second's.
 *
 * The report and the second message are joined with one blank line between them, or
 * the second alone when there is no report. The exception is a message that says the
 * other one again: the copy goes, so the answer appears once.
 *
 * The comparison runs in both directions and only one of them can lose anything. When
 * everything the second message says is already in the report, the second is a copy
 * and the report stands. When the report is wholly inside the second, the second is
 * the report plus more, and publishing the report alone would drop what was added.
 * A pair that says the same thing both ways keeps the report, which is the deliverable.
 */
export function stalledReport(first: string, again: string): string {
  const report = first.replace(/\s+$/, "");
  if (report.length === 0) return again;
  if (coverage(again, report) >= RESTATEMENT_COVERAGE) return report;
  if (coverage(report, again) >= RESTATEMENT_COVERAGE) return again;
  return `${report}\n\n${again}`;
}
