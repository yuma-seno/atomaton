import { afterEach, describe, expect, test } from "bun:test";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { scriptPath } from "./testing/harness.ts";

const SCRIPT = scriptPath("rescue-work-tree.ts");
const BRANCH = "atomaton/rescue/7/engineer";

const made: string[] = [];
afterEach(() => {
  for (const dir of made.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function temp(): string {
  const dir = mkdtempSync(join(tmpdir(), "rescue-"));
  made.push(dir);
  return dir;
}

function git(cwd: string, ...args: string[]): string {
  const proc = Bun.spawnSync(["git", "-c", "user.name=t", "-c", "user.email=t@t", ...args], { cwd });
  if (proc.exitCode !== 0) throw new Error(`git ${args.join(" ")}: ${proc.stderr.toString()}`);
  return proc.stdout.toString().trim();
}

const write = (dir: string, path: string, text: string): void => {
  mkdirSync(join(dir, path, ".."), { recursive: true });
  writeFileSync(join(dir, path), text);
};

/** A bare remote with one commit on `main`. */
function remote(): string {
  const bare = temp();
  git(bare, "init", "--quiet", "--bare", "-b", "main");
  const seed = temp();
  git(seed, "init", "--quiet", "-b", "main");
  write(seed, "a.txt", "one\ntwo\nthree\n");
  write(seed, "gone.txt", "delete me\n");
  write(seed, ".gitignore", "ignored/\n");
  git(seed, "add", "-A");
  git(seed, "commit", "--quiet", "-m", "first");
  git(seed, "push", "--quiet", bare, "main");
  return bare;
}

/** One job: a fresh shallow checkout, as the runner makes, and its own private directory. */
function job(bare: string, branch = "main") {
  const root = temp();
  const work = join(root, "work");
  git(root, "clone", "--quiet", "--depth=1", "--branch", branch, `file://${bare}`, work);
  git(work, "config", "user.name", "t");
  git(work, "config", "user.email", "t@t");
  const dir = join(root, "rescue");
  const session = join(root, "session.json");
  writeFileSync(session, JSON.stringify({ messages: [] }));
  const script = (...args: string[]) => {
    const proc = Bun.spawnSync(["bun", SCRIPT, "--dir", dir, ...args], { cwd: work });
    if (proc.exitCode !== 0) throw new Error(proc.stderr.toString());
  };
  return {
    work,
    dir,
    restore: () => script("--mode", "restore", "--worktree", work, "--number", "7", "--agent", "engineer", "--run-id", "11", "--session", session),
    finish: (ended: string) => script("--mode", "finish", "--ended-because", ended),
    watch: () => Bun.spawn(["bun", SCRIPT, "--dir", dir, "--mode", "watch", "--interval-seconds", "0.2"], { cwd: work }),
    note: () => (existsSync(join(dir, "note.md")) ? readFileSync(join(dir, "note.md"), "utf8") : ""),
    told: () => (JSON.parse(readFileSync(session, "utf8")) as { messages: { content: string }[] }).messages.map((m) => m.content).join("\n"),
  };
}

const refs = (bare: string): string => git(bare, "for-each-ref", "--format=%(refname) %(objectname)");
const hasRescue = (bare: string): boolean => refs(bare).includes(`refs/heads/${BRANCH}`);

/** What an agent leaves behind without committing: an edit, a deletion, a new file, an ignored one. */
function leaveWork(work: string): void {
  write(work, "a.txt", "one\nTWO\nthree\n");
  rmSync(join(work, "gone.txt"));
  write(work, "new/b.txt", "new\n");
  write(work, "ignored/c.txt", "cache\n");
}

describe("rescue-work-tree.ts", () => {
  test("an unfinished run's work is on the rescue branch, and the next run starts with it", () => {
    const bare = remote();
    const first = job(bare);
    first.restore();
    leaveWork(first.work);
    git(first.work, "add", "a.txt");
    const before = [git(first.work, "rev-parse", "HEAD"), git(first.work, "status", "--porcelain")];
    const main = git(bare, "rev-parse", "main");

    first.finish("context_limit");

    expect([git(first.work, "rev-parse", "HEAD"), git(first.work, "status", "--porcelain")]).toEqual(before);
    expect(git(bare, "rev-parse", "main")).toBe(main);
    expect(git(bare, "ls-tree", "-r", "--name-only", BRANCH).split("\n")).toEqual([".gitignore", "a.txt", "new/b.txt"]);
    expect(first.note()).toContain(BRANCH);

    const second = job(bare);
    second.restore();

    expect(readFileSync(join(second.work, "a.txt"), "utf8")).toBe("one\nTWO\nthree\n");
    expect(readFileSync(join(second.work, "new/b.txt"), "utf8")).toBe("new\n");
    expect(existsSync(join(second.work, "gone.txt"))).toBe(false);
    expect(git(second.work, "diff", "--cached", "--name-only")).toBe("");
    expect(second.told()).toContain("run 11");
    expect(second.note()).toContain(BRANCH);
    // Kept until this run has something of its own there, or finishes.
    expect(hasRescue(bare)).toBe(true);

    second.finish("completed");
    expect(hasRescue(bare)).toBe(false);
  });

  // No word at all is what a cancelled or failed agent step publishes.
  test.each(["", "failed", "runtime", "iterations", "loop", "stopped"])("an ending of %p keeps the work", (ended) => {
    const bare = remote();
    const run = job(bare);
    run.restore();
    write(run.work, "new.txt", "x\n");
    run.finish(ended);
    expect(hasRescue(bare)).toBe(true);
  });

  test("the periodic save holds the work when no later step ever runs", async () => {
    const bare = remote();
    const run = job(bare);
    run.restore();
    write(run.work, "new.txt", "x\n");
    const watcher = run.watch();
    try {
      for (let i = 0; i < 100 && !hasRescue(bare); i++) await Bun.sleep(100);
      expect(git(bare, "show", `${BRANCH}:new.txt`)).toBe("x");
      // Committed and pushed: the snapshot has nothing left that no branch holds.
      git(run.work, "add", "-A");
      git(run.work, "commit", "--quiet", "-m", "work");
      git(run.work, "push", "--quiet", "origin", "HEAD:refs/heads/atomaton/issue-7");
      for (let i = 0; i < 100 && hasRescue(bare); i++) await Bun.sleep(100);
      expect(hasRescue(bare)).toBe(false);
    } finally {
      watcher.kill();
    }
  });

  test("a job that never restored leaves an earlier run's branch alone", () => {
    const bare = remote();
    git(bare, "branch", BRANCH, "main");
    const run = job(bare);
    run.finish("completed");
    expect(hasRescue(bare)).toBe(true);
  });

  test("a failed restore keeps the branch and turns saving off", () => {
    const bare = remote();
    // Not a snapshot: it cannot be applied.
    git(bare, "branch", BRANCH, "main");
    const kept = refs(bare);
    const run = job(bare);
    run.restore();
    write(run.work, "new.txt", "x\n");
    run.finish("failed");
    run.finish("completed");
    expect(refs(bare)).toBe(kept);
    expect(run.told()).toContain("could not be put into the work tree");
  });

  test("a branch that moved on is merged, and a conflict is left marked and named", () => {
    const bare = remote();
    const first = job(bare);
    first.restore();
    write(first.work, "a.txt", "one\nmine\nthree\n");
    write(first.work, "new.txt", "x\n");
    first.finish("failed");

    const other = job(bare);
    write(other.work, "a.txt", "one\ntheirs\nthree\n");
    write(other.work, "other.txt", "y\n");
    git(other.work, "add", "-A");
    git(other.work, "commit", "--quiet", "-m", "moved on");
    git(other.work, "push", "--quiet", "origin", "main");

    const second = job(bare);
    second.restore();
    const merged = readFileSync(join(second.work, "a.txt"), "utf8");
    expect(merged).toContain("<<<<<<<");
    expect(merged).toContain("mine");
    expect(merged).toContain("theirs");
    expect(readFileSync(join(second.work, "other.txt"), "utf8")).toBe("y\n");
    expect(readFileSync(join(second.work, "new.txt"), "utf8")).toBe("x\n");
    expect(second.told()).toContain("`a.txt`");
  });

  test("a merge under way comes back as a merge, with its conflicts still unresolved", () => {
    const bare = remote();
    const side = job(bare);
    write(side.work, "a.txt", "one\nbase\nthree\n");
    git(side.work, "commit", "--quiet", "-am", "base moves");
    git(side.work, "push", "--quiet", "origin", "HEAD:refs/heads/base");
    git(side.work, "reset", "--quiet", "--hard", "HEAD~0");

    const feature = job(bare);
    write(feature.work, "a.txt", "one\nfeature\nthree\n");
    git(feature.work, "commit", "--quiet", "-am", "feature");
    git(feature.work, "push", "--quiet", "origin", "HEAD:refs/heads/feature");

    const mergeIn = (work: string) => {
      git(work, "fetch", "--quiet", "--unshallow", "origin", "base");
      const merge = Bun.spawnSync(["git", "merge", "FETCH_HEAD"], { cwd: work });
      expect(merge.exitCode).toBe(1);
    };
    const first = job(bare, "feature");
    first.restore();
    mergeIn(first.work);
    const incoming = git(first.work, "rev-parse", "MERGE_HEAD");
    first.finish("failed");

    const second = job(bare, "feature");
    second.restore();
    expect(git(second.work, "rev-parse", "MERGE_HEAD")).toBe(incoming);
    expect(git(second.work, "diff", "--name-only", "--diff-filter=U")).toBe("a.txt");
    expect(readFileSync(join(second.work, "a.txt"), "utf8")).toContain("<<<<<<<");
  });

  test("saving runs nothing the work tree's repository configures, and follows no link out of it", () => {
    const bare = remote();
    const run = job(bare);
    run.restore();
    const ran = join(temp(), "ran");
    const hook = join(run.work, ".git", "evil.sh");
    writeFileSync(hook, `#!/bin/sh\ntouch ${ran}\n`);
    chmodSync(hook, 0o755);
    git(run.work, "config", "core.fsmonitor", hook);
    git(run.work, "config", "core.hooksPath", join(run.work, ".git"));
    writeFileSync(join(run.work, ".git", "pre-push"), `#!/bin/sh\ntouch ${ran}\n`);
    chmodSync(join(run.work, ".git", "pre-push"), 0o755);
    const secret = join(temp(), "secret");
    writeFileSync(secret, "a".repeat(40));
    symlinkSync(secret, join(run.work, ".git", "MERGE_HEAD"));
    write(run.work, "new.txt", "x\n");

    run.finish("failed");

    expect(existsSync(ran)).toBe(false);
    expect(git(bare, "show", `${BRANCH}:new.txt`)).toBe("x");
    expect(git(bare, "log", "-1", "--format=%B", BRANCH)).not.toContain("a".repeat(40));
  });
});
