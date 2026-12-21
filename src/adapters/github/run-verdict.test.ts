/**
 * run-verdict.test.ts — the one judgement of whether a run is dead.
 *
 * Pure: the jobs read is handed in, so each branch is a value rather than a fake `gh`.
 * What is pinned is the direction: only visible facts make a run dead, and a read that
 * did not answer is `unknown`, never `dead`.
 */
import { describe, expect, test } from "bun:test";
import { judgeRun, type RunJobsRead } from "./run-status.ts";

const NOW = Date.parse("2026-01-01T12:00:00Z");
const minutesAgo = (m: number): string => new Date(NOW - m * 60_000).toISOString();
const jobs = (answer: RunJobsRead) => () => answer;
const never = () => {
  throw new Error("the jobs must not be read");
};

describe("judgeRun", () => {
  test("a queued run with no jobs for 15 minutes is dead", () => {
    const verdict = judgeRun({ status: "queued", conclusion: "", createdAt: minutesAgo(15) }, jobs({ read: true, hasJobs: false }), NOW);
    expect(verdict.kind).toBe("dead");
  });

  test("a queued run that has jobs (waiting for a runner) is alive", () => {
    const verdict = judgeRun({ status: "queued", conclusion: "", createdAt: minutesAgo(120) }, jobs({ read: true, hasJobs: true }), NOW);
    expect(verdict.kind).toBe("alive");
  });

  test("a queued run whose jobs could not be read is unknown, not dead", () => {
    const verdict = judgeRun({ status: "queued", conclusion: "", createdAt: minutesAgo(120) }, jobs({ read: false, why: "boom" }), NOW);
    expect(verdict.kind).toBe("unknown");
  });

  test("a young queued run is alive without reading its jobs", () => {
    expect(judgeRun({ status: "queued", conclusion: "", createdAt: minutesAgo(5) }, never, NOW).kind).toBe("alive");
  });

  test("a queued run with no readable creation time is unknown", () => {
    expect(judgeRun({ status: "queued", conclusion: "", createdAt: "" }, never, NOW).kind).toBe("unknown");
  });

  test("a running run is alive", () => {
    expect(judgeRun({ status: "in_progress", conclusion: "", createdAt: minutesAgo(300) }, never, NOW).kind).toBe("alive");
  });

  test.each(["startup_failure", "cancelled"])("a run that ended %s is dead and stranded: nobody gets a verdict", (conclusion) => {
    expect(judgeRun({ status: "completed", conclusion, createdAt: minutesAgo(1) }, never, NOW)).toMatchObject({ kind: "dead", stranded: true });
  });

  test.each(["success", "failure", "skipped"])("a run that finished %s is dead but not stranded: it has an answer", (conclusion) => {
    expect(judgeRun({ status: "completed", conclusion, createdAt: minutesAgo(1) }, never, NOW)).toMatchObject({ kind: "dead", stranded: false });
  });

  test("a queued run with no jobs is stranded", () => {
    const verdict = judgeRun({ status: "queued", conclusion: "", createdAt: minutesAgo(20) }, jobs({ read: true, hasJobs: false }), NOW);
    expect(verdict).toMatchObject({ kind: "dead", stranded: true });
  });

  test("the age threshold is the caller's to lower: a fresh run with no jobs is dead at 0", () => {
    const fresh = { status: "queued", conclusion: "", createdAt: minutesAgo(0.1) };
    expect(judgeRun(fresh, jobs({ read: true, hasJobs: false }), NOW).kind).toBe("alive");
    expect(judgeRun(fresh, jobs({ read: true, hasJobs: false }), NOW, 0).kind).toBe("dead");
  });
});
