import { describe, expect, test } from "bun:test";
import { cutDiff, truncationMarker } from "./diff-truncation.ts";

const file = (name: string, body: string) => `diff --git a/${name} b/${name}\n--- a/${name}\n+++ b/${name}\n${body}\n`;
const a = file("a.ts", "+".repeat(100));
const b = file("b.ts", "+".repeat(100));
const c = file("c.ts", "+".repeat(100));
const diff = a + b + c;

describe("cutDiff", () => {
  test("a cut inside a file names that file and the files after it", () => {
    const cut = cutDiff(diff, a.length + 50);
    expect(cut).toEqual({ totalFiles: 3, totalChars: diff.length, cutFile: "b.ts", omittedFiles: ["c.ts"] });
  });

  test("a cut inside the first file omits the rest", () => {
    const cut = cutDiff(diff, 10);
    expect(cut.cutFile).toBe("a.ts");
    expect(cut.omittedFiles).toEqual(["b.ts", "c.ts"]);
  });

  test("a cut exactly between files has no half-cut file", () => {
    const cut = cutDiff(diff, a.length);
    expect(cut.cutFile).toBeNull();
    expect(cut.omittedFiles).toEqual(["b.ts", "c.ts"]);
    expect(truncationMarker(diff, a.length)).not.toContain("Cut in the middle");
  });

  test("a cut inside the last file omits nothing", () => {
    const cut = cutDiff(diff, diff.length - 5);
    expect(cut.cutFile).toBe("c.ts");
    expect(cut.omittedFiles).toEqual([]);
  });
});

describe("truncationMarker", () => {
  test("over 30000 characters it reports totals, the cut file and omitted files", () => {
    const big = file("big.ts", "x".repeat(40000)) + file("later.ts", "+1") + file("last.ts", "+2");
    const marker = truncationMarker(big, 30000);
    expect(marker).toContain("*[Diff truncated at 30000 characters due to size]*");
    expect(marker).toContain("3 files");
    expect(marker).toContain(`${big.length} characters`);
    expect(marker).toContain("Cut in the middle of: big.ts");
    expect(marker).toContain("later.ts, last.ts");
  });
});
