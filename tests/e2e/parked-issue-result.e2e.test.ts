/**
 * parked-issue-result.e2e.test.ts — the result comment of an issue parked on its open,
 * launched child is a park, not a hold on the required checks (#1701).
 *
 * The real `post-result-comment.ts` runs against the fake `gh`. A `waiting` ending beside
 * `atomaton:changed` is what the thread reads as a validation's hold
 * (`isResultComment`), and it removed a person's `!resume` with "the required checks
 * run" on an issue that has no checks.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isResultComment } from "../../src/adapters/github/tags.ts";
import { postedBody, runWithFakeGh, scriptPath, linkHistoryRule, type FakeGhRule } from "../../src/entrypoints/machinery/testing/harness.ts";

/** One open child, started by an agent: the work a parent parks on. */
const OPEN_LAUNCHED_CHILD: FakeGhRule[] = [
  {
    // The candidates `issueLinks(5)` asks for; who is a child is decided by the replay below.
    match: ["graphql", "number=5"],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: [{ number: 100 }] },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  },
  linkHistoryRule(5, null),
  linkHistoryRule(100, 5, { title: "#", state: "OPEN" }),
  {
    match: ["repos/owner/repo/issues/100/comments"],
    stdout: JSON.stringify([
      {
        id: 950,
        body:
          "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\n" +
          "<!-- atomaton:dispatched-by=atomaton -->\nAtomaton: `engineer` starting on this node.",
        created_at: "2024-01-01T00:00:00Z",
        user: { type: "Bot" },
      },
    ]),
  },
];

describe("E2E: result comment of an issue parked on an open child", () => {
  test("says `waiting`, and is not a result comment a check wait is read from", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-parked-result-"));
    try {
      writeFileSync(join(dir, "atomaton_output.txt"), "Merged the parent branch in.");
      const r = runWithFakeGh(
        scriptPath("post-result-comment.ts"),
        [
          "--number", "5", "--type", "issue", "--agent", "engineer", "--reported", "true",
          "--run-url", "http://example.com/run/1", "--output", join(dir, "atomaton_output.txt"),
        ],
        {
          cwd: dir,
          env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: join(dir, "out") },
          rules: [...OPEN_LAUNCHED_CHILD, { match: ["comments", "POST"], stdout: "42" }],
        },
      );
      expect(r.status).toBe(0);
      const body = postedBody(r.ghCalls.find((call) => postedBody(call).includes("_run by")));
      expect(body).toContain("atomaton:ended=waiting");
      expect(isResultComment(body), "a park is not a validation's hold").toBe(false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
