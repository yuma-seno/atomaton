import { describe, expect, test } from "bun:test";
import {
  JOBLESS_RUN_MARKER,
  joblessRunsBody,
  knownJoblessRunIds,
  QUEUED_ALERT_MINUTES,
  RUNNER_STALL_MARKER,
  splitStalledRuns,
  stalledQueuedRuns,
  stalledRunsBody,
} from "./runner-health.ts";

const NOW = new Date("2026-01-01T12:00:00Z");
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000).toISOString();
const run = (id: number, status: string, minutes: number) => ({ id, status, created_at: minutesAgo(minutes), name: `w${id}` });

describe("stalledQueuedRuns", () => {
  test("a run queued exactly the threshold is not stalled; one minute more is", () => {
    const found = stalledQueuedRuns([run(1, "queued", QUEUED_ALERT_MINUTES), run(2, "queued", QUEUED_ALERT_MINUTES + 1)], NOW);
    expect(found.map((r) => r.id)).toEqual([2]);
  });

  test("only queued runs count, and the longest wait comes first", () => {
    const found = stalledQueuedRuns([run(1, "in_progress", 120), run(2, "queued", 30), run(3, "queued", 90)], NOW);
    expect(found.map((r) => [r.id, r.minutesQueued])).toEqual([[3, 90], [2, 30]]);
  });

  test("an unreadable timestamp is left out", () => {
    expect(stalledQueuedRuns([{ id: 1, status: "queued", created_at: "nope" }, { id: 2, status: "queued" }], NOW)).toEqual([]);
  });

  test("the threshold is a parameter", () => {
    expect(stalledQueuedRuns([run(1, "queued", 6)], NOW, 5)).toHaveLength(1);
  });
});

describe("stalledRunsBody", () => {
  const stalled = [{ id: 1, name: "w1", url: "https://example.test/1", minutesQueued: 30 }];

  test("a new notice mentions the person once", () => {
    const body = stalledRunsBody(stalled, QUEUED_ALERT_MINUTES, "alice");
    expect(body).toContain(RUNNER_STALL_MARKER);
    expect(body.match(/@alice/g)).toHaveLength(1);
  });

  test("an update carries no mention", () => {
    const body = stalledRunsBody(stalled);
    expect(body).toContain(RUNNER_STALL_MARKER);
    expect(body).not.toContain("@");
  });
});

describe("splitStalledRuns / joblessRunsBody", () => {
  const stalled = (id: number) => ({ id, name: `w${id}`, url: `https://x/${id}`, minutesQueued: 30 });

  test("a run not named jobless stays on the waiting side", () => {
    const { waiting, jobless } = splitStalledRuns([stalled(1), stalled(2)], new Set([2]));
    expect(waiting.map((r) => r.id)).toEqual([1]);
    expect(jobless.map((r) => r.id)).toEqual([2]);
  });

  test("a body names only runs it has not told about, and says nothing when none are new", () => {
    const first = joblessRunsBody([stalled(1)], null) ?? "";
    expect(first).toContain(JOBLESS_RUN_MARKER);
    expect(joblessRunsBody([stalled(1)], first)).toBeNull();
    const second = joblessRunsBody([stalled(1), stalled(2)], first) ?? "";
    expect([...knownJoblessRunIds(second)]).toEqual([1, 2]);
    expect(second.match(/run ID 1/g)).toHaveLength(1);
  });

  test("a recovered run is dropped and the standing text is replaced", () => {
    const old = `${JOBLESS_RUN_MARKER}\n<!-- atomaton:jobless-run-ids 1,2 -->\nold wording\n- w1 (run ID 1)\n- w2 (run ID 2)`;
    const next = joblessRunsBody([], old, new Set([2])) ?? "";
    expect([...knownJoblessRunIds(next)]).toEqual([1]);
    expect(next).toContain("- w1 (run ID 1)");
    expect(next).not.toContain("run ID 2");
    expect(next).not.toContain("old wording");
  });
});
