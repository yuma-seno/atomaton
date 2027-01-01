/**
 * atomaton-data.test.ts — what `saveWorkspace` carries into the snapshot, and what it
 * must survive on the way.
 *
 * ## Why the fixture is shaped like a real workspace
 *
 * The workspace is written by the tool user and saved by the runner, so the save has to
 * cope with files it cannot read -- and the agent may leave a clone in there, which
 * brings a `.git` whose pack files are read-only and whose promisor file is 0600. The
 * fixture is exactly that, because both properties are invisible to a tree of plain
 * 0644 files and only one of the two is about permissions.
 *
 * ## Why the unreadable file is `chmod 000`
 *
 * A 0600 file owned by the tool user reads to the runner exactly as a 000 file owned by
 * somebody else reads to the test process: no access at all. Root reads everything, so
 * on a root-run suite the tests that depend on an unreadable file report nothing -- they
 * are skipped rather than passed, because a green one would be claiming to have measured
 * something it could not.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, removeTemp, scriptPath, repositoryAt, serveAsRepository } from "../testing/harness.ts";
import type { StoredSessionRefs } from "./atomaton-data.ts";

/** Whether a mode can stop this process reading a file. Root is the exception. */
const RUNS_AS_ROOT = process.getuid?.() === 0;

let root: string;
let origin: string;
let repo: string;
let workspace: string;

/** `git` in a temp repository, with the ambient repository's variables removed. */
function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
}

function save(): { status: number | null; stderr: string } {
  const result = spawnSync(
    "bun",
    ["run", scriptPath("save-workspace.ts"), "--root-issue", "7", "--source", workspace],
    { encoding: "utf8", cwd: repo, env: { ...hermeticEnv(), ...repositoryAt(root) } },
  );
  return { status: result.status, stderr: result.stderr };
}

/** Every path on the branch, as `git ls-tree -r` prints it. */
function snapshot(): string {
  return git(origin, "ls-tree", "-r", "atomaton-data");
}

/** A file of `content` at `path`, made read-only or unreadable as asked. */
function fileAt(path: string, content: string, mode?: number): void {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, content);
  if (mode !== undefined) chmodSync(path, mode);
}

/**
 * A workspace holding a clone: its `.git` with a read-only pack and a promisor file
 * nobody but its owner can read, the files it checked out, and the agent's own notes.
 */
function cloneInWorkspace(promisorMode: number): void {
  const pack = join(workspace, "data-branch", ".git", "objects", "pack");
  fileAt(join(workspace, "notes.md"), "agent notes\n");
  fileAt(join(workspace, "data-branch", "README.md"), "checked out\n");
  fileAt(join(pack, "pack-7698.pack"), "pack\n", 0o444);
  fileAt(join(pack, "pack-7698.promisor"), "promisor\n", promisorMode);
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "atomaton-data-test-"));
  origin = join(root, "origin.git");
  repo = join(root, "repo");
  workspace = join(root, "workspace");

  // A bare repository standing in for `origin`, and a checkout whose `cwd` is what
  // `saveWorkspace`'s own `git` calls run in.
  mkdirSync(origin);
  git(origin, "init", "--quiet", "--bare");
  serveAsRepository(root, origin);
  mkdirSync(repo);
  git(repo, "init", "--quiet", "--initial-branch=main");
  git(repo, "config", "user.email", "test@example.com");
  git(repo, "config", "user.name", "Test");
  fileAt(join(repo, "README.md"), "the repository\n");
  git(repo, "add", "--all");
  git(repo, "commit", "--quiet", "-m", "seed");
  git(repo, "remote", "add", "origin", origin);
  // The branch the workspace is written to, created the way `saveSession` creates it.
  git(repo, "push", "--quiet", "origin", "HEAD:refs/heads/atomaton-data");
  git(repo, "fetch", "--quiet", "origin", "atomaton-data");
});

afterEach(() => {
  removeTemp(root);
});

describe("saveWorkspace", () => {
  test.skipIf(RUNS_AS_ROOT)(
    "saves the snapshot when a clone in the workspace holds a promisor file this user cannot read",
    () => {
      cloneInWorkspace(0o000);

      const { status, stderr } = save();

      expect(status, `save-workspace.ts exited ${status}:\n${stderr}`).toBe(0);
      expect(stderr, "the snapshot is saved, not warned about").not.toContain("WARN");
      const tree = snapshot();
      expect(tree, "the agent's own notes are the point of the snapshot").toContain(
        "workspace/issue-7/notes.md",
      );
      // Without its `.git`, a clone is ordinary files: what the agent checked out is
      // carried, where a commit holding the `.git` would record a gitlink and restore
      // an empty directory.
      expect(tree).toContain("workspace/issue-7/data-branch/README.md");
      expect(tree, "a commit cannot hold a repository's own metadata").not.toContain(".git/");
      expect(
        tree.split("\n").filter((line) => line.startsWith("160000")),
        "a gitlink restores as an empty directory, so it must not be what a workspace becomes",
      ).toEqual([]);
    },
  );

  test.skipIf(RUNS_AS_ROOT)(
    "keeps the rest of the workspace when one file cannot be read, and names it",
    () => {
      fileAt(join(workspace, "notes.md"), "agent notes\n");
      fileAt(join(workspace, "secret.bin"), "0600 for the tool user\n", 0o000);

      const { status, stderr } = save();

      expect(status, `save-workspace.ts exited ${status}:\n${stderr}`).toBe(0);
      const tree = snapshot();
      expect(tree, "one unreadable file must not cost the snapshot").toContain(
        "workspace/issue-7/notes.md",
      );
      expect(tree).not.toContain("secret.bin");
      expect(stderr, "what was left behind has to be visible in the run log").toContain(
        "secret.bin",
      );
    },
  );

  test("carries the rest of the workspace unchanged, executable files included", () => {
    fileAt(join(workspace, "notes.md"), "agent notes\n");
    fileAt(join(workspace, "probe/check.sh"), "#!/bin/sh\nexit 0\n", 0o755);

    const { status, stderr } = save();

    expect(status, `save-workspace.ts exited ${status}:\n${stderr}`).toBe(0);
    const tree = snapshot();
    expect(
      tree.split("\n").filter((line) => line.endsWith("\tworkspace/issue-7/probe/check.sh")),
      "an executable the agent left is still executable",
    ).toEqual([expect.stringContaining("100755")]);
    expect(tree).toContain("workspace/issue-7/notes.md");
  });

  test("carries a symlink as a symlink, dangling or not", () => {
    fileAt(join(workspace, "notes.md"), "agent notes\n");
    fileAt(join(workspace, "real.md"), "the target\n");
    symlinkSync("real.md", join(workspace, "link.md"));
    // A dangling link is ordinary in a workspace -- a build's shim whose target the
    // agent deleted. Following it would fail the copy; storing it is exact.
    symlinkSync("gone.md", join(workspace, "dangling.md"));

    const { status, stderr } = save();

    expect(status, `save-workspace.ts exited ${status}:\n${stderr}`).toBe(0);
    const stored = git(origin, "ls-tree", "-r", "atomaton-data");
    expect(stored).toContain("120000 blob");
    expect(stored).toContain("workspace/issue-7/link.md");
    expect(stderr, "a dangling link is stored, not warned about").not.toContain("dangling.md");
  });

  /**
   * The other side of the `.git` skip: a prefix that ALREADY holds what the old code
   * committed for a nested repository.
   *
   * Bookkeeping one of those the old way gives a GITLINK, and at that path the worktree
   * holds an empty directory rather than a file. `git add --all` does not notice files
   * beneath it -- the index keeps the gitlink and everything under it is dropped with no
   * failure and no warning. The whole prefix has to be cleared from the index first.
   */
  test("replaces a gitlink the previous snapshot left at the same path", () => {
    // A repository, so its commit id is one git can record as a gitlink.
    const nested = join(root, "nested");
    mkdirSync(nested);
    git(nested, "init", "--quiet", "--initial-branch=main");
    git(nested, "config", "user.email", "test@example.com");
    git(nested, "config", "user.name", "Test");
    fileAt(join(nested, "a.md"), "a\n");
    git(nested, "add", "--all");
    git(nested, "commit", "--quiet", "-m", "c");

    git(repo, "worktree", "add", "--quiet", "--detach", join(root, "seed"), "origin/atomaton-data");
    const seed = join(root, "seed");
    fileAt(join(seed, "workspace/issue-7/old-notes.md"), "the previous run's notes\n");
    git(seed, "add", "--all");
    git(seed, "update-index", "--add", "--cacheinfo",
      `160000,${git(nested, "rev-parse", "HEAD")},workspace/issue-7/data-branch`);
    git(seed, "commit", "--quiet", "-m", "snapshot from before the .git skip");
    git(seed, "push", "--quiet", "origin", "HEAD:refs/heads/atomaton-data");

    // The workspace this run leaves: ordinary files where that gitlink was.
    cloneInWorkspace(0o644);
    writeFileSync(join(workspace, "data-branch", "README.md"), "what the agent checked out\n");

    const { status, stderr } = save();

    expect(status, `save-workspace.ts exited ${status}:\n${stderr}`).toBe(0);
    const tree = snapshot();
    expect(
      tree.split("\n").filter((line) => line.startsWith("160000")),
      "the gitlink has to be replaced, or every file beneath it is dropped",
    ).toEqual([]);
    expect(tree).toContain("workspace/issue-7/data-branch/README.md");
    expect(tree, "the rest of the prefix is written as before").toContain(
      "workspace/issue-7/notes.md",
    );
    expect(tree, "a file the previous snapshot had and this one does not is still replaced").not.toContain(
      "old-notes.md",
    );
  });

  test.skipIf(RUNS_AS_ROOT)(
    "leaves the previous snapshot alone when the workspace cannot be read at all",
    () => {
      // A first save that works, so there is a previous snapshot to lose.
      fileAt(join(workspace, "notes.md"), "the first run's notes\n");
      expect(save().status).toBe(0);
      expect(snapshot()).toContain("workspace/issue-7/notes.md");

      // Whatever the reason -- a wrong ownership after a permissions change, a mount
      // that went away -- an unreadable source must not be staged as an empty tree.
      chmodSync(workspace, 0o000);
      try {
        const { status } = save();
        expect(status, "nothing to save is not the job's failure to report").toBe(0);
      } finally {
        chmodSync(workspace, 0o755);
      }
      expect(
        snapshot(),
        "an unreadable workspace would otherwise delete the snapshot the next run needs",
      ).toContain("workspace/issue-7/notes.md");
    },
  );

  /**
   * The defect palm #1313 reports: two runs on one issue's tree run at the same time,
   * each restores the same snapshot, and the later save replaced the prefix whole --
   * deleting the files the earlier run wrote that the later one never saw. Measured on
   * palm #252: designer's 08:18 save held 43 v3 files; engineer's 08:27 save, which
   * had restored the 08:07 snapshot, removed every one of them.
   *
   * The fix carries the restore's prefix tree id through to the save. A tree that
   * changed means a sibling saved mid-run, and the save is the union of the two
   * workspaces; an unchanged tree means nothing else ran, and replace semantics hold.
   */
  test("a sibling's mid-run save survives this run's save, and a quiet branch still replaces", () => {
    // This run restores from the tip as it stands: notes.md is the whole workspace.
    fileAt(join(workspace, "notes.md"), "this run's notes\n");
    expect(save().status).toBe(0);
    const treeAtRestore = git(origin, "rev-parse", "atomaton-data:workspace/issue-7");

    // A sibling saves while this run works: its workspace holds a file this run's
    // copy will never see, because the restore has already happened.
    fileAt(join(workspace, "notes.md"), "sibling overwrote nothing here\n");
    git(origin, "worktree", "add", "--quiet", "--detach", join(root, "sib"), "atomaton-data");
    const sib = join(root, "sib");
    git(sib, "config", "user.email", "test@example.com");
    git(sib, "config", "user.name", "Test");
    fileAt(join(sib, "workspace/issue-7/sibling.md"), "the sibling's work\n");
    git(sib, "add", "--all");
    git(sib, "commit", "--quiet", "-m", "sibling's save");
    // The sibling pushes: in the fixture the bare origin has no remotes of its own,
    // so the push is the sibling's commit recorded on the origin's branch directly.
    git(origin, "update-ref", "refs/heads/atomaton-data", git(sib, "rev-parse", "HEAD"));
    git(origin, "worktree", "remove", "--force", sib);
    rmSync(sib, { recursive: true, force: true });
    // Back to what THIS run's workspace holds -- the sibling's save touched the
    // branch, not this /tmp copy.
    fileAt(join(workspace, "notes.md"), "this run's notes\n");

    // The save carrying the tree it restored from merges rather than replaces.
    const merged = spawnSync(
      "bun",
      ["run", scriptPath("save-workspace.ts"), "--root-issue", "7", "--source", workspace,
        "--restored-tree", treeAtRestore],
      { encoding: "utf8", cwd: repo, env: { ...hermeticEnv(), ...repositoryAt(root) } },
    );
    expect(merged.status, `save-workspace.ts exited ${merged.status}:\n${merged.stderr}`).toBe(0);
    const tree = snapshot();
    expect(tree, "the sibling's file was never in this run's copy and must survive the save")
      .toContain("workspace/issue-7/sibling.md");
    expect(tree, "this run's own work is still saved").toContain("workspace/issue-7/notes.md");

    // And a quiet branch still replaces: the tree id a fresh restore would now read
    // -- the one after the merge save, no sibling since -- means nothing else ran,
    // so a deletion the agent made takes effect rather than being resurrected by
    // the merge branch.
    rmSync(join(workspace, "notes.md"));
    const quietTree = git(origin, "rev-parse", "atomaton-data:workspace/issue-7");
    const replace = spawnSync(
      "bun",
      ["run", scriptPath("save-workspace.ts"), "--root-issue", "7", "--source", workspace,
        "--restored-tree", quietTree],
      { encoding: "utf8", cwd: repo, env: { ...hermeticEnv(), ...repositoryAt(root) } },
    );
    expect(replace.status).toBe(0);
    expect(
      snapshot(),
      "a file the agent deleted is gone when the workspace tree is unchanged since the restore",
    ).not.toContain("workspace/issue-7/notes.md");
  });

  /**
   * git quotes unusual pathnames in `ls-tree` output unless `-z` is passed, and a
   * quoted `"workspace/issue-7/\346\227\245..."` matches nothing in `existsSync` and
   * nothing in `checkout` -- so the merge branch would drop exactly the sibling's
   * non-ASCII files, which is the failure this branch of the save exists to prevent.
   */
  test("a sibling's non-ASCII files survive the merge branch too", () => {
    fileAt(join(workspace, "notes.md"), "this run's notes\n");
    expect(save().status).toBe(0);
    const treeAtRestore = git(origin, "rev-parse", "atomaton-data:workspace/issue-7");

    fileAt(join(workspace, "notes.md"), "sibling overwrote nothing here\n");
    git(origin, "worktree", "add", "--quiet", "--detach", join(root, "sib"), "atomaton-data");
    const sib = join(root, "sib");
    git(sib, "config", "user.email", "test@example.com");
    git(sib, "config", "user.name", "Test");
    fileAt(join(sib, "workspace/issue-7/設計/メモ.md"), "the sibling's work\n");
    git(sib, "add", "--all");
    git(sib, "commit", "--quiet", "-m", "sibling's save");
    git(origin, "update-ref", "refs/heads/atomaton-data", git(sib, "rev-parse", "HEAD"));
    git(origin, "worktree", "remove", "--force", sib);
    rmSync(sib, { recursive: true, force: true });
    fileAt(join(workspace, "notes.md"), "this run's notes\n");

    const merged = spawnSync(
      "bun",
      ["run", scriptPath("save-workspace.ts"), "--root-issue", "7", "--source", workspace,
        "--restored-tree", treeAtRestore],
      { encoding: "utf8", cwd: repo, env: { ...hermeticEnv(), ...repositoryAt(root) } },
    );
    expect(merged.status, `save-workspace.ts exited ${merged.status}:\n${merged.stderr}`).toBe(0);
    // `snapshot()` reads `ls-tree` WITHOUT `-z`, so git quotes the path here exactly
    // as the un-fixed code saw it -- the assertion is over the unquoted raw listing,
    // which is what `restoreWorkspace`'s own `git archive` consumer acts on.
    const raw = git(origin, "ls-tree", "-r", "-z", "--name-only", "atomaton-data");
    expect(raw, "a quoted pathname is not a path: the file must come back under its own name")
      .toContain("workspace/issue-7/設計/メモ.md");
  });
});

/**
 * `listSessionRefs` in a child process, whose `cwd` is where its `git` calls run — the
 * store's reads are git's, so they run against the fixture's own origin.
 */
function listRefs(dir: string, cwd: string = repo): StoredSessionRefs {
  const script = `
    const { listSessionRefs } = await import(${JSON.stringify(join(import.meta.dir, "atomaton-data.ts"))});
    process.stdout.write(JSON.stringify(listSessionRefs(${JSON.stringify(dir)})));
  `;
  const proc = spawnSync("bun", ["-e", script], { encoding: "utf8", cwd, env: { ...hermeticEnv(), ...repositoryAt(cwd === repo ? root : cwd) } });
  if (proc.status !== 0) throw new Error(proc.stderr || proc.stdout);
  return JSON.parse(proc.stdout) as StoredSessionRefs;
}

/** A node's session, an archived predecessor beside it, and another node's session. */
function writeSessions(): void {
  const script = `
    const { saveSession } = await import(${JSON.stringify(join(import.meta.dir, "atomaton-data.ts"))});
    const failed = [
      saveSession("sessions/issue-42/engineer.json", "the session", "session: engineer"),
      saveSession("sessions/issue-42/archive/engineer-1.json", "the replaced session", "archive"),
      saveSession("sessions/issue-7/other.json", "another node", "elsewhere"),
    ].filter((why) => why !== undefined);
    if (failed.length > 0) { process.stderr.write(failed.join("\\n")); process.exit(1); }
  `;
  const proc = spawnSync("bun", ["-e", script], { encoding: "utf8", cwd: repo, env: { ...hermeticEnv(), ...repositoryAt(root) } });
  if (proc.status !== 0) throw new Error(proc.stderr || proc.stdout);
}

describe("listSessionRefs", () => {
  test("lists a node's sessions by path, and not the archive a later run replaced", () => {
    writeSessions();
    expect(listRefs("sessions/issue-42")).toEqual({ kind: "found", refs: ["sessions/issue-42/engineer.json"] });
  });

  test("a node with no session is an empty list, not a failure", () => {
    writeSessions();
    expect(listRefs("sessions/issue-99")).toEqual({ kind: "found", refs: [] });
  });

  test("a store nobody could reach is a failure, not an empty list", () => {
    const nowhere = mkdtempSync(join(tmpdir(), "atomaton-data-norepo-"));
    try {
      expect(listRefs("sessions/issue-42", nowhere).kind).toBe("failed");
    } finally {
      removeTemp(nowhere);
    }
  });
});
