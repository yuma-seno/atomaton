import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import {
  existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, utimesSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { boundOutput, SAVE_LIMITS, saveOutput, STDERR_LIMITS, STDOUT_LIMITS, type SavedOutput } from "./saved-output.ts";

/** The file a save left, or a failed expectation saying why there is none. */
function savedFile(result: SavedOutput): { path: string; complete: boolean; text: string } {
  expect(result).toMatchObject({ saved: true });
  const { path, complete } = result as Extract<SavedOutput, { saved: true }>;
  return { path, complete, text: readFileSync(path, "utf8") };
}

describe("an output saved to a file", () => {
  let root: string;
  let dir: string;
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "saved-output-"));
    dir = join(root, "tool-output");
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  test("over the threshold, the result is both ends and where the whole of it is; under it, the text alone", () => {
    const text = `FIRST\n${"middle line\n".repeat(500)}LAST\n`;
    const bounded = boundOutput("bash-stdout", text, STDOUT_LIMITS, dir);

    expect(bounded.truncated).toBe(true);
    expect(bounded.text.startsWith("FIRST\n")).toBe(true);
    expect(bounded.text.endsWith("LAST\n")).toBe(true);
    expect(bounded.text.length).toBeLessThan(STDOUT_LIMITS.shown + 500);
    expect(bounded.text).toContain("502 lines");
    expect(bounded.text).toContain(`${Buffer.byteLength(text)} bytes`);
    const path = /saved at (\S+\.log)/.exec(bounded.text)?.[1] ?? "";
    expect(existsSync(path), `a saved path in: ${bounded.text}`).toBe(true);
    expect(readFileSync(path, "utf8")).toBe(text);

    const short = "x".repeat(STDOUT_LIMITS.over);
    expect(boundOutput("bash-stdout", short, STDOUT_LIMITS, dir)).toEqual({ text: short, truncated: false });
    expect(readdirSync(dir)).toHaveLength(1);
  });

  test("stderr is saved from a lower threshold", () => {
    const text = "e".repeat(STDERR_LIMITS.over + 1);
    const bounded = boundOutput("bash-stderr", text, STDERR_LIMITS, dir);
    expect(bounded.truncated).toBe(true);
    expect(bounded.text.length).toBeLessThanOrEqual(2_000);
  });

  test("the same output names the same file, so a repeated result is the same result", () => {
    const text = "same\n".repeat(2000);
    const first = boundOutput("bash-stdout", text, STDOUT_LIMITS, dir);
    expect(first.text).toContain("saved at");
    expect(boundOutput("bash-stdout", text, STDOUT_LIMITS, dir)).toEqual(first);
  });

  test("an output over the per-file limit keeps both ends in the file and the result says it is not whole", () => {
    const limits = { ...SAVE_LIMITS, fileBytes: 3_000 };
    const text = `FIRST\n${"あ".repeat(5_000)}\nLAST`;
    const file = savedFile(saveOutput("bash-stdout", text, dir, limits));
    expect(file.complete).toBe(false);
    expect(Buffer.byteLength(file.text)).toBeLessThanOrEqual(3_000);
    expect(file.text.startsWith("FIRST")).toBe(true);
    expect(file.text.endsWith("LAST")).toBe(true);
  });

  test("the returned text says when the whole output could not be saved", () => {
    const text = `FIRST\n${"x".repeat(10_000)}\nLAST`;
    const bounded = boundOutput("bash-stdout", text, STDOUT_LIMITS, dir, { ...SAVE_LIMITS, fileBytes: 3_000 });
    expect(bounded.text).toContain("too large to save");
    expect(bounded.text).toContain("The middle is not saved anywhere");
    expect(bounded.text).not.toContain("The whole output is saved");
  });

  test("the oldest saved files go first when there are too many, or too many bytes", () => {
    mkdirSync(dir);
    const note = join(dir, "notes.md");
    writeFileSync(note, "not ours");
    const age = (path: string, seconds: number) => utimesSync(path, seconds, seconds);

    const byCount = { ...SAVE_LIMITS, files: 2 };
    const one = savedFile(saveOutput("bash-stdout", "one", dir, byCount)).path;
    age(one, 1_000);
    const two = savedFile(saveOutput("bash-stdout", "two", dir, byCount)).path;
    age(two, 2_000);
    const three = savedFile(saveOutput("bash-stdout", "three", dir, byCount)).path;
    age(three, 3_000);
    expect([one, two, three].map((path) => existsSync(path))).toEqual([false, true, true]);

    const byBytes = { ...SAVE_LIMITS, totalBytes: 1_000 };
    const big = savedFile(saveOutput("bash-stdout", "b".repeat(995), dir, byBytes)).path;
    expect([two, three, big].map((path) => existsSync(path))).toEqual([false, true, true]);
    expect(existsSync(note), "a file this did not write stays").toBe(true);
  });

  test("a link planted at the file's name is replaced, never written through", () => {
    const planned = savedFile(saveOutput("job-log", "content", dir)).path;
    const victim = join(root, "victim");
    writeFileSync(victim, "untouched");
    rmSync(planned);
    symlinkSync(victim, planned);

    expect(savedFile(saveOutput("job-log", "content", dir)).text).toBe("content");
    expect(lstatSync(planned).isSymbolicLink()).toBe(false);
    expect(readFileSync(victim, "utf8")).toBe("untouched");
  });

  test("a directory that is a link is refused", () => {
    const elsewhere = join(root, "elsewhere");
    mkdirSync(elsewhere);
    symlinkSync(elsewhere, dir);
    const result = saveOutput("job-log", "content", dir);
    expect(result.saved === false && result.error).toContain("not a directory");
    expect(readdirSync(elsewhere)).toEqual([]);
  });

  test("when saving fails, the old cap applies and the result says the output was not saved", () => {
    writeFileSync(dir, "a file where the directory would go");
    const text = `FIRST${"x".repeat(10_000)}LAST`;
    const bounded = boundOutput("bash-stdout", text, STDOUT_LIMITS, dir);
    expect(bounded.truncated).toBe(true);
    expect(bounded.text).toContain("could not be saved");
    expect(bounded.text.length).toBeGreaterThan(STDOUT_LIMITS.over);
    expect(bounded.text.length).toBeLessThan(STDOUT_LIMITS.fallback + 500);
    expect(bounded.text).toContain("FIRST");
    expect(bounded.text).toContain("LAST");
  });
});
