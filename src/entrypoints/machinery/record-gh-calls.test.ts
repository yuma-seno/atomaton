import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { GhCallRecord } from "../../domain/record/gh-calls.ts";
import type { DataChanges } from "./lib/atomaton-data.ts";
import { hermeticEnv } from "./testing/harness.ts";
import { keepGhCallRecord, type KeepDeps } from "./record-gh-calls.ts";

const script = join(import.meta.dir, "record-gh-calls.ts");

function run(dir: string, args: string[]) {
  const file = join(dir, "gh-calls.jsonl");
  writeFileSync(file, '{"coreUsed":{"start":5}}\n{"counts":{"pr view":2}}\n{"counts":{"pr view":1}}\n{"coreUsed":{"end":9}}\n');
  return Bun.spawnSync({
    cmd: [process.execPath, script, "--out-dir", dir, ...args],
    cwd: dir,
    // The ceiling keeps git from finding a repository above the temp dir.
    env: { ...hermeticEnv(), GIT_CEILING_DIRECTORIES: tmpdir(), ATOMATON_GH_CALLS_FILE: file, GITHUB_RUN_ID: "7", GITHUB_RUN_ATTEMPT: "1", GITHUB_WORKFLOW: "Patrol", GITHUB_JOB: "scan" },
  });
}

describe("record-gh-calls.ts", () => {
  test("sums the job's file into gh-calls-<job>.json and logs the total", () => {
    const dir = mkdtempSync(join(tmpdir(), "record-gh-"));
    const proc = run(dir, []);
    expect(proc.stdout.toString()).toBe("[gh-calls] workflow=Patrol job=scan total=3\n");
    const record = JSON.parse(readFileSync(join(dir, "gh-calls-scan.json"), "utf8"));
    expect(record).toMatchObject({ runId: "7", job: "scan", counts: { "pr view": 3 }, coreUsed: { start: 5, end: 9 } });
  });

  // Not a git checkout, so the push cannot land.
  test("a push that cannot land still exits 0 and leaves the artifact's file", () => {
    const dir = mkdtempSync(join(tmpdir(), "record-gh-"));
    const proc = run(dir, ["--push", "true"]);
    expect(proc.exitCode).toBe(0);
    expect(proc.stdout.toString()).toContain("[gh-calls] push failed, keeping an artifact:");
    expect(JSON.parse(readFileSync(join(dir, "gh-calls-scan.json"), "utf8"))).toMatchObject({ runId: "7", job: "scan" });
  });
});

describe("keepGhCallRecord", () => {
  const record: GhCallRecord = { runId: "7", attempt: "2", workflow: "Entry", job: "route", at: "2026-12-23T00:00:00Z", counts: { "pr view": 1 } };

  function deps(commit: KeepDeps["commit"]) {
    const commits: DataChanges[] = [];
    const files: Record<string, string> = {};
    const lines: string[] = [];
    const kept: KeepDeps = {
      commit: (changes, message) => {
        commits.push(changes);
        return commit(changes, message);
      },
      write: (path, content) => (files[path] = content),
      log: (line) => lines.push(line),
    };
    return { kept, commits, files, lines };
  }

  test("a pushed record is committed under its key and leaves no artifact", () => {
    const d = deps(() => undefined);
    expect(keepGhCallRecord(record, { push: true, outDir: "out" }, d.kept)).toBe("pushed");
    expect(d.commits).toEqual([{ writes: [{ path: "metrics/records/calls/7-2-route.json", content: `${JSON.stringify(record)}\n` }] }]);
    expect(d.files).toEqual({});
  });

  test("a matrix entry's index is part of the key", () => {
    const d = deps(() => undefined);
    keepGhCallRecord(record, { push: true, index: "3", outDir: "out" }, d.kept);
    expect(d.commits[0]?.writes?.[0]?.path).toBe("metrics/records/calls/7-2-route-3.json");
  });

  test("a failed push leaves the artifact's file and says why", () => {
    // What git prints for a push that lost every race: the reason is not the first line.
    const d = deps(
      () =>
        "could not push to atomaton-data: To https://github.com/o/r\n ! [rejected]        abc -> atomaton-data (fetch first)\nerror: failed to push some refs to 'https://github.com/o/r'",
    );
    expect(keepGhCallRecord(record, { push: true, outDir: "out" }, d.kept)).toBe("artifact");
    expect(Object.keys(d.files)).toEqual([join("out", "gh-calls-route.json")]);
    expect(d.lines).toEqual([
      "[gh-calls] push failed, keeping an artifact: could not push to atomaton-data: To https://github.com/o/r / ! [rejected]        abc -> atomaton-data (fetch first)",
    ]);
  });

  test("a push that throws leaves the artifact's file", () => {
    const d = deps(() => {
      throw new Error("disk full");
    });
    expect(keepGhCallRecord(record, { push: true, outDir: "out" }, d.kept)).toBe("artifact");
    expect(Object.keys(d.files)).toEqual([join("out", "gh-calls-route.json")]);
  });

  test("a record without a run id is never pushed", () => {
    const d = deps(() => undefined);
    expect(keepGhCallRecord({ ...record, runId: "" }, { push: true, outDir: "out" }, d.kept)).toBe("artifact");
    expect(d.commits).toEqual([]);
  });

  test("a job that does not push only leaves the artifact's file", () => {
    const d = deps(() => undefined);
    expect(keepGhCallRecord(record, { push: false, outDir: "out" }, d.kept)).toBe("artifact");
    expect(d.commits).toEqual([]);
    expect(Object.keys(d.files)).toEqual([join("out", "gh-calls-route.json")]);
  });
});
