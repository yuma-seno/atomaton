import { describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { planUpdate } from "../../../domain/machinery/update-plan.ts";
import { applyPlan, insideTree } from "./update-apply.ts";
import { mergeForUpdate } from "./stacked-update.ts";

/**
 * The overwrite, against a temp tree.
 *
 * The release IS a tree, so taking one is a copy: every path the target carries is
 * written with its content and every path only the old release carried is removed.
 * What the apply does NOT decide is what to do about a path the tree had written
 * itself: it names it and copies over it, and the pull request and the follow-up issue
 * carry the paths back. It used to refuse here — see "what the overwrite replaces" for
 * why that stop cost more than it saved.
 */

function tree(): string {
  return mkdtempSync(join(tmpdir(), "update-apply-"));
}
const cleanup = (dir: string): void => rmSync(dir, { recursive: true, force: true });
const put = (dir: string, path: string, content: string): void => {
  mkdirSync(dirname(join(dir, path)), { recursive: true });
  writeFileSync(join(dir, path), content);
};
const onDisk = (dir: string, path: string): string | null =>
  existsSync(join(dir, path)) ? readFileSync(join(dir, path), "utf8") : null;

const BASE = new Map([
  ["runtime/a.sh", "a: one\n"],
  ["runtime/b.sh", "b: one\n"],
  ["atomaton/kept.md", "kept\n"],
  ["atomaton/dropped.md", "dropped: one\n"],
]);
const TARGET = new Map([
  ["runtime/a.sh", "a: two\n"],
  ["atomaton/kept.md", "kept\n"],
  ["atomaton/added.md", "added: two\n"],
]);

/** A tree holding exactly `files`, as the adopter's checkout would. */
function treeOf(files: ReadonlyMap<string, string>): string {
  const dir = tree();
  for (const [path, content] of files) put(dir, path, content);
  return dir;
}

describe("the overwrite", () => {
  test("the applied tree is the target release's, path for path and byte for byte", () => {
    const dir = treeOf(BASE);
    try {
      const plan = planUpdate("v1", "v2", BASE, TARGET, BASE);
      const applied = applyPlan(dir, plan, TARGET);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(applied.result.localDifferences).toEqual([]);
      expect(applied.result.overwritten).toEqual([...TARGET.keys()].sort());

      // The manifest's own list, compared through the filesystem: nothing of the
      // release is missing and nothing is left over that it does not carry.
      for (const [path, content] of TARGET) expect(onDisk(dir, path), path).toBe(content);
      expect(existsSync(join(dir, "atomaton/dropped.md")), "the release no longer ships it").toBe(false);
      expect(existsSync(join(dir, "runtime/b.sh")), "the release no longer ships it").toBe(false);
    } finally {
      cleanup(dir);
    }
  });

  test("a path only the old release carried is removed, and the result says which", () => {
    const dir = treeOf(BASE);
    try {
      const plan = planUpdate("v1", "v2", BASE, TARGET, BASE);
      const applied = applyPlan(dir, plan, TARGET);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(applied.result.removed).toEqual(["atomaton/dropped.md", "runtime/b.sh"]);
      expect(existsSync(join(dir, "runtime/b.sh"))).toBe(false);
    } finally {
      cleanup(dir);
    }
  });

  test("a file of the adopter's that neither release carries is left exactly where it is", () => {
    const own = new Map([...BASE, ["atomaton/skills/project/mine/SKILL.md", "mine\n"]]);
    const dir = treeOf(own);
    try {
      const plan = planUpdate("v1", "v2", BASE, TARGET, own);
      const applied = applyPlan(dir, plan, TARGET);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(onDisk(dir, "atomaton/skills/project/mine/SKILL.md")).toBe("mine\n");
    } finally {
      cleanup(dir);
    }
  });

  test("a path that changes from a file to a directory is written after the file goes", () => {
    const base = new Map([["atomaton/thing", "was a file\n"]]);
    const target = new Map([["atomaton/thing/inner.md", "now a directory\n"]]);
    const dir = treeOf(base);
    try {
      const plan = planUpdate("v1", "v2", base, target, base);
      const applied = applyPlan(dir, plan, target);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(onDisk(dir, "atomaton/thing/inner.md")).toBe("now a directory\n");
    } finally {
      cleanup(dir);
    }
  });

  test("a path that changes from a directory to a file replaces the emptied directory", () => {
    const base = new Map([["atomaton/thing/inner.md", "was inside a directory\n"]]);
    const target = new Map([["atomaton/thing", "now a file\n"]]);
    const dir = treeOf(base);
    try {
      const plan = planUpdate("v1", "v2", base, target, base);
      const applied = applyPlan(dir, plan, target);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(onDisk(dir, "atomaton/thing")).toBe("now a file\n");
      expect(existsSync(join(dir, "atomaton/thing/inner.md"))).toBe(false);
    } finally {
      cleanup(dir);
    }
  });
});

describe("what the overwrite replaces, and names", () => {
  /**
   * The three kinds of local difference, each on a tree of its own: an edit, a
   * deletion, and a file of the adopter's where the new release starts shipping one.
   *
   * All three are overwritten here and all three are named. The refusal that used to
   * stand here — "a local difference stops the whole apply" — is what made a tree that
   * had ever customised anything unable to take a release at all, including the release
   * that was meant to fix its update path. What protects the adopter's words instead is
   * the record: `localDifferences` is what the pull request says it replaced and what
   * the follow-up issue hands back, path by path, with the old content's own source.
   */
  const cases: { what: string; ours: ReadonlyMap<string, string>; path: string }[] = [
    {
      what: "an edited path",
      ours: new Map([...BASE, ["runtime/a.sh", "a: mine\n"]]),
      path: "runtime/a.sh",
    },
    {
      what: "a deleted path",
      ours: new Map([...BASE].filter(([path]) => path !== "atomaton/kept.md")),
      path: "atomaton/kept.md",
    },
    {
      what: "a file of the adopter's where the release adds one",
      ours: new Map([...BASE, ["atomaton/added.md", "mine\n"]]),
      path: "atomaton/added.md",
    },
  ];

  for (const { what, ours, path } of cases) {
    test(`${what} is named, and the overwrite still happens`, () => {
      const dir = treeOf(ours);
      try {
        const plan = planUpdate("v1", "v2", BASE, TARGET, ours);
        const applied = applyPlan(dir, plan, TARGET);
        if (!("result" in applied)) throw new Error(applied.why);
        expect(applied.result.localDifferences).toContain(path);

        // Applied: the tree is the release's, path for path and byte for byte.
        for (const [targetPath, content] of TARGET) expect(onDisk(dir, targetPath), targetPath).toBe(content);
        expect(existsSync(join(dir, "atomaton/dropped.md")), "the release no longer ships it").toBe(false);
        expect(applied.result.overwritten).toEqual([...TARGET.keys()].sort());
      } finally {
        cleanup(dir);
      }
    });
  }

  /**
   * The list is the plan's answer and nothing wider: an untracked file of the
   * adopter's sits at a path in neither release, and an overwrite never looked at it.
   * A list that grew to include those would send the follow-up issue after files that
   * were never replaced.
   */
  test("a file of the adopter's outside both releases is neither named nor touched", () => {
    const dir = treeOf(new Map([...BASE, ["notes/mine.md", "not the release's\n"]]));
    try {
      const plan = planUpdate("v1", "v2", BASE, TARGET, BASE);
      const applied = applyPlan(dir, plan, TARGET);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(applied.result.localDifferences).toEqual([]);
      expect(onDisk(dir, "notes/mine.md")).toBe("not the release's\n");
    } finally {
      cleanup(dir);
    }
  });
});

describe("where a path lands", () => {
  /**
   * One check, two writers: this module writes the release's machinery whole, and
   * `update-atomaton.ts` writes the merged definitions. Both take paths out of a
   * release's manifest, and a prefix test over the path itself answers "which side of
   * the update" rather than "where does this land" — `isDefinitionPath` accepts
   * `.github/atomaton/skills/../../..` by prefix. So the check is on the destination,
   * here, and a caller that skipped it would be the one place a manifest wrote outside
   * the checkout.
   */
  test("a path inside the tree answers where, and one that climbs out answers null", () => {
    const root = "/work/tree";
    expect(insideTree(root, ".github/atomaton/config.yaml")).toBe("/work/tree/.github/atomaton/config.yaml");
    // Inside, after climbing: the destination is what decides, not the spelling.
    expect(insideTree(root, ".github/atomaton/skills/../../../notes.md")).toBe("/work/tree/notes.md");
    expect(insideTree(root, ".github/atomaton/skills/../../../../outside.md")).toBeNull();
    expect(insideTree(root, "../sibling/file.md")).toBeNull();
    // A directory whose name extends the root's is not inside it.
    expect(insideTree(root, "../tree-elsewhere/file.md")).toBeNull();
  });
});

describe("what it refuses", () => {
  test("a path that resolves outside the tree is refused before anything is written", () => {
    const dir = treeOf(new Map([["atomaton/x", "1"]]));
    try {
      const base = new Map([["atomaton/x", "1"]]);
      const target = new Map([
        ["atomaton/x", "2"],
        ["../../../../outside", "3"],
      ]);
      const plan = planUpdate("v1", "v2", base, target, base);
      const applied = applyPlan(dir, plan, target);
      expect("why" in applied).toBe(true);
      expect(onDisk(dir, "atomaton/x")).toBe("1");
    } finally {
      cleanup(dir);
    }
  });

  /**
   * The refusal has to be total, and this is the case that proves it: the release's own
   * file under the directory is on the deletion list, so a check placed in the write
   * loop would have deleted it before refusing and left the tree half-applied — with
   * the run's own message promising the tree was untouched.
   */
  test("a directory holding a file of the adopter's where the release ships a file is refused before anything is deleted", () => {
    const base = new Map([["atomaton/thing/inner.md", "the release's\n"]]);
    const tree = new Map([...base, ["atomaton/thing/mine.md", "the adopter's\n"]]);
    const dir = treeOf(tree);
    try {
      const target = new Map([["atomaton/thing", "the release's, as a file\n"]]);
      // The plan cannot see `mine.md`: it is in neither release.
      const plan = planUpdate("v1", "v2", base, target, tree);
      expect(plan.localDifferences).toEqual([]);
      const applied = applyPlan(dir, plan, target);
      expect("why" in applied).toBe(true);
      expect(onDisk(dir, "atomaton/thing/mine.md"), "nothing of the adopter's was touched").toBe("the adopter's\n");
      expect(onDisk(dir, "atomaton/thing/inner.md"), "and the deletion did not happen either").toBe("the release's\n");
    } finally {
      cleanup(dir);
    }
  });

  /**
   * The same kind change one level deeper, in the other direction: a file the release
   * turned into a directory, two paths under it. Nothing can be read under a parent
   * that is still a file, so the check has to answer "nothing there" rather than fail.
   */
  test("a file the release turned into a directory is replaced deeply", () => {
    const base = new Map([["atomaton/thing", "was a file\n"]]);
    const dir = treeOf(base);
    try {
      const target = new Map([
        ["atomaton/thing/inner.md", "inner\n"],
        ["atomaton/thing/deep/leaf.md", "leaf\n"],
      ]);
      const plan = planUpdate("v1", "v2", base, target, base);
      const applied = applyPlan(dir, plan, target);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(onDisk(dir, "atomaton/thing/deep/leaf.md")).toBe("leaf\n");
    } finally {
      cleanup(dir);
    }
  });

  /**
   * The successful half of the same shape, one level deeper: a directory emptied by the
   * release's own deletions, with a subdirectory in it, still becomes the file.
   */
  test("a directory emptied by the release's deletions becomes the file, however deep it was", () => {
    const base = new Map([
      ["atomaton/thing/a.md", "a\n"],
      ["atomaton/thing/deep/b.md", "b\n"],
    ]);
    const dir = treeOf(base);
    try {
      const target = new Map([["atomaton/thing", "a file now\n"]]);
      const plan = planUpdate("v1", "v2", base, target, base);
      const applied = applyPlan(dir, plan, target);
      if (!("result" in applied)) throw new Error(applied.why);
      expect(onDisk(dir, "atomaton/thing")).toBe("a file now\n");
    } finally {
      cleanup(dir);
    }
  });

  test("a directory the release needs where the adopter keeps a file of their own is refused, not deleted", () => {
    const dir = treeOf(new Map([["atomaton/thing", "the adopter's file\n"]]));
    try {
      const target = new Map([["atomaton/thing/inner.md", "the release's\n"]]);
      const plan = planUpdate("v1", "v2", new Map(), target, new Map([["atomaton/thing", "the adopter's file\n"]]));
      const applied = applyPlan(dir, plan, target);
      expect("why" in applied).toBe(true);
      expect(onDisk(dir, "atomaton/thing")).toBe("the adopter's file\n");
    } finally {
      cleanup(dir);
    }
  });
});

describe("what the apply leaves to the definitions' merge", () => {
  /**
   * The apply copies, and the definitions are merged by a module of their own
   * (`definition-merge.ts`, called through `mergeForUpdate`): an overwrite cannot tell the
   * project's words from the release's, a merge can. Two sources are asserted because the
   * boundary between them is not a shape a type can carry: the apply starts no merge, and
   * the merge starts no process either — it is a pure function, which is what lets the
   * update make it deterministically and the stacked branch be rebuilt identically.
   */
  test("the apply starts no merge, and the merge it leaves to starts no process", () => {
    const apply = readFileSync(join(import.meta.dir, "update-apply.ts"), "utf8");
    expect(apply).not.toContain("merge-file");
    expect(apply).not.toContain("Bun.spawn");

    const merge = readFileSync(join(import.meta.dir, "definition-merge.ts"), "utf8");
    expect(merge).not.toContain("Bun.spawn");
    expect(merge).not.toContain("node:child_process");
  });

  test("the update runs the overwrite for the machinery and the merge for the definitions", () => {
    const update = readFileSync(join(import.meta.dir, "..", "update-atomaton.ts"), "utf8");
    expect(update).toContain("applyPlan(");
    expect(update).toContain("mergeForUpdate(");
  });

  test("a definition both sides edited in different places keeps both, and a machinery path is not a merge input", () => {
    const config = ".github/atomaton/config.yaml";
    const machinery = ".github/atomaton-runtime/defaults.yaml";
    const base = new Map([[config, "a\nb\nc\n"], [machinery, "x\n"]]);
    const ours = new Map([[config, "A\nb\nc\n"], [machinery, "x edited here\n"]]);
    const theirs = new Map([[config, "a\nb\nC\n"], [machinery, "x\ny\n"]]);

    const merged = mergeForUpdate(base, ours, theirs);
    expect(merged.files.get(config)).toBe("A\nb\nC\n");
    expect(merged.conflicts).toEqual([]);
    expect(merged.files.has(machinery)).toBe(false);
  });
});
