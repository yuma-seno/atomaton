import { describe, expect, test } from "bun:test";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";

describe("report-validation-failure.ts, the validation job's step for a failure nothing reported (#2195)", () => {
  test("says so on the pull request and hands the turn to a person", () => {
    const result = runWithFakeGh(scriptPath("report-validation-failure.ts"), ["--repo", "o/r", "--number", "7"], {
      rules: [
        { match: ["pr", "view", "7"], stdout: JSON.stringify({ headRefOid: "abc1234def5678" }) },
        { match: ["repos/o/r/issues/7/comments"], stdout: "[]" },
        {
          match: ["repos/o/r/issues/7"],
          notMatch: ["comments", "/labels"],
          stdout: JSON.stringify({ state: "open", body: "", labels: [], user: { login: "o", type: "User" } }),
        },
        { match: ["run", "list"], stdout: "[]" },
        { match: ["repos/o/r/issues/7/labels"], stdout: "[]" },
        { match: ["issue", "comment"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" },
      ],
    });

    expect(result.status).toBe(0);
    const comment = result.ghCalls.find((call) => call[0] === "issue" && call[1] === "comment") ?? [];
    const body = comment[comment.indexOf("--body") + 1];
    expect(body).toContain("atomaton:ended=done");
    expect(body).toContain("atomaton:validation-refused=abc1234def5678");
  });
});
