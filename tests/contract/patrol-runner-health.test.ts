import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "../../src/workflows/atomaton-patrol.wac.ts"), "utf8");

describe("atomaton-patrol runner health step", () => {
  test("runs the runner-health script, after the turns pass, with the three variables as env", () => {
    expect(source).toContain("patrol-runner-health.ts");
    expect(source.indexOf("patrolTurnsRef, {")).toBeLessThan(source.indexOf("patrolRunnerHealthRef, {"));
    for (const name of ["ATOMATON_RUNS_ON", "ATOMATON_RUNS_ON_AGENT", "ATOMATON_RUNS_ON_WATCH"]) {
      expect(source).toContain(`${name}: "\${{ vars.${name} }}"`);
    }
  });

  test("the patrol itself stays on the watch runner", () => {
    expect(source).toContain('"runs-on": runsOn("watch")');
  });
});
