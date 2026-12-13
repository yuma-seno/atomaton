import { describe, expect, test } from "bun:test";
import { checksOf, issuesForPr, repoCoordinates } from "./write-issue-tree-dashboard.ts";
import type { PrNode } from "./write-issue-tree-dashboard.ts";

function pr(overrides: Partial<PrNode> & { number: number }): PrNode {
  return {
    state: "OPEN",
    isDraft: false,
    updatedAt: "2026-12-13T00:00:00Z",
    body: "",
    headRefName: `atomaton/issue-${overrides.number}`,
    commits: { nodes: [] },
    ...overrides,
  };
}

describe("checksOf", () => {
  test("no commit reported yet is pending, not success", () => {
    expect(checksOf(pr({ number: 1 }))).toBe("PENDING");
  });

  test("a failed check run or commit status is failing", () => {
    expect(checksOf(pr({
      number: 1,
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" }, checkSuites: { nodes: [{ conclusion: "FAILURE" }] } } }] },
    }))).toBe("FAILURE");
    expect(checksOf(pr({
      number: 2,
      commits: { nodes: [{ commit: { status: { state: "ERROR" } } }] },
    }))).toBe("FAILURE");
  });

  test("success, with skipped suites still success", () => {
    expect(checksOf(pr({
      number: 1,
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" }, checkSuites: { nodes: [{ conclusion: "SUCCESS" }, { conclusion: "SKIPPED" }] } } }] },
    }))).toBe("SUCCESS");
  });

  test("a failure anywhere among the suites is failing", () => {
    expect(checksOf(pr({
      number: 1,
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" }, checkSuites: { nodes: [{ conclusion: "TIMED_OUT" }] } } }] },
    }))).toBe("FAILURE");
  });
});

describe("issuesForPr", () => {
  test("the atomaton branch names the issue it delivers", () => {
    expect(issuesForPr(pr({ number: 1, headRefName: "atomaton/issue-1307" }))).toEqual([1307]);
  });

  test("closing keywords in the body link the issues too", () => {
    expect(issuesForPr(pr({
      number: 1,
      headRefName: "atomaton/issue-9",
      body: "Closes #12 and fixes #13\nresolve #14",
    }))).toEqual([9, 12, 13, 14]);
  });

  test("a bare #mention without a keyword links nothing", () => {
    expect(issuesForPr(pr({ number: 1, headRefName: "main", body: "see also #12" }))).toEqual([]);
  });
});

describe("repoCoordinates", () => {
  test("OWNER/REPO splits; anything else refuses", () => {
    expect(repoCoordinates("owner/repo")).toEqual({ owner: "owner", name: "repo" });
    expect(() => repoCoordinates("just-a-name")).toThrow();
  });
});
