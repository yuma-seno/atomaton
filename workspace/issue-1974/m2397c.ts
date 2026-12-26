// #2397: lib/validation-failure.ts の呼び出し回数。`bun m2397c.ts <src dir> [-v]`。
const root = process.argv[2];
const H = await import(`${root}/entrypoints/machinery/testing/harness.ts`);
const ago = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const bot = (id: number, body: string) => ({ id, body, created_at: ago(10), user: { type: "Bot", login: "github-actions[bot]" } });
const ask = { id: 3, body: "/reviewer", created_at: ago(5), user: { type: "User", login: "octocat" } };
const claim = bot(1, "<!-- atomaton:took=1 run=9 -->");
const parked = bot(2, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting answers=1 run=9 -->\nOpened the pull request.");
const cases: [string, object[], string, boolean][] = [
  ["claim なし・依頼なし", [], "completed", false],
  ["engineer が waiting で終えた", [claim, parked], "completed", false],
  ["人の /reviewer（run なし）", [claim, parked, ask], "completed", false],
  ["claim の run が実行中", [claim], "in_progress", false],
  ["PR が閉じている", [claim, parked], "completed", true],
];
for (const [name, thread, status, closed] of cases) {
  const rules = [
    H.nodeThreadRule(7, thread, { pullRequest: { head: "abc", base: "main" }, closed }),
    { match: ["pr", "view", "7"], stdout: JSON.stringify({ headRefOid: "abc" }) },
    { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(thread) },
    { match: ["repos/o/r/issues/7/labels"], stdout: "[]" },
    { match: ["repos/o/r/issues/7"], notMatch: ["comments", "/labels"], stdout: JSON.stringify({ state: closed ? "closed" : "open", body: "", labels: [], user: { login: "o", type: "User" } }) },
    { match: ["collaborators/octocat/permission"], stdout: "write" },
    { match: ["actions/runs/9"], stdout: JSON.stringify({ status, conclusion: status === "completed" ? "success" : null, created_at: ago(12) }) },
    { match: ["actions/runs?created="], stdout: '{"workflow_runs":[]}' },
    { match: ["run", "list"], stdout: status === "completed" ? "[]" : JSON.stringify([{ databaseId: 9, displayTitle: "engineer on #7", status, conclusion: "", createdAt: ago(12) }]) },
    { match: ["issue", "comment"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" },
  ];
  const r = H.runWithFakeGh(H.scriptPath("report-validation-failure.ts"), ["--repo", "o/r", "--number", "7"], { rules });
  const body = r.ghCalls.find((c: string[]) => c[0] === "issue" && c[1] === "comment")?.join(" ") ?? "";
  if (r.status !== 0) console.log(r.stdout.slice(-500), r.stderr.slice(-500));
  console.log(`${name}: exit=${r.status} calls=${r.ghCalls.length} handsBack=${body.includes("ended=done")}`);
  if (process.argv[3] === "-v") for (const c of r.ghCalls) console.log("    " + c.join(" ").replace(/\s+/g, " ").slice(0, 100));
}
