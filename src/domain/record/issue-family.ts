/**
 * issue-family.ts — one issue's parent, siblings and children, as a short table.
 *
 * Reads the dashboard's data (`issue-tree-dashboard-data.ts`). That data is bounded and
 * a snapshot, so nothing here may read as "does not exist": what it lacks is said to be
 * missing from the data.
 */
import type { DashboardData, DashboardDataIssue } from "./issue-tree-dashboard-data.ts";

const ELSEWHERE = "Missing here does not mean it does not exist: read it with get_issue or get_pr.";

function rows(role: string, issue: DashboardDataIssue): string[] {
  const { done, total } = issue.progress;
  const title = issue.title.replace(/\s+/g, " ");
  return [
    `${role} #${issue.number} [${issue.state}] children ${done}/${total} — ${title}`,
    ...issue.prs.map(
      (pr) => `    PR #${pr.number} ${pr.state}${pr.draft ? " draft" : ""} CI ${pr.checks} turn ${pr.turnState}`,
    ),
  ];
}

export function renderIssueFamily(data: DashboardData, node: { number: number; isPr: boolean }): string {
  const byNumber = new Map<number, DashboardDataIssue>();
  const collect = (issue: DashboardDataIssue): void => {
    byNumber.set(issue.number, issue);
    issue.children.forEach(collect);
  };
  data.issues.forEach(collect);

  // Both times: the last write re-reads only around one issue, so the newer one alone overstates how fresh a row is.
  const asOf = data.fullReadAt
    ? `data last written ${data.generatedAt}, everything last read ${data.fullReadAt} (an item may be as old as that)`
    : `data last written ${data.generatedAt}, not everything has been read yet (an item's age is unknown)`;
  const self = node.isPr
    ? [...byNumber.values()].find((issue) => issue.prs.some((pr) => pr.number === node.number))
    : byNumber.get(node.number);
  if (!self) {
    const what = node.isPr ? `The issue for PR #${node.number}` : `Issue #${node.number}`;
    return `${what} is not in the dashboard data (${asOf}). ${ELSEWHERE}`;
  }

  const lines = [`Family of #${self.number}, ${asOf} (a snapshot, not live)`];
  if (self.parent === null) {
    lines.push("parent: none, so no siblings");
  } else {
    const parent = byNumber.get(self.parent);
    lines.push(...(parent ? rows("parent", parent) : [`parent #${self.parent}: not in the data`]));
    const siblings = [...byNumber.values()].filter((i) => i.parent === self.parent && i.number !== self.number);
    lines.push(...(siblings.length ? siblings.flatMap((i) => rows("sibling", i)) : ["siblings: none in the data"]));
  }
  lines.push(...rows("self", self));
  lines.push(...(self.children.length ? self.children.flatMap((i) => rows("child", i)) : ["children: none in the data"]));
  lines.push(ELSEWHERE);
  return lines.join("\n");
}
