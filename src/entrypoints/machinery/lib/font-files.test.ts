import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { removeTemp } from "../testing/harness.ts";
import { fetchFonts, isVerified, verifiedFonts } from "./font-files.ts";

const sha256 = (text: string): string => createHash("sha256").update(text).digest("hex");
const font = (name: string, body: string) => ({ name, url: `https://example.test/${name}`, sha256: sha256(body) });
const bytes = (text: string) => new TextEncoder().encode(text);

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "atomaton-fonts-"));
});
afterEach(() => removeTemp(dir));

describe("fetching the fonts", () => {
  test("a file whose sha256 matches is kept", async () => {
    const missing = await fetchFonts([font("a.ttf", "A")], dir, async () => bytes("A"));
    expect(missing).toEqual([]);
    expect(existsSync(join(dir, "a.ttf")) && readFileSync(join(dir, "a.ttf"), "utf8")).toBe("A");
  });

  test("a restored file that still matches is not downloaded again", async () => {
    writeFileSync(join(dir, "a.ttf"), "A");
    const asked: string[] = [];
    await fetchFonts([font("a.ttf", "A"), font("b.ttf", "B")], dir, async (url) => {
      asked.push(url);
      return bytes("B");
    });
    expect(asked).toEqual(["https://example.test/b.ttf"]);
  });

  test("a restored file that was changed is replaced", async () => {
    writeFileSync(join(dir, "a.ttf"), "tampered");
    await fetchFonts([font("a.ttf", "A")], dir, async () => bytes("A"));
    expect(readFileSync(join(dir, "a.ttf"), "utf8")).toBe("A");
  });

  test("a download with the wrong sha256 is reported and leaves nothing behind", async () => {
    const wanted = font("a.ttf", "A");
    expect(await fetchFonts([wanted], dir, async () => bytes("other"))).toEqual([wanted]);
    expect(readdirSync(dir)).toEqual([]);
  });

  test("a failed download is reported and the others are still fetched", async () => {
    const broken = font("a.ttf", "A");
    const missing = await fetchFonts([broken, font("b.ttf", "B")], dir, async (url) => {
      if (url.endsWith("a.ttf")) throw new Error("HTTP 504");
      return bytes("B");
    });
    expect(missing).toEqual([broken]);
    expect(readdirSync(dir)).toEqual(["b.ttf"]);
  });

  test("only the files that match are offered for installing", () => {
    writeFileSync(join(dir, "a.ttf"), "A");
    writeFileSync(join(dir, "b.ttf"), "half");
    const good = font("a.ttf", "A");
    expect(verifiedFonts([good, font("b.ttf", "B"), font("c.ttf", "C")], dir)).toEqual([good]);
  });

  test("a file is believed only when its sha256 matches", () => {
    writeFileSync(join(dir, "a.ttf"), "A");
    expect(isVerified(join(dir, "a.ttf"), sha256("A"))).toBe(true);
    expect(isVerified(join(dir, "a.ttf"), sha256("B"))).toBe(false);
    expect(isVerified(join(dir, "absent.ttf"), sha256("A"))).toBe(false);
  });
});
