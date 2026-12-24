/**
 * issue-tree-dashboard-script.ts — the dashboard page's own behaviour, as one string.
 *
 * Embedded inline by `issue-tree-dashboard-page.ts`, after the `view` that draws the rows
 * (`issue-tree-dashboard-view.ts`): this file reads the data in the page, puts what
 * `view` draws into the page, follows `data.json` when served over HTTP, and does the whole of Show / Sort / search / fold / theme / refresh.
 *
 * Written as `String.raw` because it is JavaScript — the backslashes belong to the
 * page's own regexes and any other template would eat them — and it therefore uses no
 * `${}` of its own: what looks interpolated here is the page's own string
 * concatenation, and nothing in this file is computed at build time.
 *
 * ## What it remembers and where
 *
 * The state chip, the search text, the sort and the folds the person made go to
 * localStorage, so the next visit opens the way this one was left. `atomaton-theme`
 * is the design's key, unchanged (#1399's v6 prototype already wrote it).
 *
 * ## What a filter shows, and how a choice survives it
 *
 * A row that passes the chip and the search is a match. A tree with a match is shown
 * whole, and what is open follows the matches: an issue opens when something under it
 * matches, a pull-request group opens when one of its pull requests does, and every
 * other node folds to its summary. So a match with no match beneath it is the end of
 * the open path, and a match with another match beneath it stays open to reach it.
 *
 * An issue's pull requests are all drawn, the ones that did not match muted: hiding
 * them made an issue with three read as an issue with one. The group of those linked
 * to no issue is hundreds long, so there only the matches are drawn.
 *
 * A fold key is `n:<issue>`, `p:<pull request>` or `unlinked` — not the DOM node,
 * because the board is redrawn whenever newer data lands. A node the person opened or
 * closed by hand is remembered and wins over the default. Changing Show or the search
 * forgets the closed ones that hold a match, so what was asked for is not left hidden;
 * one closed afterwards says how many matches are inside.
 */
export const DASHBOARD_SCRIPT = String.raw`
(() => {
  "use strict";

  const KEY = {
    theme: "atomaton-theme",
    show: "atomaton-dash.show",
    sort: "atomaton-dash.sort",
    search: "atomaton-dash.search",
    folds: "atomaton-dash.folds",
  };
  const SHOWS = ["needs", "running", "open", "done", "all"];
  const STATES = ["done", "open", "running", "needs"];
  const SORT_WORD = { needs: "Needs you first", newest: "Newest first", oldest: "Oldest first", title: "Title A-Z" };
  // the schema of the data this page draws
  const SCHEMA = 2;

  // localStorage throws on a file:// page and can hold junk left by anything. Both are
  // the same answer here: nothing is remembered.
  const read = (key) => {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, value); } catch (error) {}
  };
  const json = (raw, fallback) => {
    try {
      const value = JSON.parse(raw);
      return value === null || value === undefined ? fallback : value;
    } catch (error) { return fallback; }
  };

  const state = {
    // an unknown value -- one an older page wrote -- is the default
    show: SHOWS.includes(read(KEY.show)) ? read(KEY.show) : "needs",
    sort: read(KEY.sort) || "needs",
    search: read(KEY.search) || "",
    // fold key -> open, only for what the person set by hand
    folds: json(read(KEY.folds), {}),
  };
  let totals = { issues: 0, prs: 0 };
  let visible = { issues: 0, prs: new Set() };

  const board = () => document.getElementById("trees");
  const issueRows = () => [...document.querySelectorAll('.row[data-kind="issue"]')];
  // The row a tree or a group is keyed by: a fold's summary, or a pull-request
  // group's first row. A <section class="tree"> is only a wrapper around one of them.
  const keyRow = (el) => {
    if (el.matches(".row")) return el;
    if (el.matches("details.node")) return el.querySelector(":scope > summary.row");
    if (el.matches("section.tree")) return el.firstElementChild ? keyRow(el.firstElementChild) : null;
    return el.querySelector(":scope > .row");
  };
  const titleOf = (el) => {
    const row = keyRow(el);
    const ttl = row ? row.querySelector(".ttl") : null;
    return ttl ? ttl.textContent.toLowerCase() : "";
  };
  const updatedOf = (el) => {
    const row = keyRow(el);
    return row ? Number(row.dataset.updated || 0) : 0;
  };
  const rankOf = (el) => {
    const row = keyRow(el);
    return row ? STATES.indexOf(row.dataset.state) : 0;
  };

  /* ---------- what a row has to pass ---------- */
  function matches(row, ignoreShow) {
    const query = state.search.trim().toLowerCase().replace(/^#/, "");
    if (query) {
      const ttl = row.querySelector(".ttl");
      const found = [ttl ? ttl.textContent : "", row.dataset.author, row.dataset.agent]
        .some((text) => (text || "").toLowerCase().includes(query));
      if (!found && row.dataset.num !== query) return false;
    }
    if (!ignoreShow && state.show !== "all" && row.dataset.state !== state.show) return false;
    return true;
  }

  const filtering = () => state.show !== "all" || state.search.trim() !== "";

  /**
   * Walk the tree bottom-up and say how many matches it holds, itself included. Nothing
   * is hidden inside a tree that has one: rows that did not match are drawn as context,
   * and what is open follows the matches ("want", applied by applyFolds).
   */
  function visitNode(el) {
    const row = el.matches("details.node") ? el.querySelector(":scope > summary.row") : el;
    const self = matches(row, false);
    let below = 0;
    const box = el.querySelector(":scope > .children");
    if (box) {
      for (const child of [...box.children]) {
        below += child.matches("details.prfold") ? visitPrGroup(child, false) : visitNode(child);
      }
    }
    if (el.matches("details.node")) {
      el.dataset.want = below ? "1" : "0";
      const inside = row.querySelector(".inside");
      if (inside) inside.textContent = below && filtering() ? " · " + below + " match inside" : "";
    }
    row.classList.toggle("context", !self);
    if (self) visible.issues += 1;
    return (self ? 1 : 0) + below;
  }

  function visitPrGroup(el, onlyMatches) {
    const rows = [...el.querySelectorAll(":scope > .row.prrow")];
    let hits = 0;
    for (const row of rows) {
      const ok = matches(row, false);
      if (ok) {
        hits += 1;
        visible.prs.add(row.dataset.num);
      }
      row.hidden = onlyMatches && !ok;
      row.classList.toggle("context", !ok);
    }
    el.dataset.want = hits > 0 ? "1" : "0";
    const label = el.querySelector(".prsum b");
    if (label) label.textContent = onlyMatches && hits < rows.length ? hits + " of " + rows.length : String(rows.length);
    return hits;
  }

  function applyFilter() {
    visible = { issues: 0, prs: new Set() };
    for (const tree of document.querySelectorAll("section.tree")) {
      const first = tree.firstElementChild;
      tree.hidden = !(tree.classList.contains("unlinked") ? visitPrGroup(first, true) : visitNode(first));
    }
    drawCounts();
  }

  function countTotals() {
    totals = {
      issues: issueRows().length,
      prs: new Set([...document.querySelectorAll(".row.prrow")].map((row) => row.dataset.num)).size,
    };
  }

  function drawCounts() {
    const line = document.getElementById("counts");
    if (line) {
      line.innerHTML = "<b>" + visible.issues + "</b> of " + totals.issues + " issues · <b>" +
        visible.prs.size + "</b> of " + totals.prs + " pull requests";
    }
    // The chips' own numbers follow the search, so they say what the
    // Show filter is about to show rather than what the data holds.
    for (const item of document.querySelectorAll("#show .mitem")) {
      const want = item.dataset.show;
      let count = 0;
      for (const row of issueRows()) {
        const shown = row.dataset.state;
        if (!matches(row, true)) continue;
        if (want === "all" || shown === want) count += 1;
      }
      const badge = item.querySelector(".n");
      if (badge) badge.textContent = String(count);
    }
    const empty = document.getElementById("empty");
    if (empty) empty.hidden = !totals.issues && !totals.prs ? true : visible.issues + visible.prs.size > 0;
  }

  /** Forget the closed folds that would keep a match out of sight. */
  function revealMatches() {
    for (const details of document.querySelectorAll("details.node, details.prfold")) {
      const key = foldKey(details);
      if (details.dataset.want === "1" && state.folds[key] === false) delete state.folds[key];
    }
    rememberFolds();
  }

  /* ---------- order ---------- */
  const COMPARE = {
    needs: (a, b) => rankOf(b) - rankOf(a) || updatedOf(b) - updatedOf(a),
    newest: (a, b) => updatedOf(b) - updatedOf(a),
    oldest: (a, b) => updatedOf(a) - updatedOf(b),
    title: (a, b) => (titleOf(a) < titleOf(b) ? -1 : titleOf(a) > titleOf(b) ? 1 : 0),
  };

  // The sorted rows go before the anchor; what is not sorted (the footer under the trees,
  // an issue's pull request group above its children) stays where it is.
  function sortChildren(parent, selector, compare, anchor) {
    const kids = [...parent.children].filter((child) => child.matches(selector));
    const sorted = kids.slice().sort(compare);
    if (sorted.every((kid, i) => kid === kids[i])) return;
    for (const kid of sorted) parent.insertBefore(kid, anchor);
  }

  function applySort() {
    const compare = COMPARE[state.sort] || COMPARE.needs;
    const main = board();
    const anchor = main.querySelector(":scope > section.unlinked, :scope > footer");
    sortChildren(main, "section.tree:not(.unlinked)", compare, anchor);
    for (const box of document.querySelectorAll(".children")) sortChildren(box, "details.node, .row", compare, null);
  }

  /* ---------- folds ---------- */
  const foldKey = (details) => {
    if (details.parentElement.classList.contains("unlinked")) return "unlinked";
    const head = details.querySelector(":scope > summary .num") || details.querySelector(".num");
    return (details.classList.contains("prfold") ? "p:" : "n:") + (head ? head.textContent.replace("#", "") : "");
  };
  const rememberFolds = () => write(KEY.folds, JSON.stringify(state.folds));

  // The filter's default for a node, unless the person has set it by hand. "auto" is
  // the state the page last put the node in, which is how the toggle event below tells
  // the page's own change from a click: it fires after the fact, for both.
  function applyFolds() {
    for (const details of document.querySelectorAll("details.node, details.prfold")) {
      const key = foldKey(details);
      const open = Object.prototype.hasOwnProperty.call(state.folds, key) ? state.folds[key] === true : details.dataset.want === "1";
      details.dataset.auto = open ? "1" : "0";
      if (details.open !== open) details.open = open;
    }
  }

  document.addEventListener("toggle", (event) => {
    const details = event.target;
    if (!details || !details.matches || !details.matches("details.node, details.prfold")) return;
    const now = details.open ? "1" : "0";
    if (details.dataset.auto === now) return;
    details.dataset.auto = now;
    state.folds[foldKey(details)] = details.open;
    rememberFolds();
  }, true);

  for (const [id, open] of [["expandall", true], ["collapseall", false]]) {
    const button = document.getElementById(id);
    if (!button) continue;
    button.addEventListener("click", () => {
      state.folds = {};
      for (const details of document.querySelectorAll("details.node, details.prfold")) state.folds[foldKey(details)] = open;
      rememberFolds();
      applyFolds();
    });
  }

  /* ---------- the controls ---------- */
  function drawControls() {
    for (const item of document.querySelectorAll("#show .mitem")) item.classList.toggle("on", item.dataset.show === state.show);
    for (const item of document.querySelectorAll("#sort .mitem")) item.classList.toggle("on", item.dataset.sort === state.sort);
    const sortValue = document.querySelector("#sort .val");
    if (sortValue) sortValue.textContent = SORT_WORD[state.sort] || SORT_WORD.needs;
  }

  function closeMenus() {
    for (const details of document.querySelectorAll(".filters details[open]")) details.open = false;
  }

  const search = document.querySelector(".search input");
  if (search) {
    search.value = state.search;
    search.addEventListener("input", () => {
      state.search = search.value;
      write(KEY.search, state.search);
      applyFilter();
      revealMatches();
      applyFolds();
    });
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    const control = target.closest ? target.closest("[data-show], [data-sort], #clearall") : null;
    if (!control) {
      // A click anywhere but a control closes an open menu -- unless it is the menu's
      // own summary being clicked, which the browser has just opened.
      if (!(target.closest && target.closest("details.scope"))) closeMenus();
      return;
    }
    event.preventDefault();
    if (control.id === "clearall") {
      state.search = "";
      state.show = "all";
      if (search) search.value = "";
      write(KEY.search, "");
      write(KEY.show, state.show);
    } else {
      if (control.dataset.show) {
        state.show = control.dataset.show;
        write(KEY.show, state.show);
      }
      if (control.dataset.sort) {
        state.sort = control.dataset.sort;
        write(KEY.sort, state.sort);
      }
    }
    closeMenus();
    applyAll();
    if (!control.dataset.sort) {
      revealMatches();
      applyFolds();
    }
  });

  // The slash key is the search key, the way the hint on the field says.
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && search) {
      event.preventDefault();
      search.focus();
    }
  });

  /* ---------- theme: Auto follows the browser until the person picks one ---------- */
  (function theme() {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const button = document.getElementById("theme");
    const icon = document.getElementById("theme-icon");
    const label = button ? button.querySelector(".tlabel") : null;
    const choice = () => read(KEY.theme) || "auto";
    function draw() {
      const picked = choice();
      const dark = picked === "dark" || (picked === "auto" && media.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      if (!button) return;
      const said = "Theme: " + picked + (picked === "auto" ? ", follows your browser" : "");
      button.dataset.choice = picked;
      button.title = said;
      button.setAttribute("aria-label", said);
      if (label) label.textContent = picked[0].toUpperCase() + picked.slice(1);
      if (icon) icon.textContent = picked === "auto" ? "◐" : picked === "dark" ? "☾" : "☀";
    }
    if (button) {
      button.addEventListener("click", () => {
        write(KEY.theme, { auto: "light", light: "dark", dark: "auto" }[choice()]);
        draw();
      });
    }
    // Following Auto means following it while the page is open, not only at load.
    media.addEventListener("change", () => { if (choice() === "auto") draw(); });
    draw();
  })();

  /* ---------- one pass over whatever is drawn ---------- */
  function applyAll() {
    countTotals();
    applySort();
    drawControls();
    applyFilter();
    applyFolds();
  }

  drawControls();

  /* ---------- the data: draw what the page carries, then keep it current ----------
     Over HTTP, every 10s and the moment the tab comes back, fetch data.json. When it was
     generated anew, redraw and run the pass above over the new rows, so the search,
     the sort and the folds the person chose survive the new data. */
  (function keepCurrent() {
    const POLL = 10000;
    const MAX = 300000;
    let timer;
    let fails = 0;
    // written with the page, so it is there before any request and without one
    const embedded = JSON.parse(document.getElementById("data").textContent);
    let drawn = "";

    function problem(text) {
      const box = document.getElementById("problem");
      box.textContent = text;
      box.hidden = !text;
    }

    function draw(data) {
      if (data.schemaVersion !== SCHEMA) {
        throw new Error("it has schemaVersion " + data.schemaVersion + " and this page draws " + SCHEMA + " (reload the page)");
      }
      const y = window.scrollY;
      // a menu open in the old rows has nowhere to be in the new ones
      closeMenus();
      document.title = data.repo + " — issue trees";
      document.getElementById("meta").innerHTML = view.header(data);
      board().innerHTML = view.board(data, Date.parse(data.generatedAt));
      applyAll();
      window.scrollTo(0, y);
    }

    async function tick() {
      clearTimeout(timer);
      if (!document.hidden) {
        try {
          // 'no-cache' revalidates rather than trusting the cache: unchanged data
          // answers 304 and costs a few hundred bytes.
          const response = await fetch("data.json", { cache: "no-cache" });
          if (!response.ok) throw new Error("HTTP " + response.status);
          const data = await response.json();
          // A cache can answer with a data.json older than the page itself.
          if (data.generatedAt !== drawn && data.generatedAt >= embedded.generatedAt) {
            draw(data);
            const dot = document.getElementById("live-dot");
            if (dot) {
              dot.classList.add("swap");
              setTimeout(() => dot.classList.remove("swap"), 900);
            }
            drawn = data.generatedAt;
          }
          fails = 0;
          problem("");
        } catch (error) {
          fails += 1;
          problem("Could not read data.json: " + error.message + ". The page shows the data it was written with.");
        }
      }
      timer = setTimeout(tick, Math.min(POLL * Math.pow(2, fails), MAX));
    }

    draw(embedded);
    drawn = embedded.generatedAt;
    // A browser does not let a page opened from a file read data.json: what is drawn
    // stays, and the header says when it was generated.
    if (location.protocol === "file:") {
      const live = document.getElementById("live");
      if (live) live.remove();
      return;
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
    tick();
  })();
})();
`;
