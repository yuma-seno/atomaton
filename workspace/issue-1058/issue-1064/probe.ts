/** Before/after evidence for #1064: the real github.ts server, a fake gh with a 130-comment issue. */
import { spawn } from "node:child_process";
import { FAKE_GH_IMPL } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";

const bodies = (from: number, count: number) => Array.from({ length: count }, (_, i) => `comment ${from + i}`);
const page = (from: number, count: number, next: string | null) => JSON.stringify({
  data: { repository: { issueOrPullRequest: { comments: {
    nodes: bodies(from, count).map((body) => ({ body })),
    pageInfo: { hasNextPage: next !== null, endCursor: next },
    totalCount: 130,
  } } } },
});

const rules = [
  { match: ["graphql", "after=CURSOR2"], stdout: page(101, 30, null) },
  { match: ["graphql", "first=100"], stdout: page(1, 100, "CURSOR2") },
  { match: ["graphql", "last=5"], stdout: page(126, 5, null) },
  { match: ["graphql", "comments { totalCount }"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { comments: { totalCount: 130 } } } } }) },
  { match: ["--json", "title,state"], stdout: JSON.stringify({ title: "a 130-comment issue", state: "OPEN" }) },
  { match: ["issue", "view", "--json"], stdout: JSON.stringify({ number: 1, title: "a 130-comment issue", body: "b" }) },
];

const child = spawn("bun", ["run", "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/github.ts"], {
  env: {
    ...hermeticEnv(),
    GITHUB_REPOSITORY: "owner/repo",
    ATOMATON_FAKE_GH: FAKE_GH_IMPL,
    GH_TOKEN: "fake", GITHUB_TOKEN: "fake",
    FAKE_GH_RESPONSES: JSON.stringify(rules),
  },
});
let out = "";
child.stdout.on("data", (d) => (out += d.toString()));
child.stderr.on("data", () => {});
const calls = [
  { name: "get_issue_comments", arguments: { issue_number: 1 } },
  { name: "get_issue_comments", arguments: { issue_number: 1, from: 101, to: 102 } },
  { name: "get_issue", arguments: { issue_number: 1 } },
];
calls.forEach((c, i) => child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: i + 1, method: "tools/call", params: c }) + "\n"));
setTimeout(() => {
  child.kill();
  const lines = out.split("\n").filter((l) => l.trim().startsWith("{")).map((l) => JSON.parse(l));
  for (const line of lines) {
    const text = line.result.content[0].text as string;
    const parsed = JSON.parse(text);
    const brief = {
      showing: parsed.showing,
      total_comments: parsed.issue?.total_comments ?? parsed.total_comments,
      indexes: parsed.comments?.map((c: { index: number }) => c.index),
      comments: parsed.comments?.length,
    };
    process.stdout.write(`${line.id}: ${JSON.stringify(brief)}\n`);
  }
}, 2500);
