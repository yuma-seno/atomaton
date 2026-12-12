import { describe, expect, test } from "bun:test";
import {
  shouldAskToContinue,
  stalledContinuationMessage,
  stalledReport,
  type StalledRunFacts,
} from "./stalled-continuation.ts";

/** Everything a stalled run looks like; each test changes one fact. */
const STALLED: StalledRunFacts = {
  endedBecause: "completed",
  lastTurnCalledTools: false,
  changed: false,
  calledSomeone: false,
};

describe("shouldAskToContinue", () => {
  test("a completed run that changed nothing and called nobody is asked to continue", () => {
    expect(shouldAskToContinue(STALLED)).toBe(true);
  });

  /** The direction that matters: a run cut off by anything else is not re-asked. */
  test("any ending other than completed is left alone", () => {
    for (const endedBecause of ["runtime", "iterations", "stopped", "loop", "failed", undefined]) {
      expect(shouldAskToContinue({ ...STALLED, endedBecause }), String(endedBecause)).toBe(false);
    }
  });

  test("a last turn that called a tool already ended the run", () => {
    expect(shouldAskToContinue({ ...STALLED, lastTurnCalledTools: true })).toBe(false);
  });

  test("a run that changed something has no announced step to recover", () => {
    expect(shouldAskToContinue({ ...STALLED, changed: true })).toBe(false);
  });

  test("a run that called an agent or a person has handed the work on", () => {
    expect(shouldAskToContinue({ ...STALLED, calledSomeone: true })).toBe(false);
  });
});

describe("stalledContinuationMessage", () => {
  test("names both ways out: do the work, or say why there is none", () => {
    const note = stalledContinuationMessage();
    expect(note).toContain("If work remains, make that tool call now.");
    expect(note).toContain("say so and give the grounds");
  });

  /** The failure is ending on the sentence, so the rule says what not to do. */
  test("forbids ending on an announcement", () => {
    expect(stalledContinuationMessage()).toContain("Do not end on a sentence that introduces a next step.");
  });

  /** A report written out again is the second thing the note has to prevent (#1297). */
  test("forbids writing the finished report out a second time", () => {
    const note = stalledContinuationMessage();
    expect(note).toContain("The message above is published as it stands, so do not write it again");
    expect(note).toContain("one short line saying the run is done is enough");
  });
});

/** A finished report: what a run that legitimately concluded is asked to continue past. */
const REPORT =
  "Nothing needs changing, for these grounds.\n\n- the call the sentence announced has no work behind it\n- the tree is as it should be";

describe("stalledReport", () => {
  test("a second message that says the report again is not published beside it", () => {
    expect(stalledReport(REPORT, REPORT)).toBe(REPORT);
  });

  /** The shape atoma #143/#146 showed: the same answer, spaced and punctuated differently. */
  test("a restatement that differs only in spacing and punctuation is still a copy", () => {
    const report = "原因はask-again.tsのstalled枝で2通を連結していたことでした。重複判定を追加しました。";
    const again = "原因は ask-again.ts の stalled 枝で 2 通を連結していたことです。重複判定を追加しました。";
    expect(stalledReport(report, again)).toBe(report);
  });

  /**
   * A copy that repeats the whole report and then adds to it: publishing the report
   * alone would drop the addition, so the copy is the one that stands.
   */
  test("a second message that repeats the report and goes on is published without the report", () => {
    const report = "Fixed the double answer by dropping a repeated second message in ask-again.ts.";
    const again = `${report} Added a unit test and ran the whole suite; it is green.`;
    expect(stalledReport(report, again)).toBe(again);
  });

  /** A message that says something else is the second half of the answer, not a copy. */
  test("a second message with content of its own stands beside the report", () => {
    const again = "The changelog entry was missing, so I added it under Unreleased.";
    expect(stalledReport(REPORT, again)).toBe(`${REPORT}\n\n${again}`);
  });

  /** #1111's shape: the second message points back at the report rather than repeating it. */
  test("a message that only points back at the report is not mistaken for a copy", () => {
    const again = "The report above is the answer; there is nothing further to add.";
    expect(stalledReport(REPORT, again)).toBe(`${REPORT}\n\n${again}`);
  });

  /** Two messages about the same run are not the same message: neither may be dropped. */
  test("messages sharing a subject but not their content both stand", () => {
    const report = "Fixed #1297: ask-again.ts dropped a repeated second message, and the tests pass.";
    const again = "Tests pass; the fix lives in ask-again.ts, and #1297 is what it is for.";
    expect(stalledReport(report, again)).toBe(`${report}\n\n${again}`);
  });

  test("with no report the second message is published alone", () => {
    expect(stalledReport("", "Done; nothing left to run.")).toBe("Done; nothing left to run.");
  });

  /** The seam is one blank line, whatever the report ended with. */
  test("trailing blank lines of the report do not widen the seam", () => {
    expect(stalledReport(`${REPORT}\n\n\n`, "Done; nothing left to run.")).toBe(
      `${REPORT}\n\nDone; nothing left to run.`,
    );
  });
});
