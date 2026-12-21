import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dir, "../../src/workflows/atomaton-patrol.wac.ts"), "utf8");

describe("atomaton-patrol runner health step", () => {
  test("runs the runner-health script, after the turns pass", () => {
    expect(source).toContain("patrol-runner-health.ts");
    expect(source.indexOf("patrolTurnsRef, {")).toBeLessThan(source.indexOf("patrolRunnerHealthRef, {"));
    expect(source).not.toContain("ATOMATON_RUNS_ON_AGENT");
  });

  test("the generated patrol workflow carries the step and no runner variables", () => {
    let yml: string;
    try {
      yml = readFileSync(join(import.meta.dir, "../../dist/.github/workflows/atomaton-patrol.yml"), "utf8");
    } catch {
      return; // not synthesised in this checkout; the source test above still holds
    }
    expect(yml).toContain("Report runs stuck in the queue");
    expect(yml).toContain("patrol-runner-health.ts");
    expect(yml).not.toContain("ATOMATON_RUNS_ON_AGENT");
  });

  test("the patrol itself stays on the watch runner", () => {
    expect(source).toContain('"runs-on": runsOn("watch")');
  });
});
