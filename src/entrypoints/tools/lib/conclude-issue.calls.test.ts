/**
 * How many GitHub calls `request_close_issue`'s work costs, per representative case.
 * The fake `gh` logs every invocation; a GraphQL one is `api graphql`, the rest count
 * as REST (`gh issue …` and `gh workflow run` included). The freeze check ahead of
 * waking the parent is two REST reads and one GraphQL per node up the parent's chain.
 */
import { describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { linkHistoryRule, makeConfigDir, runWithFakeGh, type FakeGhRule } from "../../machinery/testing/harness.ts";

const MODULE = join(import.meta.dir, "conclude-issue.ts");

const agentLaunch = {
  createdAt: "2026-01-02T00:00:00Z",
  body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->",
  author: { __typename: "Bot", login: "github-actions" },
};
const launchComments = JSON.stringify([{ id: 1, body: agentLaunch.body, user: { type: "Bot" } }]);

/** The one-issue link query (`issue-links.ts`). */
function linksRule(number: number, children: number[] = []): FakeGhRule {
  return {
    match: ["graphql", "subIssues", `number=${number}`],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: children.map((n) => ({ number: n })) },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  };
}

/** Parent #2 with the closing #5 and, optionally, a sibling #6 that is still open. */
function world(options: { authorIsBot: boolean; openSibling?: boolean; siblingStateNow?: string }): FakeGhRule[] {
  const sibling = options.openSibling === true;
  const children = sibling ? [5, 6] : [5];
  const child = (n: number, state: string) =>
    linkHistoryRule(n, 2, { state, comments: [agentLaunch], labels: ["atomaton/sub-issue"] });
  // The link history is asked for in batches (`n5: …\n n6: …`), so one rule answers a batch.
  const history = (rules: FakeGhRule[]): string =>
    JSON.stringify({
      data: { repository: Object.assign({}, ...rules.map((r) => JSON.parse(r.stdout!).data.repository)) },
    });
  const all = [linkHistoryRule(2, null), child(5, "CLOSED"), ...(sibling ? [child(6, "OPEN")] : [])];
  const batches: FakeGhRule[] = [];
  if (sibling) {
    batches.push({
      match: ["graphql", "n5: issueOrPullRequest(number: 5)", "n6: issueOrPullRequest(number: 6)"],
      stdout: history([all[1]!, all[2]!]),
    });
  }
  return [
    { match: ["graphql", "s6: issue(number: 6)"], stdout: JSON.stringify({ data: { repository: { s6: { state: options.siblingStateNow ?? "OPEN" } } } }) },
    ...batches,
    ...all,
    linksRule(2, children),
    linksRule(5),
    linksRule(6),
    { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: options.authorIsBot, login: "someone" } }) },
    { match: ["matching-refs"], stdout: "[]" },
    { match: ["api", "issues/5/comments"], stdout: launchComments },
    { match: ["api", "issues/6/comments"], stdout: launchComments },
    { match: ["api", "issues/2/comments", "POST"], stdout: "77" },
    {
      match: ["api", "issues/2/comments"],
      stdout: JSON.stringify([
        { id: 2, body: "<!-- atomaton:dispatch=atomaton -->", created_at: "2026-01-01T00:00:00Z", user: { type: "Bot" } },
        // The aggregation marker this call posts, as the read-back finds it.
        { id: 77, body: "<!-- atomaton:dispatch=atomaton -->", created_at: "2026-01-03T00:00:00Z", user: { type: "Bot" } },
      ]),
    },
    { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
    { match: ["issue", "close"], stdout: "" },
    { match: ["api", "issues/comments/77"], stdout: "" },
    {
      match: ["api", "repos/owner/repo/issues/5"],
      stdout: JSON.stringify({ state: options.authorIsBot ? "closed" : "open", state_reason: "completed", body: "", user: { login: "someone", type: "User" } }),
    },
    { match: ["api", "repos/owner/repo/issues/2"], stdout: JSON.stringify({ state: "open", body: "", labels: [], user: { type: "Bot" } }) },
    { match: ["workflow", "run"], stdout: "" },
    { match: ["run", "list"], stdout: "[]" },
  ];
}

function conclude(rules: FakeGhRule[]): { rest: number; graphql: number; result: unknown } {
  const config = makeConfigDir({});
  mkdirSync(join(config, ".github/atomaton/agent-definitions"), { recursive: true });
  writeFileSync(join(config, ".github/atomaton/agent-definitions/atomaton.md"), "---\nname: atomaton\n---\n");
  const shim = join(config, "shim.ts");
  writeFileSync(
    shim,
    `import { concludeIssue } from ${JSON.stringify(MODULE)};
console.log(JSON.stringify(await concludeIssue(5, "done")));
`,
  );
  try {
    const r = runWithFakeGh(shim, [], { cwd: config, rules, env: { GITHUB_REPOSITORY: "owner/repo", NUMBER: "5" } });
    const graphql = r.ghCalls.filter((call) => call.includes("graphql")).length;
    return {
      rest: r.ghCalls.length - graphql,
      graphql,
      result: JSON.parse(r.stdout.trim().split("\n").pop() || JSON.stringify(r.stderr)),
    };
  } finally {
    rmSync(config, { recursive: true, force: true });
  }
}

describe("request_close_issue's GitHub calls", () => {
  test("the parent's last sub-issue: closed, reported and the parent dispatched", () => {
    expect(conclude(world({ authorIsBot: true }))).toMatchObject({
      rest: 19,
      graphql: 15,
      result: { outcome: "closed", aggregation: { kind: "dispatched" } },
    });
  }, 60_000);

  test("a sibling still open: waiting for a lagging close asks only for its state", () => {
    expect(conclude(world({ authorIsBot: true, openSibling: true }))).toMatchObject({
      rest: 12,
      graphql: 10,
      result: { outcome: "closed", aggregation: { kind: "waiting", remaining: 1 } },
    });
  }, 60_000);

  test("a sibling that reads closed during the wait is counted again in full", () => {
    expect(conclude(world({ authorIsBot: true, openSibling: true, siblingStateNow: "CLOSED" }))).toMatchObject({
      rest: 18,
      graphql: 19,
    });
  }, 60_000);

  test("an issue a person opened: they are asked to close it", () => {
    expect(conclude(world({ authorIsBot: false }))).toMatchObject({
      rest: 6,
      graphql: 4,
      result: { outcome: "close-requested" },
    });
  }, 60_000);
});
