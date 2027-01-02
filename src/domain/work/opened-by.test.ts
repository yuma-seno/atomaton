import { describe, expect, test } from "bun:test";
import { OPENED_BY_LINE, openedByAgent, openedByFootnote, openedByValue } from "./opened-by.ts";

describe("the Opened by footnote", () => {
  test("formats an agent name with or without a run link, and stays empty without one", () => {
    expect(openedByValue("")).toBe("");
    expect(openedByValue("   ")).toBe("");
    expect(openedByValue("engineer")).toBe("`engineer`");
    expect(openedByValue(" engineer ", " https://github.com/owner/repo/actions/runs/42 ")).toBe(
      "[`engineer`](https://github.com/owner/repo/actions/runs/42)",
    );
  });

  test("round-trips through both the full-value reader and the agent-name reader", () => {
    expect(openedByFootnote("")).toBe("");
    for (const runUrl of ["", "https://github.com/owner/repo/actions/runs/42"]) {
      const value = openedByValue("engineer", runUrl);
      const rendered = openedByFootnote(value);
      expect(rendered).toBe(`\n---\n_Opened by ${value}_\n`);
      expect(OPENED_BY_LINE.exec(rendered)?.[1]).toBe(value);
      expect(openedByAgent(rendered)).toBe("engineer");
    }
    expect(openedByAgent("no footnote here")).toBe("");
  });
});
