/**
 * issue-tree-dashboard.ts — the dashboard's rules: which state a node is in, how the
 * trees are built and ordered, and where a node's links point.
 *
 * What the page is for (#1399): somebody should be able to develop from the dashboard
 * alone. So a number, a title and a pull-request's `PR` label are all links, a pull
 * request is a row of its own rather than a chip on its issue's row, every row says
 * which agent holds it, and the page searches, filters, sorts and refreshes itself.
 *
 * Decisions carried over from #1307, still true: a summary row carries the strongest
 * state under it (needs you > running > open > done), so a folded subtree is still
 * answered by its parent's row, and the meter counts a row's DIRECT children. A pull
 * request counts for that only when it needs a person or a run is on it.
 *
 * The markup is not here: `issue-tree-dashboard-view.ts` draws the rows and
 * `issue-tree-dashboard-page.ts` is the page that holds them.
 */
import { DEFAULT_LABELS } from "../work/label-names.ts";


/** The four states a row can carry, strongest last for sorting. */
export type TreeState = "done" | "open" | "running" | "needs";

export const STATE_ORDER: readonly TreeState[] = ["done", "open", "running", "needs"];

/** Machine state the GitHub API reports, before the design's words are applied. */
export type MachineState = "OPEN" | "CLOSED";

/**
 * The two turn labels. `atomaton/in-progress` says a run holds the node now; the
 * other says the turn is a person's. Neither names an agent — that is the thread's,
 * from the `_run by [name](url)_` footer every run leaves behind.
 */
export const IN_PROGRESS_LABEL = DEFAULT_LABELS.in_progress;
export const WAITING_LABEL = DEFAULT_LABELS.waiting_for_person;

/** Somebody who opened or joined a thread. */
export interface Person {
  login: string;
  /** GitHub's own avatar. Absent when the API carried none, and then a letter shows. */
  avatarUrl?: string;
}

export interface PrData {
  number: number;
  title: string;
  state: "OPEN" | "MERGED" | "CLOSED";
  draft: boolean;
  /** CI as the head commit's combined verdict; `NONE` when no status was reported. */
  checks: "SUCCESS" | "FAILURE" | "PENDING" | "NONE";
  labels: readonly string[];
  /** ISO 8601, as GitHub reports it. */
  updatedAt: string;
  author?: Person;
  /** Who joined the pull request's thread, most recent first. */
  commenters: readonly Person[];
  /** As `IssueData.lastHumanComment`, over the conversation only: reviews are not counted. */
  lastHumanComment?: HumanComment | null;
  /** The agent the last run on it named in its footer. */
  agent?: string;
}

/** The newest comment a person wrote on an issue or pull request; `at` is when it was posted, ISO 8601. */
export interface HumanComment {
  login: string;
  at: string;
}

export interface IssueData {
  number: number;
  title: string;
  labels: readonly string[];
  /** ISO 8601, as GitHub reports it. */
  updatedAt: string;
  state: MachineState;
  /** The parent issue's number, when the issue is somebody's sub-issue. */
  parentNumber?: number;
  prs: readonly PrData[];
  author?: Person;
  /** Who joined the thread, most recent first. */
  commenters: readonly Person[];
  /**
   * `null` when no person has commented. Absent when the read did not reach far enough back
   * to say, so that the state keeps what it knew.
   */
  lastHumanComment?: HumanComment | null;
  /**
   * The agent named by the node's last run, read from the footer the run left on its
   * comment. It is who last held the row; whether a run is on it NOW is the label's
   * answer, so a parked row still shows the agent that finished.
   */
  agent?: string;
}

export interface DashboardMeta {
  /** Repository as `owner/name`. */
  repo: string;
  /**
   * The run whose start or end wrote the data, when a run did.
   *
   * Absent when something other than a run wrote it: `atomaton-sub-issue-closed`
   * regenerates the moment an issue closes, so a closed issue stops reading
   * `needs you` before the next run starts.
   */
  runNumber?: string;
}

/** The label a machine state wears on the page. The four words the design fixes. */
export function classifyState(issue: Pick<IssueData, "state" | "labels">): TreeState {
  if (issue.state === "CLOSED") return "done";
  if (issue.labels.includes(WAITING_LABEL)) return "needs";
  if (issue.labels.includes(IN_PROGRESS_LABEL)) return "running";
  return "open";
}

/** The same four words for a pull request: merged and closed are both done. */
export function classifyPr(pr: Pick<PrData, "state" | "labels">): TreeState {
  if (pr.state !== "OPEN") return "done";
  if (pr.labels.includes(WAITING_LABEL)) return "needs";
  if (pr.labels.includes(IN_PROGRESS_LABEL)) return "running";
  return "open";
}

/** The strongest of the states, for a row that stands for its subtree. */
export function strongestState(states: readonly TreeState[]): TreeState {
  let best: TreeState = "done";
  for (const s of states) if (STATE_ORDER.indexOf(s) > STATE_ORDER.indexOf(best)) best = s;
  return best;
}

/** Issues and pull requests live under one host, one path segment apart. */
export function issueUrl(repo: string, number: number): string {
  return `https://github.com/${repo}/issues/${number}`;
}

export function prUrl(repo: string, number: number): string {
  return `https://github.com/${repo}/pull/${number}`;
}

export interface TreeNode {
  issue: IssueData;
  state: TreeState;
  /** The strongest state anywhere in the subtree, self included. */
  dominant: TreeState;
  children: TreeNode[];
}

/**
 * The forest: every issue with no parent, each with its sub-issues beneath it.
 * A child whose parent is missing from the data (a closed parent we did not fetch,
 * a parent in another repository) stands as a root rather than disappearing.
 */
export function buildForest(issues: readonly IssueData[]): TreeNode[] {
  const nodes = new Map<number, TreeNode>(issues.map((i) => [i.number, toNode(i)]));
  const roots: TreeNode[] = [];
  for (const node of nodes.values()) {
    const parent = node.issue.parentNumber !== undefined ? nodes.get(node.issue.parentNumber) : undefined;
    if (parent) parent.children.push(node);
    else roots.push(node);
  }
  // Dominance before ordering, bottom-up: a root's row stands for the strongest
  // state under it, and so must its place in the list.
  for (const node of roots) recomputeDominant(node);
  const sort = (a: TreeNode, b: TreeNode): number =>
    STATE_ORDER.indexOf(b.dominant) - STATE_ORDER.indexOf(a.dominant) ||
    Date.parse(b.issue.updatedAt) - Date.parse(a.issue.updatedAt);
  for (const node of nodes.values()) node.children.sort(sort);
  roots.sort(sort);
  return roots;
}

function toNode(issue: IssueData): TreeNode {
  const state = classifyState(issue);
  // A pull request only raises its issue's row to `needs you` or `running`: a merely
  // open one must not reopen the look of a closed issue. The children are added by
  // `recomputeDominant`.
  const turns = issue.prs.map(classifyPr).filter((s) => s === "needs" || s === "running");
  return { issue, state, dominant: strongestState([state, ...turns]), children: [] };
}

function recomputeDominant(node: TreeNode): TreeState {
  node.dominant = strongestState([node.dominant, ...node.children.map(recomputeDominant)]);
  return node.dominant;
}
