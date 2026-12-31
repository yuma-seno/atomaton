/**
 * saved-output.ts — a tool output too long to return whole, saved to a file.
 */
import { WORKSPACE_PATH } from "../../../../domain/work/workspace.ts";

/** Under the workspace, because `read` and `grep` reach nothing else outside the checkout. */
export const OUTPUT_DIR = `${WORKSPACE_PATH}/tool-output`;

export interface SaveLimits {
  /** Bytes one file may hold. */
  fileBytes: number;
  /** Bytes all the saved files may hold together. */
  totalBytes: number;
  /** Files there may be. */
  files: number;
}

/** Far enough under the workspace's own ceilings to leave room for what an agent puts there. */
export const SAVE_LIMITS: SaveLimits = { fileBytes: 768 * 1024, totalBytes: 2 * 1024 * 1024, files: 40 };

export interface StreamLimits {
  /** An output longer than this many characters is saved. */
  over: number;
  /** Characters of a saved output the result still shows. */
  shown: number;
  /** The cap used instead when saving fails. */
  fallback: number;
}

export const STDOUT_LIMITS: StreamLimits = { over: 4_000, shown: 2_000, fallback: 6_000 };
export const STDERR_LIMITS: StreamLimits = { over: 2_000, shown: 1_500, fallback: 2_000 };

export type SavedOutput =
  | { saved: true; path: string; lines: number; bytes: number; complete: boolean }
  | { saved: false; error: string };

export function saveOutput(_label: string, _text: string, _dir: string = OUTPUT_DIR, _limits: SaveLimits = SAVE_LIMITS): SavedOutput {
  return { saved: false, error: "" };
}

/** What a result carries in place of one output stream. */
export function boundOutput(
  _label: string,
  _text: string,
  _limits: StreamLimits,
  _dir: string = OUTPUT_DIR,
): { text: string; truncated: boolean } {
  return { text: "", truncated: false };
}
