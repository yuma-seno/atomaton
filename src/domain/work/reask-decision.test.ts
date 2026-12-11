/**
 * reask-decision.test.ts — the one function that decides the one second turn (#1161).
 *
 * Three inputs are pinned here and nothing else: the thread as it stands, the record
 * the run left, and the precedence between the reasons. Each reason's own rule is
 * `stalled-continuation.ts`'s, `loop-continuation.ts`'s and `ending-calls.ts`'s, and is
 * tested there — what this file holds is that the right one is reached, in the right
 * order, and that neither input can decide the turn alone.
 *
 * The thread is built through `readThreadStanding` rather than by hand, the way every
 * caller gets one: what the judgement reads is the folded answer, not a shape a test
 * invented.
 */
import { describe, expect, test } from "bun:test";
import { resolver } from "./addressee.ts";
import { decideReask } from "./reask-decision.ts";
import { readRunRecord, type RunRecordReads } from "./run-record.ts";
import { readThreadStanding } from "./thread-standing.ts";
import type { IdentifiedComment, TurnReaders } from "./thread.ts";

/** This run's id: the one the claim it wrote carries. */
const RUN = "4242";

/**
 * The turn vocabulary, stubbed — the same shape `thread-standing.test.ts` folds.
 *
 * Only the claim is needed to reach the judgement: the ball is with an agent exactly
 * while a claim is open, so an entry naming one is the whole of "this run holds it".
 */
const readers: TurnReaders = {
  ending: () => "",
  requestedAgent: () => "",
  isDispatchMarker: () => false,
  claim: (body) => {
    const m = /^CLAIM (\d+) RUN (\d+)/m.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  answeredAsk: () => undefined,
  supersededAsk: () => undefined,
  endingAgent: () => "",
  wrappedUp: () => false,
  isMachineryHold: () => false,
};

/** The claim `claimOf` writes, as the shaping reads it. */
const claim = (run: string, ask = 900): IdentifiedComment[] => [
  { id: 901, body: `CLAIM ${ask} RUN ${run}`, isHuman: false },
];

/** The thread, as the caller's read hands it over. */
function standingOf(thread: readonly IdentifiedComment[] | undefined, over: { nodeClosed?: boolean } = {}) {
  return readThreadStanding({
    readers,
    thread: () => thread,
    // The stop reader the machinery's entry supplies (`lib/thread-standing.ts`), so a
    // fixture below can stand a `!stop` receipt on the thread and be read as one (#1232).
    stopRequested: (body) => body.startsWith("STOP"),
    ...(over.nodeClosed === true ? { nodeClosed: () => true } : {}),
  });
}

const STALLED_MESSAGE = "I will now read the file:";
const resolveAgent = resolver(() => ["engineer", "reviewer"]);

const reads = (over: Partial<RunRecordReads> = {}): RunRecordReads => ({
  session: JSON.stringify({ messages: [{ role: "assistant", content: STALLED_MESSAGE }], atoma_runs: [{ ended_because: "completed" }] }),
  closingMessage: STALLED_MESSAGE,
  resolveAgent,
  humans: [],
  exitCode: "0",
  run: RUN,
  changed: false,
  ...over,
});

/** A run whose own record says "ask me again": `completed`, no tool call, nothing changed, nobody called. */
const stalledRecord = (over: Partial<RunRecordReads> = {}) => readRunRecord(reads(over));

/** The verdict a loop abort leaves, as the session records it. */
const LOOP_SESSION = JSON.stringify({
  messages: [{ role: "assistant", content: "" }],
  atoma_runs: [
    {
      ended_because: "failed",
      loop_abort: { rule: "identical_answers", tool: "read", arguments: "{}", count: 4, call: 5, capped: false },
    },
  ],
});

describe("decideReask", () => {
  test("a stalled run holding its claim on an open node is asked, once", () => {
    expect(decideReask({ standing: standingOf(claim(RUN)), record: stalledRecord() })).toBe("stalled");
  });

  test("a broken ending outranks the stalled shape", () => {
    const record = stalledRecord({ closingMessage: "Done.\n\n/engineer\n\n/reviewer" });
    expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("ending");
  });

  test("the loop guard's verdict asks for one more turn, whatever the exit code was", () => {
    const record = stalledRecord({ session: LOOP_SESSION, closingMessage: "", exitCode: "1" });
    expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("loop");
  });

  describe("the thread's half", () => {
    test("a thread nobody could read asks nothing", () => {
      expect(decideReask({ standing: standingOf(undefined), record: stalledRecord() })).toBe("");
    });

    test("a claim another run took asks nothing", () => {
      expect(decideReask({ standing: standingOf(claim("999")), record: stalledRecord() })).toBe("");
    });

    test("a closed node asks nothing", () => {
      expect(decideReask({ standing: standingOf(claim(RUN), { nodeClosed: true }), record: stalledRecord() })).toBe("");
    });

    test("a thread with no claim open asks nothing, however stalled the run was", () => {
      expect(decideReask({ standing: standingOf([]), record: stalledRecord() })).toBe("");
    });

    test("the loop guard's verdict is refused by the same gate", () => {
      const record = stalledRecord({ session: LOOP_SESSION, closingMessage: "", exitCode: "1" });
      expect(decideReask({ standing: standingOf(claim("999")), record })).toBe("");
    });
  });

  describe("the record's half", () => {
    test("a run that was stopped or cut off is not asked to finish its sentence", () => {
      const record = stalledRecord({
        session: JSON.stringify({ messages: [{ role: "assistant", content: STALLED_MESSAGE }], atoma_runs: [{ ended_because: "stopped" }] }),
        exitCode: "2",
      });
      expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("");
    });

    test("a run that changed something has no announced step to recover", () => {
      expect(decideReask({ standing: standingOf(claim(RUN)), record: stalledRecord({ changed: true }) })).toBe("");
    });

    test("a run that called somebody has handed the work on", () => {
      const record = stalledRecord({ closingMessage: `${STALLED_MESSAGE}\n\n/reviewer` });
      expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("");
    });

    test("a loop abort with no verdict has nothing to tell the run", () => {
      const record = stalledRecord({
        session: JSON.stringify({ messages: [{ role: "assistant", content: "Nothing here." }], atoma_runs: [{ ended_because: "failed" }] }),
        closingMessage: "Nothing here.",
        exitCode: "1",
      });
      expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("");
    });
  });

  describe("a stop that landed after the turn ended (#1232)", () => {
    /** The receipt a `!stop` leaves, with no run left to honour it. */
    const STOP: IdentifiedComment = { id: 902, body: "STOP requested", isHuman: false };

    test("a run a person stopped is not asked to finish its sentence", () => {
      // Measured on #1175: the stop takes no turn, so the claim stays open and the ball
      // still reads as this run's. The record alone would ask again.
      expect(decideReask({ standing: standingOf([...claim(RUN), STOP]), record: stalledRecord() })).toBe("");
    });

    test("a run that claimed the turn after the stop is asked as before", () => {
      // The stop is older than the claim: that run started after it and never saw it.
      expect(decideReask({ standing: standingOf([STOP, ...claim(RUN)]), record: stalledRecord() })).toBe("stalled");
    });
  });
});
