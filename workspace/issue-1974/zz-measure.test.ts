import { test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { linkHistoryRule, runWithFakeGh, scriptPath, withNodeThread, type FakeGhRule } from "./testing/harness.ts";

const now = () => new Date().toISOString();
const bot = (id: number, body: string, at = "2024-01-01T00:00:10Z") => ({ id, body, created_at: at, user: { type: "Bot" } });
const cmd = { id: 800, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User", login: "octocat" } };
const claim = bot(801, "<!-- atomaton:took=800 run=42 -->");
const result = (next?: string) =>
  bot(900, `<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=${next ? "handoff" : "done"} answers=800 run=42 -->\n${next ? `<!-- atomaton:next=${next} -->\n` : ""}\nDone.\n`);
const dispatch = (at: string) => bot(850, "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=reviewer -->\nstarting", at);
const waiting = (to: string) => bot(860, `<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting to=${to} answers=800 run=42 -->\nwaiting`);
const child: FakeGhRule = {
  match: ["graphql"],
  stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { subIssues: { pageInfo: { hasNextPage: false }, nodes: [{ number: 100, state: "OPEN" }] } } } } }),
};

function measure(script: string, type: string, comments: unknown[], extra: FakeGhRule[] = [], open = true) {
  const dir = mkdtempSync(join(tmpdir(), "m-"));
  try {
    writeFileSync(join(dir, "atomaton_output.txt"), "Done.");
    writeFileSync(join(dir, "session.json"), JSON.stringify({ messages: [] }));
    const rules: FakeGhRule[] = [
      ...extra,
      { match: ["issues/700/comments", "--paginate"], stdout: JSON.stringify(comments) },
      { match: ["actions/runs?created="], stdout: '{"workflow_runs":[]}' },
      { match: ["actions/runs/42"], stdout: '{"status":"in_progress"}' },
      { match: ["run", "list"], stdout: "[]" },
      { match: ["comments", "POST"], stdout: "42" },
      linkHistoryRule(700, null),
      { match: ["api", "repos/owner/repo/issues/700"], stdout: JSON.stringify({ state: open ? "open" : "closed" }) },
    ];
    const args =
      script === "decide-turn-ending.ts"
        ? ["--number", "700", "--type", type, "--run-id", "42", "--outcome", "success", "--reported", "true"]
        : ["--run-url", "http://example.com/run/1", "--output", join(dir, "atomaton_output.txt"), "--number", "700", "--type", type, "--agent", "engineer", "--notify", "octocat", "--ask", "800", "--run-id", "42"];
    const r = runWithFakeGh(scriptPath(script), args, {
      ...(script === "post-result-comment.ts" ? { cwd: dir } : {}),
      env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: join(dir, "out"), RUNNER_TEMP: dir, ATOMATON_OUTPUT_FILE: join(dir, "atomaton_output.txt") },
      rules: withNodeThread(700, rules),
    });
    const posted = r.ghCalls.some((c) => c.includes("POST"));
    if (r.status !== 0) console.log(r.stderr.slice(0, 600));
    return `${r.status} n=${r.ghCalls.length}${script === "post-result-comment.ts" ? ` posted=${posted}` : ""}`;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("measure", () => {
  const rows: string[] = [];
  for (const type of ["issue", "pr"]) {
    const post: [string, unknown[], FakeGhRule[]?, boolean?][] = [
      ["normal", [cmd, claim]],
      ["ask just written", [cmd, claim, dispatch(now())]],
      ["old unclaimed ask", [cmd, claim, dispatch("2024-01-01T00:00:20Z")]],
      ["waiting to=subtree", [cmd, claim, waiting("subtree")]],
      ["closed node", [cmd, claim], [], false],
      ["person command just written", [cmd, claim, { id: 870, body: "/reviewer", created_at: now(), user: { type: "User", login: "octocat" } }]],
      ["person command old", [cmd, claim, { id: 870, body: "/reviewer", created_at: "2024-01-01T00:00:30Z", user: { type: "User", login: "octocat" } }]],
      ["newer claim by another run", [cmd, claim, bot(880, "<!-- atomaton:took=800 run=99 -->")], [{ match: ["actions/runs/99"], stdout: '{"status":"in_progress"}' }]],
    ];
    const decide: typeof post = [
      ["normal", [cmd, claim, result()]],
      ["hand-off", [cmd, claim, result("reviewer")]],
      ["ask just written", [cmd, claim, result(), dispatch(now())]],
      ["waiting to=subtree", [cmd, claim, waiting("subtree")]],
      ["closed node", [cmd, claim, result()], [], false],
      ["person command just written", [cmd, claim, result(), { id: 970, body: "/reviewer", created_at: now(), user: { type: "User", login: "octocat" } }]],
      ["newer claim by another run", [cmd, claim, result(), bot(980, "<!-- atomaton:took=800 run=99 -->")], [{ match: ["actions/runs/99"], stdout: '{"status":"in_progress"}' }]],
    ];
    for (const [script, list] of [["post-result-comment.ts", post], ["decide-turn-ending.ts", decide]] as const) {
      for (const [name, comments, extra, open] of list) rows.push(`${script} | ${type} | ${name} | ${measure(script, type, comments, extra, open)}`);
    }
    if (type === "issue") {
      rows.push(`post-result-comment.ts | issue | open child | ${measure("post-result-comment.ts", type, [cmd, claim], [child])}`);
      rows.push(`decide-turn-ending.ts | issue | open child | ${measure("decide-turn-ending.ts", type, [cmd, claim, result()], [child])}`);
      rows.push(`post-result-comment.ts | issue | waiting + open child | ${measure("post-result-comment.ts", type, [cmd, claim, waiting("subtree")], [child])}`);
    }
  }
  console.log(rows.join("\n"));
}, 120000);
