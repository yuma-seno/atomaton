import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, removeTemp, scriptPath } from "./testing/harness.ts";

describe("fetch-fonts.ts", () => {
  test("downloads that fail do not fail the step, and the set is reported incomplete", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-fetch-fonts-"));
    try {
      const output = join(dir, "output");
      // A proxy nothing listens on: every download fails without leaving the machine.
      const env = { ...hermeticEnv(), GITHUB_OUTPUT: output, HTTPS_PROXY: "http://127.0.0.1:9", NO_PROXY: "" };
      const result = spawnSync("bun", ["run", scriptPath("fetch-fonts.ts"), "--dir", join(dir, "fonts")], {
        encoding: "utf8",
        env,
      });
      expect(result.status, result.stderr).toBe(0);
      expect(readFileSync(output, "utf8")).toBe("complete=false\n");
    } finally {
      removeTemp(dir);
    }
  });
});
