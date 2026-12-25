import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../testing/fake-gh-env.ts";
import { hermeticEnv, importable, removeTemp } from "../testing/harness.ts";

/** `carryProvenance` against GitHub's answers: the reads it decides on, and the status it writes. */
function carry(kind: string, own: string[], broughtIn: string[]): { why: string; wrote: boolean } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-carry-"));
  const log = join(dir, "gh.log");
  const script = join(dir, "carry.ts");
  const files = (paths: string[]) => JSON.stringify({ count: paths.length, paths });
  writeFileSync(
    script,
    `import { githubQueuePorts } from ${JSON.stringify(importable(join(import.meta.dir, "merge-queue-ports.ts")))};
const pull = { number: 7, state: "open", head: "aaa", branch: "release/v1", base: "main", body: "",
  authoredByBot: true, intoDefaultBranch: true };
console.log(githubQueuePorts("o/r").carryProvenance(pull, ${JSON.stringify(kind)}, "bbb") ?? "");`,
  );
  try {
    const proc = Bun.spawnSync({
      cmd: [process.execPath, script],
      stdout: "pipe",
      stderr: "pipe",
      env: {
        ...hermeticEnv(),
        ATOMATON_FAKE_GH: FAKE_GH_IMPL,
        FAKE_GH_LOG: log,
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["compare/main...bbb"], stdout: files(own) },
          { match: ["compare/aaa...bbb"], stdout: files(broughtIn) },
          { match: ["statuses/bbb"], stdout: "{}" },
        ]),
      },
    });
    expect(proc.exitCode, proc.stderr.toString()).toBe(0);
    const wrote = existsSync(log) && readFileSync(log, "utf8").includes("repos/o/r/statuses/bbb");
    return { why: proc.stdout.toString().trim(), wrote };
  } finally {
    removeTemp(dir);
  }
}

describe("carrying the provenance status", () => {
  test("a head that still meets the job's conditions gets the status", () => {
    expect(carry("release", ["package.json"], [])).toEqual({ why: "", wrote: true });
  });

  test("an update the base has changed a path of gets none", () => {
    const { why, wrote } = carry("update", ["a.ts"], ["a.ts"]);
    expect(why).toContain("`a.ts`");
    expect(wrote).toBe(false);
  });
});
