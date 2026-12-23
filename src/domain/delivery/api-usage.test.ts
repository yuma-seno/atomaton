import { describe, expect, test } from "bun:test";
import { CallCounter, endpointKey, parseCoreRateLimit, parseGraphqlRateLimit, rateLimitLine } from "./api-usage.ts";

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
  test("a 304 is still a call, and the line says how many were not spent", () => {
    const counter = new CallCounter();
    counter.record(["api", "repos/o/r/issues/1"]);
    counter.record(["api", "repos/o/r/issues/1"]);
    counter.recordNotModified();
    expect(counter.notModified).toBe(1);
    expect(counter.summary()).toBe("[gh-calls] total=2 not-modified=1 api repos/:repo/issues/:n=2");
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
  test("graphql is read from its own bucket", () => {
    const both = { resources: { ...response.resources, graphql: { limit: 5000, used: 7, remaining: 4993, reset: 1_800_000_000 } } };
    expect(parseGraphqlRateLimit(both)?.used).toBe(7);
    expect(parseCoreRateLimit(both)?.used).toBe(40);
    expect(parseGraphqlRateLimit(response)).toBeNull();
  });
  test("a response without core is null", () => {
    expect(parseCoreRateLimit({ resources: {} })).toBeNull();
    expect(parseCoreRateLimit(null)).toBeNull();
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
