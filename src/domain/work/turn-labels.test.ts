/**
 * turn-labels.test.ts — the labels a node should wear, from the thread alone (#1122
 * group 3).
 *
 * The case this file exists for is the one production produced: `palm` #4 ended
 * `ended=done`, the ending closed the ask, and the turn was a person's — while
 * `atomaton/in-progress` stayed on the node for ten hours, because the step that should
 * have moved it fired on a pair of step outputs that did not both arrive. The projection
 * reads the same thread the ending was written to, so the answer does not depend on what
 * a step published about itself.
 */
import { describe, expect, test } from "bun:test";
import { projectTurnLabels } from "./turn-labels.ts";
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

type Child = { launched: boolean; reported: boolean; merged: boolean };
const working: Child = { launched: true, reported: false, merged: false };
const reported: Child = { launched: true, reported: true, merged: false };
const merged: Child = { launched: true, reported: false, merged: true };
const unlaunched: Child = { launched: false, reported: false, merged: false };

/** A standing over a fixed thread, with the run's liveness read or left out. */
const standing = (
  thread: readonly IdentifiedComment[] | undefined,
  over: { openClaimRun?: number; finished?: boolean; liveness?: "asked" | "not-asked"; nodeClosed?: boolean; children?: readonly Child[] } = {},
): ThreadStanding =>
  readThreadStanding({
    readers,
    thread: () => thread,
    ...(over.nodeClosed === true ? { nodeClosed: () => true } : {}),
    ...(over.children === undefined
      ? {}
      : {
          siblings: () => ({
            source: "issue-tree" as const,
            read: true as const,
            children: over.children!.map((c, i) => ({ number: 100 + i, state: "open" as const, ...c })),
            pullRequests: [],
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
    const move = projectTurnLabels(standing([ask, claim, done]), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "with-person" });
  });

  test("a claim whose run is still running is work in flight", () => {
    const move = projectTurnLabels(standing([ask, claim]), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  /**
   * The residue a watch heals: the run is gone and its claim is still the thread's
   * newest word. The thread cannot say that — it is the run infrastructure's fact, the
   * boundary #1122 drew — so the projection reads it and answers "a person's" itself
   * rather than leaving the guard on a node nothing is working.
   */
  test("a claim whose run has finished is a person's turn again", () => {
    const move = projectTurnLabels(standing([ask, claim], { finished: true }), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "with-person" });
  });

  test("a claim whose run nobody could read decides nothing", () => {
    const move = projectTurnLabels(
      readThreadStanding({
        readers,
        thread: () => [ask, claim],
        runLiveness: () => ({
          source: "run-infrastructure",
          claim: { read: false, why: "the run read failed" },
          node: { read: false, why: "the run list could not be read" },
        }),
      }),
      "reconciling",
    );
    expect(move.write).toBe(false);
  });

  test("a standing that carries no run's liveness decides nothing about a claim", () => {
    const move = projectTurnLabels(standing([ask, claim], { liveness: "not-asked" }), "reconciling");
    expect(move.write).toBe(false);
  });

  /** A hand-off ending leaves the ball with the machinery — a run is on its way — so a
   * chain that continues keeps the guard without any step naming the ending. */
  test("a hand-off ending is work in flight, not a hand-back", () => {
    const move = projectTurnLabels(standing([ask, claim, entry(901, "HANDOFF")]), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  test("a park keeps the turn: the waiting ending leaves the claim open", () => {
    const move = projectTurnLabels(standing([ask, claim, entry(901, "WAITING ANSWERS 55 RUN 4359")]), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  test("an ask nobody has claimed is a run on its way (#965)", () => {
    const move = projectTurnLabels(standing([ask, entry(901, "DISPATCH engineer")]), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "running" });
  });

  /** Nobody ever asked Atomaton for anything: an empty thread's "person" is not a hand-back. */
  test("an open node with no turn event and no claim is untouched, whatever its holder", () => {
    expect(projectTurnLabels(standing([]), "reconciling")).toMatchObject({ write: true, phase: "untouched" });
    expect(projectTurnLabels(standing([entry(7, "please look", { human: true })]), "reconciling")).toMatchObject({
      write: true,
      phase: "untouched",
    });
  });

  test("a closed node is closed, not untouched", () => {
    expect(projectTurnLabels(standing([], { nodeClosed: true }), "reconciling")).toMatchObject({ phase: "closed" });
  });

  test("a dispatch marker alone is a turn event, so the node is not untouched", () => {
    const move = projectTurnLabels(standing([entry(8, "DISPATCH reviewer")]), "reconciling");
    expect(move).toMatchObject({ write: true });
    expect((move as { phase: string }).phase).not.toBe("untouched");
  });

  test("a closed node wears neither label, whatever the thread says", () => {
    const move = projectTurnLabels(standing([ask, claim, done], { nodeClosed: true }), "reconciling");
    expect(move).toMatchObject({ write: true, phase: "closed" });
  });

  test("a thread nobody could read is not an answer, so nothing moves", () => {
    const move = projectTurnLabels(standing(undefined), "reconciling");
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

  describe("a stopped request the patrol will restart", () => {
    const quiet: RestartFacts = {
      nodeClosed: false,
      stopRequested: false,
      endedStopped: false,
      humanSpokeSince: false,
      runOutcome: undefined,
      attempts: 0,
      askAgeMs: 0,
    };
    const stranded = [ask, entry(901, "DISPATCH engineer")];

    test("waits for the retry, which is not a hand to a person", () => {
      expect(projectTurnLabels(standing(stranded), "reconciling", quiet)).toMatchObject({
        write: true,
        phase: "waiting-for-retry",
      });
    });

    test("goes to a person when the budget is spent or the failure will not mend", () => {
      for (const facts of [
        { ...quiet, attempts: PATROL_ATTEMPT_LIMIT },
        { ...quiet, runOutcome: { kind: "startup-failure" as const, url: "u" } },
      ]) {
        expect(projectTurnLabels(standing(stranded), "reconciling", facts)).toMatchObject({
          write: true,
          phase: "with-person",
        });
      }
    });

    test("a person's decision leaves the turn with the person, not waiting", () => {
      const move = projectTurnLabels(standing(stranded), "reconciling", { ...quiet, stopRequested: true });
      expect(move).toMatchObject({ write: true, phase: "with-person" });
    });

    test("an untouched or closed node takes neither, whatever the facts say", () => {
      expect(projectTurnLabels(standing([]), "reconciling", quiet)).toMatchObject({ phase: "untouched" });
      expect(projectTurnLabels(standing(stranded, { nodeClosed: true }), "reconciling", quiet)).toMatchObject({
        phase: "closed",
      });
    });

    test("a claimed turn whose run finished waits for the retry the patrol will make", () => {
      const move = projectTurnLabels(standing([ask, claim], { finished: true }), "reconciling", quiet);
      expect(move).toMatchObject({ write: true, phase: "waiting-for-retry" });
    });

    test("a claimed turn whose run finished goes to a person once the budget is spent", () => {
      const spent = { ...quiet, attempts: PATROL_ATTEMPT_LIMIT };
      expect(projectTurnLabels(standing([ask, claim], { finished: true }), "reconciling", spent)).toMatchObject({
        write: true,
        phase: "with-person",
      });
    });

    test("a claimed turn whose run is still running is running, whatever the retry says", () => {
      const move = projectTurnLabels(standing([ask, claim], { finished: false }), "reconciling", quiet);
      expect(move).toMatchObject({ write: true, phase: "running" });
    });
  });

  test("closing: the close strip names the closed phase, and the applier reads the node", () => {
    expect(projectTurnLabels(standing([ask]), "closing")).toMatchObject({ write: true, phase: "closed" });
  });

  /** #1850: a parent waiting on children is not waiting on a person. */
  describe("a parent with children", () => {
    const finishedRun = { finished: true } as const;

    test("giving back with a child still working keeps the turn running", () => {
      expect(projectTurnLabels(standing([ask, claim], { children: [working, reported] }), "giving-back")).toMatchObject({
        write: true,
        phase: "running",
      });
    });

    test("reconciling a finished run with a child still working is running, not with-person", () => {
      expect(
        projectTurnLabels(standing([ask, claim], { ...finishedRun, children: [working] }), "reconciling"),
      ).toMatchObject({ write: true, phase: "running" });
    });

    test("reconciling a person's turn that wears the label from an earlier run still says running", () => {
      expect(projectTurnLabels(standing([ask, claim, done], { children: [working] }), "reconciling")).toMatchObject({
        write: true,
        phase: "running",
      });
    });

    test("once every child reported or merged, the hand-back is a person's", () => {
      const children = [reported, merged];
      expect(projectTurnLabels(standing([ask, claim], { children }), "giving-back")).toMatchObject({ phase: "with-person" });
      expect(projectTurnLabels(standing([ask, claim, done], { children }), "reconciling")).toMatchObject({
        phase: "with-person",
      });
    });

    test("a child no agent launched is not work in progress", () => {
      expect(projectTurnLabels(standing([ask, claim], { children: [unlaunched] }), "giving-back")).toMatchObject({
        phase: "with-person",
      });
    });
  });
});
