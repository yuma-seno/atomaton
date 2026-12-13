import { describe, expect, test } from "bun:test";
import { safeEnd } from "./safe-end.ts";

describe("safeEnd", () => {
  test("passes a string that ends whole through unchanged", () => {
    expect(safeEnd("abc🎉def", 8)).toBe(8);
    expect(safeEnd("abc", 5)).toBe(3);
  });

  test("steps back one code unit when the cut lands between the halves of a pair", () => {
    // The high half sits at index 3; cutting at 4 would strand it.
    expect(safeEnd("abc🎉def", 4)).toBe(3);
  });

  test("does not step back for a low half or non-surrogate text", () => {
    expect(safeEnd("ab\ude4acd", 3)).toBe(3);
    expect(safeEnd("abcd", 3)).toBe(3);
  });
});
