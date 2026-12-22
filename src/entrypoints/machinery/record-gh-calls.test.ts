import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const script = join(import.meta.dir, "record-gh-calls.ts");

describe("record-gh-calls.ts", () => {
  test("sums the job's file into gh-calls-<job>.json and logs the total", () => {
    const dir = mkdtempSync(join(tmpdir(), "record-gh-"));
    const file = join(dir, "gh-calls.jsonl");
    writeFileSync(file, '{"coreUsed":{"start":5}}\n{"counts":{"pr view":2}}\n{"counts":{"pr view":1}}\n{"coreUsed":{"end":9}}\n');
    const proc = Bun.spawnSync({
      cmd: [process.execPath, script, "--out-dir", dir],
      env: { ...process.env, ATOMATON_GH_CALLS_FILE: file, GITHUB_RUN_ID: "7", GITHUB_RUN_ATTEMPT: "1", GITHUB_WORKFLOW: "Patrol", GITHUB_JOB: "scan" },
    });
    expect(proc.stdout.toString()).toBe("[gh-calls] workflow=Patrol job=scan total=3\n");
    const record = JSON.parse(readFileSync(join(dir, "gh-calls-scan.json"), "utf8"));
    expect(record).toMatchObject({ runId: "7", job: "scan", counts: { "pr view": 3 }, coreUsed: { start: 5, end: 9 } });
  });
});
