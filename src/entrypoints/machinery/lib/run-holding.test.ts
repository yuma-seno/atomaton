import { describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { importable, removeTemp, runWithFakeGh } from "../testing/harness.ts";
import { claim, nodeRules, person } from "../testing/node-fixture.ts";

/** What the stop side says of #9, asked in a subprocess. */
function holding(comments: object[], liveRun: boolean): string {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-holding-"));
  const shim = join(dir, "shim.ts");
  writeFileSync(
    shim,
    `import { runHoldingOn } from "${importable(join(import.meta.dir, "run-holding.ts"))}";
console.log(runHoldingOn({ repo: "owner/repo", number: 9 }));\n`,
  );
  try {
    const run = runWithFakeGh(shim, [], { rules: nodeRules(9, comments, { liveRun }) });
    expect(run.status).toBe(0);
    return run.stdout.trim();
  } finally {
    removeTemp(dir);
  }
}

describe("runHoldingOn", () => {
  // The same thread the guard reads as free: the run that claimed it is gone.
  test("a claim no live run stands behind holds nothing", () => {
    expect(holding([person(100, "/engineer"), claim(101, 100)], false)).toBe("idle");
  });
});
