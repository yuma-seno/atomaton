/**
 * The cap on retry pauses is for tests: a script run by `runWithFakeGh` has it, and no
 * generated workflow sets it, so production waits what it says it waits.
 */
import { expect, test } from "bun:test";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { PAUSE_CAP_VAR } from "../../src/adapters/runner/pause.ts";
import { runWithFakeGh } from "../../src/entrypoints/machinery/testing/harness.ts";

test("a script under test is given the cap, and no generated file that runs in production sets it", () => {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-pause-"));
  try {
    const script = join(dir, "print.ts");
    writeFileSync(script, `process.stdout.write(process.env.${PAUSE_CAP_VAR} ?? "unset");\n`);
    expect(runWithFakeGh(script).stdout).toBe("1");
    // A test that wants the production lengths says so, and is heard.
    expect(runWithFakeGh(script, [], { env: { [PAUSE_CAP_VAR]: "" } }).stdout).toBe("");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  const generated = (readdirSync("dist/.github", { recursive: true }) as string[]).filter((name) => /\.ya?ml$/.test(name));
  expect(generated.length).toBeGreaterThan(0);
  expect(generated.filter((name) => readFileSync(join("dist/.github", name), "utf8").includes(PAUSE_CAP_VAR))).toEqual([]);
});
