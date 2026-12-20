p='issue-tree-dashboard-script.ts'
s=open(p).read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a,s.count(a))
    s=s.replace(a,b)

rep(''' * page's Show / People / Sort / search / fold / theme / refresh behaviour.''',''' * page's Show / Sort / search / fold / theme / refresh behaviour.''')
a=s.index(" * ## What it remembers and where")
b=s.index(" */\nexport const DASHBOARD_SCRIPT")
s=s[:a]+''' * ## What it remembers and where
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
 * That is only the default. A fold key is `n:<issue>` or `p:<pull request>` — the
 * number, not the DOM node, because the board is replaced wholesale whenever a newer
 * build lands. A node the person opened or closed by hand is remembered under its key
 * as open or closed, and wins over the default from then on, whatever the filter says.
'''+s[b:]
rep('''    people: "atomaton-dash.people",
    folded: "atomaton-dash.folded",
  };
  const SHOW_WORD = { active: "Active", needs: "Needs you", running: "Running", open: "Open", done: "Done", all: "All" };''','''    folds: "atomaton-dash.folds",
  };
  const SHOWS = ["needs", "running", "open", "done", "all"];''')
rep('''  const rememberedFolds = read(KEY.folded);
  const state = {
    show: read(KEY.show) || "active",
    sort: read(KEY.sort) || "needs",
    search: read(KEY.search) || "",
    people: json(read(KEY.people), { mode: "author", login: "" }),
    folded: new Set(json(rememberedFolds, [])),
  };''','''  const state = {
    // an unknown value -- one an older page wrote -- is the default
    show: SHOWS.includes(read(KEY.show)) ? read(KEY.show) : "needs",
    sort: read(KEY.sort) || "needs",
    search: read(KEY.search) || "",
    // fold key -> open, only for what the person set by hand
    folds: json(read(KEY.folds), {}),
  };''')
a=s.index("  /* ---------- what a row has to pass ---------- */")
b=s.index("  function applyFilter() {")
s=s[:a]+'''  /* ---------- what a row has to pass ---------- */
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

  /**
   * Walk the tree bottom-up and say whether it holds a match, itself included. Nothing
   * is hidden inside a tree that has one: rows that did not match are drawn as context,
   * and what is open follows the matches (`want`, applied by applyFolds).
   */
  function visitNode(el) {
    const row = el.matches("details.node") ? el.querySelector(":scope > summary.row") : el;
    const self = matches(row, false);
    let below = false;
    const box = el.querySelector(":scope > .children");
    if (box) {
      for (const child of [...box.children]) {
        if (child.matches("details.prfold") ? visitPrGroup(child) : visitNode(child)) below = true;
      }
    }
    if (el.matches("details.node")) el.dataset.want = below ? "1" : "0";
    row.classList.toggle("context", !self);
    if (self) visible.issues += 1;
    return self || below;
  }

  /** A group with a match shows only its matches; one without folds with all of them in its count. */
  function visitPrGroup(el) {
    const rows = [...el.querySelectorAll(":scope > .row.prrow")];
    const hits = rows.filter((row) => matches(row, false));
    for (const row of rows) {
      const ok = hits.includes(row);
      row.hidden = hits.length > 0 && !ok;
      row.classList.toggle("context", !ok);
    }
    el.dataset.want = hits.length > 0 ? "1" : "0";
    const label = el.querySelector(".prsum b");
    if (label) label.textContent = String(hits.length > 0 ? hits.length : rows.length);
    visible.prs += hits.length;
    return hits.length > 0;
  }

'''+s[b:]
rep('''      const shown = visitNode(tree.firstElementChild);
      tree.hidden = !shown;
      if (shown) revealTree(tree);
    }''','''      tree.hidden = !visitNode(tree.firstElementChild);
    }''')
rep('''        if (want === "all" || (want === "active" ? shown !== "done" : shown === want)) count += 1;''','''        if (want === "all" || shown === want) count += 1;''')
rep("The menu's own numbers follow the search and the person, so they say what the","The chips' own numbers follow the search, so they say what the")
a=s.index("  const rememberFolds")
b=s.index("  for (const [id, open] of")
s=s[:a]+'''  const rememberFolds = () => write(KEY.folds, JSON.stringify(state.folds));

  // The filter's default for a node, unless the person has set it by hand. `auto` is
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

'''+s[b:]
rep('''      state.folded.clear();
      if (!open) for (const details of document.querySelectorAll("details.node, details.prfold")) state.folded.add(foldKey(details));
''','''      state.folds = {};
      for (const details of document.querySelectorAll("details.node, details.prfold")) state.folds[foldKey(details)] = open;
''')
a=s.index('    const showValue')
b=s.index('    for (const item of document.querySelectorAll("#sort .mitem"))')
s=s[:a]+s[b:]
a=s.index('    for (const tab of document.querySelectorAll("#people .pm"))')
b=s.index("  function closeMenus")
s=s[:a]+"  }\n\n"+s[b:]
rep("  const savePeople = () => write(KEY.people, JSON.stringify(state.people));\n\n","")
rep('[data-show], [data-sort], [data-mode], [data-login], #clearall','[data-show], [data-sort], #clearall')
rep('''      state.show = "active";
      state.people = { mode: "author", login: "" };
''','''      state.show = "all";
''')
rep("      savePeople();\n    } else {","    } else {")
a=s.index("      if (control.dataset.mode)")
b=s.index("    }\n    closeMenus();\n    applyAll();")
s=s[:a]+s[b:]
rep('''    applySort();
    applyFolds();
    drawControls();
    applyFilter();''','''    applySort();
    drawControls();
    applyFilter();
    applyFolds();''')
a=s.index("  // A phone's first visit")
b=s.index("  applyAll();\n\n  /* ---------- keeping")
s=s[:a]+s[b:]
open(p,'w').write(s)
