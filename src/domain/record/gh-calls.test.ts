import { describe, expect, test } from "bun:test";
import { hourLabel, lastHour, type GhCallRecord, renderGhCalls, usageByHour, usageByRun } from "./gh-calls.ts";

const rec = (o: Partial<GhCallRecord>): GhCallRecord => ({
  runId: "1", attempt: "1", workflow: "wf", job: "j", at: "2026-01-01T10:10:00Z", counts: {}, ...o,
});
const now = new Date("2026-01-01T10:30:00Z");
const records = [
  rec({ counts: { "pr view": 2 }, coreUsed: { start: 10, end: 15 } }),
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
