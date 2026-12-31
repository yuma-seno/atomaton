/**
 * `commitDataChanges` against a real remote: one commit, and no lost record under contention.
 * `fetchDataTip` and `readDataFiles` against the same: the files asked for, and no others.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, removeTemp, repositoryAt, serveAsRepository } from "../testing/harness.ts";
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

/**
 * A job's checkout as `actions/checkout` leaves it: main only, over the network. `file://`
 * because a plain path hardlinks every object across, `atomaton-data`'s files included.
 */
function jobCheckout(name: string): string {
  const dir = join(root, name);
  git(root, "clone", "--quiet", "--single-branch", "--branch", "main", `file://${origin.replaceAll("\\", "/")}`, dir);
  return dir;
}

/** Whether `object` is in `repo` itself, without letting git go and fetch it. */
function holds(repo: string, object: string): boolean {
  try {
    execFileSync("git", ["cat-file", "-e", object], {
      cwd: repo,
      env: { ...hermeticEnv(), GIT_NO_LAZY_FETCH: "1" },
      stdio: "ignore",
    });
    return true;
  } catch {
    return false;
  }
}

const ident = ["-c", "user.name=t", "-c", "user.email=t@example.test"];

/** `origin` with a main branch only, as a job's checkout needs. Returns the seeder's checkout. */
function seedMain(): string {
  git(origin, "config", "uploadpack.allowFilter", "true");
  const seeder = clone("seeder");
  git(seeder, ...ident, "commit", "--quiet", "--allow-empty", "-m", "main");
  git(seeder, "push", "--quiet", "origin", "HEAD:refs/heads/main");
  return seeder;
}

/** `origin` with a main branch, and an `atomaton-data` already holding one stored file. */
function seed(): { stored: string } {
  const seeder = seedMain();
  git(seeder, "checkout", "--quiet", "--orphan", "atomaton-data");
  mkdirSync(join(seeder, "sessions"), { recursive: true });
  writeFileSync(join(seeder, "sessions", "big.json"), "x".repeat(100_000));
  git(seeder, "add", "sessions/big.json");
  git(seeder, ...ident, "commit", "--quiet", "-m", "data");
  git(seeder, "push", "--quiet", "origin", "atomaton-data");
  return { stored: git(seeder, "rev-parse", "HEAD:sessions/big.json") };
}

/** `commitDataChanges` in a child process, whose `cwd` is where its `git` calls run. */
function commit(cwd: string, changes: DataChanges): Promise<void> {
  const script = `
    const { commitDataChanges } = await import(${JSON.stringify(join(import.meta.dir, "atomaton-data.ts"))});
    const why = commitDataChanges(${JSON.stringify(changes)}, "metrics: test");
    if (why !== undefined) { process.stderr.write(why); process.exit(1); }
  `;
  return new Promise((resolve, reject) => {
    const proc = spawn("bun", ["-e", script], { cwd, env: { ...hermeticEnv(), ...repositoryAt(root) }, stdio: ["ignore", "ignore", "pipe"] });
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
  serveAsRepository(root, origin);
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

    await commit(repo, { writes: [{ path: "metrics/ledger.json", content: "ab" }] });
    expect(commits(), "changes the branch already holds make no commit").toBe(before + 1);
    expect(git(origin, "log", "-1", "--format=%an <%ae>", "atomaton-data")).toBe("GitHub Actions <action@github.com>");
  }, 30_000);

  // A job's scripts may run from inside the checkout; the paths are still the branch's.
  test("paths are from the branch's root wherever the job runs", async () => {
    const repo = clone("one");
    await commit(repo, { writes: [{ path: "metrics/records/a.json", content: "a" }] });
    const inside = join(repo, "src");
    mkdirSync(inside);

    await commit(inside, { writes: [{ path: "metrics/ledger.json", content: "a" }], deletes: ["metrics/records/a.json"] });

    expect(stored()).toEqual(["metrics/ledger.json"]);
  }, 30_000);

  // A job that only records its own calls has no use for the sessions on the branch,
  // which in production are hundreds of megabytes.
  test("a job's checkout commits without downloading the files already stored", async () => {
    const { stored: big } = seed();
    const job = jobCheckout("job");

    await commit(job, { writes: [{ path: "metrics/records/calls/1-1-route.json", content: "{}" }] });

    expect(stored()).toEqual(["metrics/records/calls/1-1-route.json", "sessions/big.json"]);
    expect(holds(job, big), "the stored session was not downloaded").toBe(false);
    expect(git(job, "config", "--get-regexp", "^remote\\.origin\\.").split("\n"), "later fetches in the job are not filtered").not.toContainEqual(
      expect.stringContaining("partialclonefilter"),
    );
  }, 30_000);

  // The runner restored its session from the branch, so it already holds it in full.
  test("a checkout that already holds the branch keeps fetching it in full", async () => {
    seed();
    const runner = clone("runner");
    const config = git(runner, "config", "--list", "--local");

    await commit(runner, { writes: [{ path: "metrics/records/tokens/7.json", content: "{}" }] });

    expect(stored()).toEqual(["metrics/records/tokens/7.json", "sessions/big.json"]);
    expect(git(runner, "config", "--list", "--local"), "nothing about the checkout changed").toBe(config);
  }, 30_000);

  // The branch does not exist yet either, so the writers also race to create it. Half
  // are jobs' checkouts, whose retries fetch the moved tip without its files.
  test("ten writers pushing at once lose no record", async () => {
    seedMain();
    const paths = Array.from({ length: 10 }, (_, i) => `metrics/records/calls/9-1-job-${i}.json`);
    const repos = paths.map((_, i) => (i % 2 === 0 ? jobCheckout(`writer-${i}`) : clone(`writer-${i}`)));

    await Promise.all(paths.map((path, i) => commit(repos[i]!, { writes: [{ path, content: path }] })));

    expect(stored()).toEqual(paths);
  }, 120_000);
});

/**
 * `fetchDataTip` then `readDataFiles` in a child process, as the collection runs them -- with
 * lazy fetching off, so a file the one batch did not bring is a failure here rather than a
 * download of its own that the test cannot see.
 */
function read(cwd: string, pathspecs: string[]): Promise<{ result: unknown; stderr: string }> {
  const script = `
    const { fetchDataTip, readDataFiles } = await import(${JSON.stringify(join(import.meta.dir, "atomaton-data.ts"))});
    const tip = fetchDataTip();
    process.stdout.write(JSON.stringify(tip.kind === "fetched" ? readDataFiles(${JSON.stringify(pathspecs)}) : tip));
  `;
  return new Promise((resolve, reject) => {
    const proc = spawn("bun", ["-e", script], { cwd, env: { ...hermeticEnv(), ...repositoryAt(root), GIT_NO_LAZY_FETCH: "1" }, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    proc.stdout.on("data", (chunk) => (stdout += chunk));
    proc.stderr.on("data", (chunk) => (stderr += chunk));
    proc.on("close", (code) => (code === 0 ? resolve({ result: JSON.parse(stdout), stderr }) : reject(new Error(stderr))));
  });
}

describe("readDataFiles", () => {
  // The collection reads the record files and a few ledger days out of a branch that is,
  // in production, hundreds of megabytes of sessions it has no use for.
  test("a job's checkout reads the files asked for, in one fetch, and downloads no others", async () => {
    const { stored: big } = seed();
    git(origin, "config", "uploadpack.allowAnySHA1InWant", "true");
    const writer = clone("writer");
    await commit(writer, {
      writes: [
        { path: "metrics/records/calls/1-1-a.json", content: "one" },
        { path: "metrics/records/tokens/2.json", content: "two\nlines" },
        { path: "metrics/ledger/2026-01-02.json", content: "{}" },
        { path: "metrics/ledger/2026-01-03.json", content: "not asked for" },
      ],
    });
    const job = jobCheckout("job");

    const { result, stderr } = await read(job, ["metrics/records", "metrics/ledger/2026-01-02.json", "metrics/ledger/2026-01-01.json"]);

    expect(result).toEqual({
      files: [
        { path: "metrics/ledger/2026-01-02.json", content: "{}" },
        { path: "metrics/records/calls/1-1-a.json", content: "one" },
        { path: "metrics/records/tokens/2.json", content: "two\nlines" },
      ],
    });
    expect(stderr, "the batch fetch worked").not.toContain("one by one");
    expect(holds(job, big), "the stored session was not downloaded").toBe(false);
    expect(holds(job, git(origin, "rev-parse", "atomaton-data:metrics/ledger/2026-01-03.json")), "a day not asked for was not downloaded").toBe(false);
  }, 60_000);

  test("a branch that does not exist yet is absent, not a failure", async () => {
    seedMain();
    expect((await read(jobCheckout("job"), ["metrics"])).result).toEqual({ kind: "absent" });
  }, 30_000);
});
