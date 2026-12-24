import { afterAll, describe, expect, test } from "bun:test";
import { cleanupTemps, fixtureRepo } from "../testing/update-fixture.ts";
import { treeContents } from "./git-read.ts";

afterAll(cleanupTemps);

describe("a commit's content", () => {
  const path = ".github/workflows/a b.yml";
  const { dir } = fixtureRepo({ [path]: "a: one\n" }, "v0.1.0");

  test("a path the commit does not carry is absent, and the rest are read", () => {
    const read = treeContents(dir, "HEAD", [".github/nothing.yml", path]);
    if ("why" in read) throw new Error(read.why);
    expect([...read]).toEqual([[path, "a: one\n"]]);
  });

  // git answers `missing` for every path of such a commit, which must not read as "no files".
  test("a commit that does not exist is a reason, not an empty tree", () => {
    const read = treeContents(dir, "0".repeat(40), [path]);
    expect(read).toHaveProperty("why");
  });

  test("a path that is not a file is a reason", () => {
    const read = treeContents(dir, "HEAD", [".github/workflows"]);
    expect(read).toHaveProperty("why");
  });
});
