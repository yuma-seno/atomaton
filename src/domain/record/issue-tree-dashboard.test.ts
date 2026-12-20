import { readFileSync } from "node:fs";
import { describe, expect, test } from "bun:test";
import {
  ageOf,
  agentCell,
  buildForest,
  ciChip,
  classifyPr,
  classifyState,
  renderDashboard,
  strongestState,
  type IssueData,
  type Person,
  type PrData,
} from "./issue-tree-dashboard.ts";

const NOW = Date.parse("2026-12-13T12:00:00Z");
const META = { logoSvg: readFileSync("assets/logo.svg", "utf8"), repo: "owner/repo", generatedAtUtc: "12:00", runNumber: "42" };

function person(login: string, avatarUrl?: string): Person {
  return avatarUrl === undefined ? { login } : { login, avatarUrl };
}

function pr(overrides: Partial<PrData> & { number: number }): PrData {
  return {
    title: `Pull ${overrides.number}`,
    state: "OPEN",
    draft: false,
    checks: "PENDING",
    labels: [],
    updatedAt: "2026-12-13T00:00:00Z",
    commenters: [],
    ...overrides,
  };
}

function issue(overrides: Partial<IssueData> & { number: number }): IssueData {
  return {
    title: `Issue ${overrides.number}`,
    labels: [],
    updatedAt: "2026-12-13T00:00:00Z",
    state: "OPEN",
    prs: [],
    commenters: [],
    ...overrides,
  };
}

describe("classifyState", () => {
  test("the four words the design fixes, in priority order", () => {
    expect(classifyState({ state: "CLOSED", labels: ["atomaton/in-progress"] })).toBe("done");
    expect(classifyState({ state: "OPEN", labels: ["atomaton/waiting-for-person"] })).toBe("needs");
    expect(classifyState({ state: "OPEN", labels: ["atomaton/in-progress"] })).toBe("running");
    expect(classifyState({ state: "OPEN", labels: [] })).toBe("open");
  });

  // A closed issue is done however it is labelled: the run that closed it did the
  // waiting-for-person label's job already, and "needs you" on a closed issue would
  // send the reader to a thread nobody can move.
  test("closed wins over waiting-for-person", () => {
    expect(classifyState({ state: "CLOSED", labels: ["atomaton/waiting-for-person"] })).toBe("done");
  });
});

describe("classifyPr", () => {
  test("merged and closed are both done", () => {
    expect(classifyPr({ state: "MERGED", labels: [] })).toBe("done");
    expect(classifyPr({ state: "CLOSED", labels: [] })).toBe("done");
  });

  test("the same two turn labels shape a pull request's state", () => {
    expect(classifyPr({ state: "OPEN", labels: ["atomaton/waiting-for-person"] })).toBe("needs");
    expect(classifyPr({ state: "OPEN", labels: ["atomaton/in-progress"] })).toBe("running");
    expect(classifyPr({ state: "OPEN", labels: [] })).toBe("open");
  });
});

describe("strongestState", () => {
  test("needs you > running > open > done", () => {
    expect(strongestState(["done", "open", "running", "needs"])).toBe("needs");
    expect(strongestState(["open", "done"])).toBe("open");
    expect(strongestState([])).toBe("done");
  });
});

describe("ageOf", () => {
  test("minutes under an hour, hours under a day, days after that", () => {
    expect(ageOf("2026-12-13T11:45:00Z", NOW)).toBe("15m");
    expect(ageOf("2026-12-13T00:00:00Z", NOW)).toBe("12h");
    expect(ageOf("2026-12-11T12:00:00Z", NOW)).toBe("2d");
  });
});

describe("buildForest", () => {
  test("a sub-issue sits under its parent", () => {
    const forest = buildForest([
      issue({ number: 1 }),
      issue({ number: 2, parentNumber: 1 }),
    ]);
    expect(forest.length).toBe(1);
    expect(forest[0]?.children.map((c) => c.issue.number)).toEqual([2]);
  });

  // A child whose parent is missing from the data — a closed parent we stopped
  // fetching, a parent in another repository — must stand as a root rather than
  // vanish from the page: the issue is still open and still somebody's to do.
  test("a child of a parent the walk did not fetch becomes a root", () => {
    const forest = buildForest([issue({ number: 7, parentNumber: 999 })]);
    expect(forest.map((n) => n.issue.number)).toEqual([7]);
  });

  test("roots sort by the strongest state under them, newest first within a state", () => {
    const forest = buildForest([
      issue({ number: 1, updatedAt: "2026-12-10T00:00:00Z" }),
      issue({ number: 2, updatedAt: "2026-12-12T00:00:00Z" }),
      issue({ number: 3, labels: ["atomaton/in-progress"] }),
      issue({ number: 4, state: "CLOSED" }),
    ]);
    expect(forest.map((n) => n.issue.number)).toEqual([3, 2, 1, 4]);
  });

  // A root's own label says open, but its subtree holds a waiting-for-person
  // child: the root must take the child's state, and so take its place ahead of
  // every merely-open root. Sorting before dominance was computed is the bug this
  // covers.
  test("a root stands where the strongest state under it says", () => {
    const forest = buildForest([
      issue({ number: 1, updatedAt: "2026-12-12T00:00:00Z" }),
      issue({ number: 2, labels: ["atomaton/waiting-for-person"], parentNumber: 1 }),
      issue({ number: 3, updatedAt: "2026-12-11T00:00:00Z" }),
      issue({ number: 4, updatedAt: "2026-12-10T00:00:00Z" }),
    ]);
    expect(forest.map((n) => n.issue.number)).toEqual([1, 3, 4]);
    expect(forest[0]?.dominant).toBe("needs");
  });
});

describe("agentCell", () => {
  // The owner's instruction on #1399: the label decides whether a run is on the row.
  // A red check is somebody's to look at, not a claim that an agent is working.
  test("a run is live from the label, never from the checks", () => {
    expect(agentCell("engineer", ["atomaton/in-progress"])).toContain('class="agent live"');
    expect(agentCell("engineer", [])).toContain('class="agent"');
    expect(agentCell("engineer", [])).toContain("no run is on it. Last run: engineer");
  });

  test("a node nobody has run on says so rather than guessing", () => {
    expect(agentCell(undefined, ["atomaton/in-progress"])).toContain('class="agent none"');
  });

  test("a name from the thread is escaped", () => {
    expect(agentCell('engineer"><script>', [])).not.toContain("<script>");
  });
});

describe("ciChip", () => {
  test("the pull request's own state word, from the record and the checks", () => {
    expect(ciChip(pr({ number: 1, state: "MERGED" }))).toContain(">merged<");
    expect(ciChip(pr({ number: 2, state: "CLOSED" }))).toContain(">closed<");
    expect(ciChip(pr({ number: 3, draft: true }))).toContain(">draft<");
    expect(ciChip(pr({ number: 4, checks: "FAILURE" }))).toContain(">CI failing<");
    expect(ciChip(pr({ number: 5, checks: "SUCCESS" }))).toContain(">CI green<");
    expect(ciChip(pr({ number: 6, checks: "PENDING" }))).toContain(">CI running<");
  });
});

describe("renderDashboard", () => {
  test("every state word appears once a tree carries it", () => {
    const html = renderDashboard(
      [
        issue({ number: 1, labels: ["atomaton/waiting-for-person"], parentNumber: 10, updatedAt: "2026-12-13T11:00:00Z" }),
        issue({ number: 10, labels: ["atomaton/in-progress"] }),
        issue({ number: 5, state: "CLOSED" }),
      ],
      META,
      NOW,
    );
    for (const word of ["needs you", "running", "open", "done"]) {
      expect(html).toContain(word);
    }
  });

  test("titles are escaped, so a title with markup stays text", () => {
    const html = renderDashboard([issue({ number: 1, title: '<script>alert("x")</script>' })], META, NOW);
    expect(html).not.toContain("<script>alert");
    expect(html).toContain("&lt;script&gt;");
  });

  test("the meter counts direct children as done/total", () => {
    const html = renderDashboard(
      [
        issue({ number: 1 }),
        issue({ number: 2, parentNumber: 1 }),
        issue({ number: 3, parentNumber: 1, state: "CLOSED" }),
      ],
      META,
      NOW,
    );
    expect(html).toContain("1/2");
  });

  test("a row stands for the strongest state under it", () => {
    const html = renderDashboard(
      [
        issue({ number: 1, labels: [] }),
        issue({ number: 2, parentNumber: 1, labels: ["atomaton/waiting-for-person"] }),
      ],
      META,
      NOW,
    );
    // #1's summary row: needs you, because its child is, even though it is only open.
    expect(html).toContain('<span class="state needs"><span class="pip" style="background:var(--need)"></span>needs you</span>');
  });

  test("the header carries the counts, the run and the New issue button", () => {
    const html = renderDashboard([issue({ number: 1 }), issue({ number: 2, prs: [pr({ number: 9 })] })], META, NOW);
    expect(html).toContain("2 trees · 2 issues · 1 pull requests");
    expect(html).toContain('href="https://github.com/owner/repo/actions/runs/42">run #42</a>');
    expect(html).toContain('class="btn-new" href="https://github.com/owner/repo/issues/new"');
    expect(html).toContain('href="https://github.com/owner/repo/issues/new"');
  });

  test("numbers and titles are links, an issue and a pull request to their own pages", () => {
    const html = renderDashboard([issue({ number: 7, title: "the issue", prs: [pr({ number: 8, title: "the pull" })] })], META, NOW);
    expect(html).toContain('<a class="num" href="https://github.com/owner/repo/issues/7">#7</a>');
    expect(html).toContain('<a class="ttl" href="https://github.com/owner/repo/issues/7">the issue</a>');
    expect(html).toContain('<a class="num" href="https://github.com/owner/repo/pull/8">#8</a>');
    expect(html).toContain('<a class="ttl" href="https://github.com/owner/repo/pull/8" title="the pull">the pull</a>');
  });

  test("a pull request is a row of its own under its issue, told apart by the PR label", () => {
    const html = renderDashboard([issue({ number: 7, prs: [pr({ number: 8, title: "the pull" })] })], META, NOW);
    expect(html).toContain('<details class="prfold" open>');
    expect(html).toContain("Pull requests · <b>1</b>");
    expect(html).toContain('class="row prrow"');
    // The label is a link whose title is the pull request's own title.
    expect(html).toContain('<a class="plabel" href="https://github.com/owner/repo/pull/8" title="the pull">PR</a>');
  });

  test("the agent and the pull request's state word are in the same cell", () => {
    const html = renderDashboard(
      [issue({ number: 7, prs: [pr({ number: 8, checks: "FAILURE", labels: ["atomaton/in-progress"], agent: "reviewer" })] })],
      META,
      NOW,
    );
    // One cell, agent first and its state word after: the design puts them together.
    const row = html.slice(html.indexOf('<div class="row prrow"'));
    const cell = /<span class="on">([\s\S]*?)<\/span>\n<span class="prog">/.exec(row)?.[1] ?? "";
    expect(cell).toContain('class="agent live"');
    expect(cell).toContain("reviewer");
    expect(cell.indexOf("reviewer")).toBeLessThan(cell.indexOf("CI failing"));
    expect(html).toContain('<span class="ci ci-fail"><span class="mark">✗</span>CI failing</span>');
  });

  test("an issue's row carries its own agent", () => {
    const html = renderDashboard([issue({ number: 7, agent: "engineer", labels: ["atomaton/in-progress"] })], META, NOW);
    expect(html).toContain('title="engineer is on it now"');
    expect(html).toContain("engineer</span>");
  });

  test("GitHub's own avatar is drawn, and a letter when the API carried none", () => {
    const html = renderDashboard(
      [issue({
        number: 7,
        author: person("yuma-seno", "https://avatars.githubusercontent.com/u/1?v=4"),
        commenters: [person("engineer")],
      })],
      META,
      NOW,
    );
    expect(html).toContain('<img src="https://avatars.githubusercontent.com/u/1?v=4" alt="" loading="lazy">');
    expect(html).toContain('title="comment by @engineer">E</a>');
  });

  test("the page searches, filters and sorts itself, and says how", () => {
    const html = renderDashboard([issue({ number: 1 })], META, NOW);
    expect(html).toContain('<input type="search" placeholder="Search title, #number, author or agent"');
    // Show: five chips, and Needs you is the one the page opens on.
    for (const view of ["needs", "running", "open", "done", "all"]) {
      expect(html).toContain(`data-show="${view}"`);
    }
    expect(html).not.toContain('data-show="active"');
    expect(html).toMatch(/class="mitem on" href="#" data-show="needs"/);
    // People is gone, from the markup, the script and the stylesheet.
    expect(html).not.toMatch(/people|data-mode|data-login|data-commenters/i);
    for (const sort of ["needs", "newest", "oldest", "title"]) {
      expect(html).toContain(`data-sort="${sort}"`);
    }
  });

  test("a folded issue says what is under it", () => {
    const html = renderDashboard(
      [
        issue({ number: 1, prs: [pr({ number: 9 })] }),
        issue({ number: 2, parentNumber: 1 }),
        issue({ number: 3, parentNumber: 1 }),
      ],
      META,
      NOW,
    );
    expect(html).toContain('<span class="foldsum">2 children · 1 PR</span>');
    // a bare issue has nothing to say
    expect(html.match(/class="foldsum"/g)?.length).toBe(1);
  });

  test("the rows carry what the filters read", () => {
    const html = renderDashboard(
      [issue({
        number: 7,
        author: person("yuma-seno"),
        agent: "engineer",
        updatedAt: "2026-12-13T10:00:00Z",
        prs: [pr({ number: 8, author: person("engineer"), checks: "SUCCESS" })],
      })],
      META,
      NOW,
    );
    expect(html).toContain('data-kind="issue" data-num="7" data-state="open"');
    expect(html).toContain(`data-updated="${Date.parse("2026-12-13T10:00:00Z")}"`);
    expect(html).toContain('data-author="yuma-seno"');
    expect(html).toContain('data-agent="engineer"');
    expect(html).toContain('data-kind="pr" data-num="8"');
  });

  // The behaviour itself runs in the browser; what a test can hold is the rules it is
  // written by, since the script is a string.
  test("the script opens what leads to a match, and lets a hand-made fold win", () => {
    const html = renderDashboard([issue({ number: 1 })], META, NOW);
    expect(html).toContain('el.dataset.want = below ? "1" : "0"');
    expect(html).toContain('details.dataset.want === "1"');
    expect(html).toContain("hasOwnProperty.call(state.folds, key)");
    // a search matches author and agent as well as the title
    expect(html).toContain("row.dataset.author, row.dataset.agent");
  });

  test("the theme, the two fold buttons and the refresh are in the page", () => {
    const html = renderDashboard([issue({ number: 1 })], META, NOW);
    for (const id of ["theme", "theme-icon", "expandall", "collapseall", "live-dot"]) {
      expect(html).toContain(`id="${id}"`);
    }
    // The refresh: this URL, every ten seconds, compared by the build stamp.
    expect(html).toContain("POLL = 10000");
    expect(html).toContain('fetch(location.href, { cache: "no-cache" })');
    expect(html).toContain('document.body.dataset.build = stamp(next)');
    expect(html).toContain('data-build="42-');
    // What it remembers between visits.
    for (const key of ["atomaton-theme", "atomaton-dash.show", "atomaton-dash.sort",
      "atomaton-dash.search", "atomaton-dash.folds"]) {
      expect(html).toContain(key);
    }
  });

  // A done issue is on the page, because Done is a view of it rather than a fold: the
  // client hides it until somebody asks for it.
  test("a closed issue renders like any other, and the client hides it", () => {
    const html = renderDashboard(
      [issue({ number: 1, state: "CLOSED", updatedAt: "2026-12-13T10:00:00Z", title: "the closed one" })],
      META,
      NOW,
    );
    expect(html).toContain("the closed one");
    expect(html).toContain('class="row root done" data-kind="issue" data-num="1" data-state="done"');
  });

  // One file: the script is inline and the CSS is in a <style>. Only the avatars leave
  // the page, and they are images GitHub serves.
  test("the page is one file with no external script or stylesheet", () => {
    const html = renderDashboard([issue({ number: 1 }), issue({ number: 2, parentNumber: 1 })], META, NOW);
    expect(html).not.toMatch(/<script[^>]*src=/);
    expect(html).not.toContain("@import");
    expect(html).not.toContain("url(http");
    expect(html).toContain('<script>');
  });

  // The tab's icon is the approved `a` mark, carried in the page rather than fetched,
  // and it inks itself from the browser's colour scheme — the scheme `auto` shows.
  test("the head carries the a mark as the icon, inking itself for either theme", () => {
    const html = renderDashboard([issue({ number: 1 })], META, NOW);
    const head = html.slice(0, html.indexOf("</head>"));
    const href = head.match(/<link rel="icon" href="data:image\/svg\+xml;base64,([^"]+)">/)?.[1] ?? "";
    expect(href).not.toBe("");
    const svg = Buffer.from(href, "base64").toString("utf8");
    // The v5 mark, not v3's: the glyph fills more of the canvas and sits left of its
    // centre, which is what stops the `a` reading as shifted right.
    expect(svg).toContain('stroke-width="17"');
    expect(svg).toContain('<circle cx="47.25" cy="48" r="27.5"/>');
    expect(svg).toContain('<path d="M74.75 12 V84"');
    expect(svg).toContain("@media (prefers-color-scheme: dark)");
    // Both inks: the light theme's near-black and the dark theme's near-white.
    expect(svg).toContain("#15191F");
    expect(svg).toContain("#F7F7F5");
  });

  // A close between two runs regenerates the page with no run behind it. The header
  // says when it was generated and nothing about a run: a workflow's own run number put
  // there is the number a reader takes for the run of the issue.
  test("no run is named on the page when no run wrote it", () => {
    const html = renderDashboard([], { logoSvg: META.logoSvg, repo: META.repo, generatedAtUtc: META.generatedAtUtc }, NOW);
    expect(html).toContain("Updated 12:00 UTC");
    expect(html).not.toContain("run #");
    expect(html).not.toContain("/actions/runs/");
  });

  test("--stdout's page names the repository and the generation time", () => {
    const html = renderDashboard([], META, NOW);
    expect(html).toContain("owner / repo");
    expect(html).toContain("Updated 12:00 UTC");
    expect(html).toContain("No issues yet.");
  });
});
