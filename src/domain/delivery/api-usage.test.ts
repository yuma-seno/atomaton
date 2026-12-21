import { describe, expect, test } from "bun:test";
import { buildGhCallRecord, CallCounter, endpointKey, ghCallLine, ghCallRecordLine, parseCoreRateLimit, rateLimitLine } from "./api-usage.ts";

describe("endpointKey", () => {
  test("an api path loses its query, repository and numbers", () => {
    expect(endpointKey(["api", "repos/o/r/issues/12/comments?per_page=100"])).toBe("api repos/:repo/issues/:n/comments");
  });
  test("flag values are not the endpoint", () => {
    expect(endpointKey(["api", "-X", "PATCH", "-f", "a=b", "repos/o/r/issues/3"])).toBe("api repos/:repo/issues/:n");
  });
  test("other subcommands are their first two words", () => {
    expect(endpointKey(["pr", "view", "5", "--repo", "o/r"])).toBe("pr view");
  });
});

describe("CallCounter", () => {
  test("counts per endpoint, most-called first, on one line", () => {
    const counter = new CallCounter();
    counter.record(["api", "repos/o/r/issues/1"]);
    counter.record(["api", "repos/o/r/issues/2"]);
    counter.record(["api", "rate_limit"]);
    expect(counter.summary()).toBe("[gh-calls] total=3 api repos/:repo/issues/:n=2 api rate_limit=1");
  });
  test("says nothing when nothing was called", () => {
    expect(new CallCounter().summary()).toBe("");
  });
});

describe("rate limit", () => {
  const response = { resources: { core: { limit: 1000, used: 40, remaining: 960, reset: 1_800_000_000 } } };
  test("formats limit, used, remaining and reset", () => {
    expect(rateLimitLine("start", parseCoreRateLimit(response)!, "2027-01-15T08:00:00.000Z")).toBe(
      "[rate-limit] start core.limit=1000 core.used=40 core.remaining=960 core.reset=2027-01-15T08:00:00.000Z",
    );
  });
  test("a response without core is null", () => {
    expect(parseCoreRateLimit({ resources: {} })).toBeNull();
    expect(parseCoreRateLimit(null)).toBeNull();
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
  test("a torn or blank line is skipped, and no lines make an empty record", () => {
    expect(buildGhCallRecord(["", "{\"counts\":{\"a\":", ghCallLine({ counts: { a: 1 } })], env, "t").counts).toEqual({ a: 1 });
    const empty = buildGhCallRecord([], env, "t");
    expect(empty.counts).toEqual({});
    expect(empty.coreUsed).toBeUndefined();
  });
});

describe("CallCounter.snapshot", () => {
  test("is the tally by endpoint", () => {
    const counter = new CallCounter();
    counter.record(["pr", "view", "1"]);
    counter.record(["pr", "view", "2"]);
    expect(counter.snapshot()).toEqual({ "pr view": 2 });
  });
});
