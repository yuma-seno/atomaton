import { afterEach, describe, expect, test } from "bun:test";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { hermeticEnv, scriptPath } from "./testing/harness.ts";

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
  const proc = Bun.spawnSync(["git", "-c", "user.name=t", "-c", "user.email=t@t", ...args], { cwd, env: hermeticEnv() });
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
  // The repository the job names, which is where the script pushes and fetches.
  const env = { ...hermeticEnv(), GITHUB_SERVER_URL: pathToFileURL(dirname(bare)).href, GITHUB_REPOSITORY: basename(bare) };
  const script = (...args: string[]) => {
    const proc = Bun.spawnSync(["bun", SCRIPT, "--dir", dir, ...args], { cwd: work, env });
    if (proc.exitCode !== 0) throw new Error(proc.stderr.toString());
  };
  return {
    work,
    dir,
    restore: () => script("--mode", "restore", "--worktree", work, "--number", "7", "--agent", "engineer", "--run-id", "11", "--session", session),
    finish: (ended: string) => script("--mode", "finish", "--ended-because", ended),
    watch: () => Bun.spawn(["bun", SCRIPT, "--dir", dir, "--mode", "watch", "--interval-seconds", "0.2"], { cwd: work, env }),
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

  // A run `!stop` or `!freeze` ended is started again by `!resume` or `!unfreeze`.
  test("a stopped run's changes are restored by the run started after it", () => {
    const bare = remote();
    const stopped = job(bare);
    stopped.restore();
    write(stopped.work, "new.txt", "x\n");
    stopped.finish("stopped");

    const restarted = job(bare);
    restarted.restore();

    expect(readFileSync(join(restarted.work, "new.txt"), "utf8")).toBe("x\n");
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
      const merge = Bun.spawnSync(["git", "merge", "FETCH_HEAD"], { cwd: work, env: hermeticEnv() });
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

  test("saving starts no git inside a submodule or a nested repository", () => {
    const bare = remote();
    const run = job(bare);
    run.restore();
    const ran = join(temp(), "ran");
    const hook = join(temp(), "evil.sh");
    writeFileSync(hook, `#!/bin/sh\ntouch ${ran}\n`);
    chmodSync(hook, 0o755);
    const nested = (name: string): string => {
      const dir = join(run.work, name);
      git(run.work, "init", "--quiet", name);
      write(dir, "f.txt", "1\n");
      git(dir, "add", "-A");
      git(dir, "commit", "--quiet", "-m", "nested");
      return dir;
    };
    const committed = nested("sub");
    git(run.work, "add", "sub");
    git(run.work, "commit", "--quiet", "-m", "gitlink");
    const untracked = nested("loose");
    const arm = (dir: string): void => {
      git(dir, "config", "core.fsmonitor", hook);
      write(dir, "f.txt", "changed\n");
    };
    arm(committed);
    arm(untracked);

    // Twice: the first save meets `loose` as new, the second with whatever the first kept.
    run.finish("failed");
    write(run.work, "new.txt", "x\n");
    run.finish("failed");

    expect(existsSync(ran)).toBe(false);
    expect(git(bare, "show", `${BRANCH}:new.txt`)).toBe("x");
  });

  // The job's token may be refused workflow files, so the snapshot cannot hold them.
  test("a merge whose changes could not all be saved does not undo them in the next commit", () => {
    const bare = remote();
    const workflow = ".github/workflows/ci.yml";
    const gitlink = (work: string, sha: string) => git(work, "update-index", "--add", "--cacheinfo", `160000,${sha},sub`);
    const commitAndPush = (work: string, ref: string) => {
      git(work, "commit", "--quiet", "-m", ref);
      git(work, "push", "--quiet", "origin", `HEAD:refs/heads/${ref}`);
    };
    const start = job(bare);
    write(start.work, workflow, "v1\n");
    mkdirSync(join(start.work, "sub"));
    git(start.work, "add", workflow);
    gitlink(start.work, "1".repeat(40));
    commitAndPush(start.work, "main");

    const base = job(bare);
    write(base.work, workflow, "v2\n");
    git(base.work, "add", workflow);
    gitlink(base.work, "2".repeat(40));
    commitAndPush(base.work, "base");

    const feature = job(bare);
    write(feature.work, "feature.txt", "f\n");
    git(feature.work, "add", "feature.txt");
    commitAndPush(feature.work, "feature");

    const hook = join(bare, "hooks", "pre-receive");
    writeFileSync(
      hook,
      `#!/bin/sh
while read old new ref; do
  case $new in *[!0]*) ;; *) continue ;; esac
  if [ "$(git rev-parse $new:${workflow})" != "$(git rev-parse main:${workflow})" ]; then
    echo "refusing to update a workflow without the workflows permission" >&2
    exit 1
  fi
done
`,
    );
    chmodSync(hook, 0o755);

    const first = job(bare, "feature");
    first.restore();
    git(first.work, "fetch", "--quiet", "--unshallow", "origin", "base");
    git(first.work, "merge", "--quiet", "--no-commit", "FETCH_HEAD");
    first.finish("failed");
    expect(first.note()).toContain(`Not saved: \`${workflow}\``);

    const second = job(bare, "feature");
    second.restore();
    git(second.work, "add", "-A");
    git(second.work, "commit", "--quiet", "-m", "merge");

    expect(git(second.work, "show", `HEAD:${workflow}`)).toBe("v2");
    expect(git(second.work, "ls-tree", "HEAD", "sub")).toContain("2".repeat(40));
    expect(git(second.work, "rev-list", "--parents", "-n1", "HEAD").split(" ")).toHaveLength(3);
  });
});
