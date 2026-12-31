/**
 * resume-subtree.test.ts — `!resume` over a frozen node: nothing is written on it, and the
 * stop is not lifted there either.
 */
import { describe, expect, test } from "bun:test";
import { githubWrites, linkHistoryRule, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const links = (number: number, children: number[]): FakeGhRule => ({
  match: ["graphql", `number=${number}`],
  stdout: JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: {
          __typename: "Issue",
          parent: null,
          subIssues: { nodes: children.map((child) => ({ number: child, title: `#${child}`, state: "OPEN", labels: { nodes: [] } })) },
          closedByPullRequestsReferences: { nodes: [] },
          timelineItems: { nodes: [] },
        },
      },
    },
  }),
});

describe("resume-subtree.ts over a frozen node", () => {
  test("a stopped node that is frozen, with work under it, is written nothing", () => {
    const thread = [
      { id: 9, body: "<!-- atomaton:stop=requested -->", user: { type: "Bot" } },
      { id: 10, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } },
    ];
    const r = runWithFakeGh(scriptPath("resume-subtree.ts"), ["--number", "5", "--ask", "7000", "--asked-at", "2026-01-03T00:00:00Z"], {
      env: { GITHUB_REPOSITORY: "o/r" },
      rules: [
        linkHistoryRule(5, null),
        linkHistoryRule(6, 5, { title: "#6" }),
        links(5, [6]),
        links(6, []),
        { match: ["api", "issues/5/comments"], stdout: JSON.stringify(thread) },
        { match: ["api", "issues/6/comments"], stdout: "[]" },
        { match: ["pr", "list", "parent-issue="], stdout: "[]" },
        { match: ["api", "repos/o/r/issues/"], notMatch: ["comments", "--method"], stdout: '{"state":"open","body":"","labels":[]}' },
      ],
    });
    expect(r.status, r.stderr).toBe(0);
    expect(githubWrites(r.ghCalls)).toEqual([]);
  });
});
