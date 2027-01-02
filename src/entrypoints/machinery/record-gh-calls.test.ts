import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { GhCallRecord } from "../../domain/record/gh-calls.ts";
import type { DataChanges } from "./lib/atomaton-data.ts";
import { hermeticEnv, repositoryAt } from "./testing/harness.ts";
import { keepGhCallRecord, type KeepDeps } from "./record-gh-calls.ts";

const script = join(import.meta.dir, "record-gh-calls.ts");

function run(dir: string, args: string[], env: Record<string, string> = {}) {
  const file = join(dir, "gh-calls.jsonl");
  writeFileSync(file, '{"coreUsed":{"start":5}}\n{"counts":{"pr view":2}}\n{"counts":{"pr view":1}}\n{"coreUsed":{"end":9}}\n');
  return Bun.spawnSync({
    cmd: [process.execPath, script, "--out-dir", dir, ...args],
    cwd: dir,
    // The ceiling keeps git from finding a repository above the temp dir.
    env: { ...hermeticEnv(), GIT_CEILING_DIRECTORIES: tmpdir(), ATOMATON_GH_CALLS_FILE: file, GITHUB_RUN_ID: "7", GITHUB_RUN_ATTEMPT: "1", GITHUB_WORKFLOW: "Patrol", GITHUB_JOB: "scan", ...env },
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

  /**
   * The step's `timeout-minutes` ends a push that hangs, and nothing after that line runs.
   * The push here hangs on purpose: its transport sleeps. The file must already be there.
   */
  test("a push that hangs until the step is ended has already left the artifact's file", async () => {
    const dir = mkdtempSync(join(tmpdir(), "record-gh-"));
    const git = (...args: string[]) => Bun.spawnSync({ cmd: ["git", ...args], cwd: dir });
    git("init", "-q");
    // A server that accepts the connection and never answers.
    const silent = Bun.serve({ port: 0, hostname: "127.0.0.1", fetch: () => new Promise<Response>(() => {}) });
    const file = join(dir, "gh-calls.jsonl");
    writeFileSync(file, '{"counts":{"pr view":2}}\n');
    const proc = Bun.spawn({
      cmd: [process.execPath, script, "--out-dir", dir, "--push", "true"],
      cwd: dir,
      env: {
        ...hermeticEnv(),
        GIT_CEILING_DIRECTORIES: tmpdir(),
        GITHUB_SERVER_URL: `http://127.0.0.1:${silent.port}`,
        GITHUB_REPOSITORY: "owner/repo",
        ATOMATON_GH_CALLS_FILE: file,
        GITHUB_RUN_ID: "7",
        GITHUB_RUN_ATTEMPT: "1",
        GITHUB_WORKFLOW: "Patrol",
        GITHUB_JOB: "scan",
      },
      stdout: "pipe",
    });
    try {
      const out = join(dir, "gh-calls-scan.json");
      for (let i = 0; i < 100 && !existsSync(out); i++) await Bun.sleep(100);
      await Bun.sleep(500);
      // Still pushing: what is on disk now is what the upload gets if the step is ended here.
      expect(proc.exitCode).toBeNull();
      expect(JSON.parse(readFileSync(out, "utf8"))).toMatchObject({ runId: "7", job: "scan" });
    } finally {
      proc.kill();
      silent.stop(true);
    }
  }, 20_000);

  // Not a git checkout, so the push cannot land.
  test("a push that cannot land still exits 0 and leaves the artifact's file", () => {
    const dir = mkdtempSync(join(tmpdir(), "record-gh-"));
    const proc = run(dir, ["--push", "true"], repositoryAt(dir));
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
      remove: (path) => delete files[path],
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

  test("the artifact's file is written before the push starts, and removed once it lands", () => {
    let atPush: string[] = [];
    const d = deps(() => {
      atPush = Object.keys(d.files);
      return undefined;
    });
    expect(keepGhCallRecord(record, { push: true, outDir: "out" }, d.kept)).toBe("pushed");
    expect(atPush).toEqual([join("out", "gh-calls-route.json")]);
    expect(d.files).toEqual({});
  });

  test("a file that cannot be removed after the push still counts as pushed", () => {
    const d = deps(() => undefined);
    d.kept.remove = () => {
      throw new Error("busy");
    };
    expect(keepGhCallRecord(record, { push: true, outDir: "out" }, d.kept)).toBe("pushed");
    expect(d.lines.at(-1)).toContain("could not remove the artifact's file");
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
