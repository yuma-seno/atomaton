import { describe, expect, test } from "bun:test";
import { buildGhCallRecord, ghCallLine, ghCallRecordLine, hourLabel, lastHour, type GhCallRecord, renderGhCalls, usageByHour, usageByRun } from "./gh-calls.ts";

const rec = (o: Partial<GhCallRecord>): GhCallRecord => ({
  runId: "1", attempt: "1", workflow: "wf", job: "j", at: "2026-01-01T10:10:00Z", counts: {}, ...o,
});
const now = new Date("2026-01-01T10:30:00Z");
const records = [
  rec({ counts: { "pr view": 2 }, coreUsed: { start: 10, end: 15 }, graphqlUsed: { start: 100, end: 130 } }),
  rec({ job: "k", counts: { "api repos/:repo/issues/:n": 3 } }),
  rec({ runId: "2", workflow: "other", at: "2026-01-01T09:50:00Z", counts: { "pr view": 4 } }),
  rec({ runId: "3", at: "2026-01-01T07:00:00Z", counts: { "pr view": 7 } }),
];

describe("gh calls", () => {
  test("per run: totals, stage breakdown and core.used delta", () => {
    const [r1] = usageByRun(records);
    expect(r1!.total).toBe(5);
    expect(r1!.byStage["wf / j"]).toEqual({ "pr view": 2 });
    expect(r1!.byStage["wf / k"]).toEqual({ "api repos/:repo/issues/:n": 3 });
    expect(r1!.coreUsedDelta).toBe(5);
    expect(r1!.graphqlUsedDelta).toBe(30);
    expect(usageByRun(records)[1]!.graphqlUsedDelta).toBeUndefined();
  });
  test("per hour sums every run by workflow", () => {
    const hours = usageByHour(records);
    expect(hours.map((h) => hourLabel(h.hour))).toEqual(["2026-01-01 07:00", "2026-01-01 09:00", "2026-01-01 10:00"]);
    expect(hourLabel(Date.parse("2024-02-29T23:30:00Z"))).toBe("2024-02-29 23:00");
    expect(hours[1]!.byWorkflow).toEqual({ other: { "pr view": 4 } });
    expect(hours[2]!.total).toBe(5);
  });
  test("last hour keeps only the last 60 minutes", () => {
    expect(lastHour(records, now).map((r) => r.runId)).toEqual(["1", "1", "2"]);
  });
  test("report shows last hour by workflow and endpoint, and stages per run", () => {
    const text = renderGhCalls(records, now).join("\n");
    expect(text).toContain("| wf | `pr view` | 2 |");
    expect(text).toContain("| other | `pr view` | 4 |");
    expect(text).toContain("| 1 | wf / j | `pr view` | 2 |");
    expect(text).toContain("| run | workflow / job | endpoint | calls | core.used Δ | graphql.used Δ |");
    expect(text).toContain("| **1#1** |  |  | 5 | 5 | 30 |");
  });
  test("by run lists the latest 20 runs whatever order the records arrive in", () => {
    const newestFirst = Array.from({ length: 22 }, (_, i) =>
      rec({ runId: `r${22 - i}`, at: `2026-01-01T10:${String(22 - i).padStart(2, "0")}:00Z` }),
    );
    const text = renderGhCalls(newestFirst, now).join("\n");
    const listed = Array.from(text.matchAll(/\*\*r\d+#1\*\*/g), (m) => m[0]);
    expect(listed).toEqual(Array.from({ length: 20 }, (_, i) => `**r${i + 3}#1**`));
  });
  test("empty input renders an explanation", () => {
    expect(renderGhCalls([], now).join("\n")).toContain("No `gh` call records yet");
  });
});

describe("buildGhCallRecord", () => {
  const env = { GITHUB_RUN_ID: "9", GITHUB_RUN_ATTEMPT: "2", GITHUB_WORKFLOW: "Runner", GITHUB_JOB: "agent" };
  test("sums the counts of every process and names the job", () => {
    const lines = [
      ghCallLine({ counts: { "api rate_limit": 1, "pr view": 2 } }),
      ghCallLine({ counts: { "pr view": 3 } }),
    ];
    const record = buildGhCallRecord(lines, env, "2026-01-01T00:00:00.000Z");
    expect(record).toEqual({
      runId: "9", attempt: "2", workflow: "Runner", job: "agent", at: "2026-01-01T00:00:00.000Z",
      counts: { "api rate_limit": 1, "pr view": 5 },
    });
    expect(ghCallRecordLine(record)).toBe("[gh-calls] workflow=Runner job=agent total=6");
  });
  test("coreUsed takes start and end from separate lines", () => {
    const lines = [ghCallLine({ coreUsed: { start: 10 } }), ghCallLine({ counts: { "pr view": 1 } }), ghCallLine({ coreUsed: { end: 25 } })];
    expect(buildGhCallRecord(lines, env, "t").coreUsed).toEqual({ start: 10, end: 25 });
  });
  test("graphqlUsed is kept beside coreUsed, from the same lines or separate ones", () => {
    const lines = [ghCallLine({ coreUsed: { start: 10 }, graphqlUsed: { start: 40 } }), ghCallLine({ graphqlUsed: { end: 55 } })];
    const record = buildGhCallRecord(lines, env, "t");
    expect(record.coreUsed).toEqual({ start: 10 });
    expect(record.graphqlUsed).toEqual({ start: 40, end: 55 });
    expect(buildGhCallRecord([ghCallLine({ coreUsed: { end: 1 } })], env, "t").graphqlUsed).toBeUndefined();
  });
  test("a torn or blank line is skipped, and no lines make an empty record", () => {
    expect(buildGhCallRecord(["", "{\"counts\":{\"a\":", ghCallLine({ counts: { a: 1 } })], env, "t").counts).toEqual({ a: 1 });
    const empty = buildGhCallRecord([], env, "t");
    expect(empty.counts).toEqual({});
    expect(empty.coreUsed).toBeUndefined();
  });
});
