/**
 * reask-decision.test.ts — the one function that decides the one second turn (#1161).
 *
 * Two inputs are pinned here and nothing else: the thread as it stands and the record
 * the run left. Each reason's own rule is `loop-continuation.ts`'s or
 * `ending-calls.ts`'s, and is tested there — what this file holds is that the right one
 * is reached and that neither input can decide the turn alone.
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
import { requestReaderOf } from "./test-request-reader.ts";

/** This run's id: the one the claim it wrote carries. */
const RUN = "4242";

/**
 * The turn vocabulary, stubbed — the same shape `thread-standing.test.ts` folds.
 *
 * Only the claim is needed to reach the judgement: the ball is with an agent exactly
 * while a claim is open, so an entry naming one is the whole of "this run holds it".
 */
const readersStubs: Omit<TurnReaders, "request" | "now"> = {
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
  machineryHold: () => undefined,
  dispatches: () => undefined,
};
const readers: TurnReaders = { ...readersStubs, request: requestReaderOf(readersStubs), now: Date.now };

/** The claim `claimOf` writes, as the shaping reads it. */
const claim = (run: string, ask = 900): IdentifiedComment[] => [
  { id: 901, body: `CLAIM ${ask} RUN ${run}`, isHuman: false },
];

/** The thread, as the caller's read hands it over. */
function standingOf(thread: readonly IdentifiedComment[] | undefined, over: { parentAskedAt?: number; nodeClosed?: boolean } = {}) {
  return readThreadStanding({
    readers,
    thread: () => thread,
    // The stop reader the machinery's entry supplies (`lib/thread-standing.ts`), so a
    // fixture below can stand a `!stop` receipt on the thread and be read as one (#1232).
    hold: {
      number: 2,
      above: () => [{ number: 1, ...(over.parentAskedAt === undefined ? {} : { askedAt: over.parentAskedAt }) }],
      reads: {
        stop: (body) => (body.startsWith("STOP") ? { from: 1 } : undefined),
        askedByPerson: (body) => (body === "ASKED" ? Date.now() : undefined),
        freeze: () => false,
        unfreeze: () => false,
      },
    },
    ...(over.nodeClosed === true ? { nodeClosed: () => true } : {}),
  });
}

const ON_A_SENTENCE = "I will now read the file:";
const resolveAgent = resolver(() => ["engineer", "reviewer"]);

const reads = (over: Partial<RunRecordReads> = {}): RunRecordReads => ({
  session: JSON.stringify({ messages: [{ role: "assistant", content: ON_A_SENTENCE }], atoma_runs: [{ ended_because: "completed" }] }),
  closingMessage: ON_A_SENTENCE,
  resolveAgent,
  humans: [],
  exitCode: "0",
  run: RUN,
  ...over,
});

/**
 * A run whose own record says "ask me again": a closing message that calls two things.
 *
 * The record with nothing to repair is the fixture above — a run that ended on a
 * sentence having changed nothing, which is the shape #1297 stopped asking about.
 */
const brokenEnding = (over: Partial<RunRecordReads> = {}) =>
  readRunRecord(reads({ closingMessage: "Done.\n\n/engineer\n\n/reviewer", ...over }));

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
  /**
   * The policy change #1297 asks for: a run that ended on a sentence having changed
   * nothing is no longer asked again. It is the same four facts as a finished report,
   * so the turn cannot be aimed at the one without paying for it on the other.
   */
  test("a run that ended on a sentence is not asked, whatever its claim", () => {
    expect(decideReask({ standing: standingOf(claim(RUN)), record: readRunRecord(reads()) })).toBe("");
  });

  test("a broken ending is asked for", () => {
    expect(decideReask({ standing: standingOf(claim(RUN)), record: brokenEnding() })).toBe("ending");
  });

  test("the loop guard's verdict asks for one more turn, whatever the exit code was", () => {
    const record = brokenEnding({ session: LOOP_SESSION, closingMessage: "", exitCode: "1" });
    expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("loop");
  });

  describe("the thread's half", () => {
    test("a thread nobody could read asks nothing", () => {
      expect(decideReask({ standing: standingOf(undefined), record: brokenEnding() })).toBe("");
    });

    test("a claim another run took asks nothing", () => {
      expect(decideReask({ standing: standingOf(claim("999")), record: brokenEnding() })).toBe("");
    });

    test("a closed node asks nothing", () => {
      expect(decideReask({ standing: standingOf(claim(RUN), { nodeClosed: true }), record: brokenEnding() })).toBe("");
    });

    test("a thread with no claim open asks nothing, however broken the ending", () => {
      expect(decideReask({ standing: standingOf([]), record: brokenEnding() })).toBe("");
    });

    test("the loop guard's verdict is refused by the same gate", () => {
      const record = brokenEnding({ session: LOOP_SESSION, closingMessage: "", exitCode: "1" });
      expect(decideReask({ standing: standingOf(claim("999")), record })).toBe("");
    });
  });

  describe("the record's half", () => {
    test("a run that was stopped or cut off is not asked to finish its sentence", () => {
      const record = brokenEnding({
        session: JSON.stringify({ messages: [{ role: "assistant", content: ON_A_SENTENCE }], atoma_runs: [{ ended_because: "stopped" }] }),
        exitCode: "2",
      });
      expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("");
    });

    test("a run ended after a person's stop is not asked on an earlier run's loop verdict", () => {
      const record = brokenEnding({ session: LOOP_SESSION, closingMessage: "", exitCode: "130" });
      expect(decideReask({ standing: standingOf(claim(RUN)), record })).toBe("");
    });

    test("a loop abort with no verdict has nothing to tell the run", () => {
      const record = brokenEnding({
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
      expect(decideReask({ standing: standingOf([...claim(RUN), STOP]), record: brokenEnding() })).toBe("");
    });

    test("a request a person made on the parent lifts the stop copied from it", () => {
      const stop = { ...STOP, createdAt: "2026-01-01T00:00:00Z" };
      const standing = standingOf([...claim(RUN), stop], { parentAskedAt: Date.parse("2026-01-01T00:01:00Z") });
      expect(decideReask({ standing, record: brokenEnding() })).toBe("ending");
    });

    test("a run a person asked for after the stop is asked as before", () => {
      // The person's request lifted the stop: that run started after it and never saw it.
      const stop = { ...STOP, createdAt: "2026-01-01T00:00:00Z" };
      const asked = { ...claim(RUN)[0]!, body: "ASKED" };
      expect(decideReask({ standing: standingOf([stop, asked, ...claim(RUN)]), record: brokenEnding() })).toBe("ending");
    });
  });
});
