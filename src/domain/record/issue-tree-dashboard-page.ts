/**
 * issue-tree-dashboard-page.ts — the page that shows the dashboard.
 *
 * The page carries the data it was written with (`issue-tree-dashboard-data.ts`), so
 * it can be opened from a file; served over HTTP it also follows the `data.json` beside
 * it. It draws with `issue-tree-dashboard-view.ts`, behaves as `issue-tree-dashboard-script.ts` says. The look is the approved design
 * (`designs/1399/v6/dashboard-v6.html` on `business-docs`) — the CSS below is that
 * file's, so the page and the prototype stay comparable.
 */
import type { DashboardData } from "./issue-tree-dashboard-data.ts";
import { IN_PROGRESS_LABEL, STATE_ORDER } from "./issue-tree-dashboard.ts";
import { DASHBOARD_SCRIPT } from "./issue-tree-dashboard-script.ts";
import { dashboardView } from "./issue-tree-dashboard-view.ts";

/** The state chips: one is on at a time, and Needs you is the one the page opens on. */
const SHOW_ITEMS: readonly { id: string; word: string; pip?: string }[] = [
  { id: "needs", word: "Needs you", pip: "var(--need)" },
  { id: "running", word: "Running", pip: "var(--run)" },
  { id: "open", word: "Open", pip: "var(--open)" },
  { id: "done", word: "Done", pip: "#A2AAB6" },
  { id: "all", word: "All" },
];

const SORT_ITEMS: readonly { id: string; word: string }[] = [
  { id: "needs", word: "Needs you first" },
  { id: "newest", word: "Newest first" },
  { id: "oldest", word: "Oldest first" },
  { id: "title", word: "Title A–Z" },
];

function menuItem(item: { id: string; word: string; pip?: string }, counted: boolean, on: boolean, attr: string): string {
  const pip = item.pip ? `<span class="pip" style="background:${item.pip}"></span>` : "";
  const badge = counted ? `<span class="n"></span>` : "";
  return `<a class="mitem${on ? " on" : ""}" href="#" ${attr}="${item.id}">${pip}<span class="mname">${item.word}</span>${badge}</a>`;
}

/**
 * The whole page, with `data` in it as JSON for the script to draw.
 *
 * `logoSvg` is `assets/logo.svg`, read by the entrypoint: the domain imports nothing
 * outside `src/`.
 */
export function renderDashboardPage(logoSvg: string, data: DashboardData): string {
  const rules = { stateOrder: STATE_ORDER, inProgressLabel: IN_PROGRESS_LABEL };
  // Every "<" is escaped, so that no title can end the element (`</script>`) or open a
  // comment in it (`<!--`). JSON has "<" only inside strings, where \u003c means the same.
  const embedded = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Issue trees</title>
${faviconLink(logoSvg)}
<style>${CSS}</style>
</head>
<body>

<header class="bar">
  <div class="wrap bar-inner" id="meta"><h1>Issue trees</h1></div>
</header>

<div class="filters">
  <div class="wrap" style="position:relative">
    <div class="fbar">
      <div class="chips" id="show">
${SHOW_ITEMS.map((item) => `        ${menuItem(item, true, item.id === "needs", "data-show")}`).join("\n")}
      </div>
      <span class="result" id="counts"></span>
    </div>
    <div class="fbar">
      <label class="search">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="6" cy="6" r="4.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.4 9.4L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        <input type="search" placeholder="Search title, #number, author or agent" aria-label="Search issues by title, number, author or agent">
        <kbd>/</kbd>
      </label>
      <details class="scope" id="sort" style="margin-left:auto">
        <summary class="ctl"><span class="pre">Sort: </span><span class="val">Needs you first</span> <span class="caret-d"></span></summary>
        <div class="menu">
${SORT_ITEMS.map((item) => `          ${menuItem(item, false, item.id === "needs", "data-sort")}`).join("\n")}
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

<main class="wrap" id="board">
  <p class="notice" id="problem" role="alert" hidden></p>
  <div id="trees"><p class="lede">Loading… If this stays, reload the page.</p></div>
</main>

<noscript><p class="notice">This page draws its data with JavaScript, which is off.</p></noscript>
<script type="application/json" id="data">${embedded}</script>
<script>
const view = (${dashboardView.toString()})(${JSON.stringify(rules)});
${DASHBOARD_SCRIPT}</script>
</body>
</html>
`;
}

/**
 * The favicon: the `a` mark as a data URI, so the page carries its icon and makes no
 * request for it — the same rule the inline script and CSS keep. The mark is
 * `assets/logo.svg`, the one copy of the logo, and its SVG sets its ink with
 * `prefers-color-scheme`, so the icon flips with the browser's theme: that is the
 * scheme `auto` shows. A light or dark chosen on the page does not move it, because
 * the icon belongs to the tab and the browser picks its scheme — GitHub's favicon
 * behaves the same way.
 *
 * The glyph sits 0.75 of the 96 left of the canvas's centre on purpose: its right side
 * is a straight stem and its left is a curve, so a centred bounding box reads as
 * shifted right. Recentring it brings that back.
 */
function faviconLink(logoSvg: string): string {
  return `<link rel="icon" href="data:image/svg+xml;base64,${Buffer.from(logoSvg.trim()).toString("base64")}">`;
}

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

  /* the state chips: one is on, and each says how many issues it would show */
  .chips{display:flex;gap:6px;flex-wrap:wrap}
  .chips .mitem{padding:5px 11px;border:1px solid var(--line);border-radius:999px;font-size:12.5px;text-decoration:none}
  .chips .mitem.on{background:var(--ink);border-color:var(--ink);color:var(--paper)}
  .chips .mitem.on .n{color:var(--paper);opacity:.75}
  .foldsum{display:none;flex:none;font:11px/1 var(--mono);color:var(--ink3);white-space:nowrap}
  details.node:not([open]) > summary .foldsum{display:inline}

  /* the sort dropdown */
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
  /* A group folds under one line at every width: a closed group has nothing else to open by. */
  .prsum{display:flex;align-items:center;gap:8px;padding:8px 12px 8px 10px;font-size:11.5px;color:var(--ink3);
         cursor:pointer;list-style:none;border-top:1px solid var(--line-soft)}
  .prsum::-webkit-details-marker{display:none}
  .prsum .tri{width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;
              border-top:5px solid var(--ink3);transition:transform .12s}
  details.prfold:not([open]) > .prsum .tri{transform:rotate(-90deg)}
  .prsum b{font-weight:600;color:var(--pr);font-family:var(--mono);font-size:11px}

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
    .scope .menu{width:min(260px,calc(100vw - 28px))}
    main.wrap{padding-top:10px}
    .row{grid-template-columns:14px auto minmax(0,1fr) auto;align-items:start;gap:4px 8px;padding:9px 12px 9px 8px}
    .row > .caret{grid-column:1;grid-row:1;padding-top:7px}
    .row > .state{grid-column:2;grid-row:1}
    .row > .id{grid-column:2;grid-row:2;padding-left:2px}
    .row > .issue{grid-column:3;grid-row:1 / 3}
    .row > .on{grid-column:2 / 4;grid-row:3;margin-top:4px}
    .row > .prog{grid-column:2;grid-row:4;margin-top:2px}
    .row > .who{grid-column:4;grid-row:3;justify-self:end}
    .row > .age{grid-column:4;grid-row:1;padding-top:3px;justify-self:end;font-size:11px}
    .issue .ttl{white-space:normal}
    .children{margin-left:14px}
    .children .row{padding-left:8px}
    .children .children{margin-left:8px}
    .av{width:18px;height:18px}.av.sm{width:16px;height:16px}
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
    /* no agent and no CI: the row does not need its third band. A pull request's CI is in it. */
    .row:not(:has(.agent:not(.none), .ci)) > .on{display:none}
    .row:not(:has(.agent:not(.none), .ci)) > .who{grid-area:1 / 3;justify-self:end;margin:0}
    .row:not(:has(.agent:not(.none), .ci)) > .age{grid-area:1 / 4}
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
  /* what a closed row holds that the filter is looking for */
  .foldsum .inside{color:var(--need);font-weight:600}
  .unlinked > details > .prsum{border-top:none}
  /* why the page shows less than it should */
  .notice{margin:0 0 10px;padding:10px 14px;border:1px solid var(--need-bar);border-radius:8px;background:var(--need-bg);color:var(--need)}
`;
