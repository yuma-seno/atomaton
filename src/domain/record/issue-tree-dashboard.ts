/**
 * issue-tree-dashboard.ts — the one page a person opens to see every issue tree.
 *
 * Pure rendering: it takes issues with their pull requests and returns the HTML.
 * Fetching is `entrypoints/machinery/write-issue-tree-dashboard.ts`'s job, and the
 * look comes from the approved design (`designs/1305/v2/issue-tree-dashboard.html`
 * on `business-docs`) — the CSS below is that file's, unmodified, so the generated
 * page and the prototype stay comparable.
 *
 * Decisions already made for the generator (#1307):
 *   - every node renders open; there is no JavaScript and no saved folding state;
 *   - closed roots fold away under one `.fold` line, the way the design's footer row
 *     does;
 *   - a summary row carries the strongest state under it (needs you > running >
 *     open > done), so a folded subtree is still answered by its parent's row;
 *   - the meter counts a row's DIRECT children, at every depth, like the design's.
 */

/** The four states a row can carry, strongest last for sorting. */
export type TreeState = "done" | "open" | "running" | "needs";

export const STATE_ORDER: readonly TreeState[] = ["done", "open", "running", "needs"];

/** Machine state the GitHub API reports, before the design's words are applied. */
export type MachineState = "OPEN" | "CLOSED";

export interface PrData {
  number: number;
  state: "OPEN" | "MERGED" | "CLOSED";
  draft: boolean;
  /** CI as the head commit's combined verdict; `NONE` when no status was reported. */
  checks: "SUCCESS" | "FAILURE" | "PENDING" | "NONE";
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
}

export interface DashboardMeta {
  /** Repository as `owner/name`, for the header's `.repo` line. */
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

/** The label a machine state wears on the page. The four words the issue fixes. */
export function classifyState(issue: Pick<IssueData, "state" | "labels">): TreeState {
  if (issue.state === "CLOSED") return "done";
  if (issue.labels.includes("atomaton/waiting-for-person")) return "needs";
  if (issue.labels.includes("atomaton/in-progress")) return "running";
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

/** A pull request's chip: what it is and how its checks read. */
function prChip(pr: PrData): string {
  if (pr.state === "MERGED") {
    return `<span class="pr merged"><span class="mark">✓</span><span class="n">#${pr.number}</span>merged</span>`;
  }
  if (pr.state === "CLOSED") {
    return `<span class="pr"><span class="mark">✕</span><span class="n">#${pr.number}</span>closed</span>`;
  }
  if (pr.draft) {
    return `<span class="pr draft"><span class="mark">◌</span><span class="n">#${pr.number}</span>draft</span>`;
  }
  if (pr.checks === "FAILURE") {
    return `<span class="pr failing"><span class="mark">✗</span><span class="n">#${pr.number}</span>checks failing</span>`;
  }
  if (pr.checks === "SUCCESS" || pr.checks === "PENDING") {
    return `<span class="pr"><span class="mark">◷</span><span class="n">#${pr.number}</span>review</span>`;
  }
  return `<span class="pr"><span class="mark">◷</span><span class="n">#${pr.number}</span>open</span>`;
}

const PRS_NONE = `<span class="none">—</span>`;

function prsCell(prs: readonly PrData[]): string {
  if (prs.length === 0) return PRS_NONE;
  return `<span class="prs">${prs.map(prChip).join("")}</span>`;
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

function row(node: TreeNode, now: number, isRoot: boolean): string {
  const { issue, state, dominant } = node;
  const hasChildren = node.children.length > 0;
  const rootClass = isRoot ? " root" : "";
  const doneClass = state === "done" ? " done" : "";
  // A leaf is a plain row, the way the design's childless lines are: nothing to
  // fold, so no <details> and no caret affordance.
  if (!hasChildren) {
    return [
      `      <div class="row${rootClass}${doneClass}">`,
      `        <span class="caret"></span>`,
      `        <span class="state ${state}"><span class="pip" style="background:${pipColor(state)}"></span>${STATE_WORD[state]}</span>`,
      `        <span class="issue"><span class="num">#${issue.number}</span><span class="ttl">${escapeHtml(issue.title)}</span></span>`,
      `        <span class="prog"></span>`,
      `        <span class="prs">${prsCell(issue.prs)}</span>`,
      `        <span class="age">${ageOf(issue.updatedAt, now)}</span>`,
      `      </div>`,
    ].join("\n");
  }
  const line = [
    `        <summary class="row${rootClass}${doneClass}">`,
    `          <span class="caret"></span>`,
    `          <span class="state ${dominant}"><span class="pip" style="background:${pipColor(dominant)}"></span>${STATE_WORD[dominant]}</span>`,
    `          <span class="issue"><span class="num">#${issue.number}</span><span class="ttl">${escapeHtml(issue.title)}</span></span>`,
    `          <span class="prog">${meter(node.children)}</span>`,
    `          <span class="prs">${prsCell(issue.prs)}</span>`,
    `          <span class="age">${ageOf(issue.updatedAt, now)}</span>`,
    `        </summary>`,
  ].join("\n");
  if (!hasChildren) return line;
  // `open`: the page renders every node expanded — the JS-free default #1307 chose.
  return [
    `      <details class="node" open>`,
    line,
    `        <div class="children">`,
    node.children.map((c) => childRow(c, now)).join("\n"),
    `        </div>`,
    `      </details>`,
  ].join("\n");
}

function childRow(node: TreeNode, now: number): string {
  const { issue, state, dominant } = node;
  const doneClass = state === "done" ? " done" : "";
  if (node.children.length === 0) {
    return [
      `          <div class="row${doneClass}">`,
      `            <span class="caret"></span>`,
      `            <span class="state ${state}"><span class="pip" style="background:${pipColor(state)}"></span>${STATE_WORD[state]}</span>`,
      `            <span class="issue"><span class="num">#${issue.number}</span><span class="ttl">${escapeHtml(issue.title)}</span></span>`,
      `            <span class="prog"></span>`,
      `            <span class="prs">${prsCell(issue.prs)}</span>`,
      `            <span class="age">${ageOf(issue.updatedAt, now)}</span>`,
      `          </div>`,
    ].join("\n");
  }
  return [
      `<details class="node" open>`,
    `            <summary class="row${doneClass}">`,
    `              <span class="caret"></span>`,
    `              <span class="state ${dominant}"><span class="pip" style="background:${pipColor(dominant)}"></span>${STATE_WORD[dominant]}</span>`,
    `              <span class="issue"><span class="num">#${issue.number}</span><span class="ttl">${escapeHtml(issue.title)}</span></span>`,
    `              <span class="prog">${meter(node.children)}</span>`,
    `              <span class="prs">${prsCell(issue.prs)}</span>`,
    `              <span class="age">${ageOf(issue.updatedAt, now)}</span>`,
    `            </summary>`,
    `            <div class="children">`,
    node.children.map((c) => childRow(c, now)).join("\n"),
    `            </div>`,
    `          </details>`,
  ].join("\n");
}

function pipColor(state: TreeState): string {
  return { needs: "var(--need)", running: "var(--run)", open: "var(--open)", done: "#A2AAB6" }[state];
}

/** The CSS of the approved design, verbatim. The generator owns none of it. */
const CSS = String.raw`
  :root{
    --ground:#F6F7F9; --paper:#FFFFFF; --line:#E5E8ED; --line-soft:#EEF0F3;
    --ink:#15191F; --ink2:#5A6472; --ink3:#6B7280;
    /* live work owns the colour; done recedes. Every state keeps a word. */
    --run:#1D4ED8; --run-bg:#E9EFFD; --run-bar:#A9BEF2;
    --need:#B42318; --need-bg:#FDECEA; --need-bar:#F0A79B;
    --open:#0F7A48; --open-bg:#E7F4EC; --open-bar:#9CCFB5;
    --done:#5A6472; --done-bg:#F1F2F4; --done-bar:#D5DAE2;
    --mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace;
    --sans: system-ui, -apple-system, "Segoe UI", "Hiragino Sans", "Noto Sans JP", sans-serif;
  }
  *{box-sizing:border-box}
  body{margin:0;background:var(--ground);color:var(--ink);font:13px/1.5 var(--sans)}
  .wrap{max-width:1280px;margin:0 auto;padding:0 28px}

  header.bar{background:var(--paper);border-bottom:1px solid var(--line)}
  .bar-inner{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:18px 28px 15px}
  .repo{font:11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink3)}
  h1{margin:7px 0 0;font-size:21px;line-height:1.15;font-weight:600;letter-spacing:-.01em}
  .bar-meta{text-align:right;font-size:11.5px;color:var(--ink3);line-height:1.7}
  .bar-meta b{color:var(--ink2);font-weight:500;font-family:var(--mono)}

  .summary{display:flex;align-items:center;gap:8px;padding:16px 0 14px;flex-wrap:wrap}
  .count{display:inline-flex;align-items:center;gap:7px;padding:5px 11px 5px 9px;border:1px solid var(--line);
         background:var(--paper);border-radius:999px;font-size:12px;color:var(--ink2)}
  .count .n{font:600 12px/1 var(--mono);color:var(--ink)}
  .count .pip{width:7px;height:7px;border-radius:50%}
  .count.all{color:var(--ink);border-color:#C9CFD8;box-shadow:0 1px 2px rgba(16,24,40,.06)}
  .lede{margin:0 0 12px;font-size:12px;color:var(--ink3)}

  .tree{background:var(--paper);border:1px solid var(--line);border-radius:10px;margin-bottom:10px}
  .row{display:grid;grid-template-columns:14px 86px minmax(0,1fr) 80px 250px 46px;align-items:center;gap:14px;
       padding:9px 14px 9px 10px}
  .row > .caret{grid-column:1}
  .row > .state{grid-column:2}
  .row > .issue{grid-column:3}
  .row > .prog{grid-column:4}
  .row > .prs{grid-column:5}
  .row > .age{grid-column:6}
  .row{border-top:1px solid var(--line-soft)}
  .tree > details > summary.row{border-top:none}
  .row.needs{background:#FFFCFB}
  .row.root{padding-top:11px;padding-bottom:11px}
  .row.root .ttl{font-size:14px;font-weight:600;letter-spacing:-.005em}

  details.node{margin:0}
  details.node > summary{list-style:none;cursor:pointer}
  details.node > summary::-webkit-details-marker{display:none}
  details.node > summary::marker{content:""}
  .caret{position:relative;height:14px}
  details.node > summary .caret::before{content:"";position:absolute;left:2px;top:4px;width:5px;height:5px;
    border-right:1.5px solid #7A8291;border-bottom:1.5px solid #7A8291;transform:rotate(45deg);transition:transform .12s}
  details.node:not([open]) > summary .caret::before{transform:rotate(-45deg)}
  details.node > summary:hover .caret::before{border-color:var(--ink2)}

  .state{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:5px;
         font-size:11.5px;font-weight:500;white-space:nowrap;width:fit-content}
  .state .pip{width:6px;height:6px;border-radius:50%;flex:none}
  .state.needs{color:var(--need);background:var(--need-bg)}
  .state.running{color:var(--run);background:var(--run-bg)}
  .state.open{color:var(--open);background:var(--open-bg)}
  .state.done{color:var(--done);background:var(--done-bg)}

  .issue{display:flex;align-items:center;gap:9px;min-width:0}
  .num{font:12px/1 var(--mono);color:var(--ink3);flex:none}
  .row.root .num{color:var(--ink2)}
  .ttl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
  .row.done .ttl{color:var(--ink2)}

  .prog{display:flex;align-items:center;gap:7px}
  .meter{display:flex;width:46px;height:6px;border-radius:3px;overflow:hidden;background:#E6E9ED;flex:none}
  .meter i{display:block;height:100%}
  .prog .t{font:11px/1 var(--mono);color:var(--ink3)}

  .children{margin-left:22px;border-left:1px solid var(--line)}
  .children .row{padding-left:14px}
  .children .ttl{font-size:12.5px}
  .children .children{margin-left:14px}

  .prs{display:flex;gap:6px;flex-wrap:wrap}
  .pr{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:5px;font-size:11.5px;
      border:1px solid var(--line);color:var(--ink2);background:#fff;white-space:nowrap}
  .pr .n{font:600 11px/1 var(--mono);color:var(--ink)}
  .pr .mark{font-size:10px;line-height:1}
  .pr.merged{border-color:#BFDCCB;color:#0F7A48;background:#F4FAF6}
  .pr.merged .n{color:#0F7A48}
  .pr.failing{border-color:#F0C3BC;color:var(--need);background:#FEF6F5}
  .pr.failing .n{color:var(--need)}
  .pr.draft{border-style:dashed}
  .none{color:#CDD2DA;font-size:12px}

  .age{font:11.5px/1 var(--mono);color:var(--ink3);text-align:right}

  .fold{display:flex;align-items:center;gap:9px;padding:11px 14px;background:var(--paper);border:1px solid var(--line);
        border-radius:10px;color:var(--ink2);font-size:12px}
  .fold .tri{color:var(--ink3);font-size:10px}
  .fold b{font-weight:600;color:var(--ink)}

  @media (max-width: 1080px){
    .wrap{padding:0 14px}
    .bar-inner{flex-direction:column;align-items:flex-start;gap:7px;padding:14px 14px 12px}
    .bar-meta{text-align:left}
    .summary{padding:12px 0 10px}
    .lede{margin-bottom:10px}
    .row{grid-template-columns:14px auto minmax(0,1fr) auto;align-items:start;gap:3px 10px;padding:9px 12px 9px 10px}
    .row > .caret{grid-column:1;grid-row:1;padding-top:5px}
    .row > .state{grid-column:2;grid-row:1}
    .row > .issue{grid-column:3;grid-row:1;align-items:baseline}
    .row > .age{grid-column:4;grid-row:1}
    .row > .prog{grid-column:2;grid-row:2;grid-column-end:4}
    .row > .prs{grid-column:2;grid-row:3;grid-column-end:5}
    .issue .ttl{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
    .children{margin-left:16px}
    .children .row{padding-left:8px}
    .children .children{margin-left:8px}
  }

  footer{margin:22px 0 44px;color:var(--ink3);font-size:11.5px;display:flex;gap:18px;flex-wrap:wrap;align-items:center}
  .legend{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
  .legend span{display:inline-flex;align-items:center;gap:6px}
  .legend i{width:7px;height:7px;border-radius:50%;display:inline-block}
`;

/**
 * The whole page. `roots` are the open trees; the closed ones arrive as `folded`
 * and become the one `.fold` line under them, as the design's footer row does.
 */
export function renderDashboard(
  issues: readonly IssueData[],
  meta: DashboardMeta,
  now: number,
): string {
  // Dominance was already recomputed inside buildForest, bottom-up, before it
  // ordered anything; this page only reads it.
  const forest = buildForest(issues);

  const open = forest.filter((n) => n.dominant !== "done");
  const folded = forest.filter((n) => n.dominant === "done");
  const all = issues.length;
  const prTotal = issues.reduce((n, i) => n + i.prs.length, 0);
  const byState = { needs: 0, running: 0, open: 0, done: 0 } as Record<TreeState, number>;
  for (const node of forest) byState[node.dominant] += 1;

  const trees = open.length === 0
    ? `  <p class="lede">No open trees.</p>\n`
    : open.map((n) =>
      [
        `  <section class="tree">`,
        row(n, now, true),
        `  </section>`,
      ].join("\n"),
    ).join("\n") + "\n";

  const fold = folded.length === 0 ? "" : (() => {
    const sorted = folded.slice().sort((a, b) => Date.parse(b.issue.updatedAt) - Date.parse(a.issue.updatedAt));
    const recent = sorted[0];
    if (!recent) return "";
    const n = folded.reduce((c, node) => c + 1 + countAll(node), 0);
    return [
      `  <div class="fold">`,
      `    <span class="tri">▸</span>`,
      `    <span><b>${n} done issues</b> folded away · the most recent, <span style="font-family:var(--mono)">#${recent.issue.number}</span> ${escapeHtml(recent.issue.title)}, ${ageOf(recent.issue.updatedAt, now)} ago</span>`,
      `  </div>`,
    ].join("\n") + "\n";
  })();

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(meta.repo)} — issue trees</title>
<style>${CSS}</style>
</head>
<body>

<header class="bar">
  <div class="wrap bar-inner">
    <div>
      <div class="repo">${escapeHtml(meta.repo)}</div>
      <h1>Issue trees</h1>
    </div>
    <div class="bar-meta">
      Updated ${meta.generatedAtUtc} UTC${meta.runNumber === undefined ? "" : ` · run <b>#${escapeHtml(meta.runNumber)}</b>`}<br>
      ${open.length} trees · ${all} issues · ${prTotal} pull requests
    </div>
  </div>
</header>

<main class="wrap">
  <div class="summary">
    <span class="count all">All <span class="n">${all}</span></span>
    <span class="count"><span class="pip" style="background:var(--need)"></span>Needs you <span class="n">${byState.needs}</span></span>
    <span class="count"><span class="pip" style="background:var(--run)"></span>Running <span class="n">${byState.running}</span></span>
    <span class="count"><span class="pip" style="background:var(--open)"></span>Open <span class="n">${byState.open}</span></span>
    <span class="count"><span class="pip" style="background:#A2AAB6"></span>Done <span class="n">${byState.done}</span></span>
  </div>
  <p class="lede">One line is one issue and the pull request that delivers it; the bar counts that issue's own sub-issues. Fold a row by clicking it.</p>

${trees}${fold}
  <footer>
    <div class="legend">
      <span><i style="background:var(--need)"></i>needs you</span>
      <span><i style="background:var(--run)"></i>running</span>
      <span><i style="background:var(--open)"></i>open</span>
      <span><i style="background:#A2AAB6"></i>done</span>
    </div>
    <span>Generated by Atomaton at the start and end of every run, and as an issue closes · issues and pull requests as of ${meta.generatedAtUtc} UTC</span>
  </footer>
</main>
</body>
</html>
`;
}

function countAll(node: TreeNode): number {
  return node.children.reduce((c, child) => c + 1 + countAll(child), 0);
}
