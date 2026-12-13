/**
 * fetch-body.test.ts — the file a long `fetch` leaves behind, and how its part is found.
 *
 * A unit test rather than a call through the server, for the reason `pr-diff.test.ts` gives:
 * the interesting case cannot be reached through one. A body past the file budget does not fit
 * in a fixture an HTTP server would serve, and a character cut inside a line cannot be aimed at
 * through the tool's own entry either — `saveFetchBody` takes the text, which is what makes both
 * testable.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync, rmSync } from "node:fs";
import { MAX_FILE_BYTES } from "../../../../domain/work/workspace-size.ts";
import {
  FETCH_BODY_DIR,
  FETCH_BODY_FILE_BUDGET,
  fetchBodyNote,
  fetchBodyPath,
  type SavedFetchBody,
  saveFetchBody,
} from "./fetch-body.ts";

/** The file one call leaves, removed afterwards whatever the test did. */
function withSavedBody(request: { url: string; method: string; body?: string }, body: (path: string) => void): void {
  const path = fetchBodyPath(request);
  try {
    body(path);
  } finally {
    rmSync(path, { force: true });
  }
}

/** Characters that are half of a pair — what a cut through an emoji leaves behind. */
function unpairedSurrogates(text: string): number {
  let count = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    const first = code >= 0xd800 && code <= 0xdbff;
    const second = code >= 0xdc00 && code <= 0xdfff;
    const next = text.charCodeAt(i + 1);
    if (first && next >= 0xdc00 && next <= 0xdfff) {
      i += 1;
      continue;
    }
    if (first || second) count += 1;
  }
  return count;
}

/**
 * Where `read` starts when it is given this position, resolved the way `read` resolves it: a
 * line counted by its newlines, and a column counted from the first character of that line.
 */
function offsetOf(file: string, position: string): number {
  const found = /^(\d+)(?:@(\d+))?$/.exec(position);
  if (!found) throw new Error(`'${position}' is not a position read takes.`);
  const lines = file.split("\n");
  let offset = 0;
  for (let i = 0; i < Number(found[1]) - 1; i += 1) offset += (lines[i] ?? "").length + 1;
  return offset + Number(found[2] ?? 1) - 1;
}

/** The position the note names, which every case but a fully shown text has. */
function named(saved: SavedFetchBody): string {
  if (saved.continue_at === null) throw new Error(`the note named no position: ${fetchBodyNote(saved)}`);
  return saved.continue_at;
}

const REQUEST = { url: "https://files.example.com/api/v1/items?page=2", method: "GET" };

describe("saving a fetched body", () => {
  test("the file is the response itself, and the position named holds the very next character", () => {
    const text = Array.from({ length: 900 }, (_, i) => `{"name":"file-${i}.ts","size":${i * 7}}`).join("\n");
    expect(text.length).toBeGreaterThan(20_000); // over the tool's budget, so this is the saved case

    withSavedBody(REQUEST, (path) => {
      const saved = saveFetchBody(REQUEST, text);
      expect(saved.saved_to).toBe(path);
      expect(saved.saved_to.startsWith(`${FETCH_BODY_DIR}/files.example.com-api-v1-items-`)).toBe(true);
      // The query is hashed rather than written down: it is where a token ends up.
      expect(saved.chars).toBe(text.length);
      expect(saved.dropped).toBe(0);

      // Nothing is added to what arrived: not a break, not a trailing newline (#1300).
      const file = readFileSync(path, "utf8");
      expect(file).toBe(text);
      expect(saved.saved).toBe(text.length);
      expect(saved.lines).toBe(text.split("\n").length);

      // The head is the response's front, character for character, and the position names the
      // character after it — so one `read` picks up where the result stopped, no gap, no overlap.
      expect(saved.shown).toBe(8_000);
      expect(text.slice(0, saved.shown)).toBe(text.slice(0, 8_000));
      expect(offsetOf(file, named(saved))).toBe(saved.shown);
      expect(file.slice(saved.shown)).toBe(text.slice(saved.shown));
      // A budget's worth of these short lines ends inside one of them, which is the form the
      // whole response above is written in.
      expect(named(saved)).toMatch(/^\d+@\d+$/);
    });
  });

  test("a body with no line breaks at all is saved as the one line it is", () => {
    // The reported case: a 40KB SVG exported as a single line. `read` answers a line wider than
    // its own budget with a character window and a `:N@column` to continue inside it (#1060), so
    // a file written as it arrived is readable — and a number in it is not cut in half.
    const text = `<svg xmlns="http://www.w3.org/2000/svg">${Array.from({ length: 1_600 }, (_, i) => `<rect x="${i * 7}" y="${i * 3}" width="4" height="4"/>`).join("")}</svg>`;
    expect(text.includes("\n")).toBe(false);
    expect(text.length).toBeGreaterThan(40_000);

    const request = { url: "https://cdn.example.com/drawing.svg", method: "GET" };
    withSavedBody(request, (path) => {
      const saved = saveFetchBody(request, text);
      const file = readFileSync(path, "utf8");

      expect(file).toBe(text);
      expect(saved.lines).toBe(1);
      // The only line of the file, entered part-way: the position is a column inside it.
      expect(named(saved)).toBe(`1@${saved.shown + 1}`);
      expect(offsetOf(file, named(saved))).toBe(saved.shown);
      expect(file.slice(saved.shown)).toBe(text.slice(saved.shown));
      expect(file).toContain('width="4" height="4"');
    });
  });

  test("a head that reaches a line start names the line alone", () => {
    const text = `${"x".repeat(7_999)}\n${"y".repeat(20_000)}`;
    withSavedBody({ url: "https://api.example.com/tree", method: "GET" }, (path) => {
      const saved = saveFetchBody({ url: "https://api.example.com/tree", method: "GET" }, text);
      const file = readFileSync(path, "utf8");
      // The 8,000th character is the first one of the second line, so `file:2` is exact and the
      // `@column` form is not needed.
      expect(named(saved)).toBe("2");
      expect(offsetOf(file, named(saved))).toBe(8_000);
      expect(file.slice(saved.shown)).toBe(text.slice(saved.shown));
    });
  });

  test("a cut that lands on a line break names the next line, not a column past the end", () => {
    // The character after the head is the break itself, which no column can address: `read`
    // answers `file:1@8001` with "line 1 is 8000 characters; character 8001 is past its end".
    // The break is taken into the head instead, one character over the budget.
    const text = `${"x".repeat(8_000)}\n${"y".repeat(1_000)}`;
    withSavedBody({ url: "https://api.example.com/notes", method: "GET" }, (path) => {
      const saved = saveFetchBody({ url: "https://api.example.com/notes", method: "GET" }, text);
      const file = readFileSync(path, "utf8");

      expect(named(saved)).toBe("2");
      expect(saved.shown).toBe(8_001);
      expect(text.slice(0, saved.shown)).toBe(`${"x".repeat(8_000)}\n`);
      expect(file.slice(saved.shown)).toBe(text.slice(saved.shown));
    });
  });

  test("a head that reaches the end of the file names nothing to continue", () => {
    // 8,001 characters, the last of them a break: the whole text is the file and the head holds
    // all of it, so a `read` would open a line that does not exist — the file has one line.
    const text = `${"x".repeat(8_000)}\n`;
    withSavedBody({ url: "https://api.example.com/tail", method: "GET" }, (path) => {
      const saved = saveFetchBody({ url: "https://api.example.com/tail", method: "GET" }, text);
      const file = readFileSync(path, "utf8");

      expect(file).toBe(text);
      expect(saved.lines).toBe(1);
      expect(saved.dropped).toBe(0);
      expect(saved.shown).toBe(text.length);
      expect(saved.continue_at).toBeNull();
      const note = fetchBodyNote(saved);
      expect(note).toContain(`The whole response is saved at ${saved.saved_to}`);
      expect(note).not.toContain("continue with read");
    });
  });

  test("a cut is never made through a character", () => {
    // The 8,000th character is the second half of an emoji, so the head stops one character
    // short of the budget rather than end with half of a pair.
    const text = `${"x".repeat(7_999)}🙂${"y".repeat(20_000)}`;
    withSavedBody({ url: "https://emoji.example.com/list", method: "GET" }, (path) => {
      const saved = saveFetchBody({ url: "https://emoji.example.com/list", method: "GET" }, text);
      const file = readFileSync(path, "utf8");

      expect(file).toBe(text);
      expect(unpairedSurrogates(file)).toBe(0);
      expect(saved.shown).toBe(7_999);
      expect(unpairedSurrogates(text.slice(0, saved.shown))).toBe(0);
      expect(offsetOf(file, named(saved))).toBe(saved.shown);
    });
  });

  test("a second call overwrites the same file, and a different request gets its own", () => {
    const later = `{"files":["${"z".repeat(9_000)}"]}`;
    withSavedBody({ url: "https://api.example.com/search", method: "POST", body: "q=one" }, (path) => {
      const first = saveFetchBody({ url: "https://api.example.com/search", method: "POST", body: "q=one" }, "x".repeat(9_000));
      expect(first.saved_to).toBe(path);
      const again = saveFetchBody({ url: "https://api.example.com/search", method: "POST", body: "q=one" }, later);
      expect(again.saved_to).toBe(path);
      expect(readFileSync(path, "utf8")).toBe(later);

      // One URL, two bodies: the same path for both would hand the second answer to a caller
      // reading what it saved from the first.
      const other = fetchBodyPath({ url: "https://api.example.com/search", method: "POST", body: "q=two" });
      expect(other).not.toBe(path);
      expect(other.startsWith(`${FETCH_BODY_DIR}/`)).toBe(true);
    });
  });

  // The workspace measures a file with `statSync().size`, so the ceiling is bytes and a budget
  // counted in characters has to assume the dearest character. Japanese is that case here rather
  // than the corner: at three bytes each, a body this size is what fills the ceiling exactly.
  test("past the workspace's file ceiling the file stops and says what it dropped", () => {
    const text = "あ".repeat(FETCH_BODY_FILE_BUDGET + 100_000);
    withSavedBody({ url: "https://big.example.com/everything", method: "GET" }, (path) => {
      const saved = saveFetchBody({ url: "https://big.example.com/everything", method: "GET" }, text);
      const file = readFileSync(path, "utf8");

      expect(saved.dropped).toBeGreaterThan(0);
      // The counts describe the response, not the part that fitted — and the file says so
      // itself, because a capped body that reads as complete is how an absent entry is
      // reported as an absent file.
      expect(saved.chars).toBe(text.length);
      expect(saved.saved).toBe(text.length - saved.dropped);
      expect(file.length).toBeLessThanOrEqual(FETCH_BODY_FILE_BUDGET);
      // The bound that matters: the file the workspace will carry on to the next run.
      expect(Buffer.byteLength(file, "utf8")).toBeLessThanOrEqual(MAX_FILE_BYTES);
      expect(file).toContain(`[${saved.dropped} characters dropped from the end]`);
      // The file before the marker is the response's front, character for character.
      expect(file.slice(0, file.indexOf("\n\n["))).toBe(text.slice(0, saved.saved));
      // The head is inside the saved front, so the position named is a character of the body.
      expect(saved.shown).toBe(8_000);
      expect(offsetOf(file, named(saved))).toBe(saved.shown);

      // What the result says about it. `read` answers the end of this file exactly as it answers
      // the end of a complete one, so the sizes in the note are the only thing that tells a caller
      // the tail it wants was never written — and it says what was saved, not that all of it was.
      const note = fetchBodyNote(saved);
      expect(note).toContain(`${saved.saved} of them are saved at ${saved.saved_to}`);
      expect(note).toContain(`The last ${saved.dropped} characters were not saved`);
      expect(note).not.toMatch(/whole|in full/i);
    });
  }, 30_000);

  test("a body the file holds says the response is there in full, and one past the ceiling does not", () => {
    const fits = Array.from({ length: 400 }, (_, i) => `{"name":"file-${i}.ts"}`).join("\n");
    withSavedBody({ url: "https://api.example.com/listing", method: "GET" }, () => {
      const saved = saveFetchBody({ url: "https://api.example.com/listing", method: "GET" }, fits);
      expect(saved.dropped).toBe(0);
      const note = fetchBodyNote(saved);
      expect(note).toContain(`The whole response is saved at ${saved.saved_to}`);
      expect(note).toContain(`read(path: "${saved.saved_to}:${named(saved)}")`);
      // The one thing a reader of the file used to have to find out for themselves.
      expect(note).toContain("The file is this text's own characters: no line break was inserted.");
      expect(note).not.toMatch(/not saved/i);
    });
  });
});
