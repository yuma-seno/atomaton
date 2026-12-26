import * as fs from "node:fs";
const R = "/home/runner/work/atomaton/atomaton/src";
const dir = "/tmp/m2398";
const at = "2026-12-26T10:00:00Z";
const c = (id: number, body: string, type = "Bot") => ({ id, body, created_at: at, user: { login: type === "Bot" ? "github-actions[bot]" : "alice", type } });
const set = (thread: any[]) => {
  fs.writeFileSync(dir + "/rest.json", JSON.stringify(thread));
  fs.writeFileSync(dir + "/gql.json", JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "Issue", issueState: "OPEN", body: "", author: null,
    comments: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: thread.map((t) => ({ fullDatabaseId: String(t.id), body: t.body, createdAt: t.created_at, author: { __typename: t.user.type, login: t.user.login } })) } } } } }));
};
fs.writeFileSync(dir + "/gh", `#!/bin/sh
echo "$*" | head -c 90 | tr '\\n' ' ' >> ${dir}/log; echo >> ${dir}/log
case "$*" in
  *graphql*) cat ${dir}/gql.json;;
  *comments*) cat ${dir}/rest.json;;
  *permission*) echo write;;
  *actions/runs/*) echo '{"status":"completed","conclusion":"failure"}';;
  *"--jq .state"*|*issues/1*) echo '{"state":"open"}';;
  *) echo '[]';;
esac
`, { mode: 0o755 });

const calls = (f: () => unknown) => { fs.writeFileSync(dir + "/log", ""); const result = f(); return { result, calls: fs.readFileSync(dir + "/log", "utf8").trim().split("\n") }; };
const { openClaimOn } = await import(R + "/adapters/github/thread.ts");
const { restand } = await import(R + "/adapters/github/node-snapshot.ts");
const { launchRefusal } = await import(R + "/entrypoints/tools/lib/launch-readiness.ts");

// sibling-check: a child with an open claim
set([c(1, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:took=1 run=77 -->")]);
console.log("old openClaimOn", calls(() => openClaimOn("o/r", 1)));
console.log("new restand", calls(() => restand("o/r", 1)));

// launch refusal: waiting -> patrol done (names the ending, not the claim) -> person's command -> claim
set([
  c(1, "<!-- atomaton:dispatch=atomaton -->\n<!-- atomaton:took=1 run=10 -->"),
  c(2, "<!-- atomaton:ended=waiting answers=1 run=10 to=subtree -->"),
  c(3, "<!-- atomaton:ended=done answers=2 run=0 -->"),
  c(4, "/atomaton", "User"),
  c(5, "<!-- atomaton:took=4 run=11 -->"),
]);
console.log("launchRefusal", calls(() => launchRefusal("o/r", 1)));
