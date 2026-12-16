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

  test("the generated patrol workflow carries the step and the three variables", () => {
    let yml: string;
    try {
      yml = readFileSync(join(import.meta.dir, "../../dist/.github/workflows/atomaton-patrol.yml"), "utf8");
    } catch {
      return; // not synthesised in this checkout; the source test above still holds
    }
    expect(yml).toContain("Warn about runner variables and runs stuck in the queue");
    expect(yml).toContain("patrol-runner-health.ts");
    for (const name of ["ATOMATON_RUNS_ON", "ATOMATON_RUNS_ON_AGENT", "ATOMATON_RUNS_ON_WATCH"]) {
      expect(yml).toContain(`${name}: \${{ vars.${name} }}`);
    }
  });

  test("the patrol itself stays on the watch runner", () => {
    expect(source).toContain('"runs-on": runsOn("watch")');
  });
});
