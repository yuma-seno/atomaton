import { describe, expect, test } from "bun:test";
import { writeNotice } from "./notice-issue.ts";

const notice = { title: "the title", body: "the body" };

/** Fakes of the two writes: what each was called with. */
function written(standing: number, options?: { retitle?: boolean }) {
  const ok = { code: 0, stdout: "", stderr: "" };
  const creates: unknown[][] = [];
  const edits: unknown[][] = [];
  writeNotice("o/r", standing, notice, options, {
    createIssue: (...args) => (creates.push(args), ok),
    editIssue: (...args) => (edits.push(args), ok),
  });
  return { creates, edits };
}

describe("writeNotice", () => {
  test("opens the notice when none is standing", () => {
    expect(written(0)).toEqual({ creates: [["o/r", notice]], edits: [] });
  });

  test("rewrites only the body of a standing notice", () => {
    expect(written(7)).toEqual({ creates: [], edits: [["o/r", 7, { body: "the body" }]] });
  });

  test("rewrites the title too when asked to", () => {
    expect(written(7, { retitle: true })).toEqual({ creates: [], edits: [["o/r", 7, notice]] });
  });
});
