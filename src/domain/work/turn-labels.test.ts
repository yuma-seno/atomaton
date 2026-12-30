/**
 * turn-labels.test.ts — the labels a node should wear (#1122 group 3).
 *
 * The case this file exists for is the one production produced: `palm` #4 ended
 * `ended=done`, the ending closed the ask, and the turn was a person's — while
 * `atomaton/in-progress` stayed on the node for ten hours, because the step that should
 * have moved it fired on a pair of step outputs that did not both arrive. The labels are
 * read from the thread the ending was written to, so they do not depend on what a step
 * published about itself.
 */
import { describe, expect, test } from "bun:test";
import type { Request } from "./request.ts";
import { claimOpenLabels, labelPhase, projectTurnLabels } from "./turn-labels.ts";
import type { Due, Standing, Turn } from "./node-standing.ts";
import { PATROL_ATTEMPT_LIMIT, type RestartFacts } from "./patrol-restart.ts";
import { readThreadStanding, type ThreadStanding } from "./thread-standing.ts";
import type { IdentifiedComment, TurnReaders } from "./thread.ts";
import { requestReaderOf } from "./test-request-reader.ts";

/** The readers, stubbed to the vocabulary `thread-standing.test.ts` reads. */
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

const entry = (id: number, body: string, over: { human?: boolean } = {}): IdentifiedComment => ({
  id,
  body,
  isHuman: over.human ?? false,
});

/** The person's ask, the run that took it, and the ending that answers it — in order. */
const ask = entry(55, "/engineer", { human: true });
const claim = entry(902, "CLAIM 55 RUN 4359");
const done = entry(900, "RETURNED ANSWERS 55 RUN 4359");

/** The request the thread holds, as `requestOf` would fold it. */
const waitingOn = (to: Request["to"], state: Request["state"] = "waiting"): Request => ({
  to,
  when: { kind: "none" },
  state,
  ask: 900,
});

type Child = { state: "open" | "done" };
const open: Child = { state: "open" };
const closed: Child = { state: "done" };

/** A standing over a fixed thread, with the run's liveness read or left out. */
const standing = (
  thread: readonly IdentifiedComment[] | undefined,
  over: { openClaimRun?: number; finished?: boolean; liveness?: "asked" | "not-asked"; nodeClosed?: boolean; request?: Request; children?: readonly Child[]; pullRequests?: readonly Child[]; awaited?: readonly number[] } = {},
): ThreadStanding =>
  readThreadStanding({
    readers,
    thread: () => thread,
    ...(over.nodeClosed === true ? { nodeClosed: () => true } : {}),
    request: () => over.request,
    ...(over.children === undefined && over.pullRequests === undefined && over.awaited === undefined
      ? {}
      : {
          siblings: () => ({
            source: "issue-tree" as const,
            read: true as const,
            children: (over.children ?? []).map((c, i) => ({ number: 100 + i, ...c })),
            pullRequests: (over.pullRequests ?? []).map((c, i) => ({ number: 200 + i, ...c })),
            ...(over.awaited === undefined ? {} : { awaited: over.awaited }),
          }),
        }),
    ...(over.liveness === "not-asked"
      ? {}
      : {
          runLiveness: (facts) => ({
            source: "run-infrastructure" as const,
            ...(facts.openClaim === undefined
              ? {}
              : { claim: { read: true as const, finished: over.finished ?? false } }),
            node: { read: true as const, live: false },
          }),
        }),
  });

describe("projectTurnLabels", () => {
  /**
   * The production shape: `ended=done` answered the ask, so nothing holds the turn and
   * the node's labels must say so. Before the projection this depended on two step
   * outputs, and a run whose step published neither left `in-progress` behind.
   */
  test("a turn that ended with the ask answered is a person's, whatever a step said", () => {
    const move = claimOpenLabels(standing([ask, claim, done]));
    expect(move).toMatchObject({ write: true, phase: "with-person" });
  });

  test("a claim whose run is still running is work in flight", () => {
    const move = claimOpenLabels(standing([ask, claim]));
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  /**
   * The residue a watch heals: the run is gone and its claim is still the thread's
   * newest word. The thread cannot say that — it is the run infrastructure's fact, the
   * boundary #1122 drew — so the projection reads it and answers "a person's" itself
   * rather than leaving the guard on a node nothing is working.
   */
  test("a claim whose run has finished is a person's turn again", () => {
    const move = claimOpenLabels(standing([ask, claim], { finished: true }));
    expect(move).toMatchObject({ write: true, phase: "with-person" });
  });

  test("a claim whose run nobody could read decides nothing", () => {
    const move = claimOpenLabels(readThreadStanding({
        readers,
        thread: () => [ask, claim],
        runLiveness: () => ({
          source: "run-infrastructure",
          claim: { read: false, why: "the run read failed" },
          node: { read: false, why: "the run list could not be read" },
        }),
      }));
    expect(move.write).toBe(false);
  });

  test("a standing that carries no run's liveness decides nothing about a claim", () => {
    const move = claimOpenLabels(standing([ask, claim], { liveness: "not-asked" }));
    expect(move.write).toBe(false);
  });

  /** A hand-off ending leaves the ball with the machinery — a run is on its way — so a
   * chain that continues keeps the guard without any step naming the ending. */
  test("a hand-off ending is work in flight, not a hand-back", () => {
    const move = claimOpenLabels(standing([ask, claim, entry(901, "HANDOFF")]));
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  test("a park keeps the turn: the waiting ending leaves the claim open", () => {
    const move = claimOpenLabels(standing([ask, claim, entry(901, "WAITING ANSWERS 55 RUN 4359")]));
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  test("an ask nobody has claimed is a run on its way (#965)", () => {
    const move = claimOpenLabels(standing([ask, entry(901, "DISPATCH engineer")]));
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  test("a closed node is closed, not untouched", () => {
    expect(claimOpenLabels(standing([], { nodeClosed: true }))).toMatchObject({ phase: "closed" });
  });

  test("a closed node wears neither label, whatever the thread says", () => {
    const move = claimOpenLabels(standing([ask, claim, done], { nodeClosed: true }));
    expect(move).toMatchObject({ write: true, phase: "closed" });
  });

  test("a thread nobody could read is not an answer, so nothing moves", () => {
    const move = claimOpenLabels(standing(undefined));
    expect(move.write).toBe(false);
  });

  /**
   * The three acts that bring their own side. Each is the caller's identity, not a read:
   * a run's claim and an expiry's notice are written immediately before the move, and
   * the thread a read would see may not carry them yet.
   */
  test("taking: the run took the turn, even before its claim is readable", () => {
    expect(projectTurnLabels(standing(undefined), "taking")).toMatchObject({ write: true, phase: "running" });
  });

  test("giving-back: the caller is handing the turn to a person", () => {
    expect(projectTurnLabels(standing([ask, claim]), "giving-back")).toMatchObject({
      write: true,
      phase: "with-person",
    });
  });

  describe("labelPhase: the labels copy standNode's answer", () => {
    const thread = standing([ask, claim]) as Extract<ThreadStanding, { readonly readable: true }>;
    const settled = (turn: Turn, due: Due = { kind: "nothing" }): Standing => ({ kind: "settled", turn, due });
    const phaseOf = (turn: Turn, over: Partial<Parameters<typeof labelPhase>[0]> = {}) =>
      labelPhase({ open: true, standing: settled(turn), thread, escalated: false, ...over });
    const run: Turn = { holder: "machine", on: "run" };
    const start: Turn = { holder: "machine", on: "start" };
    const child: Turn = { holder: "child", open: [2] };
    const person: Turn = { holder: "person" };
    const quiet: RestartFacts = {
      nodeClosed: false,
      stopRequested: false,
      endedStopped: false,
      handedBackSince: false,
      humanSpokeSince: false,
      runOutcome: undefined,
      attempts: 0,
      askAgeMs: 0,
    };

    test("the machinery's and a child's turn are running, a person's is with-person", () => {
      for (const turn of [run, start, child]) expect(phaseOf(turn)).toMatchObject({ write: true, phase: "running" });
      expect(phaseOf(person)).toMatchObject({ write: true, phase: "with-person" });
    });

    test("a closed node wears neither, and a node nothing started on is untouched", () => {
      expect(phaseOf(run, { open: false })).toMatchObject({ phase: "closed" });
      const empty = standing([]) as typeof thread;
      expect(phaseOf(person, { thread: empty })).toMatchObject({ phase: "untouched" });
    });

    test("a turn that could not be read moves nothing", () => {
      expect(phaseOf(person, { standing: { kind: "unreadable", why: "x" } }).write).toBe(false);
    });

    test("a stopped request the patrol will restart is waiting-for-retry", () => {
      expect(phaseOf(person, { retry: () => quiet })).toMatchObject({ phase: "waiting-for-retry" });
    });

    test("a stopped request the patrol leaves is a person's", () => {
      for (const facts of [
        { ...quiet, attempts: PATROL_ATTEMPT_LIMIT },
        { ...quiet, runOutcome: { kind: "startup-failure" as const, url: "u" } },
        { ...quiet, stopRequested: true },
      ]) {
        expect(phaseOf(person, { retry: () => facts })).toMatchObject({ phase: "with-person" });
      }
    });

    test("a live run is running, and nothing is asked about a restart", () => {
      const retry = () => {
        throw new Error("asked");
      };
      expect(phaseOf(run, { retry })).toMatchObject({ phase: "running" });
    });

    test("a held node is running although the turn reads as a person's", () => {
      expect(phaseOf(person, { held: true })).toMatchObject({ phase: "running" });
    });

    test("once a person was told, a run that is only expected does not make it running", () => {
      expect(phaseOf(start, { escalated: true })).toMatchObject({ phase: "with-person" });
      expect(phaseOf(run, { escalated: true })).toMatchObject({ phase: "running" });
    });
  });

  test("closing: the close strip names the closed phase, and the applier reads the node", () => {
    expect(projectTurnLabels(standing([ask]), "closing")).toMatchObject({ write: true, phase: "closed" });
  });

  /** A node wears `waiting-for-person` only when the open request is a person's, or none is open. */
  describe("whom the open request waits on", () => {
    const finishedRun = { finished: true } as const;

    test("a request for the subtree (a child or `create_pr`'s pull request working) is running when reconciled", () => {
      const request = waitingOn("subtree");
      expect(claimOpenLabels(standing([ask, claim], { ...finishedRun, request }))).toMatchObject({
        phase: "running",
      });
      expect(claimOpenLabels(standing([ask, claim, done], { request }))).toMatchObject({
        phase: "running",
      });
    });

    test("a request for an agent that has not taken it yet is running", () => {
      expect(
        claimOpenLabels(standing([ask, claim, done], { request: waitingOn("agent") })),
      ).toMatchObject({ phase: "running" });
    });

    test("a request for a person is a person's turn", () => {
      const request = waitingOn("person");
      expect(claimOpenLabels(standing([ask, claim, done], { request }))).toMatchObject({
        phase: "with-person",
      });
    });

    test("giving-back is the caller's word, whatever request still reads as open", () => {
      expect(projectTurnLabels(standing([ask, claim], { request: waitingOn("subtree") }), "giving-back")).toMatchObject({
        phase: "with-person",
      });
    });

    test("no open request is a person's turn: none, handed over, returned and withdrawn", () => {
      for (const request of [undefined, waitingOn("agent", "handed-over"), waitingOn("agent", "returned"), waitingOn("subtree", "withdrawn")]) {
        expect(claimOpenLabels(standing([ask, claim, done], { request }))).toMatchObject({
          phase: "with-person",
        });
      }
    });
  });

  /** #1850, #2060: a parent with open work under it is not waiting on a person. */
  describe("a parent with work under it", () => {
    const finishedRun = { finished: true } as const;
    const under = [
      ["sub-issue", "children"],
      ["pull request", "pullRequests"],
    ] as const;

    for (const [kind, key] of under) {
      test(`an open ${kind} keeps the turn running, at the run's end and at the patrol's pass`, () => {
        const work = { [key]: [open, closed] };
        expect(projectTurnLabels(standing([ask, claim], work), "giving-back")).toMatchObject({ phase: "running" });
        expect(claimOpenLabels(standing([ask, claim], { ...finishedRun, ...work }))).toMatchObject({ phase: "running" });
        expect(claimOpenLabels(standing([ask, claim, done], work))).toMatchObject({ phase: "running" });
      });

      test(`a closed ${kind} hands the turn to a person`, () => {
        const work = { [key]: [closed] };
        expect(projectTurnLabels(standing([ask, claim], work), "giving-back")).toMatchObject({ phase: "with-person" });
        expect(claimOpenLabels(standing([ask, claim, done], work))).toMatchObject({ phase: "with-person" });
      });
    }

    test("an open environment issue it waits for keeps the turn running, with nothing open under it", () => {
      const work = { children: [closed], awaited: [13] };
      expect(projectTurnLabels(standing([ask, claim], work), "giving-back")).toMatchObject({ phase: "running" });
      expect(claimOpenLabels(standing([ask, claim, done], work))).toMatchObject({ phase: "running" });
    });
  });

  describe("an open request and open work together", () => {
    const work = { children: [open] };

    test("a waiting request for a person is a person's turn even with an open child", () => {
      const move = claimOpenLabels(standing([ask, claim, done], { ...work, request: waitingOn("person") }));
      expect(move).toMatchObject({ phase: "with-person" });
    });

    test("an open child keeps the turn running when giving back", () => {
      const move = projectTurnLabels(standing([ask, claim], { ...work, request: waitingOn("subtree") }), "giving-back");
      expect(move).toMatchObject({ phase: "running" });
    });
  });
});
