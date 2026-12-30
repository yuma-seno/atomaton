import { describe, expect, test } from "bun:test";
import { definitionDiff, splitDefinitionDiff } from "./definition-diff.ts";

const CONFIG = ".github/atomaton/config.yaml";
const SKILL = ".github/atomaton/skills/delivery/conventions/SKILL.md";
const RUNTIME = ".github/atomaton-runtime/defaults.yaml";

describe("the definitions' diff between two releases", () => {
  test("a changed definition shows its old and new lines", () => {
    const diff = definitionDiff(new Map([[CONFIG, "a\nb\n"]]), new Map([[CONFIG, "a\nc\n"]]));
    expect(diff).toContain("-b");
    expect(diff).toContain("+c");
    expect(diff).toContain(CONFIG);
  });

  test("an added and a removed definition both appear", () => {
    const diff = definitionDiff(new Map([[CONFIG, "x\n"]]), new Map([[SKILL, "y\n"]]));
    expect(diff).toContain(CONFIG);
    expect(diff).toContain(SKILL);
  });

  test("identical definitions are an empty diff, whatever the machinery did", () => {
    const from = new Map([[CONFIG, "a\n"], [RUNTIME, "old\n"]]);
    const to = new Map([[CONFIG, "a\n"], [RUNTIME, "new\n"]]);
    expect(definitionDiff(from, to)).toBe("");
  });

  test("a machinery path is not part of the diff", () => {
    const diff = definitionDiff(
      new Map([[CONFIG, "a\n"], [RUNTIME, "old\n"]]),
      new Map([[CONFIG, "b\n"], [RUNTIME, "new\n"]]),
    );
    expect(diff).not.toContain(RUNTIME);
  });
});

/** GitHub's limit for one body or comment, in characters. */
const GITHUB_LIMIT = 65_536;
/** One argument of a command holds 131072 bytes on Linux, and `gh` takes a body as one. */
const ARGUMENT_BYTES = 131_072;

/** The diff of one new definition per entry, each `lines` numbered lines of `filler`. */
function diffOf(lines: readonly number[], filler = "x".repeat(60)): string {
  const to = new Map(
    lines.map((count, file) => [
      `.github/atomaton/skills/demo/part-${file}.md`,
      Array.from({ length: count }, (_, line) => `${file}:${line} ${filler}\n`).join(""),
    ]),
  );
  return definitionDiff(new Map(), to);
}

function expectWholeAndPostable(diff: string): readonly string[] {
  const { body, comments } = splitDefinitionDiff(diff);
  expect([body, ...comments].join("")).toBe(diff);
  for (const part of [body, ...comments]) {
    expect(part.length).toBeLessThan(GITHUB_LIMIT);
    expect(Buffer.byteLength(part)).toBeLessThan(ARGUMENT_BYTES);
  }
  return comments;
}

describe("a long definitions' diff", () => {
  test("is returned whole", () => {
    const diff = diffOf([2_000]);
    expect(diff).toContain("+0:1999 ");
  });

  test("that fits the body stays there, with no comment", () => {
    const diff = diffOf([10, 10]);
    expect(splitDefinitionDiff(diff)).toEqual({ body: diff, comments: [] });
  });

  test("over the limit is cut where a file begins", () => {
    const comments = expectWholeAndPostable(diffOf([400, 400, 400, 400, 400, 400]));
    expect(comments.length).toBeGreaterThan(0);
    for (const part of comments) expect(part.startsWith("diff --git ")).toBe(true);
  });

  test("of one file over the limit is cut where a line begins", () => {
    const diff = diffOf([3_000]);
    const comments = expectWholeAndPostable(diff);
    expect(comments.length).toBeGreaterThan(1);
    for (const part of comments) expect(part.startsWith("+0:")).toBe(true);
  });

  test("of one line over the limit is still all there", () => {
    expect(expectWholeAndPostable(diffOf([1], "y".repeat(200_000))).length).toBeGreaterThan(1);
  });

  test("in Japanese is cut by its size in bytes too", () => {
    expect(expectWholeAndPostable(diffOf([3_000], "定義".repeat(20))).length).toBeGreaterThan(1);
  });
});
