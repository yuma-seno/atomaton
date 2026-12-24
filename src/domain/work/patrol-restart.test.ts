import { describe, expect, test } from "bun:test";
import {
  PATROL_ATTEMPT_LIMIT,
  PATROL_STALL_MS,
  restartDecision,
  runOutcomeSince,
  type EndedRun,
  type RestartFacts,
} from "./patrol-restart.ts";

const RUNNER = "atomaton-runner.yml";
const quiet: RestartFacts = {
  nodeClosed: false,
  stopRequested: false,
  endedStopped: false,
  humanSpokeSince: false,
  runOutcome: undefined,
  attempts: 0,
  askAgeMs: 60_000,
};

describe("restartDecision", () => {
  test("a stranded request is restarted", () => {
    expect(restartDecision(quiet)).toEqual({ action: "restart" });
  });

  test.each([
    ["closed", { nodeClosed: true }],
    ["stop-requested", { stopRequested: true }],
    ["stopped", { endedStopped: true }],
    ["human-commented", { humanSpokeSince: true }],
    ["cancelled", { runOutcome: { kind: "cancelled", url: "" } }],
  ] as const)("a person's decision (%s) is not undone, even over a spent budget", (why, facts) => {
    const spent = { attempts: PATROL_ATTEMPT_LIMIT, askAgeMs: PATROL_STALL_MS * 2 };
    expect(restartDecision({ ...quiet, ...spent, ...facts })).toEqual({ action: "leave", why });
  });

  test("the third restart without progress goes to a person", () => {
    expect(restartDecision({ ...quiet, attempts: PATROL_ATTEMPT_LIMIT - 1 }).action).toBe("restart");
    expect(restartDecision({ ...quiet, attempts: PATROL_ATTEMPT_LIMIT })).toEqual({ action: "person", why: "attempts" });
  });

  test("six hours without progress goes to a person", () => {
    const tried = { ...quiet, attempts: 1 };
    expect(restartDecision({ ...tried, askAgeMs: PATROL_STALL_MS - 1 }).action).toBe("restart");
    expect(restartDecision({ ...tried, askAgeMs: PATROL_STALL_MS })).toEqual({ action: "person", why: "stalled" });
  });

  test("an old request no restart was ever tried for is tried before a person is told", () => {
    // `unknown`: the decision has no `overdue` until the implementation lands.
    expect<unknown>(restartDecision({ ...quiet, askAgeMs: PATROL_STALL_MS * 2 })).toEqual({ action: "restart", overdue: true });
  });

  test("a runner that failed to start goes to a person at once", () => {
    expect(restartDecision({ ...quiet, runOutcome: { kind: "startup-failure", url: "u" } })).toEqual({
      action: "person",
      why: "startup-failure",
      runUrl: "u",
    });
  });
});

describe("runOutcomeSince", () => {
  const at = (hours: number) => new Date(Date.UTC(2026, 0, 1, hours)).toISOString();
  const ended = (conclusion: string, hours: number, workflow = RUNNER, number: number | undefined = 5): EndedRun => ({
    workflow,
    number,
    createdAt: at(hours),
    conclusion,
    url: `u${hours}`,
  });
  const since = Date.UTC(2026, 0, 1, 2);

  test("the newest run since the request decides", () => {
    expect(runOutcomeSince([ended("cancelled", 3), ended("success", 4)], 5, since, RUNNER)).toBeUndefined();
    expect(runOutcomeSince([ended("success", 3), ended("cancelled", 4)], 5, since, RUNNER)).toEqual({
      kind: "cancelled",
      url: "u4",
    });
  });

  test("runs before the request, and other nodes' runs, do not count", () => {
    expect(runOutcomeSince([ended("cancelled", 1)], 5, since, RUNNER)).toBeUndefined();
    expect(runOutcomeSince([ended("cancelled", 3, RUNNER, 6)], 5, since, RUNNER)).toBeUndefined();
  });

  test("a startup failure counts for the runner only", () => {
    expect(runOutcomeSince([ended("startup_failure", 3)], 5, since, RUNNER)?.kind).toBe("startup-failure");
    expect(runOutcomeSince([ended("startup_failure", 3, "atomaton-entry.yml")], 5, since, RUNNER)).toBeUndefined();
  });
});
