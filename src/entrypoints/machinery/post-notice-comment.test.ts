/** post-notice-comment.test.ts — the notice a workflow step hands to the comment component. */
import { describe, expect, test } from "bun:test";
import { commentWrites, runWithFakeGh, scriptPath } from "./testing/harness.ts";

const env = { NUMBER: "12", NOTICE: 'PR #7 merged: a "title" $(x)', GITHUB_REPOSITORY: "o/r" };

describe("post-notice-comment", () => {
  test("posts the notice as it was given, kept out of the next run's context", () => {
    const run = runWithFakeGh(scriptPath("post-notice-comment.ts"), [], { env });
    expect(commentWrites(run.ghCalls)).toEqual([
      { number: "12", body: `<!-- atomaton:llm-context=exclude -->\n${env.NOTICE}` },
    ]);
  });

  test("fails the step when the comment did not land", () => {
    const run = runWithFakeGh(scriptPath("post-notice-comment.ts"), [], {
      env,
      rules: [{ match: ["issue", "comment"], code: 1, stderr: "HTTP 403" }],
    });
    expect(run.status).toBe(1);
  });
});
