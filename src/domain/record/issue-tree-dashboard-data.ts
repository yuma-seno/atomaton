/**
 * issue-tree-dashboard-data.ts — the dashboard's snapshot, and `data.json` both ways.
 *
 * The data the page draws is the same in `index.html` and `data.json`, and its states and order are `buildForest`'s: the
 * page derives none of them again. It is built from the state on the branch
 * (`issue-tree-dashboard-state.ts`) and never read back.
 *
 * The schema is documented in `docs/concepts/issue-tree.md`: removing, renaming or
 * re-meaning a field bumps `DASHBOARD_DATA_SCHEMA_VERSION`; adding one does not.
 */
import {
  buildForest,
  classifyPr,
  classifyState,
  issueUrl,
  prUrl,
  type DashboardMeta,
  type HumanComment,
  type IssueData,
  type Person,
  type PrData,
  type TreeNode,
  type TreeState,
} from "./issue-tree-dashboard.ts";

export const DASHBOARD_DATA_SCHEMA_VERSION = 2;
/** The orphan branch the dashboard is the only thing on. */
export const DASHBOARD_BRANCH = "atomaton-dashboard";
/** The data file at the root of that branch. */
export const DASHBOARD_DATA_PATH = "data.json";

/**
 * How long an untouched, closed item stays in the data. Without a limit `data.json` only grows,
 * and atomaton-hub stops ingesting it past a size.
 */
const KEPT_UNTOUCHED_MS = 14 * 24 * 60 * 60 * 1000;

/** An issue before its pull requests are attached. */
export type IssueRecord = Omit<IssueData, "prs">;

/** A pull request with the issue numbers its branch or body names, whether or not they exist. */
export interface LinkedPr extends PrData {
  issues: readonly number[];
}

/** What the collector reads: flat, so one changed item replaces one entry. */
export interface Snapshot {
  issues: readonly IssueRecord[];
  prs: readonly LinkedPr[];
  /** Which walks hit their page bound, so that items are missing: `issues`, `pullRequests`. */
  truncated: readonly string[];
}

export interface DashboardDataPr {
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "MERGED" | "CLOSED";
  turnState: TreeState;
  draft: boolean;
  checks: "SUCCESS" | "FAILURE" | "PENDING" | "NONE";
  labels: readonly string[];
  updatedAt: string;
  author?: Person;
  commenters: readonly Person[];
  /** The newest comment a person wrote in the conversation, or `null`. */
  lastHumanComment: HumanComment | null;
  agent?: string;
  /** The issue numbers the pull request names. */
  issues: readonly number[];
}

export interface DashboardDataIssue {
  number: number;
  title: string;
  url: string;
  state: TreeState;
  /** The strongest state of the issue, its open pull requests and everything under it: the page's row. */
  subtreeState: TreeState;
  labels: readonly string[];
  author?: Person;
  commenters: readonly Person[];
  /** The newest comment a person wrote, or `null`. */
  lastHumanComment: HumanComment | null;
  agent?: string;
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
  /** ISO 8601, UTC: when collecting began, so a change made after it is re-read next time. */
  generatedAt: string;
  /** When the last read of every item began; a write between two such reads leaves most items as they were. */
  fullReadAt?: string;
  runNumber?: string;
  truncated: readonly string[];
  issues: DashboardDataIssue[];
  /** Pull requests that name no issue in this data. */
  unlinkedPrs: DashboardDataPr[];
}

const newestFirst = (a: { updatedAt: string; number: number }, b: { updatedAt: string; number: number }): number =>
  Date.parse(b.updatedAt) - Date.parse(a.updatedAt) || b.number - a.number;

/**
 * Attach each pull request to the issues it names; one naming none that exists is unlinked.
 * Sorted here, so the order does not depend on how the snapshot was put together.
 */
export function assembleSnapshot(snapshot: Snapshot): { issues: IssueData[]; unlinked: LinkedPr[] } {
  const prsOf = new Map<number, LinkedPr[]>(snapshot.issues.map((i) => [i.number, []]));
  const unlinked: LinkedPr[] = [];
  for (const pr of [...snapshot.prs].sort(newestFirst)) {
    const targets = pr.issues.flatMap((n) => {
      const list = prsOf.get(n);
      return list ? [list] : [];
    });
    if (targets.length === 0) unlinked.push(pr);
    for (const list of targets) list.push(pr);
  }
  const issues = [...snapshot.issues]
    .sort(newestFirst)
    .map((issue) => ({ ...issue, prs: prsOf.get(issue.number) ?? [] }));
  return { issues, unlinked };
}

function prOf(pr: LinkedPr, repo: string): DashboardDataPr {
  return {
    number: pr.number,
    title: pr.title,
    url: prUrl(repo, pr.number),
    state: pr.state,
    turnState: classifyPr(pr),
    draft: pr.draft,
    checks: pr.checks,
    labels: pr.labels,
    updatedAt: pr.updatedAt,
    author: pr.author,
    commenters: pr.commenters,
    lastHumanComment: pr.lastHumanComment ?? null,
    agent: pr.agent,
    issues: pr.issues,
  };
}

function issueOf(node: TreeNode, repo: string): DashboardDataIssue {
  const { issue } = node;
  return {
    number: issue.number,
    title: issue.title,
    url: issueUrl(repo, issue.number),
    state: classifyState(issue),
    subtreeState: node.dominant,
    labels: issue.labels,
    author: issue.author,
    commenters: issue.commenters,
    lastHumanComment: issue.lastHumanComment ?? null,
    agent: issue.agent,
    parent: issue.parentNumber ?? null,
    children: node.children.map((child) => issueOf(child, repo)),
    progress: {
      done: node.children.filter((child) => child.state === "done").length,
      total: node.children.length,
    },
    updatedAt: issue.updatedAt,
    // Every PR under an issue came from `assembleSnapshot`, so it is a `LinkedPr`.
    prs: (issue.prs as readonly LinkedPr[]).map((pr) => prOf(pr, repo)),
  };
}

/** The value `data.json` holds, before `JSON.stringify`. `generatedAt` is ISO 8601 UTC, read by the caller (domain takes no clock). */
export function renderDashboardData(
  snapshot: Snapshot,
  meta: Pick<DashboardMeta, "repo" | "runNumber">,
  generatedAt: string,
  fullReadAt?: string,
): DashboardData {
  const { issues, unlinked } = assembleSnapshot(snapshot);
  const since = Date.parse(generatedAt) - KEPT_UNTOUCHED_MS;
  const isCurrent = (item: { state: string; updatedAt: string }): boolean =>
    item.state === "OPEN" || Date.parse(item.updatedAt) >= since;
  // Whole trees, never single issues: dropping a closed child would change its parent's `progress`.
  const holdsCurrent = ({ issue, children }: TreeNode): boolean =>
    isCurrent(issue) || (issue.prs as readonly LinkedPr[]).some(isCurrent) || children.some(holdsCurrent);
  return {
    schemaVersion: DASHBOARD_DATA_SCHEMA_VERSION,
    repo: meta.repo,
    generatedAt,
    ...(fullReadAt === undefined ? {} : { fullReadAt }),
    ...(meta.runNumber === undefined ? {} : { runNumber: meta.runNumber }),
    truncated: snapshot.truncated,
    issues: buildForest(issues).filter(holdsCurrent).map((node) => issueOf(node, meta.repo)),
    unlinkedPrs: unlinked.filter(isCurrent).map((pr) => prOf(pr, meta.repo)),
  };
}
