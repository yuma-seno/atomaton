import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import { COMMENT_READBACK_RULES, commentWrites, linkHistoryRule, makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import type { FakeGhRule } from "./testing/harness.ts";

const ROOT = 803;
const CHILD = 807;
const IDLE_THREAD = "[]";
const RUNNING_THREAD = JSON.stringify([
  { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } },
  { id: 2, body: "<!-- atomaton:took=1 run=7 -->", user: { type: "Bot" } },
]);

const refs = (issue: number, ...names: string[]): FakeGhRule => ({
  match: ["matching-refs", `heads/atomaton/issue-${issue}`],
  stdout: JSON.stringify(names.map((name) => ({ ref: `refs/heads/${name}`, object: { sha: "abc" } }))),
});

const tree = (...children: number[]): FakeGhRule => ({
  match: ["api", "graphql"],
  stdout: JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: {
          __typename: "Issue",
          parent: null,
          subIssues: { nodes: children.map((number) => ({ number, title: `#${number}`, state: "OPEN", labels: { nodes: [] } })) },
          closedByPullRequestsReferences: { nodes: [] },
          timelineItems: { nodes: [] },
        },
      },
    },
  }),
});

const open = (number: number): FakeGhRule => ({
  match: ["api", `issues/${number}`],
  notMatch: ["comments", "PATCH"],
  stdout: JSON.stringify({ state: "open", labels: [] }),
});

/** `first` answers before the defaults do: the one thing a test needs to be different from an idle tree. */
function run(rules: FakeGhRule[], type = "issue", first: FakeGhRule[] = []) {
  const configDir = makeConfigDir({});
  try {
    const result = runWithFakeGh(scriptPath("close-with-remove-branch.ts"), ["--number", String(ROOT), "--commenter", "octocat", "--type", type], {
      cwd: configDir,
      env: { GITHUB_REPOSITORY: "owner/repo" },
      rules: [
        ...first,
        ...COMMENT_READBACK_RULES,
        linkHistoryRule(ROOT, null),
        linkHistoryRule(CHILD, ROOT),
        { match: ["pr", "list", "parent-issue="], stdout: "[]" },
        { match: ["api", `issues/${ROOT}/comments`], stdout: IDLE_THREAD },
        { match: ["api", `issues/${CHILD}/comments`], stdout: IDLE_THREAD },
        ...rules,
        { match: ["DELETE"] },
        { match: ["PATCH"], stdout: "{}" },
        { match: ["workflow", "run"] },
        { match: ["issue", "comment"] },
      ],
    });
    const calls = result.ghCalls.map((call) => call.join(" "));
    return {
      ...result,
      deletes: calls.filter((call) => call.includes("DELETE")),
      closes: calls.filter((call) => call.includes("PATCH") && call.includes("state=closed")),
      dispatches: calls.filter((call) => call.includes("workflow") && call.includes("run")),
      said: commentWrites(result.ghCalls).map((write) => write.body).join("\n"),
    };
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

describe("close-with-remove-branch.ts", () => {
  test("deletes the branches of the issue and of what is under it, names them, closes as not planned, and starts the close workflow", () => {
    const r = run([open(ROOT), open(CHILD), tree(CHILD), refs(ROOT, `atomaton/issue-${ROOT}`), refs(CHILD, `atomaton/issue-${CHILD}`, `atomaton/issue-${CHILD}-2`)]);
    expect(r.status).toBe(0);
    expect(r.deletes.map((call) => call.split("git/refs/heads/")[1])).toEqual([
      `atomaton/issue-${ROOT}`,
      `atomaton/issue-${CHILD}`,
      `atomaton/issue-${CHILD}-2`,
    ]);
    for (const branch of [`atomaton/issue-${ROOT}`, `atomaton/issue-${CHILD}`, `atomaton/issue-${CHILD}-2`]) expect(r.said).toContain(branch);
    expect(r.closes).toHaveLength(1);
    expect(r.closes[0]).toContain("state_reason=not_planned");
    expect(r.dispatches).toHaveLength(1);
    expect(r.dispatches[0]).toContain("atomaton-sub-issue-closed.yml");
    expect(r.dispatches[0]).toContain(`number=${ROOT}`);
    expect(r.dispatches[0]).toContain("closer=octocat");
  });

  test("a pull request thread is told no, and nothing is read or touched", () => {
    const r = run([], "pr");
    expect(r.status).toBe(0);
    expect(r.said).toContain("is a pull request");
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
    expect(r.dispatches).toEqual([]);
  });

  test("a run anywhere in the tree refuses it and says to stop first", () => {
    const r = run([open(ROOT), open(CHILD), tree(CHILD)], "issue", [{ match: ["api", `issues/${CHILD}/comments`], stdout: RUNNING_THREAD }]);
    expect(r.status).toBe(0);
    expect(r.said).toContain("!stop");
    expect(r.said).toContain(`#${CHILD}`);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
    expect(r.dispatches).toEqual([]);
  });

  test("a branch that cannot be deleted leaves the issue open", () => {
    const r = run([open(ROOT), open(CHILD), tree(), refs(ROOT, `atomaton/issue-${ROOT}`), { match: ["DELETE"], code: 1, stderr: "HTTP 422" }]);
    expect(r.status).toBe(1);
    expect(r.said).toContain(`atomaton/issue-${ROOT}`);
    expect(r.closes).toEqual([]);
    expect(r.dispatches).toEqual([]);
  });

  test("a branch list that cannot be read deletes nothing and closes nothing", () => {
    const r = run([open(ROOT), tree(), { match: ["matching-refs"], code: 1, stderr: "HTTP 502" }]);
    expect(r.status).toBe(1);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
  });

  test("an issue with no branch left is just closed", () => {
    const r = run([open(ROOT), tree(), refs(ROOT)]);
    expect(r.status).toBe(0);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toHaveLength(1);
    expect(r.dispatches).toHaveLength(1);
  });
});
