/**
 * issue-tree-dashboard-script.ts — the dashboard page's own behaviour, as one string.
 *
 * Embedded inline by `issue-tree-dashboard.ts`, so the page stays one file with no
 * request of its own. It lives here rather than in that file because nothing in it is
 * reachable from the renderer: it runs in the browser, and it is the whole of the
 * page's Show / People / Sort / search / fold / theme / refresh behaviour.
 *
 * Written as `String.raw` because it is JavaScript — the backslashes belong to the
 * page's own regexes and any other template would eat them — and it therefore uses no
 * `${}` of its own: what looks interpolated here is the page's own string
 * concatenation, and nothing in this file is computed at build time.
 *
 * ## What it remembers and where
 *
 * The filter, the search text, the sort, the person and the folded nodes go to
 * localStorage, so the next visit opens the way this one was left. `atomaton-theme`
 * is the design's key, unchanged (#1399's v6 prototype already wrote it).
 *
 * ## Folding, and how a choice survives new data
 *
 * A fold key is `n:<issue>` or `p:<pull request>` — the number, not the DOM node,
 * because the board is replaced wholesale whenever a newer build lands. The refresh
 * re-applies the remembered keys over the new DOM rather than trying to diff it.
 *
 * On the first visit to a phone-sized page the pull-request groups start folded, the
 * way the design has them: the row above already carries the title. Once there is a
 * remembered set, that set is the truth and no default applies.
 */
export const DASHBOARD_SCRIPT = String.raw`
(() => {
  "use strict";

  const KEY = {
    theme: "atomaton-theme",
    show: "atomaton-dash.show",
    sort: "atomaton-dash.sort",
    search: "atomaton-dash.search",
    people: "atomaton-dash.people",
    folded: "atomaton-dash.folded",
  };
  const SHOW_WORD = { active: "Active", needs: "Needs you", running: "Running", open: "Open", done: "Done", all: "All" };
  const SORT_WORD = { needs: "Needs you first", newest: "Newest first", oldest: "Oldest first", title: "Title A-Z" };
  const RANK = { needs: 3, running: 2, open: 1, done: 0 };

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

  const rememberedFolds = read(KEY.folded);
  const state = {
    show: read(KEY.show) || "active",
    sort: read(KEY.sort) || "needs",
    search: read(KEY.search) || "",
    people: json(read(KEY.people), { mode: "author", login: "" }),
    folded: new Set(json(rememberedFolds, [])),
  };
  let totals = { issues: 0, prs: 0 };
  let visible = { issues: 0, prs: 0 };

  const board = () => document.querySelector('[data-live="board"]');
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
    return row ? RANK[row.dataset.state] || 0 : 0;
  };

  /* ---------- what a row has to pass ---------- */
  function matches(row, ignoreShow) {
    const query = state.search.trim().toLowerCase().replace(/^#/, "");
    if (query) {
      const ttl = row.querySelector(".ttl");
      const title = ttl ? ttl.textContent.toLowerCase() : "";
      if (!title.includes(query) && row.dataset.num !== query) return false;
    }
    if (!ignoreShow && state.show !== "all") {
      const shown = row.dataset.state;
      if (state.show === "active" ? shown === "done" : shown !== state.show) return false;
    }
    if (state.people.login) {
      if (state.people.mode === "author") {
        if ((row.dataset.author || "") !== state.people.login) return false;
      } else if (!(row.dataset.commenters || "").split(/\s+/).includes(state.people.login)) {
        return false;
      }
    }
    return true;
  }

  /**
   * Walk the tree bottom-up: a row shows when it matches, or when something under it
   * does. A row that is only there to hold a match is drawn as context, so the eye
   * can tell the answer from the path to it.
   */
  function visitNode(el) {
    if (!el) return false;
    const row = el.matches("details.node") ? el.querySelector(":scope > summary.row") : el;
    const self = matches(row, false);
    let shown = self;
    const box = el.querySelector(":scope > .children");
    if (box) {
      for (const child of [...box.children]) {
        if (child.matches("details.prfold") ? visitPrGroup(child) : visitNode(child)) shown = true;
      }
    }
    el.hidden = !shown;
    row.classList.toggle("context", shown && !self);
    if (self) visible.issues += 1;
    return shown;
  }

  function visitPrGroup(el) {
    let shown = 0;
    for (const row of el.querySelectorAll(":scope > .row.prrow")) {
      const ok = matches(row, false);
      row.hidden = !ok;
      if (ok) shown += 1;
    }
    el.hidden = shown === 0;
    const label = el.querySelector(".prsum b");
    if (label) label.textContent = String(shown);
    visible.prs += shown;
    return shown > 0;
  }

  /**
   * A tree with a match in it is shown whole — parents, children and pull requests —
   * so the match is read in its context. Rows that did not match are drawn as context.
   */
  function revealTree(tree) {
    for (const el of tree.querySelectorAll("[hidden]")) el.hidden = false;
    for (const row of tree.querySelectorAll(".row")) {
      row.classList.toggle("context", !matches(row, false));
    }
    for (const group of tree.querySelectorAll("details.prfold")) {
      const label = group.querySelector(".prsum b");
      if (label) label.textContent = String(group.querySelectorAll(":scope > .row.prrow").length);
    }
  }

  function applyFilter() {
    visible = { issues: 0, prs: 0 };
    for (const tree of document.querySelectorAll("section.tree")) {
      const shown = visitNode(tree.firstElementChild);
      tree.hidden = !shown;
      if (shown) revealTree(tree);
    }
    drawCounts();
  }

  function countTotals() {
    totals = { issues: issueRows().length, prs: document.querySelectorAll(".row.prrow").length };
  }

  function drawCounts() {
    const line = document.querySelector('[data-live="counts"]');
    if (line) {
      line.innerHTML = "<b>" + visible.issues + "</b> of " + totals.issues + " issues · <b>" +
        visible.prs + "</b> of " + totals.prs + " pull requests";
    }
    // The menu's own numbers follow the search and the person, so they say what the
    // Show filter is about to show rather than what the page was generated with.
    for (const item of document.querySelectorAll("#show .mitem")) {
      const want = item.dataset.show;
      let count = 0;
      for (const row of issueRows()) {
        const shown = row.dataset.state;
        if (!matches(row, true)) continue;
        if (want === "all" || (want === "active" ? shown !== "done" : shown === want)) count += 1;
      }
      const badge = item.querySelector(".n");
      if (badge) badge.textContent = String(count);
    }
    const empty = document.getElementById("empty");
    if (empty) empty.hidden = visible.issues + visible.prs > 0;
  }

  /* ---------- order ---------- */
  const COMPARE = {
    needs: (a, b) => rankOf(b) - rankOf(a) || updatedOf(b) - updatedOf(a),
    newest: (a, b) => updatedOf(b) - updatedOf(a),
    oldest: (a, b) => updatedOf(a) - updatedOf(b),
    title: (a, b) => (titleOf(a) < titleOf(b) ? -1 : titleOf(a) > titleOf(b) ? 1 : 0),
  };

  function sortChildren(parent, compare, roots) {
    const kids = [...parent.children].filter((child) =>
      roots ? child.matches("section.tree") : child.matches("details.node, details.prfold, .row"));
    const sorted = kids.slice().sort(compare);
    if (sorted.every((kid, i) => kid === kids[i])) return;
    // Whatever is not being sorted -- the footer, the empty notice -- stays last.
    const anchor = [...parent.children].find((child) => !kids.includes(child)) || null;
    for (const kid of sorted) parent.insertBefore(kid, anchor);
  }

  function applySort() {
    const compare = COMPARE[state.sort] || COMPARE.needs;
    const main = board();
    if (main) sortChildren(main, compare, true);
    for (const box of document.querySelectorAll(".children")) sortChildren(box, compare, false);
  }

  /* ---------- folds ---------- */
  const foldKey = (details) => {
    const head = details.querySelector(":scope > summary .num") || details.querySelector(".num");
    return (details.classList.contains("prfold") ? "p:" : "n:") + (head ? head.textContent.replace("#", "") : "");
  };
  const rememberFolds = () => write(KEY.folded, JSON.stringify([...state.folded]));

  function applyFolds() {
    for (const details of document.querySelectorAll("details.node, details.prfold")) {
      const open = !state.folded.has(foldKey(details));
      if (details.open !== open) details.open = open;
    }
  }

  document.addEventListener("toggle", (event) => {
    const details = event.target;
    if (!details || !details.matches || !details.matches("details.node, details.prfold")) return;
    if (details.open) state.folded.delete(foldKey(details));
    else state.folded.add(foldKey(details));
    rememberFolds();
  }, true);

  for (const [id, open] of [["expandall", true], ["collapseall", false]]) {
    const button = document.getElementById(id);
    if (!button) continue;
    button.addEventListener("click", () => {
      state.folded.clear();
      if (!open) for (const details of document.querySelectorAll("details.node, details.prfold")) state.folded.add(foldKey(details));
      rememberFolds();
      applyFolds();
    });
  }

  /* ---------- the controls ---------- */
  function drawControls() {
    for (const item of document.querySelectorAll("#show .mitem")) item.classList.toggle("on", item.dataset.show === state.show);
    const showValue = document.querySelector("#show .val");
    if (showValue) showValue.textContent = SHOW_WORD[state.show] || "Active";
    for (const item of document.querySelectorAll("#sort .mitem")) item.classList.toggle("on", item.dataset.sort === state.sort);
    const sortValue = document.querySelector("#sort .val");
    if (sortValue) sortValue.textContent = SORT_WORD[state.sort] || SORT_WORD.needs;
    for (const tab of document.querySelectorAll("#people .pm")) tab.classList.toggle("on", tab.dataset.mode === state.people.mode);
    for (const list of document.querySelectorAll("#people .mlist")) list.hidden = list.dataset.mode !== state.people.mode;
    for (const item of document.querySelectorAll("#people .mitem")) {
      item.classList.toggle("on", (item.dataset.login || "") === (state.people.login || ""));
    }
  }

  function closeMenus() {
    for (const details of document.querySelectorAll(".filters details[open]")) details.open = false;
  }

  const savePeople = () => write(KEY.people, JSON.stringify(state.people));

  const search = document.querySelector(".search input");
  if (search) {
    search.value = state.search;
    search.addEventListener("input", () => {
      state.search = search.value;
      write(KEY.search, state.search);
      applyFilter();
    });
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    const control = target.closest ? target.closest("[data-show], [data-sort], [data-mode], [data-login], #clearall") : null;
    if (!control) {
      // A click anywhere but a control closes an open menu -- unless it is the menu's
      // own summary being clicked, which the browser has just opened.
      if (!(target.closest && target.closest("details.scope"))) closeMenus();
      return;
    }
    event.preventDefault();
    if (control.id === "clearall") {
      state.search = "";
      state.show = "active";
      state.people = { mode: "author", login: "" };
      if (search) search.value = "";
      write(KEY.search, "");
      write(KEY.show, state.show);
      savePeople();
    } else {
      if (control.dataset.show) {
        state.show = control.dataset.show;
        write(KEY.show, state.show);
      }
      if (control.dataset.sort) {
        state.sort = control.dataset.sort;
        write(KEY.sort, state.sort);
      }
      if (control.dataset.mode) {
        state.people.mode = control.dataset.mode;
        savePeople();
      }
      if (control.hasAttribute("data-login")) {
        const login = control.dataset.login || "";
        state.people.login = state.people.login === login ? "" : login;
        savePeople();
      }
    }
    closeMenus();
    applyAll();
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

  /* ---------- one pass, and one after every swap ---------- */
  function applyAll() {
    countTotals();
    applySort();
    applyFolds();
    drawControls();
    applyFilter();
  }

  // A phone's first visit folds the pull-request groups; from then on the remembered
  // set is the answer to what is open, and no default is applied over it.
  if (rememberedFolds === null && matchMedia("(max-width: 900px)").matches) {
    for (const details of document.querySelectorAll("details.prfold")) state.folded.add(foldKey(details));
    rememberFolds();
  }
  applyAll();

  /* ---------- keeping the page current without a reload ----------
     Every 10s, and the moment the tab comes back, fetch this same URL and compare the
     build stamp on <body>. When it moved, replace the regions the generator owns and
     run the pass above over the new DOM, so the search, the sort and the folds the
     person chose survive the new data. */
  (function keepCurrent() {
    const POLL = 10000;
    const MAX = 300000;
    const REGIONS = ["meta", "counts", "board"];
    let timer;
    let fails = 0;
    let swaps = 0;
    window.__atomatonSwaps = 0;

    const stamp = (root) => {
      const body = (root || document).body;
      return body ? body.dataset.build || "" : "";
    };

    async function tick() {
      clearTimeout(timer);
      if (!document.hidden) {
        try {
          // 'no-cache' revalidates rather than trusting the cache: an unchanged page
          // answers 304 and costs a few hundred bytes, not the whole board.
          const response = await fetch(location.href, { cache: "no-cache" });
          if (!response.ok) throw new Error(String(response.status));
          const next = new DOMParser().parseFromString(await response.text(), "text/html");
          if (stamp(next) !== stamp()) swap(next);
          fails = 0;
        } catch (error) {
          fails += 1;
        }
      }
      timer = setTimeout(tick, Math.min(POLL * Math.pow(2, fails), MAX));
    }

    function swap(next) {
      const y = window.scrollY;
      // a menu open in the old DOM has nowhere to be in the new one
      closeMenus();
      for (const name of REGIONS) {
        const here = document.querySelector('[data-live="' + name + '"]');
        const theirs = next.querySelector('[data-live="' + name + '"]');
        if (here && theirs) here.replaceWith(document.importNode(theirs, true));
      }
      document.body.dataset.build = stamp(next);
      applyAll();
      window.scrollTo(0, y);
      window.__atomatonSwaps = ++swaps;
      const dot = document.getElementById("live-dot");
      if (dot) {
        dot.classList.add("swap");
        setTimeout(() => dot.classList.remove("swap"), 900);
      }
    }

    document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
    tick();
  })();
})();
`;
