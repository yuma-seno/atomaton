import { describe, expect, test } from "bun:test";
import { classifyLeftovers } from "./abandoned-files.ts";

const release = (tag: string, files: Record<string, string> | null) => ({
  tag,
  files: files === null ? null : new Map(Object.entries(files)),
});

describe("classifyLeftovers", () => {
  test("a file whose content some past release shipped is abandoned, even an older release's", () => {
    const history = [release("v1", { ".github/workflows/old.yml": "one\n" }), release("v2", { ".github/workflows/old.yml": "two\n" })];
    const tree = new Map([[".github/workflows/old.yml", "one\n"]]);
    expect(classifyLeftovers([".github/workflows/old.yml"], history, tree)).toEqual({
      abandoned: [".github/workflows/old.yml"],
      modified: [],
    });
  });

  test("a shipped file whose content matches no release is modified, not abandoned", () => {
    const history = [release("v1", { ".github/a.yml": "one\n" })];
    const tree = new Map([[".github/a.yml", "edited\n"]]);
    expect(classifyLeftovers([".github/a.yml"], history, tree)).toEqual({ abandoned: [], modified: [".github/a.yml"] });
  });

  test("a file no release ever shipped is in neither list", () => {
    const history = [release("v1", { ".github/a.yml": "one\n" })];
    const tree = new Map([[".github/theirs.yml", "mine\n"]]);
    expect(classifyLeftovers([".github/theirs.yml"], history, tree)).toEqual({ abandoned: [], modified: [] });
  });

  test("a release that could not be read never makes a path abandoned", () => {
    // The readable release shipped the path with other content; the unreadable one might
    // have shipped this exact content, but nothing proves it, so the file stays.
    const history = [release("v1", { ".github/a.yml": "one\n" }), release("v0", null)];
    const tree = new Map([
      [".github/a.yml", "unknown\n"],
      [".github/b.yml", "unknown\n"],
    ]);
    const result = classifyLeftovers([".github/a.yml", ".github/b.yml"], history, tree);
    expect(result.abandoned).toEqual([]);
    expect(result.modified).toEqual([".github/a.yml"]);
  });

  test("a leftover the tree could not be read for is never abandoned", () => {
    const history = [release("v1", { ".github/a.yml": "one\n" })];
    expect(classifyLeftovers([".github/a.yml"], history, new Map())).toEqual({ abandoned: [], modified: [".github/a.yml"] });
  });
});
