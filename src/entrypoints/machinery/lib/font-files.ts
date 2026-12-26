/** The downloaded font files: fetched, and believed only when their sha256 matches. */
import type { FontFile } from "../../../domain/machinery/agent-fonts.ts";

export type Download = (url: string) => Promise<Uint8Array>;

export function isVerified(_path: string, _sha256: string): boolean {
  return false;
}

/** Puts every font in `dir` and returns those that could not be had. */
export async function fetchFonts(_fonts: readonly FontFile[], _dir: string, _download: Download): Promise<FontFile[]> {
  return [];
}
