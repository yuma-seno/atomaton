import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { canaryVerdict, type CanaryFacts } from "./canary-verdict.ts";
import { hermeticEnv } from "./testing/harness.ts";

const good = (): CanaryFacts => ({
  tag: "v1.2.3",
  update: { conclusion: "success" },
  canaryVersion: "v1.2.3",
  headRuns: [
    { name: "check", status: "completed", conclusion: "success" },
    { name: "lint", status: "completed", conclusion: "skipped" },
  ],
  probe: { conclusion: "success" },
});

describe("canaryVerdict", () => {
  test("promotes when every fact is good", () => {
    expect(canaryVerdict(good())).toEqual({ verdict: "promote", reasons: [] });
  });

  const holds: [string, (f: CanaryFacts) => void, RegExp][] = [
    ["update run failed", (f) => (f.update = { conclusion: "failure" }), /update run/],
    ["update run missing", (f) => (f.update = null), /update run/],
    ["version is not the tag", (f) => (f.canaryVersion = "v1.2.2"), /v1\.2\.2.*v1\.2\.3/],
    ["version unreadable", (f) => delete f.canaryVersion, /version が読めない/],
    [
      "head run startup_failure",
      (f) => (f.headRuns = [{ name: "check", status: "completed", conclusion: "startup_failure" }]),
      /check.*startup_failure/,
    ],
    [
      "head run failure",
      (f) => (f.headRuns = [{ name: "e2e", status: "completed", conclusion: "failure" }]),
      /e2e.*failure/,
    ],
    ["head runs missing", (f) => delete f.headRuns, /run 一覧/],
    ["probe failed", (f) => (f.probe = { conclusion: "failure" }), /probe run が success ではない/],
    ["probe still running", (f) => (f.probe = { conclusion: null }), /probe run が success ではない/],
    ["probe did not start", (f) => (f.probe = { startFailure: "dispatch refused" }), /起動できなかった: dispatch refused/],
    ["probe missing", (f) => delete f.probe, /probe run の結果が入力にない/],
    ["tag missing", (f) => delete f.tag, /tag/],
  ];
  for (const [name, mutate, reason] of holds) {
    test(`holds: ${name}`, () => {
      const f = good();
      mutate(f);
      const v = canaryVerdict(f);
      expect(v.verdict).toBe("hold");
      expect(v.reasons.join("\n")).toMatch(reason);
    });
  }

  test("empty input holds", () => {
    expect(canaryVerdict(null).verdict).toBe("hold");
    expect(canaryVerdict({}).verdict).toBe("hold");
  });
});

describe("entrypoint", () => {
  const run = (input: string) =>
    JSON.parse(
      spawnSync("bun", ["run", new URL("./canary-verdict.ts", import.meta.url).pathname], {
        input,
        encoding: "utf8",
        env: hermeticEnv(),
      }).stdout,
    );

  test("reads stdin and prints JSON", () => {
    expect(run(JSON.stringify(good()))).toEqual({ verdict: "promote", reasons: [] });
  });

  test("unparseable stdin holds", () => {
    expect(run("not json").verdict).toBe("hold");
  });
});
