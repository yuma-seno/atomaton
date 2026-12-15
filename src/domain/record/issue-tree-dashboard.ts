/**
 * issue-tree-dashboard.ts — the one page a person opens to see every issue tree.
 *
 * Pure rendering: issues with their pull requests in, one HTML page out. Fetching is
 * `entrypoints/machinery/write-issue-tree-dashboard.ts`'s job, the behaviour is
 * `issue-tree-dashboard-script.ts`'s, and the look is the approved design
 * (`designs/1399/v6/dashboard-v6.html` on `business-docs`) — the CSS below is that
 * file's, so the generated page and the prototype stay comparable.
 *
 * What the page is for (#1399): somebody should be able to develop from the dashboard
 * alone. So a number, a title and a pull-request's `PR` label are all links, a pull
 * request is a row of its own rather than a chip on its issue's row, every row says
 * which agent holds it, and the page searches, filters, sorts and refreshes itself in
 * the browser — the generator only builds the tree.
 *
 * Decisions carried over from #1307, still true: a summary row carries the strongest
 * state under it (needs you > running > open > done), so a folded subtree is still
 * answered by its parent's row, and the meter counts a row's DIRECT children.
 *
 * Decisions made here:
 *   - Which agent holds a row is the label's word (`atomaton/in-progress`) for whether
 *     a run is on it now, and the thread's for the name (see `agent` on `IssueData`).
 *     A red check alone names nobody: the owner's instruction on #1399.
 *   - The Show filter's words are the design's (Active / Needs you / Running / Open /
 *     Done / All). "Done" is what GitHub calls closed, and Active is everything that is
 *     not: the page opens showing the open items only.
 *   - Closed issues are no longer folded into one summary line, because the Show
 *     dropdown is what shows and hides them now; the design has no such line.
 */

import { DASHBOARD_SCRIPT } from "./issue-tree-dashboard-script.ts";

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
export const IN_PROGRESS_LABEL = "atomaton/in-progress";
export const WAITING_LABEL = "atomaton/waiting-for-person";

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
  /** The agent the last run on it named in its footer. */
  agent?: string;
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
   * The agent named by the node's last run, read from the footer the run left on its
   * comment. It is who last held the row; whether a run is on it NOW is the label's
   * answer, so a parked row still shows the agent that finished.
   */
  agent?: string;
}

export interface DashboardMeta {
  /** Repository as `owner/name`, for the header's `.repo` line and every link. */
  repo: string;
  /** UTC clock of the generation, `HH:MM`. */
  generatedAtUtc: string;
  /**
   * The run whose start or end wrote this page, when a run did.
   *
   * Absent when something other than a run wrote it: `atomaton-sub-issue-closed`
   * regenerates the page the moment an issue closes, so a closed issue stops reading
   * `needs you` before the next run starts. There is no run behind that, and the
   * header says so by carrying no run at all rather than a workflow run number where
   * a reader takes it for the run of the issue.
   */
  runNumber?: string;
}

const STATE_WORD: Record<TreeState, string> = {
  needs: "needs you",
  running: "running",
  open: "open",
  done: "done",
};

/** The `:root` token each state's pip and rail take their colour from. */
const STATE_VAR: Record<TreeState, string> = {
  needs: "--need",
  running: "--run",
  open: "--open",
  done: "--done",
};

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

/** `2d`, `1h`, `12m` — the age column's whole vocabulary. */
export function ageOf(updatedAt: string, now: number): string {
  const minutes = Math.max(1, Math.round((now - Date.parse(updatedAt)) / 60_000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.round(hours / 24)}d`;
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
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
  // `dominant` is fixed up after the children are attached; the initial value only
  // matters for an issue that is the strongest thing in its own subtree, which
  // `recomputeDominant` below always ends up writing anyway.
  return { issue, state, dominant: state, children: [] };
}

function recomputeDominant(node: TreeNode): TreeState {
  node.dominant = strongestState([node.state, ...node.children.map(recomputeDominant)]);
  return node.dominant;
}

/** Where the page's own behaviour finds what it filters, sorts and folds by. */
interface Page {
  repo: string;
  now: number;
}

/**
 * The attributes the client script reads off a row. The title and number it takes from
 * the row's own text, so a filter cannot drift from what the row says.
 */
function rowAttributes(
  kind: "issue" | "pr",
  row: { number: number; state: TreeState; author?: Person; commenters: readonly Person[]; updatedAt: string },
): string {
  return [
    `data-kind="${kind}"`,
    `data-num="${row.number}"`,
    `data-state="${row.state}"`,
    `data-updated="${Date.parse(row.updatedAt)}"`,
    `data-author="${escapeHtml(row.author?.login ?? "")}"`,
    `data-commenters="${escapeHtml(row.commenters.map((c) => c.login).join(" "))}"`,
  ].join(" ");
}

function stateChip(state: TreeState): string {
  const color = STATE_VAR[state];
  return `<span class="state ${state}"><span class="pip" style="background:var(${color})"></span>${STATE_WORD[state]}</span>`;
}

/**
 * The agent that holds the row: its name, and a blue dot while a run is on it.
 *
 * The name comes from the thread and the liveness from the label, and neither is
 * inferred from the checks — a red check means somebody should look, not that a run
 * is on it (#1399).
 */
export function agentCell(agent: string | undefined, labels: readonly string[]): string {
  const live = labels.includes(IN_PROGRESS_LABEL);
  if (!agent) return `<span class="agent none">—</span>`;
  const title = live ? `${agent} is on it now` : `no run is on it. Last run: ${agent}`;
  return `<span class="agent${live ? " live" : ""}" title="${escapeHtml(title)}"><span class="dot"></span>${escapeHtml(agent)}</span>`;
}

/**
 * The pull request's own state word. It sits beside the agent, which is where the
 * design puts it, and it is the CI verdict rather than a guess at what stage the pull
 * request is in — "review" was retired for saying something the checks did not.
 */
export function ciChip(pr: PrData): string {
  if (pr.state === "MERGED") return `<span class="ci ci-merged"><span class="mark">✓</span>merged</span>`;
  if (pr.state === "CLOSED") return `<span class="ci ci-draft"><span class="mark">✕</span>closed</span>`;
  if (pr.draft) return `<span class="ci ci-draft"><span class="mark">◌</span>draft</span>`;
  if (pr.checks === "FAILURE") return `<span class="ci ci-fail"><span class="mark">✗</span>CI failing</span>`;
  if (pr.checks === "SUCCESS") return `<span class="ci ci-green"><span class="mark">✓</span>CI green</span>`;
  return `<span class="ci ci-run"><span class="mark">◷</span>CI running</span>`;
}

/** One person's avatar: GitHub's image when there is one, their initial when not. */
function avatar(person: Person, small: " full" | " sm", what: string): string {
  const cls = `av${small === " full" ? "" : small}`;
  const href = `https://github.com/${escapeHtml(person.login)}`;
  const title = `${what} @${person.login}`;
  const url = person.avatarUrl ?? "";
  // Only an https source is drawn: an avatar URL is API input, and an `img src` is not
  // somewhere to find out what a scheme other than https would do.
  const inner = url.startsWith("https://")
    ? `<img src="${escapeHtml(url)}" alt="" loading="lazy">`
    : escapeHtml(person.login.slice(0, 1).toUpperCase());
  return `<a class="${cls}" href="${href}" title="${escapeHtml(title)}">${inner}</a>`;
}

/** Who opened the row, then who joined its thread — the two the design draws. */
export function whoCell(author: Person | undefined, commenters: readonly Person[]): string {
  const people = [
    author ? avatar(author, " full", "opened by") : "",
    ...commenters
      .filter((c) => c.login !== author?.login)
      .slice(0, 2)
      .map((c) => avatar(c, " sm", "comment by")),
  ].filter((s) => s !== "");
  return `<span class="who">${people.join("")}</span>`;
}

/** The meter: one segment per direct child, in the state order the legend reads. */
function meter(children: readonly TreeNode[]): string {
  if (children.length === 0) return "";
  const perState = new Map<TreeState, number>();
  for (const child of children) perState.set(child.state, (perState.get(child.state) ?? 0) + 1);
  const segments = STATE_ORDER.slice().reverse().map((state) => {
    const count = perState.get(state);
    if (!count) return "";
    const cssVar = { needs: "need-bar", running: "run-bar", open: "open-bar", done: "done-bar" }[state];
    return `<i style="flex:${count};background:var(--${cssVar})"></i>`;
  }).join("");
  const done = perState.get("done") ?? 0;
  return `<span class="meter">${segments}</span><span class="t">${done}/${children.length}</span>`;
}

function hasBody(node: TreeNode): boolean {
  return node.children.length > 0 || node.issue.prs.length > 0;
}

/**
 * One issue, and everything under it. An issue with sub-issues or pull requests folds;
 * a bare one is a plain row, so no caret appears where there is nothing to open.
 */
function issueNode(node: TreeNode, page: Page, isRoot: boolean): string {
  const { issue, dominant } = node;
  // The state is on the row as well as in its chip: `.row.needs` is the design's tint.
  const classes = `row${isRoot ? " root" : ""} ${dominant}`;
  const attrs = rowAttributes("issue", {
    number: issue.number,
    state: dominant,
    author: issue.author,
    commenters: issue.commenters,
    updatedAt: issue.updatedAt,
  });
  const cells = [
    `<span class="caret"></span>`,
    `<span class="id"><a class="num" href="${issueUrl(page.repo, issue.number)}">#${issue.number}</a></span>`,
    stateChip(dominant),
    `<span class="issue"><a class="ttl" href="${issueUrl(page.repo, issue.number)}">${escapeHtml(issue.title)}</a></span>`,
    `<span class="on">${agentCell(issue.agent, issue.labels)}</span>`,
    `<span class="prog">${meter(node.children)}</span>`,
    whoCell(issue.author, issue.commenters),
    `<span class="age">${ageOf(issue.updatedAt, page.now)}</span>`,
  ].join("\n");

  if (!hasBody(node)) return `<div class="${classes}" ${attrs}>\n${cells}\n</div>`;

  const body = [
    issue.prs.length > 0 ? prGroup(issue.prs, page) : "",
    ...node.children.map((child) => issueNode(child, page, false)),
  ].filter((s) => s !== "").join("\n");
  return [
    `<details class="node" open>`,
    `<summary class="${classes}" ${attrs}>`,
    cells,
    `</summary>`,
    `<div class="children">`,
    body,
    `</div>`,
    `</details>`,
  ].join("\n");
}

/**
 * An issue's pull requests, as rows of their own under it.
 *
 * On a wide page the group is open and reads as part of the tree; the summary is
 * `display:none` there and appears only under 900px, where the titles have to be
 * folded away and the line says how many are underneath.
 */
function prGroup(prs: readonly PrData[], page: Page): string {
  const ordered = prs.slice().sort((a, b) =>
    STATE_ORDER.indexOf(classifyPr(b)) - STATE_ORDER.indexOf(classifyPr(a)) ||
    Date.parse(b.updatedAt) - Date.parse(a.updatedAt) ||
    b.number - a.number);
  return [
    `<details class="prfold" open>`,
    `<summary class="prsum"><span class="tri"></span>Pull requests · <b>${ordered.length}</b></summary>`,
    ...ordered.map((pr) => prRow(pr, page)),
    `</details>`,
  ].join("\n");
}

/** A pull request: purple rail, purple number, the word `PR` — three cues, one glance. */
function prRow(pr: PrData, page: Page): string {
  const state = classifyPr(pr);
  const url = prUrl(page.repo, pr.number);
  const classes = `row prrow${state === "done" ? " done" : ""}`;
  const attrs = rowAttributes("pr", {
    number: pr.number,
    state,
    author: pr.author,
    commenters: pr.commenters,
    updatedAt: pr.updatedAt,
  });
  const cells = [
    `<span class="caret"></span>`,
    // The label is a link too, and its title is the pull request's title: on a narrow
    // row the title is what the line above it holds, and this is the same fact.
    `<span class="id"><a class="plabel" href="${url}" title="${escapeHtml(pr.title)}">PR</a><a class="num" href="${url}">#${pr.number}</a></span>`,
    stateChip(state),
    `<span class="issue"><a class="ttl" href="${url}" title="${escapeHtml(pr.title)}">${escapeHtml(pr.title)}</a></span>`,
    `<span class="on">${agentCell(pr.agent, pr.labels)}${ciChip(pr)}</span>`,
    `<span class="prog"></span>`,
    whoCell(pr.author, pr.commenters),
    `<span class="age">${ageOf(pr.updatedAt, page.now)}</span>`,
  ].join("\n");
  return `<div class="${classes}" ${attrs}>\n${cells}\n</div>`;
}

interface Tally {
  person: Person;
  count: number;
}

/** The people in the list, by how many rows they are on, for the People menu. */
function peopleOf(issues: readonly IssueData[]): { authors: Tally[]; commenters: Tally[] } {
  const authors = new Map<string, Tally>();
  const commenters = new Map<string, Tally>();
  const add = (into: Map<string, Tally>, person: Person): void => {
    if (!person.login) return;
    const seen = into.get(person.login);
    if (seen) {
      seen.count += 1;
      seen.person = { login: person.login, avatarUrl: person.avatarUrl ?? seen.person.avatarUrl };
    } else {
      into.set(person.login, { person, count: 1 });
    }
  };
  for (const issue of issues) {
    if (issue.author) add(authors, issue.author);
    for (const c of issue.commenters) add(commenters, c);
    for (const pr of issue.prs) {
      if (pr.author) add(authors, pr.author);
      for (const c of pr.commenters) add(commenters, c);
    }
  }
  const rank = (list: Map<string, Tally>): Tally[] =>
    [...list.values()].sort((a, b) => b.count - a.count || a.person.login.localeCompare(b.person.login)).slice(0, 15);
  return { authors: rank(authors), commenters: rank(commenters) };
}

function peopleItems(tallies: readonly Tally[], selected: string): string {
  return tallies.map(({ person, count }) =>
    [
      `<a class="mitem${person.login === selected ? " on" : ""}" href="#" data-login="${escapeHtml(person.login)}">`,
      avatar(person, " sm", "select"),
      `<span class="mname">${escapeHtml(person.login)}</span><span class="n">${count}</span>`,
      `</a>`,
    ].join(""),
  ).join("\n");
}

/** The Show menu: one control, the six views the issue asked for. */
const SHOW_ITEMS: readonly { id: string; word: string; pip?: string }[] = [
  { id: "active", word: "Active" },
  { id: "needs", word: "Needs you", pip: "var(--need)" },
  { id: "running", word: "Running", pip: "var(--run)" },
  { id: "open", word: "Open", pip: "var(--open)" },
];

const SHOW_MORE: readonly { id: string; word: string; pip?: string }[] = [
  { id: "done", word: "Done", pip: "#A2AAB6" },
  { id: "all", word: "All" },
];

const SORT_ITEMS: readonly { id: string; word: string }[] = [
  { id: "needs", word: "Needs you first" },
  { id: "newest", word: "Newest first" },
  { id: "oldest", word: "Oldest first" },
  { id: "title", word: "Title A–Z" },
];

function menuItem(item: { id: string; word: string; pip?: string }, count: number | undefined, on: boolean, attr: string): string {
  const pip = item.pip ? `<span class="pip" style="background:${item.pip}"></span>` : "";
  const badge = count === undefined ? "" : `<span class="n">${count}</span>`;
  return `<a class="mitem${on ? " on" : ""}" href="#" ${attr}="${item.id}">${pip}<span class="mname">${item.word}</span>${badge}</a>`;
}

/**
 * The whole page. `now` is the clock every age is measured against, and its value is
 * also the build stamp the page compares against itself when it looks for a newer one.
 */
export function renderDashboard(
  issues: readonly IssueData[],
  meta: DashboardMeta,
  now: number,
): string {
  // Dominance was already recomputed inside buildForest, bottom-up, before it
  // ordered anything; this page only reads it.
  const forest = buildForest(issues);
  const page: Page = { repo: meta.repo, now };

  const byState: Record<TreeState, number> = { needs: 0, running: 0, open: 0, done: 0 };
  let prTotal = 0;
  const tally = (node: TreeNode): void => {
    byState[node.dominant] += 1;
    prTotal += node.issue.prs.length;
    node.children.forEach(tally);
  };
  forest.forEach(tally);

  const showCount = (id: string): number =>
    id === "all" ? issues.length
      : id === "active" ? byState.needs + byState.running + byState.open
      : byState[id as TreeState];

  const people = peopleOf(issues);
  const repoUrl = `https://github.com/${meta.repo}`;
  const [owner, name] = meta.repo.split("/");
  // A page a close regenerated names no run at all: there is none behind it (see
  // `DashboardMeta.runNumber`), and the closing workflow's own number would read as
  // the run of the issue. The header then says only when it was generated.
  const runNumber = meta.runNumber === undefined ? "" : escapeHtml(meta.runNumber);
  const runUrl = meta.runNumber !== undefined && /^\d+$/.test(meta.runNumber) ? `${repoUrl}/actions/runs/${meta.runNumber}` : "";
  const runLabel = runNumber === "" ? "" : ` · ${runUrl ? `<a href="${runUrl}">run #${runNumber}</a>` : `run #${runNumber}`}`;
  const generated = escapeHtml(meta.generatedAtUtc);

  const trees = forest.length === 0
    ? `  <p class="lede">No issues yet.</p>`
    : forest.map((node) => `  <section class="tree">\n${issueNode(node, page, true)}\n  </section>`).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(meta.repo)} — issue trees</title>
${FAVICON_LINK}
<style>${CSS}</style>
</head>
<body data-build="${runNumber}-${now}">

<header class="bar">
  <div class="wrap bar-inner" data-live="meta">
    <div>
      <a class="repo" href="${repoUrl}">${escapeHtml(owner ?? "")} / ${escapeHtml(name ?? "")}</a>
      <div class="headline">
        <h1>Issue trees</h1>
        <a class="needpill" href="#" data-show="needs"><span class="pip"></span>${byState.needs} need you</a>
      </div>
    </div>
    <div class="head-right">
      <a class="btn-new" href="${repoUrl}/issues/new">
        <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.5 1v11M1 6.5h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        New issue
      </a>
      <div class="bar-meta">
        Updated ${generated} UTC${runLabel}
        · <span class="live" id="live-dot"><span class="pulse"></span>auto</span><br>
        ${forest.length} trees · ${issues.length} issues · ${prTotal} pull requests
      </div>
    </div>
  </div>
</header>

<div class="filters">
  <div class="wrap" style="position:relative">
    <div class="fbar">
      <details class="scope" id="show">
        <summary class="ctl">Show: <span class="val">Active</span> <span class="n">${showCount("active")}</span> <span class="caret-d"></span></summary>
        <div class="menu">
${SHOW_ITEMS.map((item) => `          ${menuItem(item, showCount(item.id), item.id === "active", "data-show")}`).join("\n")}
          <div class="mrule"></div>
${SHOW_MORE.map((item) => `          ${menuItem(item, showCount(item.id), false, "data-show")}`).join("\n")}
        </div>
      </details>
      <span class="result" data-live="counts"><b>${issues.length}</b> of ${issues.length} issues · <b>${prTotal}</b> of ${prTotal} pull requests</span>
    </div>
    <div class="fbar">
      <label class="search">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="6" cy="6" r="4.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.4 9.4L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        <input type="search" placeholder="Search titles and #numbers" aria-label="Search issues by title or number">
        <kbd>/</kbd>
      </label>
      <details class="scope" id="people" style="margin-left:auto">
        <summary class="ctl">
          <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><circle cx="6.5" cy="4.2" r="2.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.6 12c.5-2.4 2.5-3.8 4.9-3.8s4.4 1.4 4.9 3.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          People <span class="caret-d"></span>
        </summary>
        <div class="menu">
          <div class="pmodes">
            <a class="pm on" href="#" data-mode="author">Author</a>
            <a class="pm" href="#" data-mode="commenter">Commenter</a>
          </div>
          <div class="mrule"></div>
          <a class="mitem on" href="#" data-login=""><span class="mname">Anyone</span></a>
          <div class="mlist" data-mode="author">
${peopleItems(people.authors, "")}
          </div>
          <div class="mlist" data-mode="commenter" hidden>
${peopleItems(people.commenters, "")}
          </div>
        </div>
      </details>
      <details class="scope" id="sort">
        <summary class="ctl"><span class="pre">Sort: </span><span class="val">Needs you first</span> <span class="caret-d"></span></summary>
        <div class="menu">
${SORT_ITEMS.map((item) => `          ${menuItem(item, undefined, item.id === "needs", "data-sort")}`).join("\n")}
        </div>
      </details>
      <button class="ctl" id="expandall" title="Open every tree and every pull request group">
        <span class="ic">▾▾</span><span class="lbl">Expand all</span>
      </button>
      <button class="ctl" id="collapseall" title="Fold every tree to its roots">
        <span class="ic">▴▴</span><span class="lbl">Collapse all</span>
      </button>
      <button class="ctl" id="theme" title="Theme">
        <span class="ic" id="theme-icon">◐</span><span class="lbl tlabel">Auto</span>
      </button>
    </div>
  </div>
</div>

<main class="wrap" data-live="board">
${trees}

  <footer>
    <div class="legend">
      <span><i style="background:var(--need)"></i>needs you</span>
      <span><i style="background:var(--run)"></i>running</span>
      <span><i style="background:var(--open)"></i>open</span>
      <span><i style="background:#A2AAB6"></i>done</span>
      <span><span class="prlbl">PR</span>pull request</span>
    </div>
    <span>Click a row to fold it · the bar counts that issue's own sub-issues</span>
    <span style="margin-left:auto">Generated by Atomaton · as of ${generated} UTC</span>
  </footer>
  <div class="empty" id="empty" hidden>
    <p>Nothing matches this search and filter.</p>
    <a class="ctl" href="#" id="clearall">Clear the filters</a>
  </div>
</main>

<script>${DASHBOARD_SCRIPT}</script>
</body>
</html>
`;
}

/**
 * The favicon: the `a` mark as a data URI, so the page carries its icon and makes no
 * request for it — the same one-file rule the inline script and CSS keep. The mark is
 * `designs/1399/logo/v5` on `business-docs`, and its SVG sets its ink with
 * `prefers-color-scheme`, so the icon flips with the browser's theme: that is the
 * scheme `auto` shows. A light or dark chosen on the page does not move it, because
 * the icon belongs to the tab and the browser picks its scheme — GitHub's favicon
 * behaves the same way.
 *
 * The glyph sits 0.75 of the 96 left of the canvas's centre on purpose: its right side
 * is a straight stem and its left is a curve, so a centred bounding box reads as
 * shifted right. Recentring it brings that back.
 */
const FAVICON_LINK = `<link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NiA5NiI+PHN0eWxlPiAuaW5rIHsgc3Ryb2tlOiAjMTUxOTFGIH0gQG1lZGlhIChwcmVmZXJzLWNvbG9yLXNjaGVtZTogZGFyaykgeyAuaW5rIHsgc3Ryb2tlOiAjRjdGN0Y1IH0gfSA8L3N0eWxlPjxnIGNsYXNzPSJpbmsiIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMTciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGNpcmNsZSBjeD0iNDcuMjUiIGN5PSI0OCIgcj0iMjcuNSIvPjxwYXRoIGQ9Ik03NC43NSAxMiBWODQiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PC9nPjwvc3ZnPg==">`;

/** The approved design's CSS, verbatim, plus the few rules a generated page needs. */
const CSS = String.raw`
  :root{
    --ground:#F6F7F9; --paper:#FFFFFF; --line:#E5E8ED; --line-soft:#EEF0F3;
    --ink:#15191F; --ink2:#5A6472; --ink3:#6B7280; --hover:#F7F8FA;
    /* live work owns the colour; done recedes. Every state keeps a word. */
    --run:#1D4ED8; --run-bg:#E9EFFD; --run-bar:#A9BEF2;
    --need:#B42318; --need-bg:#FDECEA; --need-bar:#F0A79B;
    --open:#0F7A48; --open-bg:#E7F4EC; --open-bar:#9CCFB5;
    --done:#5A6472; --done-bg:#F1F2F4; --done-bar:#D5DAE2;
    /* a pull request's own two colours: GitHub's purple for the row, and for merged */
    --pr:#6E40C9; --pr-bg:#F3EEFC; --pr-rail:#D9CCF6;
    /* edges, tints and rings, so the whole page can turn over */
    --edge:#B9C0CB; --tint-need:#FFFCFB; --tint-need-hover:#FEF8F7;
    --tint-pr:#FDFCFF; --tint-pr-hover:#F9F6FE; --menu-on:#F2F6FF;
    --meter:#E6E9ED; --dot-off:#AEB6C2; --dash:#C3C9D2; --live-ring:#D5E0FA;
    --muted-2:#9AA2AE; --av-ring:#DCE1E8; --pr-ink-hover:#553093;
    --shadow:0 14px 30px -12px rgba(16,24,40,.34);
    --shadow-sm:0 1px 2px rgba(16,24,40,.18);
    --ring:0 0 0 3px rgba(29,78,216,.08);
    --mono: ui-monospace, "DejaVu Sans Mono", "SF Mono", Menlo, monospace;
    --sans: system-ui, -apple-system, "Segoe UI", "Liberation Sans", Arial, sans-serif;
  }
  /* ---------- dark: the same page, turned over ---------- */
  :root[data-theme="dark"]{
    color-scheme:dark;
    --ground:#0D1014; --paper:#15191F; --line:#252B34; --line-soft:#1D222A;
    --ink:#E4E8EE; --ink2:#A3ADBA; --ink3:#8A94A2; --hover:#1A1F27;
    --run:#7BA4FF; --run-bg:#1B2740; --run-bar:#3E5C96;
    --need:#FF958A; --need-bg:#3A1E1C; --need-bar:#7E352E;
    --open:#5BC994; --open-bg:#132C1F; --open-bar:#2E6344;
    --done:#95A1B0; --done-bg:#212730; --done-bar:#39424F;
    --pr:#B591FF; --pr-bg:#231B36; --pr-rail:#43305F;
    --edge:#39424F; --tint-need:#191315; --tint-need-hover:#1F181A;
    --tint-pr:#17131E; --tint-pr-hover:#1E1828; --menu-on:#1B2437;
    --meter:#252B34; --dot-off:#545E6C; --dash:#49525F; --live-ring:#22304C;
    --muted-2:#6E7987; --av-ring:#252B34; --pr-ink-hover:#CBB2FF;
    --shadow:0 16px 34px -14px rgba(0,0,0,.72);
    --shadow-sm:0 1px 2px rgba(0,0,0,.5);
    --ring:0 0 0 3px rgba(123,164,255,.18);
  }
  *{box-sizing:border-box}
  body{margin:0;background:var(--ground);color:var(--ink);font:13px/1.5 var(--sans)}
  .wrap{max-width:1320px;margin:0 auto;padding:0 28px}
  a{color:inherit}
  :focus-visible{outline:2px solid var(--run);outline-offset:2px;border-radius:4px}

  /* ---------- header ---------- */
  header.bar{background:var(--paper);border-bottom:1px solid var(--line)}
  .bar-inner{display:flex;align-items:flex-start;justify-content:space-between;gap:24px;padding:15px 28px 13px}
  .repo{font:11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);text-decoration:none}
  .repo:hover{color:var(--ink2)}
  .headline{display:flex;align-items:center;gap:10px}
  h1{margin:7px 0 0;font-size:21px;line-height:1.15;font-weight:600;letter-spacing:-.01em}
  .needpill{display:inline-flex;align-items:center;gap:6px;margin-top:6px;height:22px;padding:0 9px;border-radius:999px;
            background:var(--need-bg);color:var(--need);font-size:11.5px;font-weight:500;text-decoration:none}
  .needpill .pip{width:6px;height:6px;border-radius:50%;background:var(--need)}
  .head-right{display:flex;flex-direction:column;align-items:flex-end;gap:9px}
  .btn-new{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 13px 0 11px;border-radius:7px;
           background:var(--run);color:var(--paper);font-size:12.5px;font-weight:600;text-decoration:none;
           box-shadow:var(--shadow-sm)}
  .btn-new:hover{filter:brightness(.9)}
  .bar-meta{text-align:right;font-size:11.5px;color:var(--ink3);line-height:1.7}
  .bar-meta b{color:var(--ink2);font-weight:500;font-family:var(--mono)}
  .bar-meta a{color:var(--ink2);text-decoration:none;border-bottom:1px solid var(--line)}
  .bar-meta a:hover{border-bottom-color:var(--ink3)}

  /* ---------- the filter bar: it stays under the header while the trees scroll ---------- */
  .filters{position:sticky;top:0;z-index:20;background:var(--paper);border-bottom:1px solid var(--line);
           box-shadow:0 8px 14px -12px rgba(16,24,40,.35)}
  .filters .wrap{padding:10px 28px 11px}
  .fbar{display:flex;align-items:center;gap:8px}
  .fbar + .fbar{margin-top:9px}
  .result{margin-left:auto;font-size:12px;color:var(--ink3);white-space:nowrap}
  .result b{color:var(--ink);font-weight:600;font-family:var(--mono)}

  /* the scope dropdown — one control, six views */
  .scope{position:relative;flex:none}
  .scope > summary{list-style:none;cursor:pointer}
  .scope > summary::-webkit-details-marker{display:none}
  .scope > summary::marker{content:""}
  .scope[open] > summary{border-color:var(--edge);background:var(--hover)}
  .scope .menu{position:absolute;top:calc(100% + 6px);left:0;z-index:40;width:236px;padding:6px;
               background:var(--paper);border:1px solid var(--line);border-radius:10px;
               box-shadow:var(--shadow)}
  .mitem{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;color:var(--ink);
         text-decoration:none;font-size:12.5px}
  .mitem:hover{background:var(--hover)}
  .mitem .mname{flex:1}
  .mitem .n{font:11.5px/1 var(--mono);color:var(--ink3)}
  .mitem .pip{width:7px;height:7px;border-radius:50%;flex:none}
  .mitem.on{background:var(--menu-on)}
  .mitem.on .n{color:var(--ink2)}
  .mrule{height:1px;background:var(--line-soft);margin:6px 4px}

  .search{display:flex;align-items:center;gap:8px;height:32px;padding:0 9px 0 10px;border:1px solid var(--line);
          border-radius:8px;background:var(--paper);width:360px;flex:none;color:var(--ink3)}
  .search:focus-within{border-color:var(--edge);box-shadow:var(--ring)}
  .search input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:13px var(--sans);color:var(--ink)}
  .search input::placeholder{color:var(--ink3)}
  .search kbd{font:10.5px/1 var(--mono);border:1px solid var(--line);border-radius:4px;padding:3px 5px;color:var(--ink3)}
  .ctl{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 10px;border:1px solid var(--line);
       border-radius:8px;background:var(--paper);color:var(--ink2);font-size:12px;text-decoration:none;white-space:nowrap}
  .ctl:hover{border-color:var(--edge);background:var(--hover)}
  .ctl .val{color:var(--ink);font-weight:500}
  .ctl .n{font:600 12px/1 var(--mono);color:var(--ink)}
  button.ctl{font:inherit;cursor:pointer;color:var(--ink2)}
  button.ctl:hover{color:var(--ink)}
  button.ctl .ic{font-size:10px;line-height:.4;letter-spacing:-.5px;color:var(--ink3)}
  button.ctl:hover .ic{color:var(--ink2)}
  #theme[data-choice="dark"] .ic,#theme[data-choice="auto"] .ic{color:var(--run)}
  #theme-icon{font-size:13px;line-height:1;letter-spacing:0}
  .caret-d{width:0;height:0;border-left:3.5px solid transparent;border-right:3.5px solid transparent;
           border-top:4px solid var(--ink3);margin-left:1px}

  /* the people popover */
  .pop{position:absolute;z-index:30;width:260px;padding:10px;border:1px solid var(--line);border-radius:10px;
       background:var(--paper);box-shadow:var(--shadow)}
  .pop h4{margin:0 0 6px;padding:0 6px;font:10.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink3)}
  .pmodes{display:flex;gap:2px;padding:0 4px}
  .pm{display:inline-block;padding:3px 7px;border-radius:6px;font-size:11.5px;color:var(--ink2);text-decoration:none}
  .pm.on{background:var(--ink);color:var(--paper)}
  .pm:hover{background:var(--hover)}
  .pm.on:hover{filter:brightness(.92)}
  .prow{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:6px;text-decoration:none;color:var(--ink)}
  .prow:hover{background:var(--hover)}
  .prow .login{flex:1;font-size:12.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .prow .c{font:11px/1 var(--mono);color:var(--ink3)}
  .prow .tick{width:14px;height:14px;border-radius:4px;border:1.5px solid var(--edge);flex:none}
  .prow.on .tick{background:var(--run);border-color:var(--run);box-shadow:inset 0 0 0 2px var(--paper)}
  .pop .rule{height:1px;background:var(--line-soft);margin:8px 0}
  .pop .foot{padding:4px 6px 0;font-size:11.5px;color:var(--ink3)}

  /* ---------- a tree ---------- */
  main.wrap{padding-top:14px}
  .tree{background:var(--paper);border:1px solid var(--line);border-radius:10px;margin-bottom:10px}
  .row{display:grid;grid-template-columns:16px 96px 92px minmax(0,1fr) 176px 80px 92px 40px;align-items:center;
       gap:12px;padding:8px 14px 8px 10px}
  .row > .caret{grid-column:1}
  .row > .id{grid-column:2}
  .row > .state{grid-column:3}
  .row > .issue{grid-column:4}
  .row > .on{grid-column:5}
  .row > .prog{grid-column:6}
  .row > .who{grid-column:7}
  .row > .age{grid-column:8}
  .row{border-top:1px solid var(--line-soft)}
  .tree > details > summary.row{border-top:none}
  .row:hover{background:var(--hover)}
  .row.needs{background:var(--tint-need)}
  .row.needs:hover{background:var(--tint-need-hover)}
  .row.root{padding-top:10px;padding-bottom:10px}
  .row.root .ttl{font-size:14px;font-weight:600;letter-spacing:-.005em}

  details.node{margin:0}
  details.node > summary{list-style:none;cursor:pointer}
  details.node > summary::-webkit-details-marker{display:none}
  details.node > summary::marker{content:""}
  .caret{position:relative;height:14px}
  details.node > summary .caret::before{content:"";position:absolute;left:2px;top:4px;width:5px;height:5px;
    border-right:1.5px solid #6B7280;border-bottom:1.5px solid #6B7280;transform:rotate(45deg);transition:transform .12s}
  details.node:not([open]) > summary .caret::before{transform:rotate(-45deg)}

  .state{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:5px;
         font-size:11.5px;font-weight:500;white-space:nowrap;width:fit-content}
  .state .pip{width:6px;height:6px;border-radius:50%;flex:none}
  .state.needs{color:var(--need);background:var(--need-bg)}
  .state.running{color:var(--run);background:var(--run-bg)}
  .state.open{color:var(--open);background:var(--open-bg)}
  .state.done{color:var(--done);background:var(--done-bg)}
  /* a pull request's states: the CI verdict, not a guess at what stage it is in */
  .state.ci{color:var(--run);background:var(--run-bg)}
  .state.fail{color:var(--need);background:var(--need-bg)}
  .state.green{color:var(--open);background:var(--open-bg)}
  .state.merged{color:var(--pr);background:var(--pr-bg)}
  .state.draft{color:var(--done);background:var(--done-bg);border:1px dashed var(--edge)}
  .state.closed{color:var(--done);background:var(--done-bg)}

  .id{display:flex;align-items:center;gap:6px;min-width:0}
  .num{font:12px/1 var(--mono);color:var(--ink3);text-decoration:none;white-space:nowrap}
  .num:hover{color:var(--ink);text-decoration:underline}
  .row.root .num{color:var(--ink2)}
  .plabel{font:600 9.5px/1 var(--mono);letter-spacing:.06em;color:var(--pr);background:var(--pr-bg);
          border-radius:4px;padding:3px 4px;flex:none}
  .issue{display:flex;align-items:baseline;gap:8px;min-width:0}
  .ttl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;text-decoration:underline;
       text-decoration-color:var(--edge);text-decoration-thickness:1px;text-underline-offset:3px}
  .ttl:hover{text-decoration-color:currentColor}
  .row.done .ttl{color:var(--ink2)}
  .row.context .ttl,.row.context .num{color:var(--muted-2)}
  .row.context .prog,.row.context .av{opacity:.55}

  /* who is on it — the one thing the tree never showed */
  .agent{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 7px;border-radius:5px;
         background:var(--done-bg);color:var(--ink2);font:11px/1 var(--mono);white-space:nowrap;width:fit-content;
         max-width:96px;overflow:hidden;text-overflow:ellipsis}
  .agent .dot{width:5px;height:5px;border-radius:50%;background:var(--dot-off);flex:none}
  .agent.none{background:transparent;padding:0;color:var(--dash)}
  /* what the pull request's own checks say, beside whoever is on it */
  .on{display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden}
  .ci{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 6px;border-radius:5px;
      font:10.5px/1 var(--mono);white-space:nowrap;border:1px solid transparent}
  .ci .mark{font-size:10px;line-height:1}
  .ci-run{color:var(--run);background:var(--run-bg)}
  .ci-fail{color:var(--need);background:var(--need-bg)}
  .ci-green{color:var(--open);background:var(--open-bg)}
  .ci-draft{color:var(--done);background:var(--done-bg);border-color:var(--edge);border-style:dashed}
  .ci-merged{color:var(--pr);background:var(--pr-bg)}
  /* the page keeps itself current: a dot that says so */
  .live{display:inline-flex;align-items:center;gap:6px;color:var(--ink3)}
  .live .pulse{width:6px;height:6px;border-radius:50%;background:#0F7A48;box-shadow:0 0 0 3px #E7F4EC}
  .live.swap .pulse{background:#0F7A48;box-shadow:0 0 0 6px #E7F4EC;transition:none}
  .agent.live{background:var(--run-bg);color:var(--run);font-weight:600}
  .agent.live .dot{background:var(--run);box-shadow:0 0 0 2px var(--live-ring)}

  .prog{display:flex;align-items:center;gap:7px}
  .meter{display:flex;width:46px;height:6px;border-radius:3px;overflow:hidden;background:var(--meter);flex:none}
  .meter i{display:block;height:100%}
  .prog .t{font:11px/1 var(--mono);color:var(--ink3)}

  .children{margin-left:22px;border-left:1px solid var(--line)}
  .children .row{padding-left:14px}
  .children .ttl{font-size:12.5px}
  .children .children{margin-left:14px}

  /* a pull request row: purple rail, purple number, the word PR — three cues, one glance */
  .prrow{box-shadow:inset 3px 0 0 var(--pr-rail);background:var(--tint-pr)}
  .prrow:hover{background:var(--tint-pr-hover)}
  .prrow .id .num{color:var(--pr)}
  .prrow .id .num:hover{color:var(--pr-ink-hover)}
  .prsum{display:none}

  /* who opened it (full size) and who joined the thread (smaller) */
  .who{display:flex;align-items:center;justify-content:flex-end;gap:3px}
  .av{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;border-radius:50%;
      color:#fff;font:600 10px/1 var(--sans);text-decoration:none;
      box-shadow:0 0 0 2px var(--paper),0 0 0 3px var(--av-ring);background:var(--bg,#7A8595);flex:none}
  .av.sm{width:18px;height:18px;font-size:9px;box-shadow:0 0 0 2px var(--paper),0 0 0 3px var(--av-ring)}
  .more{font:11px/1 var(--mono);color:var(--ink3);margin-left:2px}
  .age{font:11.5px/1 var(--mono);color:var(--ink3);text-align:right}

  .empty{padding:40px 20px;text-align:center;background:var(--paper);border:1px solid var(--line);border-radius:10px}
  .empty p{margin:0 0 12px;color:var(--ink2)}
  .lede{margin:0 0 10px;font-size:12px;color:var(--ink3)}
  .lede b{color:var(--ink2);font-weight:600}

  footer{margin:18px 0 40px;color:var(--ink3);font-size:11.5px;display:flex;gap:18px;flex-wrap:wrap;align-items:center}
  .legend{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
  .legend span{display:inline-flex;align-items:center;gap:6px}
  .legend i{width:7px;height:7px;border-radius:50%;display:inline-block}
  .legend .prlbl{color:var(--pr);font:600 9.5px/1 var(--mono);letter-spacing:.06em;background:var(--pr-bg);
                 border-radius:4px;padding:3px 4px}

  /* ---------- narrow: the pull requests fold, and the row keeps three bands ---------- */
  @media (max-width: 900px){
    .wrap{padding:0 14px}
    .bar-inner{flex-direction:column;align-items:stretch;gap:8px;padding:11px 14px 10px}
    .head-right{flex-direction:row;align-items:center;justify-content:space-between;gap:12px}
    .bar-meta{text-align:left}
    .filters .wrap{padding:8px 14px 9px}
    button.ctl .lbl{display:none}
    button.ctl{width:30px;padding:0;justify-content:center;flex:none}
    .fbar{gap:4px}
    .result{order:0;width:auto;margin-left:auto}
    .row > .caret{padding-top:0}
    .fbar{gap:6px;flex-wrap:wrap}
    .result{order:9;width:100%;margin-left:0;text-align:right}
    .search{width:100%;order:-1;height:36px}
    .pop{left:14px;right:14px;width:auto}
    .scope .menu{width:min(260px,calc(100vw - 28px))}
    main.wrap{padding-top:10px}
    .row{grid-template-columns:14px auto minmax(0,1fr);align-items:start;gap:4px 8px;padding:9px 12px 9px 8px}
    .row > .caret{grid-column:1;grid-row:1;padding-top:7px}
    .row > .state{grid-column:2;grid-row:1}
    .row > .id{grid-column:2;grid-row:2;padding-left:2px}
    .row > .issue{grid-column:3;grid-row:1 / 3}
    .row > .on{grid-column:2 / 4;grid-row:3;margin-top:4px}
    .row > .prog{grid-column:2;grid-row:4;margin-top:2px}
    .row > .who{grid-column:2 / 4;grid-row:4;justify-self:end}
    .row > .age{grid-column:3;grid-row:2;justify-self:end;font-size:11px}
    .issue .ttl{white-space:normal}
    .children{margin-left:14px}
    .children .row{padding-left:8px}
    .children .children{margin-left:8px}
    .av{width:18px;height:18px}.av.sm{width:16px;height:16px}
    /* the pull requests of an issue fold under one line */
    .prsum{display:flex;align-items:center;gap:8px;padding:8px 12px 8px 10px;font-size:11.5px;color:var(--ink3);
           cursor:pointer;list-style:none;border-top:1px solid var(--line-soft)}
    .prsum::-webkit-details-marker{display:none}
    .prsum .tri{width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;
                border-top:5px solid var(--ink3);transition:transform .12s}
    details.prfold:not([open]) > .prsum .tri{transform:rotate(-90deg)}
    .prsum b{font-weight:600;color:var(--pr);font-family:var(--mono);font-size:11px}
  }

  /* ---------- phone: one row becomes a card, four things wide and no more ---------- */
  @media (max-width: 560px){
    h1{font-size:18px}
    .needpill{height:21px;padding:0 8px}
    .bar-meta{font-size:11px}
    .tree{border-radius:8px;margin-bottom:7px}
    .row{grid-template-columns:14px auto minmax(0,1fr) auto;
         grid-template-areas:"caret state id age" "title title title title" "on on on who";
         align-items:center;gap:3px 8px;padding:10px 10px 11px 6px}
    .row > .caret{grid-area:caret;align-self:center;padding:0}
    .row > .state{grid-area:state}
    .row > .id{grid-area:id;padding:0}
    .row > .age{grid-area:age;justify-self:end;font-size:11px}
    .row > .issue{grid-area:title}
    .row > .on{grid-area:on;margin:4px 0 0}
    .row > .who{grid-area:who;justify-self:end;margin:0}
    .row > .prog{display:none}
    .issue .ttl{white-space:normal;font-size:13.5px;line-height:1.34}
    .children .ttl{font-size:13px}
    .row.root{padding:11px 10px 12px 6px}
    .row.root .ttl{font-size:15px}
    .ctl .pre{display:none}
    .row.root .num{font-size:13px}
    .children{margin-left:9px}
    .children .row{padding-left:7px}
    .children .children{margin-left:5px}
    .prsum{padding:9px 12px 9px 10px;font-size:12px}
    .agent.none{display:none}
    /* no agent and no CI: the row does not need its third band */
    .row:not(:has(.agent:not(.none))) > .on{display:none}
    .row:not(:has(.agent:not(.none))) > .who{grid-area:1 / 3;justify-self:end;margin:0}
    .row:not(:has(.agent:not(.none))) > .age{grid-area:1 / 4}
    .row{gap:5px 8px}
    .legend span:has(.prlbl) em{display:none}
    footer .legend{font-size:11px}
    footer{margin:14px 0 32px}
  }

  /* ---- additions the design had no use for, because it was a prototype ---- */
  /* Filtering hides rows, trees and menus; several rules above set display, which would
     otherwise win over the browser's own [hidden]{display:none}. */
  [hidden]{display:none!important}
  /* GitHub's own avatars, where the design drew initial circles for want of a network. */
  .av img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
  /* The PR label went from a word to a link: the underline is the title's job. */
  a.plabel{text-decoration:none}
  /* The People menu lists up to fifteen logins; it scrolls rather than covering the tree. */
  #people .menu{max-height:60vh;overflow:auto}
`;
