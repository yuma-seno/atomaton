import { describe, expect, test } from "bun:test";
import { holdReads } from "../../adapters/github/hold-reads.ts";
import {
  FREEZE_TAG,
  PERSON_ASKED_TAG,
  STOP_FROM_TAG,
  STOP_TAG,
  UNFREEZE_TAG,
} from "../../adapters/github/tags.ts";
import { holdMarks, treeHold } from "./tree-hold.ts";

const stopped = { kind: "stopped" } as const;

describe("treeHold: a stop", () => {
  test("nothing marked holds nothing", () => {
    expect(treeHold([{ number: 3 }, { number: 2 }])).toEqual({ kind: "none" });
  });

  test("holds everything under the node it is on", () => {
    expect(treeHold([{ number: 3 }, { number: 2, stops: [{ at: 10 }] }])).toEqual({ ...stopped, node: 2 });
  });

  test("is lifted by a later person's request on the node, not by an earlier one", () => {
    const node = { number: 3, stops: [{ at: 10 }] };
    expect(treeHold([{ ...node, askedAt: 9 }])).toEqual({ ...stopped, node: 3 });
    expect(treeHold([{ ...node, askedAt: 11 }])).toEqual({ kind: "none" });
  });

  test("is not lifted by a request above where it was typed", () => {
    expect(treeHold([{ number: 2, stops: [{ at: 10 }] }, { number: 1, askedAt: 20 }])).toEqual({ ...stopped, node: 2 });
  });

  test("a request on a child of a stopped parent runs that child only", () => {
    const parent = { number: 1, stops: [{ at: 10 }] };
    const copy = { stops: [{ at: 10, from: 1 }] };
    expect(treeHold([{ number: 3, ...copy, askedAt: 20 }, parent])).toEqual({ kind: "none" });
    // What that child hands to its own children passes, and its sibling stays stopped.
    expect(treeHold([{ number: 4 }, { number: 3, ...copy, askedAt: 20 }, parent])).toEqual({ kind: "none" });
    expect(treeHold([{ number: 2, ...copy }, parent]).kind).toBe("stopped");
  });

  test("a request below where the stop was typed does not lift it for the nodes above the request", () => {
    const chain = [{ number: 3, askedAt: 20 }, { number: 2, stops: [{ at: 10 }] }];
    expect(treeHold(chain.slice(1))).toEqual({ ...stopped, node: 2 });
    expect(treeHold(chain)).toEqual({ kind: "none" });
  });

  test("the request this start answers counts before it is recorded", () => {
    expect(treeHold([{ number: 3 }, { number: 2, stops: [{ at: 10 }] }], 11)).toEqual({ kind: "none" });
  });

  test("a reopen lifts the reopened node's stop and never an ancestor's", () => {
    expect(treeHold([{ number: 3, stops: [{ at: 10 }], reopenedAt: 20 }])).toEqual({ kind: "none" });
    expect(treeHold([{ number: 3, reopenedAt: 20 }, { number: 2, stops: [{ at: 10 }] }])).toEqual({ ...stopped, node: 2 });
  });
});

describe("treeHold: a freeze", () => {
  const frozen = { number: 1, frozenAt: 10 };

  test("holds what is under it, whatever a person asks", () => {
    expect(treeHold([{ number: 2, askedAt: 20 }, frozen], 30)).toEqual({ kind: "frozen", node: 1 });
  });

  test("is lifted by an unfreeze or by a newer stop", () => {
    expect(treeHold([{ ...frozen, unfrozenAt: 11 }])).toEqual({ kind: "none" });
    expect(treeHold([{ ...frozen, stops: [{ at: 11 }] }])).toEqual({ ...stopped, node: 1 });
  });
});

describe("holdMarks", () => {
  const comment = (id: number, body: string, minute: number) => ({ id, body, createdAt: `2026-01-01T00:0${minute}:00Z` });
  const at = (minute: number) => Date.parse(`2026-01-01T00:0${minute}:00Z`);

  test("reads the stops, the person's request and the freeze from a thread", () => {
    const read = holdMarks(
      [
        comment(1, STOP_TAG.write("requested"), 1),
        comment(2, `${STOP_TAG.write("requested")}\n${STOP_FROM_TAG.write(7)}`, 2),
        comment(3, PERSON_ASKED_TAG.write(at(3)), 4),
        comment(4, FREEZE_TAG.write("requested"), 5),
        comment(5, UNFREEZE_TAG.write("requested"), 6),
      ],
      holdReads,
    );
    expect(read).toEqual({
      stopId: 2,
      marks: { stops: [{ at: at(1) }, { at: at(2), from: 7 }], askedAt: at(3), frozenAt: at(5), unfrozenAt: at(6) },
    });
  });
});
