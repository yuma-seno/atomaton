/**
 * run-record.test.ts — what one run left behind, read as one value (#1161).
 *
 * The point of the type is that a decision takes it instead of taking three file
 * formats, so what is pinned here is the reading: the ending the core recorded, the
 * verdict the loop guard wrote beside it, whether the closing turn called a tool, what
 * the closing message called, and the facts the runner answered itself (the run's id,
 * its exit code, whether the ops log recorded a change).
 *
 * A run that wrote nothing is a case, not an error: no session means no ending and no
 * verdict, and the record still exists so the caller never holds half of one.
 */
import { describe, expect, test } from "bun:test";
import { resolver } from "./addressee.ts";
import { readRunRecord, type RunRecordReads } from "./run-record.ts";

/** The roster a `/name` line is resolved against — one agent, so one call is real. */
const resolveAgent = resolver(() => ["engineer", "reviewer"]);

/** A session as the core leaves it, built and round-tripped because that is how it arrives. */
const sessionWith = (messages: unknown[], runs: unknown[] = []): string =>
  JSON.stringify({ messages, atoma_runs: runs });

const completed = sessionWith([{ role: "assistant", content: "Done: nothing needed changing." }], [
  { ended_because: "completed" },
]);

const reads = (over: Partial<RunRecordReads> = {}): RunRecordReads => ({
  session: completed,
  closingMessage: "Done: nothing needed changing.",
  resolveAgent,
  humans: ["alice"],
  exitCode: "0",
  run: "4242",
  changed: false,
  ...over,
});

describe("readRunRecord", () => {
  test("the ending, the run's identity and its exit code travel as they were read", () => {
    const record = readRunRecord(reads({ exitCode: "1", run: "4242" }));
    expect(record.endedBecause).toBe("completed");
    expect(record.exitCode).toBe("1");
    expect(record.run).toBe("4242");
  });

  test("the LAST record is the run that just finished", () => {
    const session = sessionWith([{ role: "assistant", content: "x" }], [
      { ended_because: "runtime" },
      { ended_because: "stopped" },
    ]);
    expect(readRunRecord(reads({ session })).endedBecause).toBe("stopped");
  });

  test("whether the closing turn called a tool is read off the last assistant message", () => {
    const called = sessionWith([{ role: "assistant", tool_calls: [{ function: { name: "read" } }] }]);
    const said = sessionWith([
      { role: "assistant", tool_calls: [{ function: { name: "read" } }] },
      { role: "assistant", content: "The answer is in the file." },
    ]);
    expect(readRunRecord(reads({ session: called })).lastTurnCalledTools).toBe(true);
    expect(readRunRecord(reads({ session: said })).lastTurnCalledTools).toBe(false);
  });

  test("the loop guard's verdict is carried when the guard is what stopped the run", () => {
    const session = sessionWith([{ role: "assistant", content: "" }], [
      {
        ended_because: "failed",
        loop_abort: { rule: "identical_answers", tool: "read", arguments: "{}", count: 4, call: 5, capped: false },
      },
    ]);
    expect(readRunRecord(reads({ session })).loopAbort).toEqual({
      rule: "identical_answers",
      tool: "read",
      arguments: "{}",
      count: 4,
      capped: false,
      lastError: undefined,
    });
  });

  test("an ordinary ending carries no verdict", () => {
    expect(readRunRecord(reads()).loopAbort).toBeUndefined();
  });

  test("a run that wrote no session still has a record", () => {
    const record = readRunRecord(reads({ session: undefined, closingMessage: "" }));
    expect(record.endedBecause).toBeUndefined();
    expect(record.lastTurnCalledTools).toBe(false);
    expect(record.loopAbort).toBeUndefined();
    expect(record.calls).toEqual({ agents: [], humans: [], unreadable: [] });
  });

  test("a session that is not JSON is a session that says nothing, not a failure", () => {
    const record = readRunRecord(reads({ session: "not json at all" }));
    expect(record.endedBecause).toBeUndefined();
    expect(record.loopAbort).toBeUndefined();
  });

  test("what the closing message called is resolved, not counted from the text", () => {
    const record = readRunRecord(reads({ closingMessage: "Over to you.\n\n/reviewer\n\n@alice and @nobody" }));
    expect(record.calls.agents).toHaveLength(1);
    expect(record.calls.humans, "an @login nobody may call is not a call").toEqual(["alice"]);
  });

  test("a name with no definition calls nobody", () => {
    const record = readRunRecord(reads({ closingMessage: "/nobody-at-all" }));
    expect(record.calls.agents).toEqual([]);
  });

  test("changed is the runner's own answer, passed through", () => {
    expect(readRunRecord(reads({ changed: true })).changed).toBe(true);
    expect(readRunRecord(reads()).changed).toBe(false);
  });
});
