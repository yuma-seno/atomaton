/** `commitDataChanges` against a real remote: one commit, and no lost record under contention. */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, removeTemp } from "../testing/harness.ts";
import type { DataChanges } from "./atomaton-data.ts";

let root: string;
let origin: string;

const git = (cwd: string, ...args: string[]): string =>
  execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv(), stdio: ["ignore", "pipe", "pipe"] }).trim();

/** A checkout of its own, as each job has on its own runner. */
function clone(name: string): string {
  const dir = join(root, name);
  git(root, "clone", "--quiet", origin, dir);
  return dir;
}

/** `commitDataChanges` in a child process, whose `cwd` is where its `git` calls run. */
function commit(cwd: string, changes: DataChanges): Promise<void> {
  const script = `
    const { commitDataChanges } = await import(${JSON.stringify(join(import.meta.dir, "atomaton-data.ts"))});
    const why = commitDataChanges(${JSON.stringify(changes)}, "metrics: test");
    if (why !== undefined) { process.stderr.write(why); process.exit(1); }
  `;
  return new Promise((resolve, reject) => {
    const proc = spawn("bun", ["-e", script], { cwd, env: hermeticEnv(), stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";
    proc.stderr.on("data", (chunk) => (stderr += chunk));
    proc.on("close", (code) => (code === 0 ? resolve() : reject(new Error(stderr))));
  });
}

const stored = (): string[] => git(origin, "ls-tree", "-r", "--name-only", "atomaton-data").split("\n").filter(Boolean);
const commits = (): number => Number(git(origin, "rev-list", "--count", "atomaton-data"));

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "atomaton-data-commit-"));
  origin = join(root, "origin.git");
  git(root, "init", "--quiet", "--bare", "--initial-branch=main", origin);
});

afterEach(() => removeTemp(root));

describe("commitDataChanges", () => {
  test("several writes and deletes are pushed as one commit", async () => {
    const repo = clone("one");
    await commit(repo, { writes: [{ path: "metrics/records/a.json", content: "a" }, { path: "metrics/records/b.json", content: "b" }] });
    const before = commits();

    await commit(repo, {
      writes: [{ path: "metrics/ledger.json", content: "ab" }],
      deletes: ["metrics/records/a.json", "metrics/records/b.json", "metrics/records/already-gone.json"],
    });

    expect(commits()).toBe(before + 1);
    expect(stored()).toEqual(["metrics/ledger.json"]);
  }, 30_000);

  // The branch does not exist yet either, so the writers also race to create it.
  test("ten writers pushing at once lose no record", async () => {
    const paths = Array.from({ length: 10 }, (_, i) => `metrics/records/calls/9-1-job-${i}.json`);
    const repos = paths.map((_, i) => clone(`writer-${i}`));

    await Promise.all(paths.map((path, i) => commit(repos[i]!, { writes: [{ path, content: path }] })));

    expect(stored()).toEqual(paths);
  }, 120_000);
});
