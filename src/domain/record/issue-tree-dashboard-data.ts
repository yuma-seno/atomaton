/**
 * issue-tree-dashboard-data.ts — the dashboard's tree as data, for `data.json`.
 *
 * Built from the same `buildForest` the page renders, so a state or a count here cannot
 * drift from what the HTML says. The schema is documented in `docs/concepts/issue-tree.md`:
 * removing, renaming or re-meaning a field bumps `DASHBOARD_DATA_SCHEMA_VERSION`; adding one
 * does not.
 */
import {
  buildForest,
  classifyPr,
  classifyState,
  issueUrl,
  prUrl,
  type DashboardMeta,
  type IssueData,
  type TreeNode,
  type TreeState,
} from "./issue-tree-dashboard.ts";

export const DASHBOARD_DATA_SCHEMA_VERSION = 1;
/** The orphan branch the dashboard is the only thing on. */
export const DASHBOARD_BRANCH = "atomaton-dashboard";
/** The data file at the root of that branch. */
export const DASHBOARD_DATA_PATH = "data.json";

export interface DashboardDataPr {
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "MERGED" | "CLOSED";
  draft: boolean;
  checks: "SUCCESS" | "FAILURE" | "PENDING" | "NONE";
  /** Whose turn it is, in the issue's four words. Absent from data written before the field. */
  turn?: TreeState;
  updatedAt: string;
}

export interface DashboardDataIssue {
  number: number;
  title: string;
  url: string;
  state: TreeState;
  /** The parent's number, kept even when the parent is outside the data and this stands as a root. */
  parent: number | null;
  children: DashboardDataIssue[];
  /** Direct children only, as the page's meter counts them. */
  progress: { done: number; total: number };
  updatedAt: string;
  prs: DashboardDataPr[];
}

export interface DashboardData {
  schemaVersion: number;
  repo: string;
  /** ISO 8601, UTC. */
  generatedAt: string;
  runNumber?: string;
  issues: DashboardDataIssue[];
}

function issueOf(node: TreeNode, repo: string): DashboardDataIssue {
  const { issue } = node;
  return {
    number: issue.number,
    title: issue.title,
    url: issueUrl(repo, issue.number),
    state: classifyState(issue),
    parent: issue.parentNumber ?? null,
    children: node.children.map((child) => issueOf(child, repo)),
    progress: {
      done: node.children.filter((child) => child.state === "done").length,
      total: node.children.length,
    },
    updatedAt: issue.updatedAt,
    prs: issue.prs.map((pr) => ({
      number: pr.number,
      title: pr.title,
      url: prUrl(repo, pr.number),
      state: pr.state,
      draft: pr.draft,
      checks: pr.checks,
      turn: classifyPr(pr),
      updatedAt: pr.updatedAt,
    })),
  };
}

/** The value `data.json` holds, before `JSON.stringify`. `generatedAt` is ISO 8601 UTC, read by the caller (domain takes no clock). */
export function renderDashboardData(
  issues: readonly IssueData[],
  meta: Pick<DashboardMeta, "repo" | "runNumber">,
  generatedAt: string,
): DashboardData {
  return {
    schemaVersion: DASHBOARD_DATA_SCHEMA_VERSION,
    repo: meta.repo,
    generatedAt,
    ...(meta.runNumber === undefined ? {} : { runNumber: meta.runNumber }),
    issues: buildForest(issues).map((node) => issueOf(node, meta.repo)),
  };
}
