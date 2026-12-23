import { describe, expect, test } from "bun:test";
import { linkHistoryRule, makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const issue = (body: string, reason: string | null): FakeGhRule => ({
  match: ["api", "issues/40"],
  notMatch: ["comments"],
  stdout: JSON.stringify({ state: "closed", state_reason: reason, body }),
});
const WAITING = "Environment defect.\n\n<!-- atomaton:waiting-issue=9 -->";

function run(rules: FakeGhRule[]) {
  const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
  try {
    const r = runWithFakeGh(scriptPath("resume-waiting-issue.ts"), ["--number", "40"], { cwd: configDir, rules });
    const posts = r.ghCalls.filter((c) => c.includes("--method") && c.some((a) => a.includes("issues/9/comments")));
    const dispatched = r.ghCalls.some((c) => c[0] === "workflow" && c[1] === "run");
    return { status: r.status, posts, dispatched, calls: r.ghCalls };
  } finally {
    removeTemp(configDir);
  }
}

const waiter = (comments: unknown[] = []): FakeGhRule[] => [
  { match: ["api", "issues/9/comments", "--method", "POST"], stdout: "900" },
  { match: ["api", "issues/9/comments"], stdout: JSON.stringify([...comments, { id: 900, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
  { match: ["api", "issues/9"], stdout: JSON.stringify({ state: "open" }) },
  { match: ["workflow", "run"] },
];

describe("resume-waiting-issue.ts", () => {
  test("completed: one resume comment on the waiting issue, and an agent is started", () => {
    const r = run([issue(WAITING, "completed"), ...waiter()]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(1);
    expect(r.posts[0]!.join(" ")).toContain("atomaton:resumed-by=40");
    expect(r.dispatched).toBe(true);
  });

  test("a waiter already resumed for this issue is not resumed again", () => {
    const r = run([issue(WAITING, "completed"), ...waiter([{ id: 5, body: "<!-- atomaton:resumed-by=40 -->" }])]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("not planned starts nothing", () => {
    const r = run([issue(WAITING, "not_planned"), ...waiter()]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("no tag starts nothing", () => {
    const r = run([issue("Environment defect.", "completed"), ...waiter()]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("a closed waiting issue starts nothing", () => {
    const r = run([
      issue(WAITING, "completed"),
      { match: ["api", "issues/9"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
    ]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("a waiter whose sub-issue is still working starts nothing and gets a note", () => {
    const links: FakeGhRule = {
      match: ["graphql", "number=9"],
      stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: {
        __typename: "Issue", subIssues: { nodes: [{ number: 10 }] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] },
      } } } }),
    };
    const launched = { id: 700, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->" };
    const r = run([
      issue(WAITING, "completed"),
      links,
      linkHistoryRule(10, 9),
      linkHistoryRule(9, null),
      { match: ["graphql", "number=10"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: {
        __typename: "Issue", subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] },
      } } } }) },
      { match: ["api", "issues/10/comments"], stdout: JSON.stringify([launched]) },
      { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/9#issuecomment-901" },
      ...waiter(),
    ]);
    expect(r.status).toBe(0);
    expect(r.dispatched).toBe(false);
    const notes = r.calls.filter((c) => c.join(" ").includes("sub-issues here are still working"));
    expect(notes).toHaveLength(1);
    expect(notes[0]!.join(" ")).toContain("atomaton:resumed-by=40");
  });

  // A report added to an existing issue leaves its waiter on the comment (#2102).
  const commented = (type: string, body: string): FakeGhRule => ({
    match: ["api", "issues/40/comments"],
    stdout: JSON.stringify([{ id: 1, user: { type }, body }]),
  });
  const plain: FakeGhRule = { ...issue("Environment defect.", "completed") };

  test("a waiter named on the first line of the machinery's comment is resumed", () => {
    const r = run([commented("Bot", "<!-- atomaton:waiting-issue=9 -->\nFiled again."), plain, ...waiter()]);
    expect(r.status).toBe(0);
    expect(r.dispatched).toBe(true);
  });

  for (const [what, type, body] of [
    ["a person's comment", "User", "<!-- atomaton:waiting-issue=9 -->"],
    ["a quoted tag", "Bot", "The form is\n<!-- atomaton:waiting-issue=9 -->"],
  ] as const) {
    test(`${what} resumes nothing`, () => {
      expect(run([commented(type, body), plain, ...waiter()]).dispatched).toBe(false);
    });
  }
});
