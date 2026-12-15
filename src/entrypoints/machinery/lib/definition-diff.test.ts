import { describe, expect, test } from "bun:test";
import { definitionDiff } from "./definition-diff.ts";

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
