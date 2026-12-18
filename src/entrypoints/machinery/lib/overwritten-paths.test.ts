import { afterAll, describe, expect, test } from "bun:test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { RELEASE_MANIFEST } from "../../../domain/machinery/machinery-layout.ts";
import { hermeticEnv } from "../testing/harness.ts";
import {
  BASE,
  TARGET,
  overwriteHistory,
  releases,
  type FixtureRelease,
} from "../testing/overwrite-history.ts";
import { overwrittenByTheUpdate, overwriteTrail } from "./overwritten-paths.ts";

/**
 * The replaced paths, recomputed from a real history.
 *
 * This list is what the follow-up issue hands back, so the fixture is a real git history
 * (`testing/overwrite-history.ts`) rather than a map of files: the question is "what did
 * this repository have one commit before the overwrite", and the ways to get it wrong are
 * all reading something else — the worktree, the pull request's body, or the newest
 * overwrite commit in the whole log.
 */
const MADE: string[] = [];
function history(options: { adopter?: boolean | "definitions-only"; message?: string } = {}): string {
  const root = overwriteHistory(options);
  MADE.push(root);
  return root;
}
afterAll(() => {
  // The fixture has no shared teardown of its own: a history is a temp directory, and the
  // tests that make one are the tests that are done with it.
  for (const root of MADE) Bun.spawnSync({ cmd: ["rm", "-rf", root] });
});

describe("the overwrite commit, read from the history", () => {
  test("the commit that wrote the manifest names both releases and its own parent", () => {
    const root = history();
    const read = overwriteTrail(root);
    if ("why" in read) throw new Error(read.why);
    expect(read.trail.tag).toBe("v0.2.0");
    expect(read.trail.from).toBe("v0.1.0");
    const parent = Bun.spawnSync({ cmd: ["git", "-C", root, "rev-parse", `${read.trail.commit}^`], env: hermeticEnv() });
    expect(parent.stdout?.toString("utf8").trim()).toBe(read.trail.parent);
  });

  /**
   * A commit that writes the manifest without the trailers is not an overwrite this can
   * read. Guessing the release it came from would compare the tree against a release it
   * may never have been on, and the issue would name paths that were never replaced.
   */
  test("the paths the push refused are read back from the trailers, one per line", () => {
    const refused = [".github/workflows/a.yml", ".github/workflows/b c.yml"];
    const message = `Overwrite\n\nAtomaton-Overwrite: v0.2.0\nAtomaton-From: v0.1.0\n${refused.map((path) => `Atomaton-Refused: ${path}`).join("\n")}\n`;
    const read = overwriteTrail(history({ message }));
    if ("why" in read) throw new Error(read.why);
    expect(read.trail.refused).toEqual(refused);
  });

  test("a commit with no refusal reads none", () => {
    const read = overwriteTrail(history());
    if ("why" in read) throw new Error(read.why);
    expect(read.trail.refused).toEqual([]);
  });

  test("a commit with no trailers is refused, naming the one that is missing", () => {
    const read = overwriteTrail(history({ message: "Overwrite the delivery tree" }));
    if (!("why" in read)) throw new Error("an untrailered overwrite was read as one");
    expect(read.why).toContain("Atomaton-Overwrite");
    expect(read.why).toContain("Atomaton-From");
  });

  /**
   * A commit carrying a trailer is not necessarily the one that wrote this tree: a base
   * branch that was updated before this branch was cut has one too, and reading that one
   * would name another repository's replaced paths. The manifest is what picks the right
   * commit — an overwrite is what changed the release it names.
   */
  test("a later commit that wrote no manifest does not become the overwrite", () => {
    const root = history({ message: "Overwrite the delivery tree" });
    writeFileSync(join(root, "notes.md"), "a later commit of nobody's concern\n");
    const later = (args: readonly string[]) =>
      Bun.spawnSync({ cmd: ["git", "-C", root, ...args], env: hermeticEnv(), stdout: "pipe", stderr: "pipe" });
    const staged = later(["add", "-A"]);
    expect(staged.exitCode).toBe(0);
    const commit = later(["-c", "user.name=t", "-c", "user.email=t@e", "commit", "-q", "-m", "Add a note"]);
    expect(commit.exitCode).toBe(0);
    const read = overwriteTrail(root);
    if (!("why" in read)) throw new Error("a commit that wrote no manifest was read as the overwrite");
    expect(read.why).toContain("Atomaton-Overwrite");
  });
});

describe("the paths the overwrite replaced", () => {
  const root = history();
  const read = overwrittenByTheUpdate({ root, release: releases });
  if ("why" in read) throw new Error(read.why);
  const byPath = new Map(read.differences.map((difference) => [difference.path, difference]));

  test("an edited path is named, as an edit with the tree's copy still behind it", () => {
    expect(byPath.get(".github/workflows/atomaton-check.yml")).toEqual({
      path: ".github/workflows/atomaton-check.yml",
      upstream: "modified",
      inParentTree: true,
    });
  });

  /**
   * Definitions are merged on their own branch and never written by the update branch, so
   * a definition that differs from the stock release was not overwritten.
   */
  test("definition paths this repository changed are not named", () => {
    expect([...byPath.keys()].filter((path) => path.startsWith(".github/atomaton/"))).toEqual([]);
  });

  /**
   * The listing is the difference and nothing else: a path both releases ship, which this
   * repository left alone, was not replaced by anything.
   */
  test("a path this repository left alone is not in the list", () => {
    expect(byPath.has(RELEASE_MANIFEST)).toBe(false);
    expect(read.differences).toHaveLength(1);
  });

  /** The false positive: every customised repository's definitions differ from the release. */
  test("a tree edited only in its definitions names nothing", () => {
    const result = overwrittenByTheUpdate({ root: history({ adopter: "definitions-only" }), release: releases });
    if ("why" in result) throw new Error(result.why);
    expect(result.differences).toEqual([]);
  });

  /** A release asset that says it is another version is not an answer about this one. */
  test("a release that is not the version it was asked for is refused", () => {
    const wrong = overwrittenByTheUpdate({
      root,
      release: (tag: string): FixtureRelease | { why: string } =>
        tag === "v0.2.0"
          ? { manifest: { version: "v0.9.9", files: Object.keys(TARGET).sort() }, files: new Map(Object.entries(TARGET)) }
          : releases(tag),
    });
    if (!("why" in wrong)) throw new Error("a mislabelled release asset was compared anyway");
    expect(wrong.why).toContain("v0.9.9");
  });

  /**
   * The other direction, and the one that keeps an issue from being opened: a tree that
   * was nobody's before the overwrite has no path to hand back.
   */
  test("a tree that differs from its release nowhere names nothing", () => {
    const clean = history({ adopter: false });
    const result = overwrittenByTheUpdate({ root: clean, release: releases });
    if ("why" in result) throw new Error(result.why);
    expect(result.differences).toEqual([]);
  });

  /** The two releases the fixture compares are the ones its own manifest names. */
  test("the fixture's releases carry their own manifests", () => {
    expect(JSON.parse(BASE[RELEASE_MANIFEST] ?? "{}").version).toBe("v0.1.0");
    expect(JSON.parse(TARGET[RELEASE_MANIFEST] ?? "{}").version).toBe("v0.2.0");
  });
});
