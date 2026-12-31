import { describe, expect, test } from "bun:test";
import { commentWrites, githubWrites, linkHistoryRule, makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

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
    const calls = r.ghCalls.map((c) => c.join(" ")).join("\n");
    return { status: r.status, posts, dispatched, calls, ghCalls: r.ghCalls };
  } finally {
    removeTemp(configDir);
  }
}

const waiter = (comments: unknown[] = []): FakeGhRule[] => [
  { match: ["api", "issues/9/comments", "--method", "POST"], stdout: "900" },
  { match: ["api", "issues/9/comments"], stdout: JSON.stringify([...comments, { id: 900, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
  // Wearing the label a parked waiter wears, so a handover is a label write the calls show.
  { match: ["api", "issues/9"], stdout: JSON.stringify({ state: "open", labels: [{ name: "atomaton/in-progress" }] }) },
  { match: ["workflow", "run"] },
  // #9 has no children, so nothing of its own is still working.
  { match: ["api", "graphql"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "Issue", parent: null, subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] } } } } }) },
  { match: ["issue", "comment"], stdout: "" },
  { match: ["api", "labels"], stdout: "" },
  { match: ["label", "create"], stdout: "" },
];

describe("resume-waiting-issue.ts", () => {
  test("completed: one resume comment on the waiting issue, and an agent is started", () => {
    const r = run([issue(WAITING, "completed"), ...waiter()]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(1);
    expect(r.posts[0]!.join(" ")).toContain("atomaton:resumed-by=40");
    expect(r.dispatched).toBe(true);
  });

  test("a waiter that waits again on a reopened issue is resumed again", () => {
    const resumed = { id: 5, body: "<!-- atomaton:resumed-by=40 -->", user: { type: "Bot" } };
    const parkedAgain = { id: 6, body: "<!-- atomaton:ended=waiting answers=0 run=0 -->\n<!-- atomaton:awaits=40 -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "completed"), ...waiter([resumed, parkedAgain])]);
    expect(r.dispatched).toBe(true);
  });

  test("a waiter already resumed for this issue is not resumed again", () => {
    const parked = { id: 4, body: "<!-- atomaton:ended=waiting answers=0 run=0 -->\n<!-- atomaton:awaits=40 -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "completed"), ...waiter([parked, { id: 5, body: "<!-- atomaton:resumed-by=40 -->" }])]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  const PARKED = { id: 5, body: "<!-- atomaton:ended=waiting answers=0 run=0 -->\n<!-- atomaton:awaits=40 -->", user: { type: "Bot" } };

  const directive = (r: ReturnType<typeof run>) => r.posts.map((c) => c.join(" ")).join("\n");

  for (const reason of ["not_planned", "duplicate"]) {
    test(`closed as ${reason}: the parked waiter is resumed once, and told it was not completed`, () => {
      const r = run([issue(WAITING, reason), ...waiter([PARKED])]);
      expect(r.status).toBe(0);
      expect(r.posts).toHaveLength(1);
      expect(directive(r)).toContain("not completed: #40.");
      expect(directive(r)).toContain("change the plan");
      expect(r.dispatched).toBe(true);
      expect(r.calls).not.toContain("atomaton/waiting-for-person");
    });
  }

  const comments = (...list: unknown[]) => waiter(list);
  const other = (state: string, reason?: string): FakeGhRule => ({
    match: ["api", "issues/41"],
    notMatch: ["comments"],
    stdout: JSON.stringify({ state, state_reason: reason }),
  });
  const PARKED_ON_41 = { id: 6, body: "<!-- atomaton:ended=waiting answers=0 run=0 -->\n<!-- atomaton:awaits=41 -->", user: { type: "Bot" } };

  test("not planned does not resume while another awaited issue is open", () => {
    const r = run([issue(WAITING, "not_planned"), other("open"), ...comments(PARKED, PARKED_ON_41)]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("the last one completed: the resume still names the one not planned before it", () => {
    const r = run([issue(WAITING, "completed"), other("closed", "not_planned"), ...comments(PARKED, PARKED_ON_41)]);
    expect(directive(r)).toContain("not completed: #41. Closed as completed: #40.");
    expect(r.dispatched).toBe(true);
  });

  test("every one not planned: all of them are named", () => {
    const r = run([issue(WAITING, "not_planned"), other("closed", "duplicate"), ...comments(PARKED, PARKED_ON_41)]);
    expect(directive(r)).toContain("not completed: #40, #41.");
  });

  test("a resume made for another issue of the same wait is not repeated", () => {
    const resumed = { id: 7, body: "<!-- atomaton:resumed-by=41 -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "completed"), other("closed", "completed"), ...comments(PARKED, PARKED_ON_41, resumed)]);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("an issue an earlier resume already reported is not named again", () => {
    const resumed = { id: 6, body: "<!-- atomaton:resumed-by=41 -->", user: { type: "Bot" } };
    const parkedAgain = { ...PARKED, id: 7 };
    const r = run([issue(WAITING, "completed"), other("closed", "not_planned"), ...comments({ ...PARKED_ON_41, id: 5 }, resumed, parkedAgain)]);
    expect(directive(r)).toContain("waiting for #40, which has been closed as completed");
    expect(directive(r)).not.toContain("#41");
  });

  test("a waiter in a stopped tree is not resumed", () => {
    const stopped = { id: 6, body: "<!-- atomaton:stop=requested -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "not_planned"), ...waiter([PARKED, stopped])]);
    expect(r.status).toBe(0);
    expect(r.posts).toHaveLength(0);
    expect(r.dispatched).toBe(false);
  });

  test("an unfinished issue resumes nothing: its waiter goes on waiting", () => {
    const unfinished: FakeGhRule = {
      match: ["api", "issues/40/comments"],
      stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:unfinished=50 -->", user: { type: "Bot" } }]),
    };
    const r = run([unfinished, issue(WAITING, "not_planned"), ...waiter([PARKED])]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls)).toEqual([]);
    expect(r.dispatched).toBe(false);
  });

  test("not planned leaves a waiter that is no longer parked alone", () => {
    const r = run([issue(WAITING, "not_planned"), ...waiter()]);
    expect(r.status).toBe(0);
    expect(r.dispatched).toBe(false);
  });

  test("a frozen waiter gets nothing written", () => {
    const freeze = { id: 6, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "not_planned"), ...waiter([PARKED, freeze])]);
    expect(r.status).toBe(0);
    expect(githubWrites(r.ghCalls)).toEqual([]);
  });

  test("a refused command does not end the wait", () => {
    const refused = { id: 6, body: "Refused.\n\n<!-- atomaton:ended=refused answers=5 run=1 -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "not_planned"), ...waiter([PARKED, refused])]);
    expect(r.dispatched).toBe(true);
  });

  test("not planned leaves a waiter a run has claimed since it parked", () => {
    const took = { id: 6, body: "<!-- atomaton:took=5 run=1 -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "not_planned"), ...waiter([PARKED, took])]);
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
    const notes = r.ghCalls.filter((c) => c.join(" ").includes("sub-issues here are still working"));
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
