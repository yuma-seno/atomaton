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

describe("renderDashboardData leaves out what closed a while ago", () => {
  // GENERATED_AT is 2026-12-13T12:00Z, so 14 days before it is 2026-11-29T12:00Z.
  const STALE = "2026-11-29T11:59:59Z";
  const RECENT = "2026-11-29T12:00:00Z";

  const closed = (number: number, overrides: Partial<IssueData> = {}) =>
    issue({ number, state: "CLOSED", updatedAt: STALE, ...overrides });
  const pr = (number: number, issues: number[], overrides: Partial<Snapshot["prs"][number]> = {}) => ({
    number, title: `PR ${number}`, state: "MERGED" as const, draft: false, checks: "SUCCESS" as const,
    labels: [], updatedAt: STALE, commenters: [], issues, ...overrides,
  });
  const render = (issues: IssueData[], prs: Snapshot["prs"] = []) =>
    renderDashboardData({ issues: issues.map(({ prs: _prs, ...record }) => record), prs, truncated: [] }, META, GENERATED_AT);
  const numbers = (issues: readonly DashboardDataIssue[]): number[] =>
    issues.flatMap((i) => [i.number, ...numbers(i.children)]).sort((a, b) => a - b);
  /** A tree that is always old enough to go, so a test about what stays also sees what goes. */
  const GONE = closed(90);

  test("a tree that is all closed and untouched for more than 14 days is left out, with its pull requests", () => {
    const data = render(
      [closed(1), closed(2, { parentNumber: 1 }), closed(3, { parentNumber: 2 })],
      [pr(10, [3]), pr(11, [1], { state: "CLOSED" })],
    );
    expect(data.issues).toEqual([]);
    expect(data.unlinkedPrs).toEqual([]);
  });

  test("an open issue keeps its whole tree, old closed children and progress included", () => {
    const data = render([issue({ number: 1, updatedAt: STALE }), closed(2, { parentNumber: 1 }), GONE]);
    expect(numbers(data.issues)).toEqual([1, 2]);
    expect(data.issues[0]!.progress).toEqual({ done: 1, total: 1 });
  });

  test("an open issue deep in the tree keeps its closed ancestors and their other children", () => {
    const data = render([
      closed(1), closed(2, { parentNumber: 1 }), issue({ number: 3, parentNumber: 2, updatedAt: STALE }),
      closed(4, { parentNumber: 1 }), GONE,
    ]);
    expect(numbers(data.issues)).toEqual([1, 2, 3, 4]);
  });

  test("an open pull request keeps the whole tree", () => {
    const data = render([closed(1), closed(2, { parentNumber: 1 }), GONE], [pr(10, [2], { state: "OPEN" })]);
    expect(numbers(data.issues)).toEqual([1, 2]);
    expect(data.issues[0]!.progress).toEqual({ done: 1, total: 1 });
  });

  test("one issue updated within 14 days keeps the whole tree", () => {
    const data = render([closed(1), closed(2, { parentNumber: 1, updatedAt: RECENT }), closed(3, { parentNumber: 1 }), GONE]);
    expect(numbers(data.issues)).toEqual([1, 2, 3]);
  });

  test("one pull request updated within 14 days keeps the whole tree", () => {
    const data = render([closed(1), closed(2, { parentNumber: 1 }), GONE], [pr(10, [2], { updatedAt: RECENT })]);
    expect(numbers(data.issues)).toEqual([1, 2]);
  });

  test("an unlinked pull request stays while it is open or was updated within 14 days", () => {
    const data = render([], [
      pr(10, []),
      pr(11, [], { state: "CLOSED" }),
      pr(12, [], { state: "OPEN" }),
      pr(13, [], { updatedAt: RECENT }),
    ]);
    expect(data.unlinkedPrs.map((p) => p.number)).toEqual([13, 12]);
  });

  test("a reopened issue is back, with its tree, in the next write", () => {
    const child = closed(2, { parentNumber: 1 });
    expect(render([closed(1), child]).issues).toEqual([]);
    const reopened = render([closed(1), { ...child, state: "OPEN", updatedAt: "2026-12-13T11:00:00Z" }]);
    expect(numbers(reopened.issues)).toEqual([1, 2]);
  });
});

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
