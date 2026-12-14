import { describe, expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checksOf, issuesForPr, repoCoordinates } from "./write-issue-tree-dashboard.ts";
import type { PrNode } from "./write-issue-tree-dashboard.ts";
import { removeTemp, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import type { FakeGhRule } from "./testing/harness.ts";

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

/**
 * The page as the close workflow writes it (#1417).
 *
 * That step passes no `--run-number`, because no run wrote this page — and the
 * interesting case is the one the page exists for: a node closed while it still carries
 * `atomaton/waiting-for-person`, which the page must read as `done`. The close's own
 * label strip cannot be relied on here, so the render must not depend on it.
 *
 * `--stdout` prints the page instead of pushing it, and the working directory is a temp
 * directory, so a change that lost the flag would fail rather than reach a branch.
 */
describe("the page a close writes", () => {
  const OPEN_PARENT = {
    number: 3,
    title: "the parent",
    state: "OPEN",
    updatedAt: "2026-12-13T10:00:00Z",
    labels: { nodes: [] },
    parent: null,
  };
  const CLOSED_AND_LABELLED = {
    number: 7,
    title: "closed between two runs",
    state: "CLOSED",
    updatedAt: "2026-12-13T11:00:00Z",
    labels: { nodes: [{ name: "atomaton/waiting-for-person" }] },
    parent: { number: 3 },
  };
  /** One page of each connection, so the walk ends after its first round. */
  const PAGE_INFO = { hasNextPage: false, endCursor: null };
  const RULES: FakeGhRule[] = [
    {
      match: ["graphql", "issues(first: 80"],
      stdout: JSON.stringify({
        data: { repository: { issues: { pageInfo: PAGE_INFO, nodes: [OPEN_PARENT, CLOSED_AND_LABELLED] } } },
      }),
    },
    {
      match: ["graphql", "pullRequests(first: 80"],
      stdout: JSON.stringify({ data: { repository: { pullRequests: { pageInfo: PAGE_INFO, nodes: [] } } } }),
    },
  ];

  function page(args: string[], env: Record<string, string> = {}) {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-dashboard-"));
    try {
      return runWithFakeGh(scriptPath("write-issue-tree-dashboard.ts"), args, {
        cwd: dir,
        env: { GITHUB_REPOSITORY: "owner/repo", ...env },
        rules: RULES,
      });
    } finally {
      removeTemp(dir);
    }
  }

  test("with no --run-number the page is written and names no run", () => {
    // The runner's own environment always carries a run number; borrowing it would put
    // the workflow's number where a reader expects the run of the issue.
    const result = page(["--stdout"], { GITHUB_RUN_NUMBER: "9999" });
    expect(result.stderr).not.toContain("::warning::");
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("<!doctype html>");
    expect(result.stdout).toContain("Updated ");
    expect(result.stdout).not.toContain("run #");
    expect(result.stdout).not.toContain("9999");
  });

  test("the closed node reads done even while its label still says needs you", () => {
    const result = page(["--stdout"]);
    expect(result.stdout).toContain('<span class="state done">');
    expect(result.stdout).not.toContain('<span class="state needs">');
  });

  test("--run-number is still what a run's own step puts on the page", () => {
    const result = page(["--stdout", "--run-number", "42"]);
    expect(result.stdout).toContain("run <b>#42</b>");
  });
});
