// A page built the way the generator builds it, from sample data shaped like the
// approved design's (#1399 v6): so the layout can be looked at and driven without a
// GitHub credential, which this sandbox has none of.
import { renderDashboard, type IssueData, type Person, type PrData } from "/home/runner/work/atomaton/atomaton/src/domain/record/issue-tree-dashboard.ts";

const person = (login: string): Person => ({ login, avatarUrl: `https://github.com/${login}.png?size=48` });
const NOW = Date.parse("2026-12-14T16:38:00Z");
const minute = 60_000;
const ago = (m: number): string => new Date(NOW - m * minute).toISOString();

function issue(overrides: Partial<IssueData> & { number: number }): IssueData {
  return {
    title: `Issue ${overrides.number}`,
    labels: [],
    updatedAt: ago(30),
    state: "OPEN",
    commenters: [],
    prs: [],
    ...overrides,
  };
}

function pr(overrides: Partial<PrData> & { number: number }): PrData {
  return {
    title: `Pull ${overrides.number}`,
    state: "OPEN",
    draft: false,
    checks: "PENDING",
    labels: [],
    updatedAt: ago(10),
    commenters: [],
    ...overrides,
  };
}

const yuma = person("yuma-seno");
const bot = person("github-actions");
const eng = person("engineer");
const rev = person("reviewer");
const des = person("designer");

const issues: IssueData[] = [
  issue({
    number: 1394,
    title: "Discussion on an issue or a pull request is hard to follow",
    labels: ["atomaton/waiting-for-person"],
    updatedAt: ago(30),
    author: yuma,
    commenters: [bot, des],
    agent: "atomaton",
  }),
  issue({
    number: 1395,
    parentNumber: 1394,
    title: "Model a PR thread as its own record",
    labels: ["atomaton/in-progress"],
    updatedAt: ago(60),
    author: yuma,
    commenters: [des],
    agent: "engineer",
    prs: [pr({ number: 1402, title: "Render a thread as its own record", labels: ["atomaton/in-progress"], agent: "reviewer", author: eng, commenters: [bot], updatedAt: ago(12) })],
  }),
  issue({
    number: 1396,
    parentNumber: 1394,
    title: "Nothing reads a thread yet",
    updatedAt: ago(120),
    author: yuma,
    prs: [
      pr({ number: 1405, title: "Read a thread lazily", checks: "FAILURE", labels: ["atomaton/in-progress"], agent: "engineer", author: eng, commenters: [bot], updatedAt: ago(40) }),
      pr({ number: 1406, title: "Attach the thread to the row", state: "MERGED", checks: "SUCCESS", agent: "engineer", author: eng, updatedAt: ago(120) }),
    ],
  }),
  issue({
    number: 1399,
    title: "Make atomaton-dashboard rich enough to develop from",
    labels: ["atomaton/in-progress"],
    updatedAt: ago(12),
    author: yuma,
    commenters: [bot, des],
    agent: "designer",
  }),
  issue({
    number: 1400,
    parentNumber: 1399,
    title: "Filter and sort the issue list inside the page",
    labels: ["atomaton/in-progress"],
    updatedAt: ago(8),
    author: eng,
    commenters: [rev],
    agent: "reviewer",
    prs: [pr({ number: 1404, title: "Filter and sort rows in the page", checks: "SUCCESS", labels: ["atomaton/in-progress"], agent: "reviewer", author: eng, commenters: [rev], updatedAt: ago(5) })],
  }),
  issue({
    number: 1401,
    parentNumber: 1399,
    title: "Filter by who opened an issue or joined it",
    updatedAt: ago(20),
    author: yuma,
    prs: [pr({ number: 1407, title: "Show the people who joined a thread", checks: "FAILURE", author: eng, updatedAt: ago(6) })],
  }),
  issue({
    number: 1392,
    title: "A stray temp file must not reach the tree",
    labels: ["atomaton/in-progress"],
    updatedAt: ago(180),
    author: yuma,
    commenters: [bot],
    agent: "engineer",
    prs: [pr({ number: 1397, title: "Ignore temp files in the tree", state: "MERGED", checks: "SUCCESS", agent: "reviewer", author: eng, commenters: [yuma], updatedAt: ago(180) })],
  }),
  issue({
    number: 1388,
    title: "Split tools/mcp/github.ts by tool family",
    updatedAt: ago(3 * 24 * 60),
    author: yuma,
  }),
  issue({
    number: 1389,
    parentNumber: 1388,
    title: "Pull the issue readers out",
    updatedAt: ago(3 * 24 * 60),
    author: eng,
    commenters: [yuma],
    agent: "engineer",
    prs: [pr({ number: 1390, title: "Pull the issue readers out", draft: true, agent: "engineer", author: eng, updatedAt: ago(2 * 24 * 60) })],
  }),
  issue({
    number: 1391,
    parentNumber: 1389,
    title: "Keep the tool names unchanged",
    updatedAt: ago(3 * 24 * 60),
    author: eng,
  }),
  issue({
    number: 1393,
    parentNumber: 1388,
    title: "Split the remaining servers",
    updatedAt: ago(2 * 24 * 60),
    author: des,
  }),
  issue({
    number: 1380,
    title: "Old work that is finished",
    state: "CLOSED",
    updatedAt: ago(5 * 24 * 60),
    author: yuma,
    agent: "engineer",
  }),
  issue({
    number: 1381,
    title: "Another finished issue, closed a while ago",
    state: "CLOSED",
    updatedAt: ago(6 * 24 * 60),
    author: eng,
  }),
];

const meta = { repo: "yuma-seno/atomaton", generatedAtUtc: "16:38", runNumber: "325" };
await Bun.write("/tmp/atomaton-workspace/verify/a.html", renderDashboard(issues, meta, NOW));

// A second build, one minute later and with a new issue: what the poll finds.
const later = [...issues, issue({ number: 1410, title: "A build that landed while the page was open", updatedAt: ago(0), author: yuma, labels: ["atomaton/waiting-for-person"] })];
await Bun.write("/tmp/atomaton-workspace/verify/b.html", renderDashboard(later, { ...meta, generatedAtUtc: "16:39" }, NOW + minute));
console.log("wrote a.html and b.html", issues.length, later.length);
