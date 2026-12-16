import { describe, expect, test } from "bun:test";
import { runsOnWarnings } from "./warn-runs-on.ts";

const GOOD = { ATOMATON_RUNS_ON: '["self-hosted","linux"]' };

describe("warnings about the runner variables", () => {
  test("a valid value on a private repository says nothing", () => {
    expect(runsOnWarnings(GOOD, true, {})).toEqual([]);
    expect(runsOnWarnings({}, false, {})).toEqual([]);
  });

  test("a value that is not a JSON array is reported", () => {
    for (const raw of ['["a"', "[]", "ubuntu-latest", '["a",1]']) {
      const warnings = runsOnWarnings({ ATOMATON_RUNS_ON_AGENT: raw }, true, {});
      expect(warnings.length, raw).toBe(1);
      expect(warnings[0]).toContain("ATOMATON_RUNS_ON_AGENT is invalid");
    }
  });

  test("a variable set on a public repository is reported as ignored", () => {
    const warnings = runsOnWarnings(GOOD, false, {});
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain("ignored");
  });

  test("a self-hosted runs_on in config.yaml is reported on a public repository only", () => {
    const config = {
      checks: { jobs: [{ name: "a", runs_on: ["self-hosted", "linux"] }, { name: "b", runs_on: "macos-latest" }] },
      deploy: { on_merge: [{ name: "d", runs_on: "self-hosted" }] },
    };
    const warnings = runsOnWarnings({}, false, config);
    expect(warnings).toHaveLength(2);
    expect(warnings[0]).toContain("checks.jobs[0].runs_on");
    expect(warnings[1]).toContain("deploy.on_merge[0].runs_on");
    expect(runsOnWarnings({}, true, config)).toEqual([]);
  });
});
