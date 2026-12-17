import { describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, importable, runWithFakeGh, type FakeGhRule } from "../../entrypoints/machinery/testing/harness.ts";

/**
 * `syncAncestorBranches` against a fake `gh` and a real remote (the branch reads ask
 * git's `ls-remote`). The tree is #21 (root) ← #22 ← #23, and the run is on #23, so
 * #21's and #22's branches are the ancestors.
 */
const HERE = import.meta.dir;

type Sync = { kind: "synced"; advanced: string[] } | { kind: "held"; at: number } | { kind: "unknown"; why: string };

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
}

function makeRemote(branches: string[]): { root: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-ancestor-sync-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  git(root, "init", "--bare", "--initial-branch=main", remote);
  git(root, "init", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "main");
  for (const branch of branches) {
    git(seed, "branch", branch);
    git(seed, "push", "origin", branch);
  }
  const work = join(root, "work");
  git(root, "clone", remote, work);
  return { root, work };
}

function parentOf(issue: number, parent: number | null): FakeGhRule {
  return {
    match: ["graphql", `num=${issue}`],
    stdout: JSON.stringify({ data: { repository: { issue: { parent: parent === null ? null : { number: parent } } } } }),
  };
}

/** The branches origin lists for `issue`; the pull requests from them are none. */
function owns(issue: number, branch: string | null): FakeGhRule[] {
  const name = `atomaton/issue-${issue}`;
  return [
    {
      match: ["matching-refs", `heads/atomaton/issue-${issue}`],
      stdout: JSON.stringify(branch ? [{ ref: `refs/heads/${branch}`, object: { sha: "" } }] : []),
    },
    { match: ["pulls", `head=o:${name}`], stdout: "[]" },
  ];
}

const TREE: FakeGhRule[] = [parentOf(21, null), parentOf(22, 21), parentOf(23, 22)];

function sync(work: string, rules: FakeGhRule[]): { value: Sync; merges: string[][] } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-ancestor-sync-shim-"));
  const file = join(dir, "shim.ts");
  writeFileSync(
    file,
    [
      `const mod = await import(${JSON.stringify(importable(join(HERE, "ancestor-sync.ts")))});`,
      `process.stdout.write(JSON.stringify(mod.syncAncestorBranches("o/r", 23)));`,
    ].join("\n"),
  );
  try {
    const r = runWithFakeGh(file, [], { cwd: work, rules });
    if (r.status !== 0) throw new Error(`shim failed: ${r.stderr || r.stdout}`);
    return {
      value: JSON.parse(r.stdout) as Sync,
      merges: r.ghCalls.filter((argv) => argv.some((arg) => arg.endsWith("/merges"))),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  }
}

/** The `base=` and `head=` a merges call carried. */
function mergeOf(argv: string[]): { base: string; head: string } {
  const field = (key: string) => argv.find((arg) => arg.startsWith(`${key}=`))!.slice(key.length + 1);
  return { base: field("base"), head: field("head") };
}

describe("syncAncestorBranches", () => {
  test("merges the base into the grandparent first, then the grandparent into the parent", () => {
    const { root, work } = makeRemote(["atomaton/issue-21", "atomaton/issue-22"]);
    try {
      const { value, merges } = sync(work, [
        ...TREE,
        ...owns(21, "atomaton/issue-21"),
        ...owns(22, "atomaton/issue-22"),
        { match: ["merges"], stdout: "" },
      ]);
      expect(value).toEqual({ kind: "synced", advanced: [] });
      expect(merges.map(mergeOf)).toEqual([
        { base: "atomaton/issue-21", head: "main" },
        { base: "atomaton/issue-22", head: "atomaton/issue-21" },
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a 201 answer is synced, and names the branches it moved", () => {
    const { root, work } = makeRemote(["atomaton/issue-21", "atomaton/issue-22"]);
    try {
      const { value } = sync(work, [
        ...TREE,
        ...owns(21, "atomaton/issue-21"),
        ...owns(22, "atomaton/issue-22"),
        { match: ["merges"], stdout: JSON.stringify({ sha: "abc" }) },
      ]);
      expect(value).toEqual({ kind: "synced", advanced: ["atomaton/issue-21", "atomaton/issue-22"] });
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a conflict holds at the ancestor it happened in and goes no further down", () => {
    const { root, work } = makeRemote(["atomaton/issue-21", "atomaton/issue-22"]);
    try {
      const { value, merges } = sync(work, [
        ...TREE,
        ...owns(21, "atomaton/issue-21"),
        ...owns(22, "atomaton/issue-22"),
        { match: ["merges", "base=atomaton/issue-21"], stdout: "" },
        { match: ["merges", "base=atomaton/issue-22"], code: 1, stderr: "gh: Merge conflict (HTTP 409)" },
      ]);
      expect(value).toEqual({ kind: "held", at: 22 });
      expect(merges).toHaveLength(2);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("an ancestor whose branch is not on origin is skipped, and the next takes the branch above it", () => {
    const { root, work } = makeRemote(["atomaton/issue-21"]);
    try {
      const { value, merges } = sync(work, [
        ...TREE,
        ...owns(21, "atomaton/issue-21"),
        ...owns(22, null),
        { match: ["merges"], stdout: "" },
      ]);
      expect(value).toEqual({ kind: "synced", advanced: [] });
      expect(merges.map(mergeOf)).toEqual([{ base: "atomaton/issue-21", head: "main" }]);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a 404 from the merge is unknown, not a throw", () => {
    const { root, work } = makeRemote(["atomaton/issue-21", "atomaton/issue-22"]);
    try {
      const { value } = sync(work, [
        ...TREE,
        ...owns(21, "atomaton/issue-21"),
        ...owns(22, "atomaton/issue-22"),
        { match: ["merges"], code: 1, stderr: "gh: Not Found (HTTP 404)" },
      ]);
      expect(value.kind).toBe("unknown");
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });

  test("a failed read of the tree is unknown and merges nothing", () => {
    const { root, work } = makeRemote(["atomaton/issue-21", "atomaton/issue-22"]);
    try {
      const { value, merges } = sync(work, [
        { match: ["graphql"], code: 1, stderr: "gh: Not Found (HTTP 404)" },
        { match: ["merges"], stdout: "" },
      ]);
      expect(value.kind).toBe("unknown");
      expect(merges).toEqual([]);
    } finally {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 });
    }
  });
});
