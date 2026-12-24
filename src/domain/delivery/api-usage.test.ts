import { describe, expect, test } from "bun:test";
import {
  CallCounter,
  endpointKey,
  looksRateLimited,
  parseCoreRateLimit,
  parseRateBuckets,
  parseGraphqlRateLimit,
  rateLimitLine,
  refusalLine,
  splitDebugStderr,
} from "./api-usage.ts";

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
  test("a call that made several requests counts as that many", () => {
    const counter = new CallCounter();
    counter.record(["api", "--paginate", "repos/o/r/labels"], 3);
    expect(counter.summary()).toBe("[gh-calls] total=3 api repos/:repo/labels=3");
  });
  test("says nothing when nothing was called", () => {
    expect(new CallCounter().summary()).toBe("");
  });
});

describe("rate limit", () => {
  const response = {
    resources: {
      core: { limit: 1000, used: 40, remaining: 960, reset: 10 },
      graphql: { limit: 5000, used: 4990, remaining: 10, reset: 20 },
    },
  };
  const iso = (s: number) => `t${s}`;
  test("formats limit, used, remaining and reset of core and graphql", () => {
    expect(rateLimitLine("start", parseCoreRateLimit(response)!, iso, parseGraphqlRateLimit(response))).toBe(
      "[rate-limit] start core.limit=1000 core.used=40 core.remaining=960 core.reset=t10 graphql.limit=5000 graphql.used=4990 graphql.remaining=10 graphql.reset=t20",
    );
  });
  test("without graphql, shows core alone", () => {
    expect(rateLimitLine("end", parseCoreRateLimit(response)!, iso, parseGraphqlRateLimit({ resources: { core: response.resources.core } }))).toBe(
      "[rate-limit] end core.limit=1000 core.used=40 core.remaining=960 core.reset=t10",
    );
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

describe("splitDebugStderr", () => {
  test("counts one request per `Request to` line and keeps only what gh would print without debug", () => {
    const stderr = [
      "[git remote -v]",
      "[git.exe config --get-regexp ^remote\\..*\\.gh-resolved$]",
      "* Request at 2026-12-23 18:57:33 +0900 JST",
      "* Request to https://api.github.com/repos/o/r/labels?per_page=5",
      "* Request took 365ms",
      "* Request at 2026-12-23 18:57:34 +0900 JST",
      "* Request to https://api.github.com/repositories/1/labels?per_page=5&page=2",
      "* Request took 200ms",
      "gh: Not Found (HTTP 404)",
    ].join("\r\n");
    expect(splitDebugStderr(stderr)).toEqual({ requests: 2, stderr: "gh: Not Found (HTTP 404)" });
  });
  test("stderr without debug lines is no request and comes back as it was", () => {
    expect(splitDebugStderr("")).toEqual({ requests: 0, stderr: "" });
  });
});

describe("a refusal", () => {
  const iso = (s: number) => `t${s}`;
  const buckets = parseRateBuckets({
    resources: {
      core: { limit: 5000, used: 5000, remaining: 0, reset: 10 },
      graphql: { limit: 5000, used: 3, remaining: 4997, reset: 20 },
      search: { limit: 30, used: 0, remaining: 30, reset: 30 },
      broken: { limit: 1 },
    },
  });
  test("every bucket with all four numbers is read", () => {
    expect(buckets.map((b) => b.name)).toEqual(["core", "graphql", "search"]);
    expect(parseRateBuckets(null)).toEqual([]);
    expect(parseRateBuckets({ resources: null })).toEqual([]);
  });
  test("is recognised by what gh says", () => {
    expect(looksRateLimited("gh: API rate limit exceeded for installation ID 1. (HTTP 403)")).toBe(true);
    expect(looksRateLimited("You have exceeded a secondary rate limit")).toBe(true);
    expect(looksRateLimited("gh: Too Many Requests (HTTP 429)")).toBe(true);
    expect(looksRateLimited("gh: Resource not accessible by integration (HTTP 403)")).toBe(false);
  });
  test("names the empty bucket", () => {
    expect(refusalLine("\ngh: API rate limit exceeded (HTTP 403)\n{...}", buckets, iso)).toBe(
      "[rate-limit] refused: gh: API rate limit exceeded (HTTP 403) -- empty: core -- core used=5000/5000 reset=t10, graphql used=3/5000 reset=t20",
    );
  });
  test("a refused GraphQL call shows how much core had left", () => {
    const graphqlEmpty = parseRateBuckets({
      resources: {
        core: { limit: 5000, used: 1195, remaining: 3805, reset: 10 },
        graphql: { limit: 5000, used: 5000, remaining: 0, reset: 20 },
        search: { limit: 30, used: 0, remaining: 30, reset: 30 },
      },
    });
    expect(refusalLine("gh: API rate limit exceeded for installation ID 1.", graphqlEmpty, iso)).toBe(
      "[rate-limit] refused: gh: API rate limit exceeded for installation ID 1. -- empty: graphql -- core used=1195/5000 reset=t10, graphql used=5000/5000 reset=t20",
    );
  });
  test("with no bucket empty, says it was a secondary limit and shows core and graphql", () => {
    const full = buckets.map((b) => ({ ...b, remaining: 1 }));
    expect(refusalLine("secondary rate limit", full, iso)).toBe(
      "[rate-limit] refused: secondary rate limit -- no bucket empty, so a secondary limit -- core used=5000/5000 reset=t10, graphql used=3/5000 reset=t20",
    );
  });
  test("with no buckets read, says the buckets are unknown", () => {
    expect(refusalLine("rate limit", [], iso)).toBe("[rate-limit] refused: rate limit -- buckets unknown");
  });
});
