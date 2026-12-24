/**
 * issue-tree-dashboard-view.ts — `data.json` in, the dashboard's markup out.
 *
 * The one place a row is drawn. It runs in the browser: the page embeds
 * `dashboardView`'s own source (`fn.toString()`), so **its body may refer to nothing
 * outside itself** — no import, no module constant. What it needs from elsewhere
 * comes in as `rules`. Tests call the same function here.
 *
 * It reads the states, the order of the trees and the progress counts from the data
 * and derives none of them again: those rules are `buildForest`'s.
 */
import type { DashboardData, DashboardDataIssue, DashboardDataPr } from "./issue-tree-dashboard-data.ts";
import type { Person, TreeState } from "./issue-tree-dashboard.ts";

export interface ViewRules {
  /** Weakest first. */
  stateOrder: readonly TreeState[];
  inProgressLabel: string;
}

export function dashboardView(rules: ViewRules) {
  const WORD: Record<TreeState, string> = { needs: "needs you", running: "running", open: "open", done: "done" };
  const COLOR: Record<TreeState, string> = { needs: "need", running: "run", open: "open", done: "done" };
  const rank = (state: TreeState): number => rules.stateOrder.indexOf(state);

  const escapeHtml = (s: string): string =>
    String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

  /** `2d`, `1h`, `12m` — the age column's whole vocabulary. */
  const ageOf = (updatedAt: string, now: number): string => {
    const minutes = Math.max(1, Math.round((now - Date.parse(updatedAt)) / 60_000));
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return `${Math.round(hours / 24)}d`;
  };

  const stateChip = (state: TreeState): string =>
    `<span class="state ${state}"><span class="pip" style="background:var(--${COLOR[state]})"></span>${WORD[state]}</span>`;

  /** The name is the thread's and the liveness the label's; a red check names nobody (#1399). */
  const agentCell = (agent: string | undefined, labels: readonly string[]): string => {
    const live = labels.includes(rules.inProgressLabel);
    if (!agent) return `<span class="agent none">—</span>`;
    const title = live ? `${agent} is on it now` : `no run is on it. Last run: ${agent}`;
    return `<span class="agent${live ? " live" : ""}" title="${escapeHtml(title)}"><span class="dot"></span>${escapeHtml(agent)}</span>`;
  };

  const ciChip = (pr: Pick<DashboardDataPr, "state" | "draft" | "checks">): string => {
    const chip = (cls: string, mark: string, word: string) =>
      `<span class="ci ci-${cls}"><span class="mark">${mark}</span>${word}</span>`;
    if (pr.state === "MERGED") return chip("merged", "✓", "merged");
    if (pr.state === "CLOSED") return chip("draft", "✕", "closed");
    if (pr.draft) return chip("draft", "◌", "draft");
    if (pr.checks === "FAILURE") return chip("fail", "✗", "CI failing");
    if (pr.checks === "SUCCESS") return chip("green", "✓", "CI green");
    if (pr.checks === "NONE") return chip("draft", "–", "no CI");
    return chip("run", "◷", "CI running");
  };

  const avatar = (person: Person, small: boolean, what: string): string => {
    const url = person.avatarUrl ?? "";
    // Only an https source is drawn: an avatar URL is API input.
    const inner = url.startsWith("https://")
      ? `<img src="${escapeHtml(url)}" alt="" loading="lazy">`
      : escapeHtml(person.login.slice(0, 1).toUpperCase());
    return `<a class="av${small ? " sm" : ""}" href="https://github.com/${escapeHtml(person.login)}" title="${escapeHtml(`${what} @${person.login}`)}">${inner}</a>`;
  };

  /** Who opened the row, then who joined its thread. */
  const whoCell = (author: Person | undefined, commenters: readonly Person[]): string => {
    const others = commenters.filter((c) => c.login !== author?.login).slice(0, 2);
    const people = [...(author ? [avatar(author, false, "opened by")] : []), ...others.map((c) => avatar(c, true, "comment by"))];
    return `<span class="who">${people.join("")}</span>`;
  };

  /** One segment per state among the direct children. */
  const meter = (issue: DashboardDataIssue): string => {
    if (issue.progress.total === 0) return "";
    const segments = rules.stateOrder.slice().reverse().map((state) => {
      const count = issue.children.filter((child) => child.state === state).length;
      return count ? `<i style="flex:${count};background:var(--${COLOR[state]}-bar)"></i>` : "";
    }).join("");
    return `<span class="meter">${segments}</span><span class="t">${issue.progress.done}/${issue.progress.total}</span>`;
  };

  /** What the script filters and sorts by. The title and number it takes from the row's text. */
  const rowAttributes = (
    kind: "issue" | "pr",
    row: DashboardDataIssue | DashboardDataPr,
    state: TreeState,
  ): string =>
    `data-kind="${kind}" data-num="${Number(row.number)}" data-state="${state}" data-updated="${Date.parse(row.updatedAt)}" ` +
    `data-author="${escapeHtml(row.author?.login ?? "")}" data-agent="${escapeHtml(row.agent ?? "")}"`;

  const prRow = (pr: DashboardDataPr, now: number): string => {
    const url = escapeHtml(pr.url);
    const title = escapeHtml(pr.title);
    const state = pr.turnState;
    return [
      `<div class="row prrow${state === "done" ? " done" : ""}" ${rowAttributes("pr", pr, state)}>`,
      `<span class="caret"></span>`,
      `<span class="id"><a class="plabel" href="${url}" title="${title}">PR</a><a class="num" href="${url}">#${Number(pr.number)}</a></span>`,
      stateChip(state),
      `<span class="issue"><a class="ttl" href="${url}" title="${title}">${title}</a></span>`,
      `<span class="on">${agentCell(pr.agent, pr.labels)}${ciChip(pr)}</span>`,
      `<span class="prog"></span>`,
      whoCell(pr.author, pr.commenters),
      `<span class="age">${ageOf(pr.updatedAt, now)}</span>`,
      `</div>`,
    ].join("\n");
  };

  const prGroup = (prs: readonly DashboardDataPr[], now: number, heading: string): string => {
    const ordered = prs.slice().sort((a, b) =>
      rank(b.turnState) - rank(a.turnState) || Date.parse(b.updatedAt) - Date.parse(a.updatedAt) || b.number - a.number);
    return [
      `<details class="prfold" open>`,
      `<summary class="prsum"><span class="tri"></span>${heading} · <b>${ordered.length}</b></summary>`,
      ...ordered.map((pr) => prRow(pr, now)),
      `</details>`,
    ].join("\n");
  };

  const issueNode = (issue: DashboardDataIssue, now: number, isRoot: boolean): string => {
    const state = issue.subtreeState;
    const classes = `row${isRoot ? " root" : ""} ${state}`;
    const url = escapeHtml(issue.url);
    const under = [
      issue.children.length > 0 ? `${issue.children.length} ${issue.children.length === 1 ? "child" : "children"}` : "",
      issue.prs.length > 0 ? `${issue.prs.length} PR` : "",
    ].filter((p) => p !== "").join(" · ");
    const cells = [
      `<span class="caret"></span>`,
      `<span class="id"><a class="num" href="${url}">#${Number(issue.number)}</a></span>`,
      stateChip(state),
      // `.inside` is the script's: how many matches a closed row is holding.
      `<span class="issue"><a class="ttl" href="${url}">${escapeHtml(issue.title)}</a>` +
        `${under ? `<span class="foldsum">${under}<b class="inside"></b></span>` : ""}</span>`,
      `<span class="on">${agentCell(issue.agent, issue.labels)}</span>`,
      `<span class="prog">${meter(issue)}</span>`,
      whoCell(issue.author, issue.commenters),
      `<span class="age">${ageOf(issue.updatedAt, now)}</span>`,
    ].join("\n");
    const attrs = rowAttributes("issue", issue, state);

    if (!under) return `<div class="${classes}" ${attrs}>\n${cells}\n</div>`;
    return [
      `<details class="node" open>`,
      `<summary class="${classes}" ${attrs}>`,
      cells,
      `</summary>`,
      `<div class="children">`,
      ...(issue.prs.length > 0 ? [prGroup(issue.prs, now, "Pull requests")] : []),
      ...issue.children.map((child) => issueNode(child, now, false)),
      `</div>`,
      `</details>`,
    ].join("\n");
  };

  const flatten = (issues: readonly DashboardDataIssue[]): DashboardDataIssue[] =>
    issues.flatMap((issue) => [issue, ...flatten(issue.children)]);

  /** `2026-12-23 18:29`: the date too, so a page nothing has written since yesterday shows it. */
  const clock = (iso: string): string => iso.slice(0, 16).replace("T", " ");

  /** The header: what the data holds and when it was read. */
  const header = (data: DashboardData): string => {
    const issues = flatten(data.issues);
    const prs = [...issues.flatMap((i) => i.prs), ...data.unlinkedPrs];
    const distinct = new Set(prs.map((pr) => pr.number)).size;
    // A pull request naming two issues is a row under each.
    const repeated = prs.length - distinct;
    const needs = issues.filter((i) => i.subtreeState === "needs").length;
    // An unlinked pull request has no issue row to speak for it.
    const loose = data.unlinkedPrs.filter((pr) => pr.turnState === "needs").length;
    const [owner, name] = data.repo.split("/");
    const repoUrl = `https://github.com/${escapeHtml(data.repo)}`;
    // Not a link: a run's URL takes its id, and the data carries its number.
    const run = data.runNumber === undefined ? "" : ` · run #${escapeHtml(data.runNumber)}`;
    return [
      `<div>`,
      `<a class="repo" href="${repoUrl}">${escapeHtml(owner ?? "")} / ${escapeHtml(name ?? "")}</a>`,
      `<div class="headline"><h1>Issue trees</h1>`,
      `<a class="needpill" href="#" data-show="needs"><span class="pip"></span>${needs}${loose ? ` + ${loose} PR` : ""} need you</a></div>`,
      `</div>`,
      `<div class="head-right">`,
      `<a class="btn-new" href="${repoUrl}/issues/new">`,
      `<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.5 1v11M1 6.5h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      `New issue</a>`,
      `<div class="bar-meta">Updated ${clock(data.generatedAt)} UTC${run}<span id="live"> · <span class="live" id="live-dot"><span class="pulse"></span>auto</span></span><br>`,
      `${data.issues.length} trees · ${issues.length} issues · ${distinct} pull requests${repeated ? ` (${repeated} listed twice)` : ""}</div>`,
      `</div>`,
    ].join("\n");
  };

  /** Everything under the filter bar. */
  const board = (data: DashboardData, now: number): string => {
    const trees = data.issues.map((issue) => `<section class="tree">\n${issueNode(issue, now, true)}\n</section>`);
    if (data.unlinkedPrs.length > 0) {
      trees.push(`<section class="tree unlinked">\n${prGroup(data.unlinkedPrs, now, "Pull requests linked to no issue")}\n</section>`);
    }
    return [
      data.truncated.length > 0
        ? `<p class="notice">Incomplete: reading the ${escapeHtml(data.truncated.join(" and "))} stopped at its limit, so some are missing.</p>`
        : "",
      trees.length > 0 ? trees.join("\n") : `<p class="lede">No issues yet.</p>`,
      `<footer>`,
      `<div class="legend">`,
      ...rules.stateOrder.slice().reverse().map((state) => `<span><i style="background:var(--${state === "done" ? "done-bar" : COLOR[state]})"></i>${WORD[state]}</span>`),
      `<span><span class="prlbl">PR</span>pull request</span>`,
      `</div>`,
      `<span>Click a row to fold it · the bar counts that issue's own sub-issues</span>`,
      `<span style="margin-left:auto">Generated by Atomaton · as of ${clock(data.generatedAt)} UTC</span>`,
      `</footer>`,
      `<div class="empty" id="empty" hidden><p>Nothing matches this search and filter.</p><a class="ctl" href="#" id="clearall">Clear the filters</a></div>`,
    ].join("\n");
  };

  return { header, board, ageOf, agentCell, ciChip };
}
