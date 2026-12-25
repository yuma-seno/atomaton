import { describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { importable, removeTemp, runWithFakeGh, type FakeGhRule } from "../../entrypoints/machinery/testing/harness.ts";

const BOT = { login: "github-actions[bot]", type: "Bot" };
const comment = (id: number, body: string) => ({ id, body, user: BOT, created_at: "2026-01-01T00:00:00Z" });

/** `restand` on #7 in a subprocess, with what it asked GitHub. */
function restandWith(rules: FakeGhRule[]) {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-node-"));
  const shim = join(dir, "shim.ts");
  writeFileSync(
    shim,
    `import { restand } from "${importable(join(import.meta.dir, "node-snapshot.ts"))}";
console.log(JSON.stringify(restand("owner/repo", 7)));\n`,
  );
  try {
    const run = runWithFakeGh(shim, [], { rules });
    expect(run.status).toBe(0);
    return { standing: JSON.parse(run.stdout), calls: run.ghCalls.map((argv) => argv.join(" ")) };
  } finally {
    removeTemp(dir);
  }
}

const state = (fields: object): FakeGhRule => ({
  match: ["repos/owner/repo/issues/7"],
  notMatch: ["comments"],
  stdout: JSON.stringify(fields),
});
const thread = (...comments: object[]): FakeGhRule => ({
  match: ["issues/7/comments"],
  stdout: JSON.stringify(comments),
});
const runList = (workflow: string, runs: object[]): FakeGhRule => ({
  match: ["run", "list", workflow],
  stdout: JSON.stringify(runs),
});
const listings = (calls: string[]) => calls.filter((call) => call.startsWith("run list"));

describe("readNodeSnapshot through restand", () => {
  test("a pull request waiting on its checks and its base, in a fixed number of reads", () => {
    const { standing, calls } = restandWith([
      state({ state: "open", pull_request: {} }),
      thread(comment(1, "<!-- atomaton:dispatch=reviewer -->")),
      { match: ["pr", "view"], stdout: JSON.stringify({ headRefOid: "abc", baseRefName: "main", mergeStateStatus: "DIRTY" }) },
      { match: ["rules/branches/main"], stdout: "[]" },
      {
        match: ["commits/abc/check-runs"],
        stdout: JSON.stringify({ check_runs: [{ name: "atomaton-check", status: "in_progress", conclusion: null }] }),
      },
    ]);
    expect(standing.turn).toEqual({ holder: "machine", agent: "reviewer", ask: 1 });
    expect(standing.waitingOn).toEqual([
      { on: "checks", sha: "abc", pending: ["atomaton-check"] },
      { on: "base", base: "main", why: "conflict" },
    ]);
    expect(listings(calls)).toHaveLength(4);
    expect(calls).toHaveLength(9);
  });

  test("a running agent run holds an issue", () => {
    const { standing, calls } = restandWith([
      state({ state: "open" }),
      thread(),
      runList("atomaton-runner.yml", [
        { databaseId: 5, displayTitle: "engineer on #7", status: "in_progress", createdAt: "2026-01-01T00:00:00Z" },
      ]),
    ]);
    expect(standing.turn).toEqual({ holder: "agent", agent: "engineer", run: 5 });
    // The node, 4 listings, the thread, then the links and their one history batch.
    expect(calls).toHaveLength(8);
  });

  test("a comment's run is the agent's once its claim names it", () => {
    const { standing } = restandWith([
      state({ state: "open" }),
      thread(comment(1, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:took=1 run=5 -->")),
      runList("atomaton-manual-comment.yml", [
        { databaseId: 5, displayTitle: "#7 [manual-comment]", status: "in_progress", createdAt: "2026-01-01T00:00:00Z" },
      ]),
    ]);
    expect(standing.turn).toEqual({ holder: "agent", run: 5 });
  });

  test("a pull request closed unmerged before the wait does not wake it", () => {
    const abandoned = {
      number: 6,
      title: "#6",
      state: "CLOSED",
      merged: false,
      mergedAt: null,
      closedAt: "2025-01-01T00:00:00Z",
      body: "<!-- atomaton:parent-issue=7 -->",
    };
    const { standing } = restandWith([
      state({ state: "open" }),
      thread(comment(1, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting answers=0 run=3 -->")),
      {
        match: ["graphql", "closedByPullRequestsReferences"],
        stdout: JSON.stringify({
          data: {
            repository: {
              issueOrPullRequest: {
                __typename: "Issue",
                subIssues: { nodes: [] },
                closedByPullRequestsReferences: { nodes: [abandoned] },
                timelineItems: { nodes: [] },
              },
            },
          },
        }),
      },
    ]);
    expect(standing.turn).toEqual({ holder: "person" });
    expect(standing.due).toEqual({ kind: "nothing" });
  });

  test("a closed issue reads nothing under it", () => {
    const { standing, calls } = restandWith([state({ state: "closed", state_reason: "completed" }), thread()]);
    expect(standing.turn).toEqual({ holder: "person" });
    expect(calls).toHaveLength(6);
  });

  test("an unlisted run listing is unreadable, not nobody", () => {
    const { standing } = restandWith([state({ state: "open" }), { match: ["run", "list"], stdout: "<html>" }]);
    expect(standing).toEqual({ kind: "unreadable", why: "the runs could not be listed: the run listing was not JSON" });
  });
});
