// usage: bun m2397.ts  — #2397 の呼び出し回数。現状の各スクリプトと、同じスレッドに standNode を当てた場合の読みを数える。
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const root = "/home/runner/work/atomaton/atomaton/src";
const H = await import(`${root}/entrypoints/machinery/testing/harness.ts`);
const ago = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const bot = (id: number, body: string) => ({ id, body, created_at: ago(10), user: { type: "Bot", login: "github-actions[bot]" } });
const person = (id: number, body: string) => ({ id, body, created_at: ago(20), user: { type: "User", login: "octocat" } });
const ask = person(1, "/engineer");
const claim = bot(2, "<!-- atomaton:took=1 run=7 -->");
const done = bot(3, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=limit answers=1 run=7 -->\nstopped");
const dir = mkdtempSync("/tmp/m2397-");
const shim = join(dir, "stand.ts");
writeFileSync(shim, `import { restand } from "${root}/adapters/github/node-snapshot.ts";
console.log(JSON.stringify(restand("owner/repo", 9, { liveRun: () => undefined })));`);
const rules = (t: object[]) => [
  H.nodeThreadRule(9, t),
  { match: ["issues/9/comments", "--paginate"], stdout: JSON.stringify(t) },
  { match: ["repos/owner/repo/issues/9/comments", "POST"], stdout: "99" },
  { match: ["collaborators/octocat/permission"], stdout: "write" },
  { match: ["actions/runs?created="], stdout: '{"workflow_runs":[]}' },
  H.linkHistoryRule(9, null),
  { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "Issue", parent: null, subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] } } } } }) },
  { match: ["repos/owner/repo/issues/9"], stdout: '{"state":"open","labels":[]}' },
  { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/9#issuecomment-99" },
  { match: ["run", "list"], stdout: "[]" },
];
const cases: [string, object[], string, string[]][] = [
  ["cancelled-run", [ask, claim], "report-cancelled-run.ts", ["--number", "9", "--agent", "engineer", "--ask", "1", "--run-id", "7"]],
  ["pre-claim-failure", [ask], "report-pre-claim-failure.ts", ["--number", "9", "--agent", "engineer", "--ask", "1", "--run-id", "7", "--notify", "octocat"]],
  ["limit-notice", [ask, claim, done], "notify-limit-reached.ts", ["--number", "9", "--agent", "engineer", "--ended-because", "iterations", "--notify", "octocat", "--ask", "1", "--run-id", "7"]],
];
const show = (calls: string[][]) => calls.map((c) => "    " + c.join(" ").replace(/\s+/g, " ").slice(0, 110)).join("\n");
for (const [name, t, script, args] of cases) {
  const env = { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: join(dir, "out"), GITHUB_RUN_ID: "7" };
  const now = H.runWithFakeGh(H.scriptPath(script), args, { env, rules: rules(t) });
  console.log(`## ${name}: now exit=${now.status} calls=${now.ghCalls.length}\n${show(now.ghCalls)}`);
  if (now.status !== 0) console.log(now.stderr.slice(-800));
  const stand = H.runWithFakeGh(shim, [], { env, rules: rules(t) });
  console.log(`   standNode exit=${stand.status} calls=${stand.ghCalls.length} ${stand.stdout.trim()}\n${show(stand.ghCalls)}`);
}
