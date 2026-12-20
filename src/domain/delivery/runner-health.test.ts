import { describe, expect, test } from "bun:test";
import {
  QUEUED_ALERT_MINUTES,
  RUNNER_STALL_MARKER,
  runnerVariableWarnings,
  stalledQueuedRuns,
  stalledRunsBody,
  withoutJoblessRuns,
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

describe("withoutJoblessRuns", () => {
  const stalled = stalledQueuedRuns([run(1, "queued", 60), run(2, "queued", 50), run(3, "queued", 40)], NOW);

  test("a queued run with no job is dropped; one with jobs stays", () => {
    const counts: Record<number, number> = { 1: 0, 2: 3, 3: 1 };
    expect(withoutJoblessRuns(stalled, (id) => counts[id]).map((r) => r.id)).toEqual([2, 3]);
  });

  test("a job count that could not be read keeps the run", () => {
    expect(withoutJoblessRuns(stalled, () => undefined)).toHaveLength(3);
  });
});

describe("runnerVariableWarnings", () => {
  test("nothing set says nothing, public or private", () => {
    expect(runnerVariableWarnings({}, true)).toEqual([]);
    expect(runnerVariableWarnings({ ATOMATON_RUNS_ON: " " }, false)).toEqual([]);
  });

  test("a valid array on a private repository is fine", () => {
    expect(runnerVariableWarnings({ ATOMATON_RUNS_ON: '["self-hosted","linux"]' }, true)).toEqual([]);
  });

  test("a value that is not JSON, an empty array and a bad entry are each reported by name", () => {
    const warnings = runnerVariableWarnings(
      { ATOMATON_RUNS_ON: "self-hosted", ATOMATON_RUNS_ON_AGENT: "[]", ATOMATON_RUNS_ON_WATCH: '["a", 3]' },
      true,
    );
    expect(warnings.some((w) => w.startsWith("ATOMATON_RUNS_ON is not valid JSON"))).toBe(true);
    expect(warnings.some((w) => w.startsWith("ATOMATON_RUNS_ON_AGENT:"))).toBe(true);
    expect(warnings.some((w) => w.startsWith("ATOMATON_RUNS_ON_WATCH:"))).toBe(true);
  });

  test("a variable on a public repository is reported as ignored", () => {
    const warnings = runnerVariableWarnings({ ATOMATON_RUNS_ON: '["self-hosted"]' }, false);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain("public");
  });
});

describe("stalledRunsBody", () => {
  test("carries the marker the next pass finds it by, and one line per run", () => {
    const body = stalledRunsBody([{ id: 1, name: "ci", url: "https://x/1", minutesQueued: 40 }]);
    expect(body.startsWith(RUNNER_STALL_MARKER)).toBe(true);
    expect(body).toContain("[ci](https://x/1): 40 min");
  });
});
