import { describe, expect, test } from "bun:test";
import { nodeThreadRule, runWithFakeGh, scriptPath } from "./testing/harness.ts";

describe("report-validation-failure.ts, the validation job's step for a failure nothing reported (#2195)", () => {
  test("says so on the pull request and hands the turn to a person", () => {
    const result = runWithFakeGh(scriptPath("report-validation-failure.ts"), ["--repo", "o/r", "--number", "7"], {
      rules: [
        nodeThreadRule(7, [], { pullRequest: { head: "abc1234def5678", base: "main" } }),
        {
          match: ["repos/o/r/issues/7"],
          notMatch: ["comments", "/labels"],
          stdout: JSON.stringify({ state: "open", body: "", labels: [], user: { login: "o", type: "User" } }),
        },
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

  test("names a fetch that did not finish where the job stopped at one (#2377)", () => {
    const stopped = { name: "validate", conclusion: null, steps: [{ name: "Install Atoma CLI", conclusion: "failure" }] };
    const result = runWithFakeGh(scriptPath("report-validation-failure.ts"), ["--repo", "o/r", "--number", "7"], {
      env: { GITHUB_RUN_ID: "999" },
      rules: [
        { match: ["actions/runs/999/jobs"], stdout: JSON.stringify(stopped) },
        { match: ["pr", "view", "7"], stdout: JSON.stringify({ headRefOid: "abc1234def5678" }) },
        { match: ["repos/o/r/issues/7/comments"], stdout: "[]" },
        { match: ["issue", "comment"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" },
      ],
    });

    const comment = result.ghCalls.find((call) => call[0] === "issue" && call[1] === "comment") ?? [];
    expect(comment[comment.indexOf("--body") + 1]).toContain("CI did not run. The fetch did not finish");
  });
});

describe("report-validation-failure.ts, on a node the machinery still holds", () => {
  test("leaves the turn with a run that holds a claim", () => {
    const claim = { id: 1, body: "<!-- atomaton:took=1 run=9 -->", user: { type: "Bot" } };
    const result = runWithFakeGh(scriptPath("report-validation-failure.ts"), ["--repo", "o/r", "--number", "7"], {
      rules: [
        nodeThreadRule(7, [claim], { pullRequest: { head: "abc1234def5678", base: "main" } }),
        { match: ["repos/o/r/actions/runs/9"], stdout: JSON.stringify({ status: "in_progress", conclusion: null }) },
        { match: ["issue", "comment"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" },
      ],
    });

    expect(result.status).toBe(0);
    const comment = result.ghCalls.find((call) => call[0] === "issue" && call[1] === "comment") ?? [];
    const body = comment[comment.indexOf("--body") + 1];
    expect(body).toContain("The turn is left where it is.");
    expect(body).not.toContain("atomaton:ended=");
  });
});
