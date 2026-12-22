import { describe, expect, test } from "bun:test";
import { classifyLeftovers } from "./abandoned-files.ts";

const base = new Map([[".github/a.yml", "one\n"]]);

describe("classifyLeftovers", () => {
  test("a file still holding what the tree's release shipped is abandoned", () => {
    const tree = new Map([[".github/a.yml", "one\n"]]);
    expect(classifyLeftovers([".github/a.yml"], base, tree)).toEqual({ abandoned: [".github/a.yml"], modified: [] });
  });

  test("a shipped file with other content is modified, not abandoned", () => {
    const tree = new Map([[".github/a.yml", "edited\n"]]);
    expect(classifyLeftovers([".github/a.yml"], base, tree)).toEqual({ abandoned: [], modified: [".github/a.yml"] });
  });

  test("a file the tree's release did not ship is in neither list", () => {
    const tree = new Map([[".github/theirs.yml", "mine\n"]]);
    expect(classifyLeftovers([".github/theirs.yml"], base, tree)).toEqual({ abandoned: [], modified: [] });
  });

  test("a leftover the tree could not be read for is never abandoned", () => {
    expect(classifyLeftovers([".github/a.yml"], base, new Map())).toEqual({ abandoned: [], modified: [".github/a.yml"] });
  });
});
