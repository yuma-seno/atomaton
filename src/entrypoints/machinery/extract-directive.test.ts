import { describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { extractDirective } from "./extract-directive.ts";

describe("extract-directive.ts", () => {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-defdir-"));
  writeFileSync(join(dir, "reviewer.md"), "---\nname: reviewer\n---\n");
  writeFileSync(join(dir, "engineer.md"), "---\nname: engineer\n---\n");

  test("extracts a plain slash-command directive", () => {
    expect(extractDirective("Done.\n/reviewer", dir)).toBe("reviewer");
  });

  test("rejects instructions on the directive line", () => {
    expect(extractDirective("Done.\n/reviewer please check this.", dir)).toBe("");
  });

  /**
   * The line palm #63 lost the turn on: the request written on the call's own line, in
   * the shape the run wrote it. Nothing is dispatched from it — which is why the ending
   * check has to see it, and why the machinery's own mention is what reaches somebody.
   */
  test("rejects a request written on the call's own line", () => {
    expect(extractDirective("Done.\n/engineer issue #63 を実装してください: 受け入れ基準は…", dir)).toBe("");
  });

  /** The same line, fenced and bulleted by markdown: still not a directive. */
  test("rejects a fenced, bulleted call with the request after it", () => {
    expect(extractDirective("Done.\n- `/engineer` issue #63 を実装してください", dir)).toBe("");
  });

  test("extracts a markdown-mangled backtick-wrapped directive", () => {
    expect(extractDirective("All set.\n/`engineer`", dir)).toBe("engineer");
  });

  test("ignores a directive that names a non-existent agent", () => {
    expect(extractDirective("/agent reviewer", dir)).toBe("");
  });

  test("returns empty when there is no directive at all", () => {
    expect(extractDirective("Just a plain summary.", dir)).toBe("");
  });
});
