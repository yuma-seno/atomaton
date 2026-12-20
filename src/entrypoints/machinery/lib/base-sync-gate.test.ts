import { describe, expect, test } from "bun:test";
import type { AncestorSync } from "../../../adapters/github/ancestor-sync.ts";
import { readBaseSyncHolds, writeBaseSyncHold } from "../../../adapters/github/base-sync-hold.ts";
import { DISPATCH_TAG, ENDED_TAG, TOOK_TAG } from "../../../adapters/github/tags.ts";
import { shapedThread } from "../../../domain/work/thread.ts";
import { readers } from "../../../adapters/github/thread.ts";
import { turnCommentBody } from "../../../adapters/github/turn-comment.ts";
import type { ThreadStanding } from "../../../domain/work/thread-standing.ts";
import { gateRun, inFlightFrom, type GateEffects, type GateRun } from "./base-sync-gate.ts";

const RUN: GateRun = { issue: 30, agent: "engineer", dispatchedBy: "atomaton", ask: 501, runId: 9001 };

interface Trace {
  comments: { issue: number; body: string }[];
  requests: { ancestor: number; child: number }[];
  validated: string[][];
  /** The order the gate touched things in, to show merges come before anything else. */
  calls: string[];
}

function fake(options: {
  sync: AncestorSync;
  thread?: readonly string[] | undefined;
  inFlight?: boolean | undefined;
  postFails?: boolean;
}): { fx: GateEffects; trace: Trace } {
  const trace: Trace = { comments: [], requests: [], validated: [], calls: [] };
  const fx: GateEffects = {
    sync: () => {
      trace.calls.push("sync");
      return options.sync;
    },
    threadOf: () => ("thread" in options ? options.thread : []),
    comment: (issue, body) => {
      trace.calls.push("comment");
      if (options.postFails) return false;
      trace.comments.push({ issue, body });
      return true;
    },
    inFlight: () => options.inFlight ?? false,
    requestResolution: (ancestor, child) => {
      trace.calls.push("request");
      trace.requests.push({ ancestor, child });
    },
    validateOpenPullRequests: (branches) => trace.validated.push([...branches]),
    mentionFor: () => "@owner",
    log: () => {},
  };
  return { fx, trace };
}

describe("the hold record", () => {
  test("is written and read back in the form the wake step is told to expect", () => {
    const line = writeBaseSyncHold({ on: 12, agent: "engineer", by: "atomaton" });
    expect(line).toBe("<!-- atomaton:base-sync-hold on=#12 agent=engineer by=atomaton -->");
    expect(readBaseSyncHolds(`text\n${line}\nmore`)).toEqual([{ on: 12, agent: "engineer", by: "atomaton", pr: 0 }]);
  });

  test("a dispatcher-less hold has an empty `by`, and round-trips", () => {
    const line = writeBaseSyncHold({ on: 12, agent: "engineer", by: "" });
    expect(line).toBe("<!-- atomaton:base-sync-hold on=#12 agent=engineer by= -->");
    expect(readBaseSyncHolds(line)).toEqual([{ on: 12, agent: "engineer", by: "", pr: 0 }]);
  });

  test("a pull request run's hold names the pull request, and round-trips", () => {
    const line = writeBaseSyncHold({ on: 12, agent: "engineer", by: "", pr: 77 });
    expect(line).toBe("<!-- atomaton:base-sync-hold on=#12 agent=engineer by= pr=77 -->");
    expect(readBaseSyncHolds(line)).toEqual([{ on: 12, agent: "engineer", by: "", pr: 77 }]);
  });

  test("a hold quoted in a code fence is not a hold", () => {
    const line = writeBaseSyncHold({ on: 12, agent: "engineer", by: "" });
    expect(readBaseSyncHolds("```\n" + line + "\n```")).toEqual([]);
  });
});

describe("gateRun", () => {
  test("a clean sync holds nothing and asks nobody", () => {
    const { fx, trace } = fake({ sync: { kind: "synced", advanced: [] } });
    expect(gateRun(fx, RUN)).toEqual({ held: false });
    expect(trace.calls).toEqual(["sync"]);
  });

  test("branches the sync moved have their open pull requests validated", () => {
    const { fx, trace } = fake({ sync: { kind: "synced", advanced: ["atomaton/issue-20"] } });
    expect(gateRun(fx, RUN)).toEqual({ held: false });
    expect(trace.validated).toEqual([["atomaton/issue-20"]]);
  });

  test("an answer nobody could read starts the run, as before", () => {
    const { fx, trace } = fake({ sync: { kind: "unknown", why: "no parent" } });
    expect(gateRun(fx, RUN)).toEqual({ held: false });
    expect(trace.comments).toEqual([]);
  });

  test("a pull request run records its pull request on the delivered issue's thread", () => {
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 } });
    expect(gateRun(fx, { ...RUN, pr: 77 })).toEqual({ held: true });
    expect(trace.comments[0]!.issue).toBe(30);
    expect(readBaseSyncHolds(trace.comments[0]!.body)).toEqual([{ on: 20, agent: "engineer", by: "atomaton", pr: 77 }]);
  });

  test("a first conflict posts the hold on the child, asks the ancestor once, and holds", () => {
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 } });
    expect(gateRun(fx, RUN)).toEqual({ held: true });

    expect(trace.requests).toEqual([{ ancestor: 20, child: 30 }]);
    expect(trace.comments).toHaveLength(1);
    const [posted] = trace.comments;
    expect(posted!.issue).toBe(30);
    expect(readBaseSyncHolds(posted!.body)).toEqual([{ on: 20, agent: "engineer", by: "atomaton", pr: 0 }]);
    // A `waiting` ending that answers this run's ask, so the thread says the turn is
    // parked rather than unclaimed or failed.
    expect(ENDED_TAG.readProse(posted!.body)).toEqual({ verb: "waiting", answers: 501, run: 9001 });
  });

  test("a request already on its way on the ancestor is not asked again", () => {
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, inFlight: true });
    expect(gateRun(fx, RUN)).toEqual({ held: true });
    expect(trace.requests).toEqual([]);
    expect(readBaseSyncHolds(trace.comments[0]!.body)).toHaveLength(1);
  });

  test("a hold record that could not be posted lets the run start rather than losing it", () => {
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, postFails: true });
    expect(gateRun(fx, RUN)).toEqual({ held: false });
    expect(trace.requests).toEqual([]);
  });

  test("a second conflict while the first request is unfinished holds again and asks nobody", () => {
    const prior = writeBaseSyncHold({ on: 20, agent: "engineer", by: "" });
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, thread: [prior], inFlight: true });
    expect(gateRun(fx, RUN)).toEqual({ held: true });
    expect(trace.requests).toEqual([]);
    expect(trace.comments).toHaveLength(1);
    // No second record: the wake step reads one hold per conflict.
    expect(readBaseSyncHolds(trace.comments[0]!.body)).toEqual([]);
    expect(ENDED_TAG.readProse(trace.comments[0]!.body)?.verb).toBe("waiting");
  });

  test("a conflict that outlives the finished request mentions a person and requests nothing", () => {
    const prior = writeBaseSyncHold({ on: 20, agent: "engineer", by: "" });
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, thread: [prior], inFlight: false });
    expect(gateRun(fx, RUN)).toEqual({ held: true });

    expect(trace.requests).toEqual([]);
    const onAncestor = trace.comments.find((c) => c.issue === 20);
    expect(onAncestor?.body).toContain("@owner");
    // The turn goes back to a person on the child, so its labels say so.
    const onChild = trace.comments.find((c) => c.issue === 30);
    expect(ENDED_TAG.readProse(onChild!.body)?.verb).toBe("done");
  });

  test("a hold on another ancestor does not count as an earlier request at this one", () => {
    const other = writeBaseSyncHold({ on: 10, agent: "engineer", by: "" });
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, thread: [other] });
    expect(gateRun(fx, RUN)).toEqual({ held: true });
    expect(trace.requests).toEqual([{ ancestor: 20, child: 30 }]);
  });

  test("an unreadable thread starts the run: a hold nothing records would never wake", () => {
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, thread: undefined });
    expect(gateRun(fx, RUN)).toEqual({ held: false });
    expect(trace.requests).toEqual([]);
  });
});

describe("what a held run leaves on the thread", () => {
  const MARKER = "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting on this issue.";

  /** The holder of the child's thread after the gate wrote its comments under `prior`. */
  function holderAfter(prior: readonly string[]): string {
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 }, thread: prior, inFlight: false });
    gateRun(fx, { ...RUN, ask: 1 });
    const entries = [MARKER, ...trace.comments.map((c) => c.body)].map((body, index) => ({ id: index + 1, body, quoted: false }));
    return shapedThread(entries as never, readers).holder;
  }

  test("a first hold keeps the machinery's turn, so the guard label stays on", () => {
    expect(holderAfter([])).toBe("machine");
  });

  test("a conflict that outlived its resolution request gives the turn to a person", () => {
    expect(holderAfter([writeBaseSyncHold({ on: 20, agent: "engineer", by: "" })])).toBe("person");
  });
});

describe("inFlightFrom", () => {
  const standing = (facts: object) => ({ readable: true, comments: [], readers, ...facts }) as unknown as ThreadStanding;

  test("a machine turn that is only the wait for a validation verdict is not work in flight", () => {
    const waiting = standing({ holder: "machine", newestTurnEvent: { id: 7, event: "asked" }, machineryHold: 7 });
    expect(inFlightFrom(waiting)).toBe(false);
  });

  /** The comments of a node parked on a child, whose newest turn event is the child's start. */
  const parkedThread = (...after: string[]) => {
    const bodies = [
      DISPATCH_TAG.write("atomaton"),
      TOOK_TAG.write({ ask: 1, run: 2 }),
      turnCommentBody({ ended: "waiting", audience: "person", agent: "atomaton", answers: 1, run: 2, body: "parked" }),
      DISPATCH_TAG.write("engineer"),
      ...after,
    ];
    const comments = bodies.map((body, index) => ({ id: index + 1, body, quoted: false }));
    const shaped = shapedThread(comments as never, readers);
    return standing({
      holder: "machine",
      comments: shaped.comments,
      readers,
      newestTurnEvent: { id: 4, event: "asked" },
      machineryHold: 3,
    });
  };

  test("an ancestor parked on its sub-issues is not work in flight, though a child's start is its newest event", () => {
    expect(inFlightFrom(parkedThread())).toBe(false);
  });

  test("an ancestor parked on its sub-issues is asked to resolve the conflict", () => {
    const parked = parkedThread();
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 } });
    fx.inFlight = () => inFlightFrom(parked);
    expect(gateRun(fx, RUN)).toEqual({ held: true });
    expect(trace.requests).toEqual([{ ancestor: 20, child: 30 }]);
  });

  test("a parent that took its park back up with a claim is work in flight", () => {
    expect(inFlightFrom(parkedThread(TOOK_TAG.write({ ask: 4, run: 5 })))).toBe(true);
  });

  test("an unclaimed request after that hold is work in flight", () => {
    const requested = standing({ holder: "machine", newestTurnEvent: { id: 9, event: "asked" }, machineryHold: 7 });
    expect(inFlightFrom(requested)).toBe(true);
  });

  test("a claim counts while its run is alive and not after", () => {
    const claimed = (finished: boolean) =>
      standing({ holder: "agent", runLiveness: { claim: { read: true, finished } } });
    expect(inFlightFrom(claimed(false))).toBe(true);
    expect(inFlightFrom(claimed(true))).toBe(false);
  });

  test("an ancestor holding only the validation wait is asked to resolve the conflict", () => {
    const waiting = standing({ holder: "machine", newestTurnEvent: { id: 7, event: "asked" }, machineryHold: 7 });
    const { fx, trace } = fake({ sync: { kind: "held", at: 20 } });
    fx.inFlight = () => inFlightFrom(waiting);
    expect(gateRun(fx, RUN)).toEqual({ held: true });
    expect(trace.requests).toEqual([{ ancestor: 20, child: 30 }]);
  });
});
