// #2397: 子を待って止まっている親 issue を読む呼び出し。threadStandingOn({nodeClosed:false})（notify-pr-rejected の読み）と standNode。
import { mkdtempSync, writeFileSync } from "node:fs";
const root = "/home/runner/work/atomaton/atomaton/src";
const H = await import(`${root}/entrypoints/machinery/testing/harness.ts`);
const ago = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const bot = (id: number, body: string) => ({ id, body, created_at: ago(10), user: { type: "Bot", login: "github-actions[bot]" } });
const thread = [
  { id: 1, body: "/atomaton", created_at: ago(20), user: { type: "User", login: "octocat" } },
  bot(2, "<!-- atomaton:took=1 run=7 -->"),
  bot(3, "<!-- atomaton:agent=atomaton -->\n<!-- atomaton:ended=waiting answers=1 run=7 -->\nAtomaton: Launched sub-agent(s): #10"),
];
const dir = mkdtempSync("/tmp/m2397b-");
const now = `${dir}/now.ts`, stand = `${dir}/stand.ts`;
writeFileSync(now, `import { threadStandingOn } from "${root}/entrypoints/machinery/lib/thread-standing.ts";
const s = threadStandingOn({ repo: "owner/repo", number: 9, nodeClosed: false });
console.log(JSON.stringify(s.readable ? { holder: s.holder, openClaim: s.openClaim, request: s.request } : s));`);
writeFileSync(stand, `import { restand } from "${root}/adapters/github/node-snapshot.ts";
console.log(JSON.stringify(restand("owner/repo", 9)));`);
const rules = [
  H.nodeThreadRule(9, thread),
  { match: ["issues/9/comments", "--paginate"], stdout: JSON.stringify(thread) },
  { match: ["collaborators/octocat/permission"], stdout: "write" },
  { match: ["actions/runs/7"], stdout: JSON.stringify({ status: "completed", conclusion: "success", created_at: ago(15) }) },
  H.linkHistoryRule(9, null),
  { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "Issue", parent: null, subIssues: { nodes: [{ number: 10, title: "c", state: "OPEN", labels: { nodes: [] } }] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] } } } } }) },
];
for (const [name, s] of [["now", now], ["standNode", stand]]) {
  const r = H.runWithFakeGh(s, [], { env: { GITHUB_REPOSITORY: "owner/repo" }, rules });
  console.log(`${name}: exit=${r.status} calls=${r.ghCalls.length} ${r.stdout.trim()}`);
  for (const c of r.ghCalls) console.log("    " + c.join(" ").replace(/\s+/g, " ").slice(0, 120));
  if (r.status !== 0) console.log(r.stderr.slice(-600));
}
