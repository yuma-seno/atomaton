/**
 * fetch-body.ts — a fetched response too long to return, on disk, and what stands in for it.
 *
 * ## Why a file
 *
 * A tool result is resent on every later inference of the run, so a page returned whole is
 * paid for on every turn. `fetch` cut the text at `TOOL_OUTPUT_BUDGET` and said
 * `[truncated at 8000 characters]`, which named no way to see the rest. A JSON listing keeps
 * its later entries after the cut, so what was lost was exactly what was being looked for —
 * konban #17 spent about six calls working around one cut. A file is not resent: the head
 * stays in the result, the file sits where `read` and `grep` reach it, and the rest costs one
 * call when it is wanted. Same shape as `get_pr_diff`'s saved diff (Issue #923).
 *
 * ## The file is the text itself
 *
 * The file holds the text `fetch` is about to return, from its first character, and no line
 * break is added anywhere (#1300). That text is the response for everything but a converted
 * HTML page, so a value copied out of the file is the value `fetch` would have returned; a
 * text the file only partly holds is its prefix, up to the marker saying how much is missing.
 *
 * The file used to be broken into short lines, so that no line was wider than a `read` could
 * afford. `read` now splits a line wider than its own budget into character windows and
 * continues inside one at `path:N@col` (#1060), which is the case the wrap existed for — so
 * the wrap bought nothing and cost the file its equality with the text, silently: a number in
 * a one-line SVG came out with a line break inside it.
 *
 * ## Where the file goes
 *
 * Under `WORKSPACE_PATH`, and that is a constraint rather than a preference: an agent's `read`
 * and `grep` reach the checkout and `WORKSPACE_PATH` and nothing else (`mcp/files.ts`'s
 * `ROOTS` is built from the same constant). A file anywhere else is one this tool wrote and
 * its own caller cannot open.
 *
 * One name per REQUEST, overwritten on every call — the reasoning `pr-diff.ts` gives: the
 * second call answers about the URL as it is at that call, so there is never a stale copy to
 * read by accident, and one path is the whole of what a caller has to remember. The method
 * and body are part of the name as well as the URL, unlike the diff: two POSTs to one URL are
 * two different answers, and the same path for both would hand a caller the wrong one.
 */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { WORKSPACE_PATH } from "../../../../domain/work/workspace.ts";
import { MAX_FILE_BYTES } from "../../../../domain/work/workspace-size.ts";
import { TOOL_OUTPUT_BUDGET } from "../../../../shared/tool-output.ts";

/** The directory the bodies are saved in, under the one path an agent can read them from. */
export const FETCH_BODY_DIR = `${WORKSPACE_PATH}/fetch`;

/**
 * How much of a body the file may hold, in characters.
 *
 * Derived from the ceiling the workspace enforces, in the unit the workspace enforces it in:
 * `workspace-guard` measures a file with `statSync().size`, so the limit is BYTES, and one
 * file over it costs the whole workspace its carry into the next run
 * (`domain/work/workspace-size.ts`). A UTF-16 code unit is at most three UTF-8 bytes, and the
 * file holds at most this many code units, so a budget of a third of the ceiling cannot be written
 * past it whatever the body holds — a Japanese page is three bytes a character where ASCII is one.
 *
 * The cost, and it is the price of a bound a reader can count in the characters they see: a
 * body past this keeps only its front, and an ASCII page is written a third of the size the
 * workspace would have carried. The file says so in its own marker.
 */
export const FETCH_BODY_FILE_BUDGET = Math.floor(MAX_FILE_BYTES / 3);

/** The request a saved body belongs to. Its text is what names the file. */
export interface FetchBodyRequest {
  url: string;
  method: string;
  body?: string;
}

/** What one call to `fetch` saved, and where the text it did not return starts. */
export interface SavedFetchBody {
  saved_to: string;
  /** Characters in the response, before any capping — whether or not the file holds them all. */
  chars: number;
  /** Characters of the response the file holds: `chars` less `dropped`, and not the note it carries. */
  saved: number;
  /** Lines in the file, counted the way `read` counts them. */
  lines: number;
  /** Characters of the response the result shows: the head's length, and the index the rest starts at. */
  shown: number;
  /**
   * Where the file continues the text, written the way `read` takes it after the path's colon:
   * `"12"` for a line, `"12@345"` for the 345th character of line 12. Both forms are `read`'s
   * own (`mcp/files.ts`'s `rangeInPath`), and the result quotes it as it stands. Null when the
   * head already reaches the end of what the file holds, where a `read` would open nothing.
   */
  continue_at: string | null;
  /** Characters of the response the file does not hold, past the workspace's ceiling. */
  dropped: number;
}

/** Whether a UTF-16 code unit is the first half of a surrogate pair. */
function isHighSurrogate(code: number): boolean {
  return code >= 0xd800 && code <= 0xdbff;
}

/**
 * How many of `text`'s first characters end at or before `count`, never between the halves of a
 * pair: half an emoji is not text any reader can put back together.
 */
function endAt(text: string, count: number): number {
  if (count >= text.length) return text.length;
  return count > 0 && isHighSurrogate(text.charCodeAt(count - 1)) ? count - 1 : count;
}

/** The file one request's body is saved to, under the workspace. */
export function fetchBodyPath(request: FetchBodyRequest): string {
  const url = new URL(request.url);
  const slug = `${url.host}${url.pathname}`
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 60)
    .replace(/[-.]+$/, "");
  // The query is left out of the slug and hashed instead: it is where a token ends up, and a
  // filename is a thing that gets quoted in a comment.
  const digest = createHash("sha256")
    .update(`${request.method} ${request.url}\n${request.body ?? ""}`)
    .digest("hex")
    .slice(0, 12);
  return `${FETCH_BODY_DIR}/${slug === "" ? "" : `${slug}-`}${digest}.txt`;
}

/**
 * The line the file ends with when the response does not fit in it.
 *
 * In the response's own characters, so a reader of the file and a reader of the result are told the
 * same number. Short on purpose: it is what `read` shows at the end of the file, and the result's
 * note is where the sizes are set out.
 */
function droppedMarker(dropped: number): string {
  return `\n\n[${dropped} characters dropped from the end]`;
}

/**
 * Where in the file the text resumes after `shown` characters of it, in `read`'s notation.
 *
 * `"N"` when character `shown` begins a line of the file, `"N@col"` when it is part-way into
 * one — the form `read` needs for a text written as a single long line, which is the shape a
 * minified listing and an exported SVG both arrive in.
 */
function continuePosition(text: string, shown: number): string {
  let line = 1;
  let lineStart = 0;
  for (let i = 0; i < shown; i += 1) {
    if (text.charCodeAt(i) === 10) {
      line += 1;
      lineStart = i + 1;
    }
  }
  return shown === lineStart ? `${line}` : `${line}@${shown - lineStart + 1}`;
}

/**
 * Save `text` as this request's file, and say what the result may show and where the rest is.
 *
 * The file is the text's own prefix, and `saved` is how long that prefix is: every count returned
 * is in characters of the TEXT, which here are the file's first `saved` characters too — no break
 * is inserted, so there is nothing to be out by (#1300).
 *
 * `shown` is the head the result carries, cut at the budget rather than at a line start: a
 * budget's worth of text for the reader, and `continue_at` names the character after it exactly,
 * so reading from there repeats nothing and skips nothing. That is what `read`'s `:N@col` form
 * is for; a cut moved back to a line start would show less and still need it.
 *
 * `continue_at` is inside the file whatever `dropped` says, because the head is a tool result,
 * far below the file's ceiling — and it is null only when the head reaches the end of what the
 * file holds, where a `read` from it would open nothing.
 *
 * No fallback to the text when the write fails: a caller handed the text after being told the
 * result is a path is the failure this file exists to end. The error names the path and the
 * reason, which is what a caller can act on.
 */
export function saveFetchBody(
  request: FetchBodyRequest,
  text: string,
  budget: number = TOOL_OUTPUT_BUDGET,
): SavedFetchBody {
  const saved_to = fetchBodyPath(request);

  // The marker's room, reserved at its longest — the number it quotes is never bigger than the
  // response. It comes out of the file's budget rather than sitting on top of it, because the file
  // is what the workspace measures and a file over its ceiling costs the whole workspace its carry
  // into the next run (`domain/work/workspace-size.ts`). `budget` is the head's, not the file's:
  // the two are separate numbers and only the head goes in the result.
  const room = FETCH_BODY_FILE_BUDGET - droppedMarker(text.length).length;

  const saved = endAt(text, Math.min(text.length, room));
  const dropped = text.length - saved;
  const file = text.slice(0, saved) + (dropped > 0 ? droppedMarker(dropped) : "");

  try {
    mkdirSync(FETCH_BODY_DIR, { recursive: true });
    writeFileSync(saved_to, file);
  } catch (error) {
    throw new Error(`the response from ${request.url} could not be saved to ${saved_to}: ${(error as Error).message}`);
  }

  // The head can never reach past what the file holds, so the position it names is on the text
  // rather than on the marker.
  let shown = endAt(text, Math.min(budget, saved));
  // A cut that lands just before a line break would name a column one past the end of its line
  // — character 8,001 of an 8,000-character line is the break itself, not a position in the text
  // — and `read` refuses that. Taking the break into the head, one character over the budget and
  // only where the file holds it, leaves the position at a line start.
  if (shown < saved && text.charCodeAt(shown) === 10) shown += 1;

  const fileLines = file.split("\n");
  if (fileLines.length > 0 && fileLines[fileLines.length - 1] === "") fileLines.pop();

  return {
    saved_to,
    chars: text.length,
    saved,
    lines: fileLines.length,
    shown,
    continue_at: shown < saved ? continuePosition(text, shown) : null,
    dropped,
  };
}

/**
 * What the result says in place of the body, in the words of what was actually saved.
 *
 * Two sentences for two facts, and they are not interchangeable. A file holding the whole response
 * says so. A file holding the front says how much is in it and how much is not, because `read`
 * answers the end of a capped file exactly as it answers the end of a complete one — "no more
 * lines" — so a note claiming the whole response is how a tail that was never written gets
 * reported as a response that did not have one. The second sentence also says a re-fetch does not
 * help: the same URL writes the same front to the same path.
 *
 * That the file is the text as it stands is said either way: it is what makes a value taken out
 * of the file the value, and no longer something a reader has to find out by joining lines back
 * together. It is said of the text the write was given, not of the response — a converted HTML
 * page is Markdown by the time it is saved, and the note must not claim otherwise.
 */
export function fetchBodyNote(saved: SavedFetchBody): string {
  const where =
    saved.continue_at === null
      ? "the file holds nothing of it past the result above."
      : `continue with read(path: "${saved.saved_to}:${saved.continue_at}"), ` +
        `or read from near the end of the file when the end is what you want.`;
  const own = "The file is this text's own characters: no line break was inserted.";
  const head = `\n\n[Showing the first ${saved.shown} of ${saved.chars} characters. `;
  const counted = `${saved.lines} line${saved.lines === 1 ? "" : "s"}`;
  if (saved.dropped === 0) {
    return `${head}The whole response is saved at ${saved.saved_to}, ${counted}: ${where} ${own}]`;
  }
  return (
    `${head}${saved.saved} of them are saved at ${saved.saved_to}, ${counted}: ${where} ${own} ` +
    `The last ${saved.dropped} characters were not saved anywhere: one workspace file holds at most ` +
    `${FETCH_BODY_FILE_BUDGET} characters, and a second fetch of the same URL keeps the same front ` +
    `rather than the rest.]`
  );
}
