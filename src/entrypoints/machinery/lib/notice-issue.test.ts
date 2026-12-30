import { afterEach, describe, expect, spyOn, test } from "bun:test";
import * as issues from "../../../adapters/github/ops/issue.ts";
import { writeNotice } from "./notice-issue.ts";

const ok = { code: 0, stdout: "", stderr: "" };
const notice = { title: "the title", body: "the body" };

describe("writeNotice", () => {
  const create = spyOn(issues, "createIssue");
  const edit = spyOn(issues, "editIssue");
  afterEach(() => {
    create.mockReset();
    edit.mockReset();
  });

  test("opens the notice when none is standing", () => {
    create.mockReturnValue(ok);
    writeNotice("o/r", 0, notice);
    expect(create.mock.calls).toEqual([["o/r", notice]]);
    expect(edit).not.toHaveBeenCalled();
  });

  test("rewrites only the body of a standing notice", () => {
    edit.mockReturnValue(ok);
    writeNotice("o/r", 7, notice);
    expect(edit.mock.calls).toEqual([["o/r", 7, { body: "the body" }]]);
    expect(create).not.toHaveBeenCalled();
  });

  test("rewrites the title too when asked to", () => {
    edit.mockReturnValue(ok);
    writeNotice("o/r", 7, notice, { retitle: true });
    expect(edit.mock.calls).toEqual([["o/r", 7, notice]]);
  });
});
