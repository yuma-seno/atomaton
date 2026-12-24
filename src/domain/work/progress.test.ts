import { describe, expect, test } from "bun:test";
import { stopReason, trailingHandoffs, type Handoff } from "./progress.ts";

/** A body is `from>to` for a hand-off, `record` for a record of a run being started. */
const read = (bodies: string[]) =>
  trailingHandoffs(
    bodies.map((body) => ({ body })),
    (body) => {
      const [from, to] = body.split(">");
      return from && to ? { from, to } : undefined;
    },
    (body) => body === "record",
  );

const AB: Handoff = { from: "a", to: "b" };
const BA: Handoff = { from: "b", to: "a" };
const AA: Handoff = { from: "a", to: "a" };

describe("the hand-offs at the end of a thread", () => {
  test("are read newest first, past records, up to anything else", () => {
    expect(read(["a>a", "person", "a>b", "record", "b>a"])).toEqual([BA, AB]);
  });

  test("are none when the newest comment is not one", () => {
    expect(read(["a>b", "person"])).toEqual([]);
  });
});

describe("whether the chain stops", () => {
  test("an agent naming itself twice", () => {
    expect(stopReason([AA]).stop).toBe(false);
    expect(stopReason([AA, AA]).reason).toContain("The last 2 agent runs each handed this node back to the same agent");
  });

  test("two agents naming each other four times", () => {
    expect(stopReason([BA, AB, BA]).stop).toBe(false);
    expect(stopReason([BA, AB, BA, AB]).reason).toContain("`a` and `b` handed this node back and forth 4 times");
  });

  test("not when the same agent is named again instead of answering", () => {
    expect(stopReason([AB, AB, AB, AB]).stop).toBe(false);
  });
});
