/**
 * thread-standing.test.ts — the canonical read (#1066): what the thread says now, read
 * at the moment it is asked and folded once.
 *
 * The call sites' behaviour is pinned in their own test files (each asserts the read
 * precedes the write it decides); this file pins the fold itself — the holder, the open
 * claim, the newest turn event, the machinery's hold, the node's closure and the checks
 * — and the one property the whole change exists for: the reads are made by
 * `readThreadStanding`, in the order it asks for them, and not by whoever called it.
 */
import { describe, expect, test } from "bun:test";
import { readThreadStanding, standingComments, type ThreadStandingReads } from "./thread-standing.ts";
import type { IdentifiedComment, TurnReaders } from "./thread.ts";

/** The readers, stubbed — the same vocabulary `handback.test.ts` and `thread.test.ts` read. */
const readers: TurnReaders = {
  ending: (body) => {
    if (body.startsWith("WAITING")) return "waiting";
    if (body.startsWith("HANDOFF")) return "handed-off";
    if (body.startsWith("RETURNED")) return "returned";
    return "";
  },
  requestedAgent: (body) => {
    if (body.startsWith("/")) return body.slice(1).split(/\s/)[0]!;
    if (body.startsWith("DISPATCH")) return body.split(/\s/)[1] ?? "";
    return "";
  },
  isDispatchMarker: (body) => body.startsWith("DISPATCH"),
  claim: (body) => {
    const m = /^CLAIM (\d+) RUN (\d+)/m.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  answeredAsk: (body) => {
    const m = /ANSWERS (\d+)/.exec(body);
    return m ? Number(m[1]) : undefined;
  },
  supersededAsk: (body) => {
    const m = /SUPERSEDE (\d+)/.exec(body);
    return m ? Number(m[1]) : undefined;
  },
  endingAgent: (body) => /BY (\S+)/.exec(body)?.[1] ?? "",
  wrappedUp: (body) => body.startsWith("WRAPPED"),
  isMachineryHold: (body) => body.startsWith("HOLD"),
};

const entry = (id: number, body: string, over: { human?: boolean; quoted?: boolean } = {}): IdentifiedComment => ({
  id,
  body,
  isHuman: over.human ?? false,
  ...(over.quoted === true ? { quoted: true } : {}),
});

/** Reads over a fixed thread, with the extra reads each case names. */
const reads = (
  thread: readonly IdentifiedComment[] | undefined,
  over: Partial<Pick<ThreadStandingReads, "nodeClosed" | "checks">> = {},
): ThreadStandingReads => ({ thread: () => thread, readers, ...over });

describe("readThreadStanding", () => {
  test("makes every read itself, when it is called", () => {
    // The property #1066 exists for: nothing here is a value the caller read earlier.
    // The entry invokes the readers in the order the judgment asks its rules.
    const order: string[] = [];
    const standing = readThreadStanding({
      readers,
      thread: () => {
        order.push("thread");
        return [entry(1, "/engineer", { human: true })];
      },
      nodeClosed: () => {
        order.push("node");
        return false;
      },
      checks: () => {
        order.push("checks");
        return [{ standing: "passing" }];
      },
    });
    expect(order).toEqual(["thread", "node", "checks"]);
    expect(standing.readable).toBe(true);
  });

  test("reads the holder, the open claim and the newest turn event off the one shaping", () => {
    const standing = readThreadStanding(
      reads([entry(1, "DISPATCH reviewer"), entry(2, "CLAIM 1 RUN 7"), entry(3, "ordinary remark")]),
    );
    expect(standing.readable && standing.holder).toBe("agent");
    expect(standing.readable && standing.openClaim).toEqual({ ask: 1, run: 7 });
    // The newest TURN EVENT, not the newest comment: the remark moves nothing.
    expect(standing.readable && standing.newestTurnEvent).toEqual({ id: 1, event: "asked" });
  });

  test("the machinery holds a request nobody has claimed", () => {
    const standing = readThreadStanding(reads([entry(1, "/engineer", { human: true })]));
    expect(standing.readable && standing.holder).toBe("machine");
    expect(standing.readable && standing.openClaim).toBeUndefined();
  });

  test("a returned ending leaves the thread a person's", () => {
    const standing = readThreadStanding(
      reads([entry(1, "/engineer", { human: true }), entry(2, "CLAIM 1 RUN 7"), entry(3, "RETURNED ANSWERS 1")]),
    );
    expect(standing.readable && standing.holder).toBe("person");
    expect(standing.readable && standing.openClaim).toBeUndefined();
    expect(standing.readable && standing.newestTurnEvent).toEqual({ id: 3, event: "returned" });
  });

  test("the machinery's hold is the newest comment carrying it, and a quotation is not one", () => {
    const standing = readThreadStanding(
      reads([
        entry(1, "/engineer", { human: true }),
        entry(2, "HOLD"),
        // A quotation carries the removed author's words; a tag in it is not the
        // machinery speaking.
        entry(3, "HOLD", { quoted: true }),
      ]),
    );
    expect(standing.readable && standing.machineryHold).toBe(2);
  });

  test("carries the node's closure, read where the caller asks for it", () => {
    const standing = readThreadStanding(reads([entry(1, "RETURNED ANSWERS 0")], { nodeClosed: () => true }));
    expect(standing.nodeClosed).toBe(true);
  });

  test("carries the checks when they are asked for, and undefined when they are not", () => {
    const asked = readThreadStanding(
      reads([entry(1, "RETURNED ANSWERS 0")], { checks: () => [{ standing: "failing" }] }),
    );
    const notAsked = readThreadStanding(reads([entry(1, "RETURNED ANSWERS 0")]));
    expect(asked.checks).toEqual([{ standing: "failing" }]);
    expect(notAsked.checks).toBeUndefined();
  });

  test("a thread that could not be read is unreadable, and the closure travels beside it", () => {
    // A failed thread read is a fact, not an exception — and it does not un-close a node
    // whose closure the caller needs for its own write.
    const standing = readThreadStanding(reads(undefined, { nodeClosed: () => true }));
    expect(standing).toEqual({ readable: false, nodeClosed: true, checks: undefined });
    expect(standingComments(standing)).toEqual([]);
  });

  test("a read that throws is answered the way the judgment treats a failed read", () => {
    const standing = readThreadStanding({
      readers,
      thread: () => undefined,
      nodeClosed: () => {
        throw new Error("the state read failed");
      },
      checks: () => {
        throw new Error("the check read failed");
      },
    });
    expect(standing.readable).toBe(false);
    expect(standing.nodeClosed).toBe(false);
    expect(standing.checks).toBeUndefined();
  });
});
