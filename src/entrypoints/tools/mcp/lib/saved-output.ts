/**
 * saved-output.ts — a tool output too long to return whole, saved to a file.
 *
 * A tool result is resent on every later inference of the run, and a cap alone loses what
 * it cuts. So a long output is written to a file the agent can `read` and `grep`, and the
 * result carries an excerpt naming it.
 *
 * The directory is writable by the untrusted user (the shell's), and `github`, which holds
 * a credential, writes into it too. Hence the two refusals in `saveOutput`: a directory that
 * is a link is not used, and a file is written under a fresh name and renamed into place, so
 * a link planted at the name is replaced rather than written through. No mode is given: the
 * other servers' users read the file through the workspace's default ACL.
 */
import { createHash, randomUUID } from "node:crypto";
import { lstatSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { WORKSPACE_PATH } from "../../../../domain/work/workspace.ts";
import { safeEnd } from "../../../../shared/safe-end.ts";
import { capText } from "../../../../shared/tool-output.ts";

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

/** The names this module writes. Pruning touches nothing else. */
const SAVED_NAME = /^(bash-stdout|bash-stderr|job-log)-[0-9a-f]{12}\.log$/;

export type OutputLabel = "bash-stdout" | "bash-stderr" | "job-log";

/** Remove the oldest saved files until `kept` and the rest fit the limits. */
function prune(dir: string, kept: { name: string; bytes: number }, limits: SaveLimits): void {
  const others = readdirSync(dir)
    .filter((name) => name !== kept.name && SAVED_NAME.test(name))
    .flatMap((name) => {
      try {
        const { size, mtimeMs } = lstatSync(join(dir, name));
        return [{ name, size, mtimeMs }];
      } catch {
        return []; // Removed by the other server between the listing and here.
      }
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
  let count = 1;
  let bytes = kept.bytes;
  let full = false;
  for (const file of others) {
    full ||= count + 1 > limits.files || bytes + file.size > limits.totalBytes;
    if (full) {
      rmSync(join(dir, file.name), { force: true });
    } else {
      count += 1;
      bytes += file.size;
    }
  }
}

/**
 * Save `text`, or say why it could not be: a tool call never fails for want of this file.
 *
 * The name comes from the content, so the same output gives the same result bytes and the
 * runtime's repeat detection still sees a repeated failure.
 */
export function saveOutput(
  label: OutputLabel,
  text: string,
  dir: string = OUTPUT_DIR,
  limits: SaveLimits = SAVE_LIMITS,
): SavedOutput {
  const bytes = Buffer.byteLength(text);
  const complete = bytes <= limits.fileBytes;
  // A UTF-16 code unit is at most three bytes, so a third of the limit in characters fits.
  const content = complete ? text : capText(text, Math.floor(limits.fileBytes / 3), "both").text;
  const name = `${label}-${createHash("sha256").update(text).digest("hex").slice(0, 12)}.log`;
  const path = join(dir, name);
  const temporary = join(dir, `.${randomUUID()}.tmp`);
  try {
    mkdirSync(dir, { recursive: true });
    if (!lstatSync(dir).isDirectory()) throw new Error(`${dir} is not a directory`);
    writeFileSync(temporary, content, { flag: "wx" });
    renameSync(temporary, path);
  } catch (error) {
    try {
      rmSync(temporary, { force: true });
    } catch {
      // The directory is what failed; there is no file to remove.
    }
    return { saved: false, error: (error as Error).message };
  }
  try {
    prune(dir, { name, bytes: Buffer.byteLength(content) }, limits);
  } catch (error) {
    console.error(`[atomaton-saved-output] could not prune ${dir}: ${(error as Error).message}`);
  }
  const lines = text.split("\n").length - (text.endsWith("\n") ? 1 : 0);
  return { saved: true, path, lines, bytes, complete };
}

/** What a result says about where the whole output is, or why it is nowhere. */
export function savedNote(saved: SavedOutput): string {
  if (!saved.saved) return `The output could not be saved to a file: ${saved.error}`;
  const size = `${saved.lines} lines, ${saved.bytes} bytes`;
  return saved.complete
    ? `The whole output is saved at ${saved.path} (${size}); read or grep that file for the rest.`
    : `The whole output (${size}) was too large to save: only its beginning and end are saved at ${saved.path}. ` +
        `The middle is not saved anywhere, and line numbers past the cut differ from the output's.`;
}

/** What a result carries in place of one output stream. */
export function boundOutput(
  label: OutputLabel,
  text: string,
  limits: StreamLimits,
  dir: string = OUTPUT_DIR,
  saveLimits: SaveLimits = SAVE_LIMITS,
): { text: string; truncated: boolean } {
  if (text.length <= limits.over) return { text, truncated: false };
  const saved = saveOutput(label, text, dir, saveLimits);
  if (!saved.saved) {
    const capped = capText(text, limits.fallback, "both");
    return { text: `${capped.text}\n\n[${savedNote(saved)}]`, truncated: capped.dropped > 0 };
  }
  const head = safeEnd(text, Math.floor(limits.shown / 4));
  let tail = text.length - (limits.shown - Math.floor(limits.shown / 4));
  // Not between the halves of a surrogate pair: the tail starts after it.
  if (safeEnd(text, tail) !== tail) tail += 1;
  return {
    text: `${text.slice(0, head)}\n\n[${tail - head} characters not shown here. ${savedNote(saved)}]\n\n${text.slice(tail)}`,
    truncated: true,
  };
}
