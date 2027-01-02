import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import type { FakeGhRule } from "./testing/harness.ts";
import { COMMENT_READBACK_RULES, commentWrites, linkHistoryRule, makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { STOP_TAG } from "../../adapters/github/tags.ts";

/**
 * `!stop` on an issue with one open sub-issue that has an open pull request. The close
 * reaches the whole subtree: the pull request first (closed, not merged), then the
 * sub-issue as not planned, and the typed issue is never closed. The branch is kept.
 */
describe("request-stop.ts closes the subtree it was typed on", () => {
  const ROOT = 900;
  const CHILD = 901;
  const PR = 817;
  const at = new Date(Date.now() - 60_000).toISOString();
  const IDLE = JSON.stringify([]);

  const subIssuesOf = (parent: number, children: number[]) => ({
    match: ["api", "graphql", `number=${parent}`],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: children.map((number) => ({ number, title: `#${number}`, state: "OPEN", labels: { nodes: [] } })) },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  });

  function stop(overrides: FakeGhRule[] = []) {
    const configDir = makeConfigDir({});
    try {
      return runWithFakeGh(scriptPath("request-stop.ts"), ["--number", String(ROOT), "--commenter", "octocat"], {
        cwd: configDir,
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          ...overrides,
          ...COMMENT_READBACK_RULES,
          { match: ["api", `issues/${ROOT}/comments`], stdout: IDLE },
          { match: ["api", `issues/${CHILD}/comments`], stdout: IDLE },
          { match: ["api", `issues/${PR}/comments`], stdout: IDLE },
          { match: ["api", `issues/${PR}`], notMatch: ["comments"], stdout: JSON.stringify({ state: "open", labels: [] }) },
          { match: ["api", `issues/${ROOT}`], notMatch: ["labels", "comments"], stdout: JSON.stringify({ state: "open", labels: [] }) },
          { match: ["api", `issues/${CHILD}`], notMatch: ["labels", "comments"], stdout: JSON.stringify({ state: "open", labels: [] }) },
          subIssuesOf(ROOT, [CHILD]),
          subIssuesOf(CHILD, []),
          linkHistoryRule(ROOT, null),
          linkHistoryRule(CHILD, ROOT),
          {
            match: ["pr", "list", "parent-issue="],
            stdout: JSON.stringify([{ number: PR, body: `<!-- atomaton:parent-issue=${CHILD} -->`, state: "OPEN", labels: [] }]),
          },
          { match: ["run", "list"], stdout: "[]" },
          { match: ["--method", "DELETE"] },
          { match: ["issue", "comment"] },
          { match: ["issue", "close"] },
          { match: ["pr", "close"] },
          { match: ["api", "labels"] },
          { match: ["label"] },
        ],
      });
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  }

  test("closes the open pull request before the sub-issue, the sub-issue not planned, the typed issue never", () => {
    const r = stop();
    expect(r.status, r.stderr).toBe(0);
    const calls = r.ghCalls.map((c) => c.join(" "));
    const prClose = calls.findIndex((c) => c.startsWith("pr close") && c.includes(String(PR)));
    const childClose = calls.findIndex((c) => c.startsWith("issue close") && c.includes(String(CHILD)));
    expect(prClose).toBeGreaterThanOrEqual(0);
    expect(childClose).toBeGreaterThanOrEqual(0);
    expect(prClose).toBeLessThan(childClose);
    expect(calls.join("\n")).toContain("not planned");
    expect(calls.some((c) => c.startsWith("pr merge"))).toBe(false);
    // The typed issue is never closed.
    expect(calls.some((c) => c.startsWith("issue close") && c.includes(String(ROOT)))).toBe(false);
    // No branch deletion.
    expect(calls.some((c) => c.includes("DELETE") && c.includes("git/refs"))).toBe(false);
    // The stop mark is written on the typed issue before any close.
    const writes = commentWrites(r.ghCalls);
    const markAt = r.ghCalls.findIndex((c) => writes.length > 0 && c.join(" ").includes(String(ROOT)) && c.join(" ").includes(STOP_TAG.write("requested")));
    const firstClose = Math.min(...[prClose, childClose].filter((i) => i >= 0));
    expect(markAt).toBeGreaterThanOrEqual(0);
    expect(markAt).toBeLessThan(firstClose);
  }, 60_000);

  test("a sub-issue that could not be closed is named in the receipt, and the step fails", () => {
    const r = stop([{ match: ["issue", "close"], notMatch: ["graphql", "comment"], code: 1, stdout: "gh: forbidden" }]);
    expect(r.status).not.toBe(0);
    const receipt = commentWrites(r.ghCalls).map((write) => write.body).find((b) => b.includes("Could not close"));
    expect(receipt).toContain(`#${CHILD}`);
  }, 60_000);

  test("a sub-issue filed while the tree was being closed is closed too", () => {
    const LATE = 902;
    const r = stop([
      { ...subIssuesOf(ROOT, [CHILD, LATE]), after: ["not planned"] },
      subIssuesOf(LATE, []),
      linkHistoryRule(LATE, ROOT),
      { match: ["api", `issues/${LATE}/comments`], stdout: IDLE },
      { match: ["api", `issues/${LATE}`], notMatch: ["labels", "comments"], stdout: JSON.stringify({ state: "open", labels: [] }) },
    ]);
    const closed = r.ghCalls.filter((c) => c[0] === "issue" && c[1] === "close").map((c) => c.join(" "));
    expect(closed.some((c) => c.includes(String(LATE)))).toBe(true);
  }, 60_000);

  test("a frozen sub-tree under the typed issue is closed: the stop ends the freeze", () => {
    const comment = (id: number, body: string, created_at: string) => ({ id, body, created_at, user: { type: "Bot" } });
    const freeze = comment(1, "<!-- atomaton:freeze=requested -->", "2026-01-01T00:00:00Z");
    const mark = comment(2, STOP_TAG.write("requested"), new Date(Date.now() + 60_000).toISOString());
    const r = stop([
      // Once the mark is written, the thread holds it beside the freeze.
      { match: ["api", `issues/${CHILD}/comments`], stdout: JSON.stringify([freeze, mark]), after: [STOP_TAG.write("requested"), String(CHILD)] },
      { match: ["api", `issues/${CHILD}/comments`], stdout: JSON.stringify([freeze]) },
    ]);
    const calls = r.ghCalls.map((c) => c.join(" "));
    expect(calls.some((c) => c.startsWith("pr close") && c.includes(String(PR)))).toBe(true);
    expect(calls.some((c) => c.startsWith("issue close") && c.includes(String(CHILD)))).toBe(true);
  }, 60_000);
});
