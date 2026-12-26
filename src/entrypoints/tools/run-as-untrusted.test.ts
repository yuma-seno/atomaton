import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";

const WRAPPER = join(import.meta.dir, "run_as_untrusted.sh");

describe("run_as_untrusted.sh", () => {
  test("gives the untrusted user its own bun cache in place of the tool user's", () => {
    const dir = mkdtempSync(join(tmpdir(), "untrusted-"));
    try {
      // Stands in for the drop: runs what follows `--` as whoever runs the test.
      const stubs: Record<string, string> = { sudo: 'while [ "$1" != -- ]; do shift; done; shift; exec "$@"', id: "echo 1000" };
      for (const [name, body] of Object.entries(stubs)) {
        writeFileSync(join(dir, name), `#!/bin/sh\n${body}\n`);
        chmodSync(join(dir, name), 0o755);
      }
      const run = spawnSync("bash", [WRAPPER, "env"], {
        encoding: "utf8",
        env: {
          PATH: `${dir}${delimiter}${process.env.PATH}`,
          ATOMATON_UNTRUSTED_USER: "someone",
          BUN_INSTALL_CACHE_DIR: "/tool-cache/bun",
          ATOMATON_UNTRUSTED_BUN_CACHE: "/shell-cache/bun",
        },
      });
      expect(run.status, run.stderr).toBe(0);
      expect(run.stdout.split("\n")).toContain("BUN_INSTALL_CACHE_DIR=/shell-cache/bun");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
