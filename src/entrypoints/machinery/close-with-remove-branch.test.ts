import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import { COMMENT_READBACK_RULES, commentWrites, linkHistoryRule, makeConfigDir, nodeThreadRule, runWithFakeGh, scriptPath } from "./testing/harness.ts";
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

/** A request the machinery put down that no run took up. */
const ASKED_THREAD = JSON.stringify([{ id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]);
const thread = (number: number, stdout: string): FakeGhRule => ({ match: ["api", `issues/${number}/comments`], stdout });
const runStatus = (status: string): FakeGhRule => ({ match: ["actions/runs/7"], stdout: JSON.stringify({ status }) });

/** What the thread read says about a node the listings call closed. */
const closedState = (number: number, pullRequest = false): FakeGhRule => ({
  match: ["api", `issues/${number}`],
  notMatch: ["comments", "PATCH"],
  stdout: JSON.stringify({ state: "closed", labels: [], ...(pullRequest ? { pull_request: { merged_at: null } } : {}) }),
});

const open = (number: number): FakeGhRule => ({
  match: ["api", `issues/${number}`],
  notMatch: ["comments", "PATCH"],
  stdout: JSON.stringify({ state: "open", labels: [] }),
});

/** One thread, on both reads that can ask for it. */
const threadOf = (number: number, stdout: string, node: Parameters<typeof nodeThreadRule>[2] = {}): FakeGhRule[] => [
  nodeThreadRule(number, JSON.parse(stdout), node),
  thread(number, stdout),
];

/** An approved pull request standing in the merge queue: no run, only CI is waited for. */
const HEAD = "a".repeat(40);
const QUEUED_THREAD = JSON.stringify([
  { id: 1, body: `<!-- atomaton:queue=entered at=1 head=${HEAD} base=main -->\nAtomaton: queued.`, user: { login: "github-actions[bot]", type: "Bot" } },
]);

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
        // A claimed run is still going, unless a test answers for it first.
        { match: ["actions/runs/"], stdout: JSON.stringify({ status: "in_progress" }) },
        { match: ["actions/runs?created"], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }) },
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
  test("a frozen node under the issue keeps every branch and leaves the issue open", () => {
    const frozen = thread(CHILD, JSON.stringify([{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }]));
    const r = run([open(ROOT), open(CHILD), tree(CHILD), refs(ROOT, `atomaton/issue-${ROOT}`), refs(CHILD, `atomaton/issue-${CHILD}`)], "issue", [frozen]);
    expect(r.status).toBe(0);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
    expect(r.dispatches).toEqual([]);
    expect(r.said).toContain(`#${CHILD} is under a freeze`);
  });

  test("deletes the branches of the issue and of what is under it, names them, closes as not planned, and starts the close workflow", () => {
    const r = run([open(ROOT), open(CHILD), tree(CHILD), refs(ROOT, `atomaton/issue-${ROOT}`), refs(CHILD, `atomaton/issue-${CHILD}`, `atomaton/issue-${CHILD}-2`)]);
    expect(r.status).toBe(0);
    expect(r.deletes.map((call) => call.split("git/refs/heads/")[1])).toEqual([
      `atomaton/issue-${ROOT}`,
      `atomaton/issue-${CHILD}`,
      `atomaton/issue-${CHILD}-2`,
    ]);
    for (const branch of [`atomaton/issue-${ROOT}`, `atomaton/issue-${CHILD}`, `atomaton/issue-${CHILD}-2`]) expect(r.said).toContain(branch);
    // Whether a branch had merged is not read, so the receipt says nothing about it.
    expect(r.said).toContain(`Deleted these branches: \`atomaton/issue-${ROOT}\``);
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

  test("an open child whose claim's run has finished does not refuse it", () => {
    const r = run([open(ROOT), open(CHILD), tree(CHILD), refs(ROOT, `atomaton/issue-${ROOT}`), refs(CHILD)], "issue", [
      ...threadOf(CHILD, RUNNING_THREAD),
      runStatus("completed"),
    ]);
    expect(r.said).not.toContain("!stop");
    expect(r.closes).toHaveLength(1);
  });

  test("a pull request in the tree that only waits in the merge queue refuses it", () => {
    const PR = 809;
    const listed = [{ number: PR, state: "OPEN", labels: [], body: `<!-- atomaton:parent-issue=${ROOT} -->` }];
    const r = run([open(ROOT), open(PR), tree(), refs(ROOT, `atomaton/issue-${ROOT}`)], "issue", [
      { match: ["pr", "list", `parent-issue=${ROOT}`], stdout: JSON.stringify(listed) },
      ...threadOf(PR, QUEUED_THREAD, { pullRequest: { head: HEAD, base: "main" } }),
    ]);
    expect(r.said).toContain(`#${PR}`);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
  });

  test("an open child whose run cannot be read is refused as unreadable", () => {
    const r = run([open(ROOT), open(CHILD), tree(CHILD)], "issue", [
      ...threadOf(CHILD, RUNNING_THREAD),
      { match: ["actions/runs/7"], code: 1, stderr: "HTTP 403" },
    ]);
    expect(r.said).toContain("HTTP 403");
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
  });

  describe("what a closed child's thread is left holding", () => {
    const closedChild = (...first: FakeGhRule[]) =>
      run([open(ROOT), tree(CHILD), refs(ROOT, `atomaton/issue-${ROOT}`), refs(CHILD)], "issue", [
        linkHistoryRule(CHILD, ROOT, { state: "CLOSED" }),
        closedState(CHILD),
        ...first,
      ]);

    const expectClosed = (r: ReturnType<typeof run>) => {
      expect(r.status).toBe(0);
      expect(r.deletes).toHaveLength(1);
      expect(r.closes).toHaveLength(1);
    };
    const expectUntouched = (r: ReturnType<typeof run>) => {
      expect(r.deletes).toEqual([]);
      expect(r.closes).toEqual([]);
    };

    test("a request no run took up does not refuse it", () => {
      expectClosed(closedChild(thread(CHILD, ASKED_THREAD)));
    });

    test("nor does one on a pull request closed without merging", () => {
      const PR = 809;
      const listed = [{ number: PR, state: "CLOSED", labels: [], body: `<!-- atomaton:parent-issue=${ROOT} -->` }];
      expectClosed(
        run([open(ROOT), tree(), refs(ROOT, `atomaton/issue-${ROOT}`)], "issue", [
          { match: ["pr", "list", `parent-issue=${ROOT}`], stdout: JSON.stringify(listed) },
          closedState(PR, true),
          thread(PR, ASKED_THREAD),
        ]),
      );
    });

    test("nor does the claim of a run that has finished", () => {
      expectClosed(closedChild(thread(CHILD, RUNNING_THREAD), runStatus("completed")));
    });

    test("the claim of a run still going refuses it", () => {
      const r = closedChild(thread(CHILD, RUNNING_THREAD), runStatus("in_progress"));
      expect(r.status).toBe(0);
      expect(r.said).toContain("!stop");
      expect(r.said).toContain(`#${CHILD}`);
      expectUntouched(r);
    });

    test("a run whose status cannot be read refuses it", () => {
      const r = closedChild(thread(CHILD, RUNNING_THREAD), { match: ["actions/runs/7"], code: 1, stderr: "HTTP 403" });
      expect(r.status).toBe(1);
      expect(r.said).toContain("HTTP 403");
      expectUntouched(r);
    });

    test("an open child with a request standing still refuses it", () => {
      const r = run([open(ROOT), open(CHILD), tree(CHILD)], "issue", [thread(CHILD, ASKED_THREAD)]);
      expect(r.said).toContain("!stop");
      expectUntouched(r);
    });
  });

  test("a branch that cannot be deleted leaves the issue open", () => {
    const r = run([open(ROOT), open(CHILD), tree(), refs(ROOT, `atomaton/issue-${ROOT}`), { match: ["DELETE"], code: 1, stderr: "HTTP 422" }]);
    expect(r.status).toBe(1);
    expect(r.said).toContain(`atomaton/issue-${ROOT}`);
    expect(r.closes).toEqual([]);
    expect(r.dispatches).toEqual([]);
  });

  test("a branch list that cannot be read deletes nothing and closes nothing", () => {
    const r = run([open(ROOT), tree(), { match: ["matching-refs"], code: 1, stderr: "HTTP 403" }]);
    expect(r.status).toBe(1);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
  });

  test("marks a sub-issue a stop closed as withdrawn: it no longer reads as unfinished", () => {
    const stopped = thread(CHILD, JSON.stringify([{ id: 1, body: "<!-- atomaton:unfinished=0 -->", user: { type: "Bot" } }]));
    const r = run([open(ROOT), open(CHILD), tree(CHILD), refs(ROOT), refs(CHILD)], "issue", [stopped]);
    const written = commentWrites(r.ghCalls).filter((write) => write.body.includes("atomaton:unfinished-lifted"));
    expect(written.map((write) => write.number)).toContain(String(CHILD));
  });

  test("an issue with no branch left is just closed", () => {
    const r = run([open(ROOT), tree(), refs(ROOT)]);
    expect(r.status).toBe(0);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toHaveLength(1);
    expect(r.dispatches).toHaveLength(1);
  });
});
