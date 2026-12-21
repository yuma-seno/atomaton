import { describe, expect, test } from "bun:test";
import { formatRunTitle, parseRunTitle } from "./run-title.ts";

describe("run title", () => {
  test("a title made is a title read back", () => {
    for (const title of [
      { agent: "engineer", number: 252, kind: "turn" as const },
      { agent: undefined, number: 7, kind: "turn" as const },
      { agent: undefined, number: 9, kind: "manual-comment" as const },
    ]) {
      expect(parseRunTitle(formatRunTitle(title))).toEqual(title);
    }
  });

  test("the forms the workflows wrote before kinds are read as turns, unchanged", () => {
    expect(parseRunTitle("engineer on #252")).toEqual({ agent: "engineer", number: 252, kind: "turn" });
    expect(parseRunTitle("#252")).toEqual({ agent: undefined, number: 252, kind: "turn" });
    expect(parseRunTitle("  reviewer on #17 \n")).toEqual({ agent: "reviewer", number: 17, kind: "turn" });
  });

  test("a manual-comment run on a pull request names its node", () => {
    expect(formatRunTitle({ number: 12, kind: "manual-comment" })).toBe("#12 [manual-comment]");
    expect(parseRunTitle("#12 [manual-comment]")?.kind).toBe("manual-comment");
  });

  test("the old pull-request name and other titles read nothing, which is harmless", () => {
    for (const title of [
      "Atomaton Manual Comment",
      "Atomaton Runner",
      "deploy: apply v0.21.22 to .github/",
      "engineer on #abc",
      "on #252",
      "engineer on #252 extra",
      "#5 [unknown]",
      "engineer on #5 [manual-comment]",
      "",
      undefined,
    ]) {
      expect(parseRunTitle(title)).toBeUndefined();
    }
  });

  test("a node number that cannot exist reads nothing", () => {
    for (const title of ["engineer on #0", "engineer on #-3", "#0", "#0 [manual-comment]"]) {
      expect(parseRunTitle(title)).toBeUndefined();
    }
  });
});
