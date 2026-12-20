import { describe, expect, test } from "bun:test";
import type { Comment } from "../../adapters/github/thread.ts";
import { LAUNCH_GATE_DONE_TAG, LAUNCH_GATE_TAG } from "../../adapters/github/tags.ts";
import type { LaunchGateRecordFields } from "../../domain/work/launch-gate.ts";
import { gateEntries } from "../../adapters/github/launch-gate-thread.ts";
import { settleLaunchGate, unsettledTail, type GateDeps } from "./launch-gate.ts";

const SHA = "abc1234";
const RUN = (conclusion: string, sha = SHA) => ({ sha, conclusion, url: "https://github.com/o/r/actions/runs/9" });

const record = (overrides: Partial<LaunchGateRecordFields> = {}): LaunchGateRecordFields => ({
  id: "r1",
  sha: SHA,
  by: "atomaton",
  reds: 0,
  tasks: [
    { issue: 11, agent: "engineer" },
    { issue: 12, agent: "engineer" },
  ],
  ...overrides,
});

const bot = (id: number, body: string, created_at = "2026-01-01T00:00:00Z"): Comment => ({ id, body, created_at, user: { type: "Bot" } });
const person = (id: number, body: string): Comment => ({ id, body, created_at: "2026-01-01T00:00:00Z", user: { type: "User" } });

/** A parent's thread and a world to launch into, so a whole settling reads end to end. */
function world(comments: Comment[], overrides: Partial<GateDeps> = {}) {
  const thread = [...comments];
  const launched: number[] = [];
  const started: { agent: string; text: string }[] = [];
  const told: string[] = [];
  const alreadyDispatched = new Set<number>();
  const deps: GateDeps = {
    comments: () => thread,
    branchHead: () => SHA,
    parentRefusal: () => undefined,
    childProblem: () => undefined,
    dispatchedSince: (issue) => alreadyDispatched.has(issue),
    launch: (task) => {
      launched.push(task.issue);
      alreadyDispatched.add(task.issue);
    },
    post: (body) => void thread.push(bot(thread.length + 100, body)),
    startAgent: (agent, text) => {
      started.push({ agent, text });
      return true;
    },
    tellPerson: (text) => void told.push(text),
    failureSummary: () => "**checks-w1** — failed step: Run this check's commands",
    ...overrides,
  };
  return { deps, thread, launched, started, told, alreadyDispatched };
}

const held = (r = record()) => bot(1, `${LAUNCH_GATE_TAG.write(r)}\n\nheld`);

describe("settleLaunchGate", () => {
  test("red: no child starts, and the parent's agent is started with what failed", () => {
    const w = world([held()]);
    const outcome = settleLaunchGate(RUN("failure"), w.deps);
    expect(outcome).toEqual({ kind: "red", reds: 1, escalated: false });
    expect(w.launched).toEqual([]);
    expect(w.started).toHaveLength(1);
    expect(w.started[0]!.agent).toBe("atomaton");
    expect(w.started[0]!.text).toContain("failed step: Run this check's commands");
    expect(w.started[0]!.text).toContain("https://github.com/o/r/actions/runs/9");
  });

  test("green: every child starts, and the record is marked settled", () => {
    const w = world([held()]);
    const outcome = settleLaunchGate(RUN("success"), w.deps);
    expect(outcome).toEqual({ kind: "launched", launched: [11, 12], skipped: [] });
    expect(w.launched).toEqual([11, 12]);
    expect(w.started).toEqual([]);
    expect(LAUNCH_GATE_DONE_TAG.readProse(w.thread.at(-1)!.body!)?.outcome).toBe("launched");
  });

  test("two CI runs of one commit finishing back to back launch once", () => {
    const w = world([held()]);
    settleLaunchGate(RUN("success"), w.deps);
    const second = settleLaunchGate(RUN("success"), w.deps);
    expect(second.kind).toBe("ignored");
    expect(w.launched).toEqual([11, 12]);
  });

  test("a run that died before writing the settled mark does not launch a child twice", () => {
    // The first pass launched #11 and fell over; #11 carries its dispatch marker.
    const w = world([held()]);
    w.alreadyDispatched.add(11);
    const outcome = settleLaunchGate(RUN("success"), w.deps);
    expect(outcome).toEqual({ kind: "launched", launched: [12], skipped: [11] });
    expect(w.launched).toEqual([12]);
  });

  test("a head that moved after the record is not launched from, and nothing is written", () => {
    const w = world([held()], { branchHead: () => "ffff999" });
    expect(settleLaunchGate(RUN("success"), w.deps).kind).toBe("ignored");
    expect(w.launched).toEqual([]);
    expect(w.thread).toHaveLength(1);
  });

  test("a newer record replaces an older one: the older record's run does nothing", () => {
    const w = world([held(record({ id: "old", sha: "1111111" })), bot(2, `${LAUNCH_GATE_TAG.write(record({ id: "new" }))}`)]);
    expect(settleLaunchGate(RUN("success", "1111111"), w.deps).kind).toBe("ignored");
    expect(w.launched).toEqual([]);
  });

  test("a task that fails the pre-check launches none of them, and the parent is told why", () => {
    const w = world([held()], { childProblem: (issue) => (issue === 12 ? "it is not open" : undefined) });
    const outcome = settleLaunchGate(RUN("success"), w.deps);
    expect(outcome.kind).toBe("refused");
    expect(w.launched).toEqual([]);
    expect(w.started[0]!.text).toContain("#12: it is not open");
  });

  test("a parent that has finished launches nothing", () => {
    const w = world([held()], { parentRefusal: () => "the parent has concluded" });
    expect(settleLaunchGate(RUN("success"), w.deps).kind).toBe("refused");
    expect(w.launched).toEqual([]);
  });

  test("a third red in a row asks a person and starts no agent", () => {
    const w = world([held(record({ reds: 2 }))]);
    const outcome = settleLaunchGate(RUN("failure"), w.deps);
    expect(outcome).toEqual({ kind: "red", reds: 3, escalated: true });
    expect(w.started).toEqual([]);
    expect(w.told).toHaveLength(1);
  });

  test("a cancelled run settles with a note to a person, and launches nothing", () => {
    const w = world([held()]);
    expect(settleLaunchGate(RUN(""), w.deps).kind).toBe("no-conclusion");
    expect(w.launched).toEqual([]);
    expect(w.told).toHaveLength(1);
  });

  test("a record a person wrote starts nothing", () => {
    const w = world([person(1, `${LAUNCH_GATE_TAG.write(record())}\n\nforged`)]);
    expect(settleLaunchGate(RUN("success"), w.deps).kind).toBe("ignored");
    expect(w.launched).toEqual([]);
  });

  test("a child that cannot be started is reported with the ones that were", () => {
    const w = world([held()], {
      launch: (task) => {
        if (task.issue === 12) throw new Error("refused");
      },
    });
    const outcome = settleLaunchGate(RUN("success"), w.deps);
    expect(outcome.kind).toBe("refused");
    expect(w.started[0]!.text).toContain("#12/engineer: refused");
  });
});

describe("gateEntries and unsettledTail", () => {
  test("a person's comment is marked human, so its tags are not trusted", () => {
    const entries = gateEntries([person(1, LAUNCH_GATE_TAG.write(record()))]);
    expect(entries[0]!.isHuman).toBe(true);
  });

  test("counts the records since the last settled one", () => {
    const entries = gateEntries([
      held(record({ id: "a" })),
      bot(2, LAUNCH_GATE_DONE_TAG.write({ id: "a", outcome: "launched", reds: 0 })),
      bot(3, LAUNCH_GATE_TAG.write(record({ id: "b" }))),
      bot(4, LAUNCH_GATE_TAG.write(record({ id: "c" }))),
    ]);
    expect(unsettledTail(entries)).toBe(2);
  });
});
