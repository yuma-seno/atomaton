import { describe, expect, test } from "bun:test";
import {
  CONFLICTS_TRAILER,
  MERGE_BASE_TRAILER,
  MACHINERY_COMMIT_NAME,
  NO_CONFLICTS,
  conflictDirective,
  conflictTrailerLines,
  definitionsOf,
  mergeChangesNothing,
  mergeForUpdate,
  planStackedBranch,
  stackedCommitMessage,
  stackedTitle,
  type ExistingChild,
} from "./stacked-update.ts";
import { definitionsBranchFor, updateBranchFor } from "./update-branch.ts";

/**
 * The shapes a stacked update's branch and trailers have, as functions.
 *
 * The writer here and the reader in the child pull request's check (#1435) are two places
 * that must agree about one format. The agreement itself is pinned where the reader lives,
 * `child-pull-request.test.ts`: it commits every message this file builds and reads it
 * back through git's own trailer parser, which is the reader's half of the pair.
 */

const DEFINITION = ".github/atomaton/config.yaml";
const SKILL = ".github/atomaton/skills/demo/SKILL.md";
const RUNTIME = ".github/atomaton-runtime/tools/mcp/github.ts";

describe("which paths a merge sees", () => {
  test("definitions are the paths a project edits, and machinery is not", () => {
    const files = new Map([
      [DEFINITION, "a\n"],
      [SKILL, "b\n"],
      [RUNTIME, "c\n"],
      [".github/atomaton-release.json", "d\n"],
    ]);
    expect([...definitionsOf(files).keys()]).toEqual([DEFINITION, SKILL]);
  });

  test("a merge never sees the machinery, whatever the releases ship", () => {
    const merged = mergeForUpdate(
      new Map([[RUNTIME, "old\n"]]),
      new Map([[RUNTIME, "ours\n"]]),
      new Map([[RUNTIME, "theirs\n"]]),
    );
    expect(merged, "the machinery is replaced on the update branch, not merged here").toEqual({
      files: new Map(),
      removed: [],
      conflicts: [],
    });
    expect(mergeChangesNothing(merged)).toBe(true);
  });

  test("an upstream change to a definition is taken, and is a change", () => {
    const merged = mergeForUpdate(new Map([[DEFINITION, "a\n"]]), new Map([[DEFINITION, "a\n"]]), new Map([[DEFINITION, "b\n"]]));
    expect(merged.files.get(DEFINITION)).toBe("b\n");
    expect(mergeChangesNothing(merged)).toBe(false);
  });

  test("both sides editing the same lines is a conflict, written with the markers", () => {
    const merged = mergeForUpdate(
      new Map([[DEFINITION, "a\n"]]),
      new Map([[DEFINITION, "ours\n"]]),
      new Map([[DEFINITION, "theirs\n"]]),
    );
    expect(merged.conflicts).toEqual([DEFINITION]);
    expect(merged.files.get(DEFINITION)).toContain("<<<<<<< ours");
  });

  test("a definition this tree deleted and the release changed is a conflict too", () => {
    const merged = mergeForUpdate(new Map([[SKILL, "a\n"]]), new Map(), new Map([[SKILL, "b\n"]]));
    expect(merged.conflicts).toEqual([SKILL]);
  });
});

describe("the trailer a stacked branch's first commit carries", () => {
  const mergeBase = "v0.1.0";

  test("a clean merge says so in one line, and the merge base is named", () => {
    const message = stackedCommitMessage({
      target: "v0.2.0",
      mergeBase,
      merged: { files: new Map([[DEFINITION, "b\n"]]), removed: [], conflicts: [] },
    });
    expect(message).toContain(`${CONFLICTS_TRAILER}: ${NO_CONFLICTS}`);
    expect(message).toContain(`${MERGE_BASE_TRAILER}: ${mergeBase}`);
  });

  test("one line per conflicted path, sorted, and they read back as the list", () => {
    const message = stackedCommitMessage({
      target: "v0.2.0",
      mergeBase,
      merged: { files: new Map(), removed: [], conflicts: [SKILL, DEFINITION] },
    });
    expect(conflictTrailerLines([SKILL, DEFINITION])).toEqual([
      `${CONFLICTS_TRAILER}: ${DEFINITION}`,
      `${CONFLICTS_TRAILER}: ${SKILL}`,
    ]);
  });

  test("a merge that only removes paths still says what it did", () => {
    const message = stackedCommitMessage({
      target: "v0.2.0",
      mergeBase,
      merged: { files: new Map(), removed: [SKILL], conflicts: [] },
    });
    expect(message).toContain("0 path(s) written, 1 removed");
    expect(mergeChangesNothing({ files: new Map(), removed: [SKILL], conflicts: [] })).toBe(false);
  });

  test("the trailers are the message's last paragraph, which is what git reads", () => {
    const message = stackedCommitMessage({
      target: "v0.2.0",
      mergeBase,
      merged: { files: new Map([[DEFINITION, "b\n"]]), removed: [], conflicts: [] },
    });
    const paragraphs = message.split("\n\n");
    const last = paragraphs[paragraphs.length - 1] ?? "";
    expect(last.split("\n").every((line) => line.includes(":"))).toBe(true);
    expect(last).toContain(CONFLICTS_TRAILER);
  });

  test("the machinery's identity is exported, because the check compares it", () => {
    expect(MACHINERY_COMMIT_NAME).toBe("atomaton[bot]");
  });
});

describe("which stacked branch this run builds", () => {
  const head = "aaaa1111";

  const child = (over: Partial<ExistingChild> = {}): ExistingChild => ({
    ordinal: 1,
    stackedOn: head,
    pullRequestOpen: false,
    ...over,
  });

  test("nothing on the origin: the first name", () => {
    expect(planStackedBranch([], head)).toEqual({ kind: "build", ordinal: 1 });
  });

  test("the branch already sits on this head: nothing to write, however often the update runs", () => {
    expect(planStackedBranch([child()], head)).toEqual({ kind: "current", ordinal: 1, pullRequestOpen: false });
  });

  test("an older head with a pull request standing: left alone, not rewritten", () => {
    expect(planStackedBranch([child({ stackedOn: "older", pullRequestOpen: true })], head)).toEqual({
      kind: "stand-down",
      ordinal: 1,
    });
  });

  test("an older head with nothing standing: rebuilt under the next name, trailer and all", () => {
    expect(planStackedBranch([child({ stackedOn: "older" })], head)).toEqual({ kind: "build", ordinal: 2 });
    expect(planStackedBranch([child({ ordinal: 2, stackedOn: "older" })], head)).toEqual({
      kind: "build",
      ordinal: 3,
    });
  });

  test("the newest branch is the one read, not the first one listed", () => {
    expect(
      planStackedBranch(
        [child({ stackedOn: "older" }), child({ ordinal: 2, stackedOn: head })],
        head,
      ),
    ).toEqual({ kind: "current", ordinal: 2, pullRequestOpen: false });
  });

  test("a branch with no commit of its own is not current, so it is rebuilt", () => {
    expect(planStackedBranch([child({ stackedOn: null })], head)).toEqual({ kind: "build", ordinal: 2 });
  });

  test("the names are the update branch's, and the ordinals grow without reusing one", () => {
    expect(updateBranchFor("v0.2.0")).toBe("atomaton/update-v0.2.0");
    expect(definitionsBranchFor("v0.2.0")).toBe("atomaton/update-v0.2.0-definitions");
    expect(definitionsBranchFor("v0.2.0", 2)).toBe("atomaton/update-v0.2.0-definitions-2");
    expect(definitionsBranchFor("v0.2.0", 1)).not.toBe(definitionsBranchFor("v0.2.0", 2));
  });
});

describe("the request written for the resolver", () => {
  const directive = conflictDirective({
    target: "v0.2.0",
    mergeBase: "v0.1.0",
    conflicts: [SKILL, DEFINITION],
  });

  test("names every conflicted file", () => {
    expect(directive).toContain(DEFINITION);
    expect(directive).toContain(SKILL);
  });

  test("says what resolving means: both intents in one file", () => {
    expect(directive).toContain("this tree's wording stays");
    expect(directive).toContain("the release's change is taken in");
    expect(directive).toContain("<<<<<<< ours");
  });

  test("says which paths are not the resolver's to touch", () => {
    expect(directive).toContain(".github/atomaton-runtime/");
    expect(directive).toContain(".github/workflows/");
    expect(directive).toContain(".github/atomaton-release.json");
  });

  test("is built from the merge's answer, so the title names the release taken", () => {
    expect(stackedTitle("v0.2.0")).toContain("v0.2.0");
  });
});
