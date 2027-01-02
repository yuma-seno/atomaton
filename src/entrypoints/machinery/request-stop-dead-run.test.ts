/**
 * A `!stop` that reaches a node whose run died with its claim open. Nothing is there to hear
 * the stop, so it has to be left on the thread, or the patrol starts the work again.
 */
import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import {
  COMMENT_READBACK_RULES,
  commentWrites,
  linkHistoryRule,
  makeConfigDir,
  nodeThreadRule,
  runWithFakeGh,
  scriptPath,
  type FakeGhRule,
} from "./testing/harness.ts";

const REPO = "owner/repo";

const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

const bot = (id: number, body: string, hours = 2) => ({
  id,
  body,
  created_at: hoursAgo(hours),
  user: { login: "github-actions[bot]", type: "Bot" },
});

/** A dispatch and the claim of the run `id` that answered it. */
const claimed = (id: number, run: number) => [
  bot(id, "<!-- atomaton:dispatch=engineer -->"),
  bot(id + 1, `<!-- atomaton:took=${id} run=${run} -->`),
];

const parked = (id: number, run: number) => [
  ...claimed(id, run),
  bot(id + 2, `<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting answers=${id} run=${run} -->\nWaiting on the children.`),
];

type Thread = ReturnType<typeof bot>[];

/** Run 7 failed without ending its turn; run 8 is working. */
const RUN_RULES: FakeGhRule[] = [
  { match: ["actions/runs/7"], stdout: JSON.stringify({ status: "completed", conclusion: "failure" }) },
  { match: ["actions/runs/8"], stdout: JSON.stringify({ status: "in_progress" }) },
  { match: ["actions/runs?created"], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }) },
  { match: ["run", "list"], stdout: "[]" },
];

const nodeRead = (number: number): FakeGhRule => ({
  match: ["api", `issues/${number}`],
  notMatch: ["labels"],
  stdout: JSON.stringify({ state: "open", login: "alice", type: "User", labels: [] }),
});

const links = (parent: number, children: number[]): FakeGhRule => ({
  match: ["api", "graphql", `number=${parent}`],
  stdout: JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: {
          __typename: "Issue",
          parent: null,
          subIssues: { nodes: children.map((number) => ({ number, title: `#${number}`, state: "OPEN", labels: { nodes: [] } })) },
          closedByPullRequestsReferences: { nodes: [] },
          timelineItems: { nodes: [] },
        },
      },
    },
  }),
});

/** 900 is the parent of 901. */
function treeRules(threads: Record<number, Thread>): FakeGhRule[] {
  const history = [linkHistoryRule(900, null), linkHistoryRule(901, 900)];
  return [
    ...RUN_RULES,
    ...COMMENT_READBACK_RULES,
    { match: ["collaborators/alice/permission"], stdout: "write" },
    nodeThreadRule(900, threads[900]!),
    nodeThreadRule(901, threads[901]!),
    ...history,
    ...[900, 901].flatMap((n) => [
      { match: ["api", `issues/${n}/comments`], stdout: JSON.stringify(threads[n]) },
      links(n, n === 900 ? [901] : []),
      nodeRead(n),
    ]),
    { match: ["pr", "list"], stdout: "[]" },
    { match: ["--method", "DELETE"] },
    { match: ["issue", "comment"] },
    { match: ["issue", "close"] },
    { match: ["api", "labels"] },
    { match: ["label"] },
    { match: ["workflow", "run"] },
  ];
}

function run(script: string, args: string[], rules: FakeGhRule[]) {
  const configDir = makeConfigDir({ patrol: { mode: "on" } });
  try {
    return runWithFakeGh(scriptPath(script), args, { cwd: configDir, env: { GITHUB_REPOSITORY: REPO }, rules });
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

const stop = (threads: Record<number, Thread>) =>
  run("request-stop.ts", ["--number", "900", "--commenter", "alice"], treeRules(threads));

/** `threads` with what `calls` posted appended. */
function after(threads: Record<number, Thread>, calls: string[][]): Record<number, Thread> {
  const next: Record<number, Thread> = { 900: [...threads[900]!], 901: [...threads[901]!] };
  commentWrites(calls).forEach((write, index) => next[Number(write.number)]!.push(bot(5000 + index, write.body, 0)));
  return next;
}

/** Whether a patrol pass over `number` alone starts anything. */
function patrolStarts(number: number, thread: Thread): boolean {
  const r = run("patrol-turns.ts", ["--repo", REPO], [
    ...RUN_RULES,
    { match: ["collaborators/alice/permission"], stdout: "write" },
    nodeThreadRule(number, thread),
    { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number }]) },
    { match: ["api", `issues/${number}/comments`, "POST"], stdout: "9001" },
    // The marker the dispatch reads back.
    { match: ["api", `issues/${number}/comments`], stdout: JSON.stringify([...thread, bot(9001, "a notice", 0)]) },
    { match: ["api", "graphql"], stdout: links(number, []).stdout },
    nodeRead(number),
    { match: ["issue", "comment"] },
    { match: ["api", "labels"] },
    { match: ["label"] },
    { match: ["workflow", "run"] },
  ]);
  expect(r.status, r.stderr).toBe(0);
  return r.ghCalls.some((call) => call[0] === "workflow");
}

const stopsOn = (number: number, calls: string[][]) =>
  commentWrites(calls).filter((write) => Number(write.number) === number && write.body.includes("atomaton:stop=requested"));

describe("a !stop on a parent waiting for a child whose run died", () => {
  const threads = { 900: parked(100, 6), 901: claimed(200, 7) };

  test("the patrol would restart the child without the stop", () => {
    expect(patrolStarts(901, threads[901])).toBe(true);
  });

  test("leaves the stop on the child, and the patrol does not restart it", () => {
    const r = stop(threads);
    expect(r.status, r.stderr).toBe(0);
    // `stopAndClose` (#2441) writes `atomaton:stop=requested` on every reached node.
    expect(stopsOn(901, r.ghCalls).length).toBeGreaterThanOrEqual(1);
    expect(patrolStarts(901, after(threads, r.ghCalls)[901]!)).toBe(false);
  });

  test("a !resume on the parent wakes only the parent and does not dispatch the stopped child", () => {
    const stopped = after(threads, stop(threads).ghCalls);
    const r = run("resume-subtree.ts", ["--number", "900", "--ask", "7002", "--asked-at", new Date().toISOString()], [
      // The marker the dispatch posts, and the listing it is read back from.
      { match: ["api", "issues/901/comments", "POST"], stdout: "9001" },
      { match: ["api", "issues/901/comments"], stdout: JSON.stringify([...stopped[901]!, bot(9001, "a notice", 0)]) },
      ...treeRules(stopped),
    ]);
    expect(r.status, r.stderr).toBe(0);
    expect(r.ghCalls.some((call) => call[0] === "workflow" && call.join(" ").includes("901"))).toBe(false);
  });
});

describe("a !stop by the requester on a parent whose own run died while the child's is working", () => {
  const threads = { 900: claimed(100, 7), 901: claimed(200, 8) };

  test("leaves the stop on the parent, and the patrol does not restart it", () => {
    const r = stop(threads);
    expect(r.status, r.stderr).toBe(0);
    expect(stopsOn(900, r.ghCalls).length).toBeGreaterThanOrEqual(1);
    expect(stopsOn(901, r.ghCalls).length).toBeGreaterThanOrEqual(1);
    expect(patrolStarts(900, after(threads, r.ghCalls)[900]!)).toBe(false);
  });
});
