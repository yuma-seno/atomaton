import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { githubWrites, importable, linkHistoryRule, runWithFakeGh } from "./testing/harness.ts";
import type { Comment } from "../../adapters/github/thread.ts";
import { LAUNCH_GATE_DONE_TAG, LAUNCH_GATE_TAG } from "../../adapters/github/tags.ts";
import type { LaunchGateRecordFields } from "../../domain/work/launch-gate.ts";
import { gateEntries } from "../../adapters/github/launch-gate-thread.ts";
import type { CiRun } from "../../adapters/actions/ci-run.ts";
import {
  patrolLaunchGate,
  settleLaunchGate,
  settleWithoutFailing,
  unsettledTail,
  verdictOfRun,
  type GateDeps,
  type PatrolIo,
} from "./launch-gate.ts";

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
    thread: () => ({ repo: "o/r", number: "5", comments: thread, fresh: true }),
    branchHead: () => SHA,
    parentRefusal: () => undefined,
    childProblem: () => undefined,
    dispatchedSince: (issue) => alreadyDispatched.has(issue),
    launch: (task) => {
      launched.push(task.issue);
      alreadyDispatched.add(task.issue);
    },
    post: (_seen, body) => void thread.push(bot(thread.length + 100, body)),
    startAgent: (_seen, agent, text) => {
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
    const w = world([held()], { childProblem: ({ issue }) => (issue === 12 ? "it is not open" : undefined) });
    const outcome = settleLaunchGate(RUN("success"), w.deps);
    expect(outcome.kind).toBe("refused");
    expect(w.launched).toEqual([]);
    expect(w.started[0]!.text).toContain("#12: it is not open");
  });

  test("a held reopen note reaches the pre-check and the launch once CI is green", () => {
    const note = "#20 landed; go on from the parser. <!-- not a tag --> 続き";
    const tasks: unknown[] = [];
    const w = world([held(record({ tasks: [{ issue: 11, agent: "engineer", reopenNote: note }] }))], {
      childProblem: (task) => void tasks.push(task),
      launch: (task) => void tasks.push(task),
    });
    settleLaunchGate(RUN("success"), w.deps);
    const expected = { issue: 11, agent: "engineer", reopenNote: note };
    expect(tasks).toEqual([expected, expected]);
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

  test("a child whose launch is already running is reported as already started, not as failed", () => {
    const w = world([held()], { launch: (task) => (task.issue === 11 ? "already-started" : undefined) });
    const outcome = settleLaunchGate(RUN("success"), w.deps);
    expect(outcome).toEqual({ kind: "launched", launched: [12], skipped: [11] });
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

describe("a launch gate that cannot do its work", () => {
  test("a job whose reads fail does not throw, so the pull request's checks stay what they were", () => {
    const w = world([held()], {
      branchHead: () => {
        throw new Error("API blip");
      },
    });
    expect(settleWithoutFailing(RUN("success"), () => w.deps)).toEqual({ kind: "error", message: "API blip" });
    expect(w.launched).toEqual([]);
  });

  test("dependencies that cannot be built do not fail the job either", () => {
    const outcome = settleWithoutFailing(RUN("success"), () => {
      throw new Error("agent definition unreadable");
    });
    expect(outcome).toEqual({ kind: "error", message: "agent definition unreadable" });
  });

  test("a thread with no launch waiting settles without reading the branch", () => {
    const w = world([], {
      branchHead: () => {
        throw new Error("must not be read");
      },
    });
    expect(settleLaunchGate(RUN("success"), w.deps).kind).toBe("ignored");
  });

  test("a red whose agent could not be started is held again, not left settled with nobody on it", () => {
    const w = world([held()], { startAgent: () => false });
    settleLaunchGate(RUN("failure"), w.deps);
    expect(unsettledTail(gateEntries(w.thread))).toBe(1);
  });

  test("a green whose children started but whose agent could not be told goes to a person", () => {
    const w = world([held()], {
      launch: (task) => {
        if (task.issue === 12) throw new Error("refused");
        w.launched.push(task.issue);
      },
      startAgent: () => false,
    });
    settleLaunchGate(RUN("success"), w.deps);
    expect(w.told).toHaveLength(1);
    expect(unsettledTail(gateEntries(w.thread))).toBe(0);
  });
});

describe("the patrol reads the verdict job, not the run", () => {
  const finishedRun: CiRun = {
    id: 9,
    status: "completed",
    conclusion: "failure",
    head_sha: SHA,
    display_title: `Atomaton Check on ${SHA}`,
    path: ".github/workflows/atomaton-check.yml",
    created_at: "2026-01-01T01:00:00Z",
    event: "workflow_dispatch",
  };
  const patrolWith = (w: ReturnType<typeof world>, jobs: { name: string; conclusion: string | null }[]): PatrolIo => ({
    deps: w.deps,
    runs: () => [finishedRun],
    verdictOf: (run) => verdictOfRun(run, jobs),
    failureSummary: () => "",
    startCi: () => ({ started: true }),
    frozen: () => false,
  });

  test("a frozen parent's held launch does nothing: no child starts and the record stays", () => {
    // The freeze check (`io.frozen()`) comes before any start; with it true the same red
    // that launches on the test above launches nothing.
    const w = world([held()]);
    const io = { ...patrolWith(w, [{ name: "atomaton-check", conclusion: "success" }, { name: "launch-gate", conclusion: "failure" }]), frozen: () => true };
    expect(patrolLaunchGate("o/r", 1, 3, Date.now(), io)).toBeUndefined();
    expect(w.launched).toEqual([]);
    expect(w.started).toEqual([]);
  });

  test("a run red only because the launch job fell over launches the children and does not wake the parent", () => {
    const w = world([held()]);
    const io = patrolWith(w, [
      { name: "atomaton-check", conclusion: "success" },
      { name: "launch-gate", conclusion: "failure" },
    ]);
    expect(patrolLaunchGate("o/r", 1, 3, Date.now(), io)).toContain("launched");
    expect(w.launched).toEqual([11, 12]);
    expect(w.started).toEqual([]);
  });

  test("children already started before the job fell over are not started twice", () => {
    const w = world([held()]);
    w.alreadyDispatched.add(11);
    patrolLaunchGate("o/r", 1, 3, Date.now(), patrolWith(w, [{ name: "atomaton-check", conclusion: "success" }]));
    expect(w.launched).toEqual([12]);
    expect(w.started).toEqual([]);
  });

  test("a failed verdict job is still a red", () => {
    const w = world([held()]);
    patrolLaunchGate("o/r", 1, 3, Date.now(), patrolWith(w, [{ name: "atomaton-check", conclusion: "failure" }]));
    expect(w.launched).toEqual([]);
    expect(w.started).toHaveLength(1);
  });

  test("a CI without a verdict job is judged by its run", () => {
    expect(verdictOfRun(finishedRun, [{ name: "build", conclusion: "success" }])).toBe("failure");
    expect(verdictOfRun({ ...finishedRun, conclusion: "cancelled" }, [])).toBe("");
  });
});

describe("the patrol's own wiring asks about a freeze", () => {
  test("a held launch on a frozen parent writes nothing", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-frozen-"));
    const shim = join(dir, "shim.ts");
    // No tries are left, so a launch the gate lets through is given up on in writing.
    writeFileSync(
      shim,
      `import { patrolLaunchGate } from "${importable(join(import.meta.dir, "launch-gate.ts"))}";
patrolLaunchGate("o/r", 1, 0);
`,
    );
    const thread = [held(), bot(2, "<!-- atomaton:freeze=requested -->")];
    try {
      const r = runWithFakeGh(shim, [], {
        env: { GITHUB_REPOSITORY: "o/r" },
        rules: [
          { match: ["api", "repos/o/r/issues/1/comments"], stdout: JSON.stringify(thread) },
          { match: ["api", "repos/o/r/issues/1"], notMatch: ["comments"], stdout: '{"state":"open"}' },
          linkHistoryRule(1, null),
          { match: ["git/ref/heads"], stdout: SHA },
          { match: ["actions/workflows"], stdout: '{"workflow_runs":[]}' },
          { match: ["issue", "comment"], notMatch: ["graphql"], stdout: "" },
        ],
      });
      expect(r.status, r.stderr).toBe(0);
      expect(githubWrites(r.ghCalls)).toEqual([]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
