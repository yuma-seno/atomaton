import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = process.argv[2]!;
const h = await import(`${root}/src/entrypoints/machinery/testing/harness.ts`);
process.chdir(root);

const bot = (id: number, body: string) => ({ id, body, user: { type: "Bot" } });
const ask = bot(1, "<!-- atomaton:dispatch=engineer -->");
const claim = (run: number) => bot(2, `<!-- atomaton:took=1 run=${run} -->`);
type State = "idle" | "live" | "finished" | "asked";
const threadOf = (s: State, run = 7) => (s === "idle" ? [] : s === "asked" ? [ask] : [ask, claim(run)]);

interface Node { n: number; state?: State; closed?: boolean; pr?: boolean; run?: number }
function nodeRules(nodes: Node[]) {
  return nodes.flatMap((node) => [
    { match: ["api", `issues/${node.n}/comments`], stdout: JSON.stringify(threadOf(node.state ?? "idle", node.run)) },
    { match: ["api", `repos/owner/repo/issues/${node.n}`], notMatch: ["comments", "PATCH", "labels"],
      stdout: JSON.stringify({ state: node.closed ? "closed" : "open", body: "", labels: [], user: { login: "someone", type: "User" }, ...(node.pr ? { pull_request: { merged_at: null } } : {}) }) },
  ]);
}
const runRules = (nodes: Node[]) => {
  const state = nodes.find((n) => n.state === "live") ? "in_progress" : "completed";
  const node = nodes.find((n) => n.state === "live");
  const listed = node ? [{ databaseId: 7, displayTitle: `engineer on #${node.n}`, status: "in_progress", conclusion: "", createdAt: new Date().toISOString(), url: "u" }] : [];
  return [
    { match: ["actions/runs?created"], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }) },
    { match: ["actions/runs/7/jobs"], stdout: JSON.stringify({ total_count: 1, jobs: [{}] }) },
    { match: ["actions/runs/"], stdout: JSON.stringify({ status: state }) },
    { match: ["run", "list", "atomaton-runner.yml"], stdout: JSON.stringify(listed) },
    { match: ["run", "list"], stdout: "[]" },
  ];
};
const subIssues = (children: Node[]) => ({
  match: ["api", "graphql"],
  stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: {
    __typename: "Issue", parent: null,
    subIssues: { nodes: children.map((c) => ({ number: c.n, title: `#${c.n}`, state: c.closed ? "CLOSED" : "OPEN", labels: { nodes: [] } })) },
    closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] },
  } } } }),
});
const WRITES = [
  { match: ["matching-refs"], stdout: "[]" }, { match: ["DELETE"] }, { match: ["PATCH"], stdout: "{}" },
  { match: ["workflow", "run"] }, { match: ["issue", "comment"] }, { match: ["issue", "close"] }, { match: ["pr", "close"] },
  { match: ["issue", "edit"] }, { match: ["label"] }, { match: ["api", "labels"] },
];

function call(label: string, script: string, args: string[], rules: object[], options: object = {}) {
  const r = h.runWithFakeGh(h.scriptPath(script), args, {
    cwd: h.makeConfigDir({}), env: { GITHUB_REPOSITORY: "owner/repo", ATOMATON_GH_CALLS_FILE: "", GITHUB_ACTOR: "octocat" }, ...options,
    rules: [...h.COMMENT_READBACK_RULES, ...rules, ...WRITES],
  });
  const line = r.stderr.split("\n").find((l: string) => l.startsWith("[gh-calls]")) ?? "(none)";
  console.log(`${label} | exit=${r.status} | raw=${r.ghCalls.length} | ${line.replace("[gh-calls] ", "")}`);
  if (r.status !== 0) console.log(r.stderr.slice(-600));
  if (process.env.SHOW && label.includes(process.env.SHOW)) console.log(r.ghCalls.map((c: string[]) => "    " + c.map((a) => a.slice(0, 50).replace(/\n/g, " ")).join(" ")).join("\n"));
}

/** A tree: root #803, sub-issues, and pull requests named by their parent tag. */
function tree(nodes: Node[]) {
  const [top, ...rest] = nodes;
  const subs = rest.filter((n) => !n.pr);
  const prs = rest.filter((n) => n.pr).map((n) => ({ number: n.n, state: n.closed ? "MERGED" : "OPEN", labels: [], body: "<!-- atomaton:parent-issue=803 -->" }));
  return [
    ...nodeRules(nodes), ...runRules(nodes),
    h.linkHistoryRule(top!.n, null), ...subs.map((s) => h.linkHistoryRule(s.n, top!.n, s.closed ? { state: "CLOSED" } : {})),
    { match: ["pr", "list", "parent-issue=803"], stdout: JSON.stringify(prs) },
    { match: ["pr", "list"], stdout: "[]" },
    subIssues(subs),
  ];
}

const trees: [string, Node[]][] = [
  ["1 idle node", [{ n: 803 }]],
  ["1 running node", [{ n: 803, state: "live" }]],
  ["root + 1 idle sub-issue", [{ n: 803 }, { n: 807 }]],
  ["root + 1 running sub-issue", [{ n: 803 }, { n: 807, state: "live" }]],
  ["root + 3 idle sub-issues", [{ n: 803 }, { n: 807 }, { n: 808 }, { n: 809 }]],
  ["root + 3 running sub-issues", [{ n: 803 }, { n: 807, state: "live" }, { n: 808, state: "live" }, { n: 809, state: "live" }]],
  ["root + closed sub-issue with finished claim", [{ n: 803 }, { n: 807, state: "finished", closed: true }]],
  ["root + open PR", [{ n: 803 }, { n: 817, pr: true }]],
  ["root + merged PR", [{ n: 803 }, { n: 817, pr: true, closed: true }]],
];
for (const [name, nodes] of trees) {
  call(`!stop: ${name}`, "request-stop.ts", ["--number", "803", "--commenter", "octocat", "--comment-id", "9001"], tree(nodes));
  call(`!close_with_remove_branch: ${name}`, "close-with-remove-branch.ts", ["--number", "803", "--commenter", "octocat", "--type", "issue"], tree(nodes));
  call(`stop-on-close: ${name}`, "stop-on-close.ts", ["--number", "803", "--closer", "octocat", "--closer-type", "User"],
    tree(nodes.map((n, i) => (i === 0 ? { ...n, closed: true } : n))));
}

for (const state of ["idle", "asked", "finished", "live"] as State[]) {
  for (const merged of ["true", "false"]) {
    call(`stop-on-pr-close: ${state}, merged=${merged}`, "stop-on-pr-close.ts", ["--number", "455", "--merged", merged ],
      [...nodeRules([{ n: 455, state, closed: true, pr: true }]), ...runRules([{ n: 455, state }])]);
  }
}

function store(issues: number[]) {
  const dir = mkdtempSync(join(tmpdir(), "mstore-"));
  const git = (...a: string[]) => execFileSync("git", a, { cwd: dir, stdio: "pipe" });
  git("init", "--quiet", "--initial-branch=atomaton-data");
  git("config", "user.email", "t@example.com"); git("config", "user.name", "T");
  for (const n of issues) { mkdirSync(join(dir, `workspace/issue-${n}`), { recursive: true }); writeFileSync(join(dir, `workspace/issue-${n}/notes.md`), "x"); }
  git("add", "--all"); git("commit", "--quiet", "-m", "seed"); git("remote", "add", "origin", dir); git("fetch", "--quiet", "origin", "atomaton-data");
  return dir;
}
const prunes: [string, Node[]][] = [
  ["K=1 idle", [{ n: 1 }]],
  ["K=1 finished claim", [{ n: 1, state: "finished" }]],
  ["K=1 running", [{ n: 1, state: "live" }]],
  ["K=3 idle", [{ n: 1 }, { n: 2 }, { n: 3 }]],
  ["K=3 finished claims", [{ n: 1, state: "finished" }, { n: 2, state: "finished" }, { n: 3, state: "finished" }]],
  ["K=3 finished claims of 3 runs", [1, 2, 3].map((n) => ({ n, state: "finished" as State, run: 10 + n }))],
  ["K=30 idle", Array.from({ length: 30 }, (_, i) => ({ n: i + 1 }))],
];
for (const [name, nodes] of prunes) {
  const closed = nodes.map((n) => ({ ...n, closed: true }));
  const states = Object.fromEntries(closed.map((n) => [`n${n.n}`, { __typename: "Issue", state: "CLOSED" }]));
  call(`prune: ${name}`, "prune-atomaton-data.ts", ["--repo", "owner/repo", "--dry-run"],
    [...nodeRules(closed), ...runRules(closed), { match: ["api", "graphql"], stdout: JSON.stringify({ data: { repository: states } }) }],
    { cwd: store(nodes.map((n) => n.n)), env: { ATOMATON_MACHINERY_ROOT: root, GITHUB_REPOSITORY: "owner/repo", ATOMATON_GH_CALLS_FILE: "", GITHUB_ACTOR: "octocat" } });
}

for (const [name, nodes] of trees.slice(0, 5)) {
  call(`resume-subtree: ${name}`, "resume-subtree.ts", ["--number", "803", "--ask", "99", "--asked-at", new Date().toISOString()], tree(nodes));
}
