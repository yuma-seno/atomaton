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
import {
  ownHold,
  readThreadStanding,
  standingComments,
  withFactsBeside,
  type ReadableStanding,
  type ThreadStandingReads,
} from "./thread-standing.ts";
import type { IdentifiedComment, TurnReaders } from "./thread.ts";
import { requestReaderOf } from "./test-request-reader.ts";

/** The readers, stubbed — the same vocabulary `handback.test.ts` and `thread.test.ts` read. */
const readersStubs: Omit<TurnReaders, "request" | "now"> = {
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
  machineryHold: (body) => {
    const m = /^HOLD ask=(\d+) run=(\d+)/.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  dispatches: () => undefined,
};
const readers: TurnReaders = { ...readersStubs, request: requestReaderOf(readersStubs), now: Date.now };

const entry = (id: number, body: string, over: { human?: boolean; quoted?: boolean } = {}): IdentifiedComment => ({
  id,
  body,
  isHuman: over.human ?? false,
  ...(over.quoted === true ? { quoted: true } : {}),
});

/** Reads over a fixed thread, with the extra reads each case names. */
const reads = (
  thread: readonly IdentifiedComment[] | undefined,
  over: Partial<
    Pick<ThreadStandingReads, "nodeClosed" | "checks" | "runLiveness" | "sessions" | "mergeSignals" | "siblings">
  > = {},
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
        return [entry(1, "/engineer", { human: true }), entry(2, "CLAIM 1 RUN 7")];
      },
      nodeClosed: () => {
        order.push("node");
        return false;
      },
      checks: () => {
        order.push("checks");
        return [{ name: "atomaton-check", standing: "passing" }];
      },
      runLiveness: (facts) => {
        order.push("run");
        // The read beside the thread is asked over the thread as it was just read, so the
        // run it answers about is the claim this standing leaves open — not a second read
        // of the thread by whoever wired it.
        expect(facts.openClaim).toEqual({ ask: 1, run: 7 });
        return { source: "run-infrastructure", node: { read: true, live: false } };
      },
      sessions: () => {
        order.push("sessions");
        return { source: "session-store", read: true, refs: [] };
      },
      mergeSignals: () => {
        order.push("merge");
        return { source: "merge-signals", read: false, why: "not a pull request" };
      },
      siblings: () => {
        order.push("siblings");
        return { source: "issue-tree", read: true, children: [], pullRequests: [] };
      },
    });
    expect(order).toEqual(["thread", "node", "checks", "run", "sessions", "merge", "siblings"]);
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
      reads([entry(1, "RETURNED ANSWERS 0")], { checks: () => [{ name: "atomaton-check", standing: "failing" }] }),
    );
    const notAsked = readThreadStanding(reads([entry(1, "RETURNED ANSWERS 0")]));
    expect(asked.checks).toEqual([{ name: "atomaton-check", standing: "failing" }]);
    expect(notAsked.checks).toBeUndefined();
  });

  test("the newest word is the newest comment that is not a quotation, as it was written", () => {
    const standing = readThreadStanding(
      reads([
        entry(1, "/engineer", { human: true }),
        entry(2, "HOLD"),
        // A quotation carries the removed author's words; the thread's newest word is
        // what somebody wrote here, not what they copied.
        entry(3, "quoted HOLD", { quoted: true }),
      ]),
    );
    expect(standing.readable && standing.newestWord).toEqual({ id: 2, body: "HOLD", isHuman: false });
    const human = readThreadStanding(reads([entry(1, "keep going", { human: true })]));
    expect(human.readable && human.newestWord).toEqual({ id: 1, body: "keep going", isHuman: true });
  });

  test("carries the facts beside the thread when they are asked for, and leaves them out when they are not", () => {
    const thread = [entry(1, "DISPATCH engineer"), entry(2, "CLAIM 1 RUN 7")];
    const liveness = {
      source: "run-infrastructure" as const,
      claim: { read: true as const, finished: true },
      node: { read: true as const, live: false },
    };
    const asked = readThreadStanding(
      reads(thread, {
        runLiveness: () => liveness,
        sessions: () => ({ source: "session-store", read: true, refs: ["sessions/issue-1/engineer.json"] }),
        mergeSignals: () => ({
          source: "merge-signals",
          read: true,
          signals: {
            verdict: "clear",
            isOpen: true,
            isDraft: false,
            authoredByAgent: true,
            checks: [{ name: "atomaton-check", standing: "passing" }],
            activeRuns: [],
            headStarted: true,
            headSha: "abc123",
            validationInFlight: false,
            requiredChecks: ["atomaton-check"],
            requiredChecksEnforceable: true,
            labels: ["atomaton/sub-issue"],
          },
        }),
        siblings: () => ({
          source: "issue-tree",
          read: true,
          children: [{ number: 8, state: "done" }],
          pullRequests: [{ number: 9, state: "open" }],
        }),
      }),
    );
    const notAsked = readThreadStanding(reads(thread));
    expect(asked.readable && asked.runLiveness).toEqual(liveness);
    expect(asked.readable && asked.sessions).toEqual({
      source: "session-store",
      read: true,
      refs: ["sessions/issue-1/engineer.json"],
    });
    expect(asked.readable && asked.mergeSignals?.read && asked.mergeSignals.signals.verdict).toBe("clear");
    expect(asked.readable && asked.siblings).toEqual({
      source: "issue-tree",
      read: true,
      children: [{ number: 8, state: "done" }],
      pullRequests: [{ number: 9, state: "open" }],
    });
    // Not asked is not the same as read and empty: a path that did not ask pays no read.
    expect(notAsked.readable && notAsked.runLiveness).toBeUndefined();
    expect(notAsked.readable && notAsked.sessions).toBeUndefined();
    expect(notAsked.readable && notAsked.mergeSignals).toBeUndefined();
    expect(notAsked.readable && notAsked.siblings).toBeUndefined();
  });

  test("a fact beside the thread that could not be read is carried as unreadable, not as a missing field", () => {
    // The direction each failure takes: a run nobody could ask about is not a run that has
    // stopped, a ledger nobody could list is not an empty one, and a report nobody could
    // look for is not a missing report — so each arrives as its own `read: false` and the
    // judgment stands down on it.
    const standing = readThreadStanding(
      reads([entry(1, "DISPATCH engineer")], {
        runLiveness: () => {
          throw new Error("the run read failed");
        },
        sessions: () => {
          throw new Error("the ledger read failed");
        },
        mergeSignals: () => {
          throw new Error("the pull request read failed");
        },
        siblings: () => {
          throw new Error("the child read failed");
        },
      }),
    );
    expect(standing.readable && standing.runLiveness).toEqual({
      source: "run-infrastructure",
      claim: { read: false, why: "the run read failed" },
      node: { read: false, why: "the run read failed" },
    });
    expect(standing.readable && standing.sessions).toEqual({
      source: "session-store",
      read: false,
      why: "the ledger read failed",
    });
    expect(standing.readable && standing.mergeSignals).toEqual({
      source: "merge-signals",
      read: false,
      why: "the pull request read failed",
    });
    expect(standing.readable && standing.siblings).toEqual({
      source: "issue-tree",
      read: false,
      why: "the child read failed",
    });
  });

  test("the facts beside the thread are not read over a thread nobody could read", () => {
    // Every one of them is a question about something the thread names, and a judgment
    // whose thread was unreadable has stood down before it reaches them: the reads would
    // cost four calls whose answers nothing may act on.
    let asked = 0;
    const standing = readThreadStanding({
      readers,
      thread: () => undefined,
      runLiveness: () => {
        asked += 1;
        return { source: "run-infrastructure", node: { read: true, live: false } };
      },
      siblings: () => {
        asked += 1;
        return { source: "issue-tree", read: true, children: [], pullRequests: [] };
      },
    });
    expect(asked).toBe(0);
    expect(standing).toEqual({ readable: false, nodeClosed: false, checks: undefined });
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

describe("ownHold", () => {
  test("the hold this run armed under its own ask is its own", () => {
    const standing = readThreadStanding(
      reads([entry(1, "DISPATCH reviewer"), entry(2, "CLAIM 1 RUN 7"), entry(3, "HOLD")]),
    );
    expect(ownHold(standing, 1, 7)).toBe(3);
  });

  test("a hold a resumed run armed is the newest on the thread and still not this run's", () => {
    // #1046: the newest hold is a word this caller did not write. Anchoring on it would
    // make the resumed run's word read as the park's own.
    const standing = readThreadStanding(
      reads([
        entry(1, "DISPATCH reviewer"),
        entry(2, "CLAIM 1 RUN 7"),
        entry(3, "HOLD"),
        entry(4, "DISPATCH engineer"),
        entry(5, "CLAIM 4 RUN 9"),
        entry(6, "HOLD"),
      ]),
    );
    expect(standing.readable && standing.machineryHold).toBe(6);
    expect(ownHold(standing, 1, 7)).toBeUndefined();
  });

  test("a claim by another run between the ask and the hold makes the hold not this run's", () => {
    const standing = readThreadStanding(
      reads([entry(1, "DISPATCH reviewer"), entry(2, "CLAIM 1 RUN 7"), entry(3, "CLAIM 4 RUN 9"), entry(4, "HOLD")]),
    );
    expect(ownHold(standing, 1, 7)).toBeUndefined();
  });

  test("an unreadable thread names no hold, and neither does a thread without one", () => {
    const unreadable = readThreadStanding({ readers, thread: () => undefined });
    const plain = readThreadStanding(reads([entry(1, "DISPATCH reviewer"), entry(2, "CLAIM 1 RUN 7")]));
    expect(ownHold(unreadable, 1, 7)).toBeUndefined();
    expect(ownHold(plain, 1, 7)).toBeUndefined();
  });
});

describe("the stop a person asked for (#1232)", () => {
  /**
   * `STOP_TAG.hasProse`, as the fold sees it: the machinery's tag above the fence counts,
   * and the same text inside a fence — the removed comment's preserved copy — does not.
   */
  const holdReads = {
    stop: (body: string) => ((body.split("```")[0] ?? "").includes("atomaton:stop=requested") ? {} : undefined),
    askedByPerson: (body: string) => (body.startsWith("ASKED ") ? Date.parse(body.slice(6)) : undefined),
    freeze: () => false,
    unfreeze: () => false,
  };

  /** The receipt `request-stop.ts` posts for a bare `!stop`. */
  const receipt = ["<!-- atomaton:stop=requested -->", "Atomaton: the stop was received."].join("\n");

  /**
   * The receipt for a `!stop` that carried another command (#297): the machinery's tag and
   * the removed comment's preserved copy in ONE body, which is why the shaping reads the
   * whole comment as a quotation while the stop on it is the machinery's own.
   */
  const quotedReceipt = [
    "<!-- atomaton:stop=requested -->",
    "<!-- atomaton:quotes=77 -->",
    "Atomaton: the stop was received; nothing after it was acted on.",
    "",
    "<details><summary>Your comment, as you wrote it</summary>",
    "",
    "```",
    "/stop",
    "/reviewer",
    "```",
    "",
    "</details>",
  ].join("\n");

  /** Reads over a fixed thread with the stop reader supplied, as the machinery's entry does. */
  const stoppingRead = (thread: readonly IdentifiedComment[] | undefined) =>
    readThreadStanding({ thread: () => thread, readers, hold: { reads: holdReads, number: 3, above: () => [] } });

  /** A run's claim, then a stop that landed after it: the window #1175 measured. */
  const stoppedRun = [entry(1, "DISPATCH engineer"), entry(2, "CLAIM 1 RUN 7"), entry(3, receipt)];

  test("a stop with nothing after it stands, and the claim it was aimed at still keeps the ball", () => {
    // The two facts together are the whole window: the stop is the thread's newest word,
    // and the turn it was aimed at still reads as an agent's because no ending answered it.
    const standing = stoppingRead(stoppedRun);
    expect(standing.readable && standing.standingStop).toEqual({ id: 3 });
    expect(standing.readable && standing.holder).toBe("agent");
    expect(standing.readable && standing.openClaim).toEqual({ ask: 1, run: 7 });
  });

  test("the receipt that also preserves a removed command is read from its prose, quotation and all", () => {
    // #297's body: the shaping calls it a quotation, and the person's stop is still on it.
    const standing = stoppingRead([entry(1, "DISPATCH engineer"), entry(2, "CLAIM 1 RUN 7"), entry(3, quotedReceipt, { quoted: true })]);
    expect(standing.readable && standing.standingStop).toEqual({ id: 3 });
  });

  test("a tag that is only a sample inside a fence is not the machinery asking", () => {
    const fenced = ["Atomaton: the format, for reference.", "```", "<!-- atomaton:stop=requested -->", "```"].join("\n");
    const standing = stoppingRead([entry(1, "DISPATCH engineer"), entry(2, "CLAIM 1 RUN 7"), entry(3, fenced)]);
    expect(standing.readable && standing.standingStop).toBeUndefined();
  });

  test("an ending after it does not lift it", () => {
    const standing = stoppingRead([...stoppedRun, entry(4, "RETURNED ANSWERS 1")]);
    expect(standing.readable && standing.standingStop).toEqual({ id: 3 });
  });

  test("a claim written after it does not lift it", () => {
    const standing = stoppingRead([entry(1, receipt), entry(2, "DISPATCH engineer"), entry(3, "CLAIM 2 RUN 9")]);
    expect(standing.readable && standing.standingStop).toEqual({ id: 1 });
  });

  test("a caller that supplies no stop reader reads no stop", () => {
    const standing = readThreadStanding({ thread: () => stoppedRun, readers });
    expect(standing.readable && standing.standingStop).toBeUndefined();
  });
});

describe("withFactsBeside", () => {
  const claimed = (): ReadableStanding => {
    const standing = readThreadStanding(reads([entry(1, "/engineer", { human: true }), entry(2, "CLAIM 1 RUN 7")]));
    if (!standing.readable) throw new Error("the fixture thread is readable");
    return standing;
  };

  test("reads only the facts asked for, over the fold already made", () => {
    // The point of it: the thread the caller judged on is not read again, and the run's
    // life is asked over that same fold — the claim the caller saw is the one asked about.
    const standing = claimed();
    let claimAsked: unknown;
    const liveness = { source: "run-infrastructure", node: { read: true, live: false } } as const;
    const extended = withFactsBeside(standing, {
      runLiveness: (facts) => {
        claimAsked = facts.openClaim;
        return liveness;
      },
    });
    expect(claimAsked).toEqual(standing.openClaim);
    expect(extended.runLiveness).toEqual(liveness);
    // Not asked, so not read: the standing's own answer (here, none) stays.
    expect(extended.siblings).toBeUndefined();
    expect(extended.comments).toBe(standing.comments);
    expect(extended.holder).toBe(standing.holder);
  });

  test("a fact that could not be read is carried as unreadable, as the canonical read carries it", () => {
    const extended = withFactsBeside(claimed(), {
      runLiveness: () => {
        throw new Error("the run read failed");
      },
      siblings: () => {
        throw new Error("the child read failed");
      },
    });
    expect(extended.runLiveness).toEqual({
      source: "run-infrastructure",
      claim: { read: false, why: "the run read failed" },
      node: { read: false, why: "the run read failed" },
    });
    expect(extended.siblings).toEqual({ source: "issue-tree", read: false, why: "the child read failed" });
  });
});
