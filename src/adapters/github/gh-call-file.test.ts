import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { appendGhCallLine, readGhCallLines } from "./gh-call-file.ts";

describe("gh call file", () => {
  test("appends one line per call to the file the env names", () => {
    const file = join(mkdtempSync(join(tmpdir(), "ghcalls-")), "gh-calls.jsonl");
    const env = { ATOMATON_GH_CALLS_FILE: file };
    appendGhCallLine('{"counts":{"a":1}}', env);
    appendGhCallLine('{"coreUsed":{"end":3}}', env);
    expect(readFileSync(file, "utf8")).toBe('{"counts":{"a":1}}\n{"coreUsed":{"end":3}}\n');
    expect(readGhCallLines(file).filter((l) => l !== "")).toHaveLength(2);
  });
  test("writes nothing without the env, and an unwritable path does not throw", () => {
    appendGhCallLine("x", {});
    appendGhCallLine("x", { ATOMATON_GH_CALLS_FILE: "/nonexistent-dir/f" });
    expect(readGhCallLines("/nonexistent-dir/f")).toEqual([]);
  });
});
