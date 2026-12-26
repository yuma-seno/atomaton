/** The downloaded font files: fetched, and believed only when their sha256 matches. */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { FontFile } from "../../../domain/machinery/agent-fonts.ts";

export type Download = (url: string) => Promise<Uint8Array>;

const sha256Of = (bytes: Uint8Array): string => createHash("sha256").update(bytes).digest("hex");

export function isVerified(path: string, sha256: string): boolean {
  try {
    return sha256Of(readFileSync(path)) === sha256;
  } catch {
    return false;
  }
}

export function verifiedFonts(fonts: readonly FontFile[], dir: string): FontFile[] {
  return fonts.filter((font) => isVerified(join(dir, font.name), font.sha256));
}

/**
 * Puts every font in `dir` and returns those that could not be had.
 *
 * A file takes its name only once its content is verified, so a step cut off by its
 * time limit leaves nothing that passes for a font.
 */
export async function fetchFonts(fonts: readonly FontFile[], dir: string, download: Download): Promise<FontFile[]> {
  mkdirSync(dir, { recursive: true });
  const missing = await Promise.all(
    fonts.map(async (font) => {
      const path = join(dir, font.name);
      if (isVerified(path, font.sha256)) return undefined;
      rmSync(path, { force: true });
      try {
        const bytes = await download(font.url);
        if (sha256Of(bytes) !== font.sha256) throw new Error("sha256 does not match");
        writeFileSync(`${path}.part`, bytes);
        renameSync(`${path}.part`, path);
        return undefined;
      } catch (error) {
        console.log(`::warning::${font.name}: ${error instanceof Error ? error.message : String(error)}`);
        return font;
      }
    }),
  );
  return missing.filter((font) => font !== undefined);
}
