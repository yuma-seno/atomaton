import { describe, expect, test } from "bun:test";
import {
  ageOf,
  buildForest,
  classifyState,
  renderDashboard,
  strongestState,
  type IssueData,
  type TreeNode,
} from "./issue-tree-dashboard.ts";

function issue(overrides: Partial<IssueData> & { number: number }): IssueData {
  return {
    title: `Issue ${overrides.number}`,
    labels: [],
    updatedAt: "2026-12-13T00:00:00Z",
    state: "OPEN",
    prs: [],
    ...overrides,
  };
}

function findByNumber(nodes: readonly TreeNode[], number: number): TreeNode | undefined {
  for (const node of nodes) {
    if (node.issue.number === number) return node;
    const under = findByNumber(node.children, number);
    if (under) return under;
  }
  return undefined;
}

describe("classifyState", () => {
  test("the four words the design fixes, in priority order", () => {
    expect(classifyState({ state: "CLOSED", labels: ["atomaton/in-progress"] })).toBe("done");
    expect(classifyState({ state: "OPEN", labels: ["atomaton/waiting-for-person"] })).toBe("needs");
    expect(classifyState({ state: "OPEN", labels: ["atomaton/in-progress"] })).toBe("running");
    expect(classifyState({ state: "OPEN", labels: [] })).toBe("open");
  });

  // A closed issue is done however it is labelled: the run that closed it did the
  // waiting-for-person label's job already, and "needs you" on a closed issue would
  // send the reader to a thread nobody can move.
  test("closed wins over waiting-for-person", () => {
    expect(classifyState({ state: "CLOSED", labels: ["atomaton/waiting-for-person"] })).toBe("done");
  });
});

describe("strongestState", () => {
  test("needs you > running > open > done", () => {
    expect(strongestState(["done", "open", "running", "needs"])).toBe("needs");
    expect(strongestState(["open", "done"])).toBe("open");
    expect(strongestState([])).toBe("done");
  });
});

describe("ageOf", () => {
  const now = Date.parse("2026-12-13T12:00:00Z");
  test("minutes under an hour, hours under a day, days after that", () => {
    expect(ageOf("2026-12-13T11:45:00Z", now)).toBe("15m");
    expect(ageOf("2026-12-13T00:00:00Z", now)).toBe("12h");
    expect(ageOf("2026-12-11T12:00:00Z", now)).toBe("2d");
  });
});

describe("buildForest", () => {
  test("a sub-issue sits under its parent", () => {
    const forest = buildForest([
      issue({ number: 1 }),
      issue({ number: 2, parentNumber: 1 }),
    ]);
    expect(forest.length).toBe(1);
    expect(forest[0]?.children.map((c) => c.issue.number)).toEqual([2]);
  });

  // A child whose parent is missing from the data — a closed parent we stopped
  // fetching, a parent in another repository — must stand as a root rather than
  // vanish from the page: the issue is still open and still somebody's to do.
  test("a child of a parent the walk did not fetch becomes a root", () => {
    const forest = buildForest([issue({ number: 7, parentNumber: 999 })]);
    expect(forest.map((n) => n.issue.number)).toEqual([7]);
  });

  test("roots sort by the strongest state under them, newest first within a state", () => {
    const forest = buildForest([
      issue({ number: 1, updatedAt: "2026-12-10T00:00:00Z" }),
      issue({ number: 2, updatedAt: "2026-12-12T00:00:00Z" }),
      issue({ number: 3, labels: ["atomaton/in-progress"] }),
      issue({ number: 4, state: "CLOSED" }),
    ]);
    expect(forest.map((n) => n.issue.number)).toEqual([3, 2, 1, 4]);
  });

  // A root's own label says open, but its subtree holds a waiting-for-person
  // child: the root must take the child's state, and so take its place ahead of
  // every merely-open root. Sorting before dominance was computed is the bug this
  // covers.
  test("a root stands where the strongest state under it says", () => {
    const forest = buildForest([
      issue({ number: 1, updatedAt: "2026-12-12T00:00:00Z" }),
      issue({ number: 2, labels: ["atomaton/waiting-for-person"], parentNumber: 1 }),
      issue({ number: 3, updatedAt: "2026-12-11T00:00:00Z" }),
      issue({ number: 4, updatedAt: "2026-12-10T00:00:00Z" }),
    ]);
    expect(forest.map((n) => n.issue.number)).toEqual([1, 3, 4]);
    expect(forest[0]?.dominant).toBe("needs");
  });
});

describe("renderDashboard", () => {
  const now = Date.parse("2026-12-13T12:00:00Z");
  const meta = { repo: "owner/repo", generatedAtUtc: "12:00", runNumber: "42" };

  test("every state word appears once a tree carries it", () => {
    const html = renderDashboard(
      [
        issue({ number: 1, labels: ["atomaton/waiting-for-person"], parentNumber: 10, updatedAt: "2026-12-13T11:00:00Z" }),
        issue({ number: 10, labels: ["atomaton/in-progress"] }),
        issue({ number: 5, state: "CLOSED" }),
      ],
      meta,
      now,
    );
    for (const word of ["needs you", "running", "open", "done"]) {
      expect(html).toContain(word);
    }
  });

  test("titles are escaped, so a title with markup stays text", () => {
    const html = renderDashboard([issue({ number: 1, title: '<script>alert("x")</script>' })], meta, now);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  test("the meter counts direct children as done/total", () => {
    const html = renderDashboard(
      [
        issue({ number: 1 }),
        issue({ number: 2, parentNumber: 1 }),
        issue({ number: 3, parentNumber: 1, state: "CLOSED" }),
      ],
      meta,
      now,
    );
    expect(html).toContain("1/2");
  });

  test("a row stands for the strongest state under it", () => {
    const html = renderDashboard(
      [
        issue({ number: 1, labels: [] }),
        issue({ number: 2, parentNumber: 1, labels: ["atomaton/waiting-for-person"] }),
      ],
      meta,
      now,
    );
    // #1's summary row: needs you, because its child is, even though it is only open.
    expect(html).toContain('<span class="state needs"><span class="pip" style="background:var(--need)"></span>needs you</span>');
  });

  test("closed trees fold under one line, naming the most recent", () => {
    const html = renderDashboard(
      [
        issue({ number: 1, state: "CLOSED", updatedAt: "2026-12-13T10:00:00Z", title: "the closed one" }),
        issue({ number: 2, state: "CLOSED", updatedAt: "2026-12-12T00:00:00Z" }),
      ],
      meta,
      now,
    );
    expect(html).toContain("2 done issues</b> folded away");
    expect(html).toContain("the closed one");
    expect(html).toContain("#1");
  });

  test("the header carries the two numbers the design keeps", () => {
    const html = renderDashboard([issue({ number: 1 }), issue({ number: 2 })], meta, now);
    expect(html).toContain("2 trees · 2 issues · 0 pull requests");
    expect(html).toContain('run <b>#42</b>');
  });

  // A close between two runs regenerates the page with no run behind it (#1417). The
  // header says when it was generated and nothing about a run: a workflow's own run
  // number put here is the number a reader takes for the run of the issue.
  test("no run is named on the page when no run wrote it", () => {
    const html = renderDashboard([issue({ number: 1 })], { repo: meta.repo, generatedAtUtc: meta.generatedAtUtc }, now);
    expect(html).toContain("Updated 12:00 UTC");
    expect(html).not.toContain("run #");
    expect(html).not.toContain("undefined");
  });

  test("the page is self-contained: no external request, no script, native folding", () => {
    const html = renderDashboard([issue({ number: 1 }), issue({ number: 2, parentNumber: 1 })], meta, now);
    expect(html).not.toMatch(/<script|src="http|url\(http|@import/);
    // Native <details>, open by default: the page folds with JavaScript off.
    expect(html).toContain('<details class="node" open>');
    expect(html).not.toContain("localStorage");
  });
});
