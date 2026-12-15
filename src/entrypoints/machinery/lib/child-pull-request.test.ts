import { afterAll, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { findConflictMarkers } from "./conflict-markers.ts";
import { childPullRequestProblems, readChildTrailers } from "./child-pull-request.ts";
import { hermeticEnv, removeTemp } from "../testing/harness.ts";
import { RELEASE_MANIFEST } from "../../../domain/machinery/machinery-layout.ts";
import {
  CONFLICTS_TRAILER,
  MACHINERY_COMMIT_EMAIL,
  MACHINERY_COMMIT_NAME,
  MERGE_BASE_TRAILER,
  NO_CONFLICTS,
  stackedCommitMessage,
} from "./stacked-update.ts";
import { definitionsBranchFor, isUpdateBranch, updateBranchFor } from "./update-branch.ts";

/**
 * The check on the definitions pull request, against real git history.
 *
 * The record is a commit message trailer and the four conditions are all about a branch's
 * history, so a fixture here is a checkout with commits rather than a map of files: the
 * order the commits are in, who made the first one, and what its message says are the
 * inputs the check actually has. Nothing about `git` is mocked — the trailer is read back
 * by git's own parser, which is the half a hand-built message cannot pin.
 */

const MADE: string[] = [];
afterAll(() => {
  for (const dir of MADE) removeTemp(dir);
});

const MACHINERY = { name: MACHINERY_COMMIT_NAME, email: MACHINERY_COMMIT_EMAIL };
const DEFINITION = ".github/atomaton/config.yaml";
const SKILL = ".github/atomaton/skills/demo/SKILL.md";
const RUNTIME = ".github/atomaton-runtime/tools/mcp/github.ts";
const TARGET = "v0.2.0";
const MERGE_BASE = "v0.1.0";

/** `git` in `dir`, throwing when it fails — a fixture that degraded would test nothing. */
function git(dir: string, args: string[], input?: string): string {
  const run = spawnSync("git", args, { cwd: dir, encoding: "utf8", input, env: hermeticEnv() });
  if (run.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${run.stderr}`);
  return run.stdout;
}

/** One commit: the files it writes, the message it carries, and who made it. */
interface Commit {
  readonly message: string;
  readonly files?: Readonly<Record<string, string>>;
  readonly removed?: readonly string[];
  readonly author?: { readonly name: string; readonly email: string };
}

/** A checkout whose history is `commits`, oldest first; answers the directory and the SHAs. */
function history(...commits: Commit[]): { dir: string; shas: string[] } {
  const dir = mkdtempSync(join(tmpdir(), "child-pr-"));
  MADE.push(dir);
  git(dir, ["init", "-q", "-b", "main"]);
  const shas = commits.map((commit) => {
    for (const [path, content] of Object.entries(commit.files ?? {})) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), content);
    }
    for (const path of commit.removed ?? []) rmSync(join(dir, path), { force: true });
    git(dir, ["add", "-A"]);
    const author = commit.author ?? MACHINERY;
    // `--allow-empty` because a merge that decided the tree already holds the answer still
    // commits, and the record rides on that commit (`update-atomaton.ts`).
    git(
      dir,
      ["-c", `user.name=${author.name}`, "-c", `user.email=${author.email}`, "commit", "-q", "--allow-empty", "-F", "-"],
      commit.message,
    );
    return git(dir, ["rev-parse", "HEAD"]).trim();
  });
  return { dir, shas };
}

/** The writer's own message, as the first commit of a stacked branch carries it. */
function record(conflicts: readonly string[]): string {
  return stackedCommitMessage({
    target: TARGET,
    mergeBase: MERGE_BASE,
    merged: { files: new Map([[SKILL, "merged\n"]]), removed: [], conflicts },
  });
}

/** A base commit, and the child commit the update's machinery would have made. */
function stacked(request: { message?: string; files?: Record<string, string>; author?: Commit["author"] } = {}) {
  const { dir, shas } = history(
    { message: "The update branch's own head\n", files: { [DEFINITION]: "before\n" } },
    {
      message: request.message ?? record([]),
      files: request.files ?? { [SKILL]: "merged\n" },
      ...(request.author === undefined ? {} : { author: request.author }),
    },
  );
  return { dir, base: shas[0] ?? "", head: shas[1] ?? "" };
}

/** The check as `validate-pull-request.ts` asks it: markers measured from the same tree. */
function problems(dir: string, base: string, head: string): string[] {
  return childPullRequestProblems({ root: dir, base, head, markers: findConflictMarkers(dir) });
}

describe("the record a stacked branch's first commit carries", () => {
  test("a clean merge's message, committed, reads back as the record it is", () => {
    const { dir, shas } = history({ message: record([]), files: { [SKILL]: "merged\n" } });
    expect(readChildTrailers(dir, shas[0] ?? "")).toEqual({ mergeBase: MERGE_BASE, conflicts: [] });
  });

  test("one line per conflicted path reads back as the list, through git", () => {
    const { dir, shas } = history({ message: record([SKILL, DEFINITION]), files: { [SKILL]: "merged\n" } });
    expect(readChildTrailers(dir, shas[0] ?? "")).toEqual({
      mergeBase: MERGE_BASE,
      conflicts: [DEFINITION, SKILL],
    });
  });

  for (const [why, message] of [
    ["no merge base at all", `${CONFLICTS_TRAILER}: ${NO_CONFLICTS}`],
    ["a merge base and no conflicts line", `${MERGE_BASE_TRAILER}: ${MERGE_BASE}`],
    ["an empty conflicts value", `${CONFLICTS_TRAILER}:\n${MERGE_BASE_TRAILER}: ${MERGE_BASE}`],
    ["an empty merge base", `${CONFLICTS_TRAILER}: ${NO_CONFLICTS}\n${MERGE_BASE_TRAILER}:`],
    [
      "`none` standing beside a real path",
      `${CONFLICTS_TRAILER}: ${NO_CONFLICTS}\n${CONFLICTS_TRAILER}: ${DEFINITION}\n${MERGE_BASE_TRAILER}: ${MERGE_BASE}`,
    ],
    ["two merge bases", `${CONFLICTS_TRAILER}: ${NO_CONFLICTS}\n${MERGE_BASE_TRAILER}: a\n${MERGE_BASE_TRAILER}: b`],
    ["the record in prose, not in trailers", `The merge conflicted on ${CONFLICTS_TRAILER}: ${DEFINITION}.\n\nLater prose.`],
  ] as const) {
    test(`a broken record is null rather than a clean merge — ${why}`, () => {
      const { dir, shas } = history({ message, files: { [SKILL]: "merged\n" } });
      expect(readChildTrailers(dir, shas[0] ?? "")).toBeNull();
    });
  }
});

describe("the check on the definitions pull request", () => {
  test("a clean stack passes", () => {
    const { dir, base, head } = stacked();
    expect(problems(dir, base, head)).toEqual([]);
  });

  test("a record that is not there fails, rather than reading as a clean merge", () => {
    const { dir, base, head } = stacked({ message: "Merge the definitions three ways\n\nNo record here.\n" });
    const found = problems(dir, base, head);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("carries no readable");
    expect(found[0]).toContain(head.slice(0, 7));
  });

  test("a listed path that still carries markers fails, and says which", () => {
    const conflicted = `<<<<<<< ours\nours\n=======\ntheirs\n>>>>>>> theirs\n`;
    const { dir, base, head } = stacked({
      message: record([DEFINITION]),
      files: { [DEFINITION]: conflicted },
    });
    expect(problems(dir, base, head)).toEqual([
      `\`${DEFINITION}\` is listed as conflicted and still carries conflict markers`,
    ]);
  });

  test("a marker in a path the record does not list is not this check's", () => {
    // The whole-tree scan reports it in its own words; the record decides what THIS merge
    // left conflicted, and a file it never touched is not that.
    const { dir, base, head } = stacked({
      files: {
        [DEFINITION]: `<<<<<<< ours\nours\n=======\ntheirs\n>>>>>>> theirs\n`,
      },
    });
    expect(problems(dir, base, head)).toEqual([]);
  });

  test("a first commit that is not the machinery's fails", () => {
    const { dir, base, head } = stacked({ author: { name: "A Person", email: "person@example.com" } });
    const found = problems(dir, base, head);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("A Person <person@example.com>");
    expect(found[0]).toContain(MACHINERY_COMMIT_NAME);
  });

  test("a diff that touches the machinery fails, on every path it touches", () => {
    const { dir, base, head } = stacked({
      files: {
        [SKILL]: "merged\n",
        [RUNTIME]: "// rewritten\n",
        [RELEASE_MANIFEST]: "{\"version\": \"v9.9.9\"}\n",
      },
    });
    const found = problems(dir, base, head);
    expect(found).toHaveLength(2);
    expect(found.join("\n")).toContain(RUNTIME);
    expect(found.join("\n")).toContain(RELEASE_MANIFEST);
  });

  test("a machinery file moved out of the machinery is still the machinery's", () => {
    // Rename detection names only the path the file landed on, so the machinery path it
    // left — the one this check exists for — would not be in the list at all.
    const { dir, shas } = history(
      { message: "The update branch's own head\n", files: { [DEFINITION]: "before\n", [RUNTIME]: "// the release's\n" } },
      { message: record([]), files: { "src/moved.ts": "// the release's\n" }, removed: [RUNTIME] },
    );
    const found = problems(dir, shas[0] ?? "", shas[1] ?? "");
    expect(found).toHaveLength(1);
    expect(found[0]).toContain(RUNTIME);
  });

  test("a path that is neither a definition nor the machinery passes", () => {
    // This project's own scripts: a release ships nothing there, so an update neither
    // replaces nor merges it, and a definitions pull request that edits one is nobody's
    // invariant break. Pinned so the line stays where `isOverwrittenByUpdate` draws it.
    const { dir, base, head } = stacked({ files: { [SKILL]: "merged\n", ".github/atomaton/scripts/local.ts": "x\n" } });
    expect(problems(dir, base, head)).toEqual([]);
  });

  test("a branch with no commit of its own fails", () => {
    const { dir, shas } = history({ message: record([]), files: { [SKILL]: "merged\n" } });
    const found = problems(dir, shas[0] ?? "", shas[0] ?? "");
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("no commit of its own");
  });

  test("a base that is not in the checkout fails rather than passing", () => {
    const { dir, head } = stacked();
    const found = problems(dir, "0".repeat(40), head);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("is not in this pull request's checkout");
  });

  test("a missing base SHA fails rather than reading as a clean branch", () => {
    const { dir, head } = stacked();
    const found = problems(dir, "", head);
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("could not be read");
  });

  test("a base the update branch moved past still finds the branch's own first commit", () => {
    // The update branch gained a commit after the child was cut: the child's first commit
    // is still the one whose record is the machinery's, not the stranger's.
    const { dir, shas } = history(
      { message: "The update branch's own head\n", files: { [DEFINITION]: "before\n" } },
      { message: record([]), files: { [SKILL]: "merged\n" } },
    );
    const childHead = shas[1] ?? "";
    // A later commit on the update branch, which the child's history does not have.
    git(dir, ["switch", "-q", "-c", "moved", shas[0] ?? ""]);
    mkdirSync(dirname(join(dir, RUNTIME)), { recursive: true });
    writeFileSync(join(dir, RUNTIME), "// the release's own\n");
    git(dir, ["add", "-A"]);
    git(dir, ["-c", `user.name=${MACHINERY.name}`, "-c", `user.email=${MACHINERY.email}`, "commit", "-q", "-m", "later\n"]);
    const movedBase = git(dir, ["rev-parse", "HEAD"]).trim();
    expect(problems(dir, movedBase, childHead)).toEqual([]);
  });
});

describe("which branch the check applies to", () => {
  test("an update branch is where the definitions pull request goes", () => {
    expect(isUpdateBranch(updateBranchFor("v0.45.0"))).toBe(true);
  });

  test("the definitions branch itself is not one, at any ordinal", () => {
    expect(isUpdateBranch(definitionsBranchFor("v0.45.0"))).toBe(false);
    expect(isUpdateBranch(definitionsBranchFor("v0.45.0", 2))).toBe(false);
  });

  test("every other branch is somebody else's pull request", () => {
    for (const branch of ["main", "atomaton/issue-1431", "release/v0.45.0", "atomaton/amend-1"]) {
      expect(isUpdateBranch(branch)).toBe(false);
    }
  });
});
