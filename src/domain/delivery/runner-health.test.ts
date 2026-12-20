import { describe, expect, test } from "bun:test";
import {
  JOBLESS_RUN_MARKER,
  joblessRunsBody,
  knownJoblessRunIds,
  QUEUED_ALERT_MINUTES,
  RUNNER_STALL_MARKER,
  runnerVariableWarnings,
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
});
