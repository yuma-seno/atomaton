import { describe, expect, test } from "bun:test";
import { renderDashboardData, type DashboardDataIssue, type Snapshot } from "./issue-tree-dashboard-data.ts";
import { buildForest, IN_PROGRESS_LABEL, STATE_ORDER, type IssueData, type TreeNode } from "./issue-tree-dashboard.ts";
import { dashboardView } from "./issue-tree-dashboard-view.ts";

const NOW = Date.parse("2026-12-13T12:00:00Z");
const view = dashboardView({ stateOrder: STATE_ORDER, inProgressLabel: IN_PROGRESS_LABEL });
const GENERATED_AT = "2026-12-13T12:00:00.000Z";
const META = { repo: "owner/repo", runNumber: "42" };

function issue(overrides: Partial<IssueData> & { number: number }): IssueData {
  return {
    title: `Issue ${overrides.number}`,
    labels: [],
    updatedAt: "2026-12-13T00:00:00Z",
    state: "OPEN",
    prs: [],
    commenters: [],
    ...overrides,
  };
}

const ISSUES: IssueData[] = [
  issue({ number: 1, labels: ["atomaton/in-progress"] }),
  issue({ number: 2, parentNumber: 1, state: "CLOSED" }),
  issue({
    number: 3,
    parentNumber: 1,
    labels: ["atomaton/waiting-for-person"],
    prs: [{
      number: 9, title: "A PR", state: "OPEN", draft: true, checks: "FAILURE",
      labels: [], updatedAt: "2026-12-13T01:00:00Z", commenters: [],
    }],
  }),
  issue({ number: 4, parentNumber: 999 }),
];

const SNAPSHOT: Snapshot = {
  issues: ISSUES.map(({ prs: _prs, ...record }) => record),
  prs: ISSUES.flatMap((i) => i.prs.map((p) => ({ ...p, issues: [i.number] }))),
  truncated: [],
};

describe("renderDashboardData", () => {
  test("fixes the keys and the schema version", () => {
    const data = renderDashboardData(SNAPSHOT, META, GENERATED_AT);
    expect(Object.keys(data)).toEqual([
      "schemaVersion", "repo", "generatedAt", "runNumber", "truncated", "issues", "unlinkedPrs",
    ]);
    expect(data.schemaVersion).toBe(2);
    expect(data.generatedAt).toBe("2026-12-13T12:00:00.000Z");
    const root = data.issues.find((i) => i.number === 1)!;
    expect(Object.keys(root)).toEqual([
      "number", "title", "url", "state", "subtreeState", "labels", "author", "commenters", "lastHumanComment", "agent",
      "parent", "children", "progress", "updatedAt", "prs",
    ]);
    expect(Object.keys(root.children[0]!.prs[0] ?? root.children[1]!.prs[0]!)).toEqual([
      "number", "title", "url", "state", "turnState", "draft", "checks", "labels", "updatedAt",
      "author", "commenters", "lastHumanComment", "agent", "issues",
    ]);
  });

  test("leaves runNumber out when no run wrote it", () => {
    const data = renderDashboardData(SNAPSHOT, { repo: "owner/repo" }, GENERATED_AT);
    expect("runNumber" in data).toBe(false);
  });

  test("has the tree, states, progress and pull requests the page is built from", () => {
    const forest = buildForest(ISSUES);
    const check = (json: DashboardDataIssue, node: TreeNode): void => {
      expect(json.number).toBe(node.issue.number);
      expect(json.state).toBe(node.state);
      expect(json.progress).toEqual({
        done: node.children.filter((c) => c.state === "done").length,
        total: node.children.length,
      });
      expect(json.prs.map((p) => p.number)).toEqual(node.issue.prs.map((p) => p.number));
      expect(json.children).toHaveLength(node.children.length);
      json.children.forEach((c, i) => check(c, node.children[i]!));
    };
    const data = renderDashboardData(SNAPSHOT, META, GENERATED_AT);
    expect(data.issues).toHaveLength(forest.length);
    data.issues.forEach((j, i) => check(j, forest[i]!));
    // Every issue number in the JSON is a row on the page.
    const html = view.board(data, NOW);
    for (const n of [1, 2, 3, 4]) expect(html).toContain(`#${n}`);
  });

  test("an orphan stands as a root and keeps its parent number", () => {
    const data = renderDashboardData(SNAPSHOT, META, GENERATED_AT);
    const orphan = data.issues.find((i) => i.number === 4)!;
    expect(orphan.parent).toBe(999);
    const root = data.issues.find((i) => i.number === 1)!;
    expect(root.parent).toBeNull();
    expect(root.progress).toEqual({ done: 1, total: 2 });
    expect(root.children.find((c) => c.number === 3)!.url).toBe("https://github.com/owner/repo/issues/3");
  });
});
