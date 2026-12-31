import { describe, expect, test } from "bun:test";
import { AGENT_FONTS, WRITING_SYSTEMS, agentFontsKey } from "./agent-fonts.ts";

describe("the fonts an agent run installs", () => {
  test("Regular and Bold of CJK and of each other script", () => {
    const names = AGENT_FONTS.map((font) => font.name);
    for (const weight of ["Regular", "Bold"]) {
      expect(names).toContain(`NotoSansCJK-${weight}.ttc`);
      for (const script of ["Arabic", "Hebrew", "Thai", "Devanagari", "Bengali", "Tamil", "Telugu"]) {
        expect(names).toContain(`NotoSans${script}-${weight}.ttf`);
      }
    }
  });

  test("each is a static file at a fixed commit, with its sha256", () => {
    expect(AGENT_FONTS.length).toBeGreaterThan(0);
    for (const font of AGENT_FONTS) {
      expect(font.url).toMatch(/^https:\/\/raw\.githubusercontent\.com\/notofonts\/[^/]+\/[0-9a-f]{40}\//);
      expect(font.url.endsWith(`/${font.name}`)).toBe(true);
      expect(font.url, "a variable font names its axes in brackets").not.toContain("[");
      expect(font.sha256).toMatch(/^[0-9a-f]{64}$/);
    }
  });

  test("every writing system the run promises is checked", () => {
    expect(WRITING_SYSTEMS.map((system) => system.lang)).toEqual(
      expect.arrayContaining(["ja", "zh-cn", "zh-tw", "ko", "ar", "he", "th", "hi", "bn", "ta", "te", "ru", "el"]),
    );
  });

  test("the cache key follows the list's content", () => {
    const font = { name: "a.ttf", url: "https://example.test/a.ttf", sha256: "0".repeat(64) };
    const key = agentFontsKey([font]);
    expect(key).toMatch(/^atomaton-fonts-[0-9a-f]{16,}$/);
    expect(agentFontsKey([{ ...font }])).toBe(key);
    expect(agentFontsKey([{ ...font, sha256: "1".repeat(64) }])).not.toBe(key);
  });
});
