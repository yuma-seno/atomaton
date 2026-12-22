/**
 * issue-tree-dashboard-data.ts — the dashboard's snapshot, and `data.json` both ways.
 *
 * `data.json` is built from the same `buildForest` the page renders, so a state or a count
 * here cannot drift from what the HTML says. It also reads back into the snapshot it was
 * built from (`snapshotFromData`), which is what lets a writer start from the published
 * file and re-read only what changed — so every input of the page has to be in it.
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
  type IssueData,
  type Person,
  type PrData,
  type TreeNode,
  type TreeState,
} from "./issue-tree-dashboard.ts";

export const DASHBOARD_DATA_SCHEMA_VERSION = 2;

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
): DashboardData {
  const { issues, unlinked } = assembleSnapshot(snapshot);
  return {
    schemaVersion: DASHBOARD_DATA_SCHEMA_VERSION,
    repo: meta.repo,
    generatedAt,
    ...(meta.runNumber === undefined ? {} : { runNumber: meta.runNumber }),
    truncated: snapshot.truncated,
    issues: buildForest(issues).map((node) => issueOf(node, meta.repo)),
    unlinkedPrs: unlinked.map((pr) => prOf(pr, meta.repo)),
  };
}

function linkedPrOf(pr: DashboardDataPr): LinkedPr {
  const { url: _url, turnState: _turnState, ...rest } = pr;
  return rest;
}

/**
 * A published `data.json` read back, or `undefined` when it cannot be built on: not JSON,
 * another schema, another repository, or not the shape this schema promises.
 */
export function snapshotFromData(text: string, repo: string): (Snapshot & { generatedAt: string }) | undefined {
  try {
    const data = JSON.parse(text) as DashboardData;
    if (data.schemaVersion !== DASHBOARD_DATA_SCHEMA_VERSION || data.repo !== repo) return undefined;
    if (Number.isNaN(Date.parse(data.generatedAt))) return undefined;
    const issues: IssueRecord[] = [];
    const prs = new Map<number, LinkedPr>();
    const visit = (node: DashboardDataIssue): void => {
      issues.push({
        number: node.number,
        title: node.title,
        labels: node.labels,
        updatedAt: node.updatedAt,
        state: node.state === "done" ? "CLOSED" : "OPEN",
        parentNumber: node.parent ?? undefined,
        author: node.author,
        commenters: node.commenters,
        agent: node.agent,
      });
      for (const pr of node.prs) prs.set(pr.number, linkedPrOf(pr));
      node.children.forEach(visit);
    };
    data.issues.forEach(visit);
    for (const pr of data.unlinkedPrs) prs.set(pr.number, linkedPrOf(pr));
    return { issues, prs: [...prs.values()], truncated: data.truncated, generatedAt: data.generatedAt };
  } catch {
    return undefined;
  }
}
