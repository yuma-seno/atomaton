import { describe, expect, test } from "bun:test";
import {
  standNode,
  type NodeComment,
  type NodeSnapshot,
  type PullRequestFacts,
  type RunRecord,
  type Standing,
} from "./node-standing.ts";

const NOW = Date.parse("2026-01-02T00:00:00Z");
/** Minutes before `NOW`: inside the dispatch grace when under an hour. */
const ago = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString();

const c = (id: number, fields: Partial<NodeComment> = {}): NodeComment => ({ id, isHuman: false, at: ago(30), ...fields });
const command = (id: number, agent: string, fields: Partial<NodeComment> = {}) =>
  c(id, { isHuman: true, command: agent, ...fields });
const said = (id: number) => c(id, { isHuman: true });
const claim = (id: number, ask: number) => c(id, { tookAsk: ask });
const ending = (id: number, verb: string, answers = 0, fields: Partial<NodeComment> = {}) =>
  c(id, { agent: "engineer", ended: { verb, answers }, ...fields });
const waiting = (id: number, fields: Partial<NodeComment> = {}) =>
  ending(id, "waiting", 0, { ended: { verb: "waiting", answers: 0 }, ...fields });
const run = (fields: Partial<RunRecord> = {}): RunRecord => ({
  id: 9,
  workflow: "agent",
  agent: "engineer",
  live: true,
  running: true,
  createdAt: ago(10),
  ...fields,
});
const pr = (fields: Partial<PullRequestFacts> = {}): PullRequestFacts => ({
  headSha: "abc1234",
  base: "main",
  conflicting: false,
  checks: [{ name: "atomaton-check", standing: "passing" }],
  ...fields,
});

const node = (fields: Partial<NodeSnapshot> = {}): NodeSnapshot => ({
  open: true,
  comments: [],
  children: [],
  runs: [],
  ...fields,
});
const stand = (fields: Partial<NodeSnapshot>) => standNode({ read: true, node: node(fields) }, NOW);

const person = { holder: "person" } as const;
const settled = (s: Partial<Extract<Standing, { kind: "settled" }>>) => ({
  kind: "settled" as const,
  turn: person,
  waitingOn: [],
  pending: [],
  due: { kind: "nothing" as const },
  ...s,
});

const cases: [string, Partial<NodeSnapshot>, Standing][] = [
  ["nothing on the thread", {}, settled({})],
  [
    "a live run holds the node",
    { comments: [command(1, "engineer"), claim(2, 1)], runs: [run()] },
    settled({ turn: { holder: "agent", agent: "engineer", run: 9 } }),
  ],
  [
    "a request no run has started yet",
    { comments: [command(1, "engineer")] },
    settled({ turn: { holder: "machine", agent: "engineer", ask: 1 } }),
  ],
  [
    "a launched child has only its dispatch marker",
    { comments: [c(1, { dispatches: true, dispatchedAgent: "engineer" })] },
    settled({ turn: { holder: "machine", agent: "engineer", ask: 1 } }),
  ],
  [
    "a claim whose run is gone",
    { comments: [command(1, "engineer"), claim(2, 1)] },
    settled({}),
  ],
  [
    "open children hold the node, however old they are",
    { comments: [waiting(1)], children: [{ number: 5, open: true }] },
    settled({ turn: { holder: "machine" }, waitingOn: [{ on: "children", open: [5] }] }),
  ],
  [
    "every child closed",
    { comments: [waiting(1, { at: ago(100) })], children: [{ number: 5, open: false, closedAt: ago(5) }] },
    settled({ turn: { holder: "machine", agent: "engineer" }, due: { kind: "resume", agent: "engineer" } }),
  ],
  // #1946, #1959, #1872/#1910, #2067, #2227: `ended=waiting` with no child absorbs nothing.
  ["waiting with no child and no checks", { comments: [waiting(1)] }, settled({})],
  [
    "a person's reply after a childless wait is not held",
    { comments: [waiting(1), said(2)] },
    settled({}),
  ],
  [
    "a person's /reviewer after a childless wait is a request",
    { comments: [waiting(1), command(2, "reviewer")], pullRequest: pr() },
    settled({ turn: { holder: "machine", agent: "reviewer", ask: 2 } }),
  ],
  [
    "waiting with no child while checks run",
    { comments: [waiting(1)], pullRequest: pr({ checks: [{ name: "atomaton-check", standing: "pending" }] }) },
    settled({
      turn: { holder: "machine" },
      waitingOn: [{ on: "checks", sha: "abc1234", pending: ["atomaton-check"] }],
    }),
  ],
  [
    "a held launch waits for its commit's checks",
    { comments: [waiting(1)], heldLaunch: { sha: "abc1234" } },
    settled({ turn: { holder: "machine" }, waitingOn: [{ on: "checks", sha: "abc1234", pending: [] }] }),
  ],
  // int-agent-platform #35/#45
  [
    "a conflicting pull request waits on its base, not on children",
    { comments: [waiting(1)], pullRequest: pr({ conflicting: true }) },
    settled({ waitingOn: [{ on: "base", base: "main", why: "conflict" }] }),
  ],
  ["the base wait ends with the conflict", { comments: [waiting(1)], pullRequest: pr() }, settled({})],
  [
    "a queued pull request waits on its base",
    { comments: [waiting(1)], pullRequest: pr(), queued: true },
    settled({ turn: { holder: "machine" }, waitingOn: [{ on: "base", base: "main", why: "queued" }] }),
  ],
  [
    "a person's command during a run is pending",
    { comments: [command(1, "engineer"), claim(2, 1), command(3, "reviewer")], runs: [run()] },
    settled({
      turn: { holder: "agent", agent: "engineer", run: 9 },
      pending: [{ comment: 3, agent: "reviewer" }],
    }),
  ],
  [
    "a plain write while asked and not started is pending",
    { comments: [command(1, "engineer"), said(2)] },
    settled({ turn: { holder: "machine", agent: "engineer", ask: 1 }, pending: [{ comment: 2 }] }),
  ],
  [
    "a pending command is handed on once the run is over",
    { comments: [command(1, "engineer"), claim(2, 1), command(3, "reviewer"), ending(4, "done", 1)] },
    settled({
      turn: { holder: "machine", agent: "reviewer", ask: 3 },
      pending: [{ comment: 3, agent: "reviewer" }],
      due: { kind: "deliver", request: { comment: 3, agent: "reviewer" } },
    }),
  ],
  [
    "a command marked pending during a body-started run is handed on after it fails before claiming",
    {
      comments: [command(1, "reviewer"), c(2, { pendingComment: 1 })],
      runs: [run({ live: false, unsuccessful: true, createdAt: ago(35) })],
    },
    settled({
      turn: { holder: "machine", agent: "reviewer", ask: 1 },
      pending: [{ comment: 1, agent: "reviewer" }],
      due: { kind: "deliver", request: { comment: 1, agent: "reviewer" } },
    }),
  ],
  [
    "a pending tag posted after the comment was already claimed does not re-queue it",
    { comments: [command(1, "reviewer"), claim(2, 1), c(3, { pendingComment: 1 }), ending(4, "done", 1)] },
    settled({}),
  ],
  [
    "a pending tag posted after the comment was already dispatched does not re-queue it",
    {
      comments: [
        command(1, "reviewer"),
        c(2, { dispatches: true, dispatchedAgent: "reviewer", dispatchedFor: 1 }),
        c(3, { pendingComment: 1 }),
      ],
    },
    settled({ turn: { holder: "machine", agent: "reviewer", ask: 1 } }),
  ],
  [
    "a claim takes what was pending",
    { comments: [command(1, "engineer"), said(2), claim(3, 1), ending(4, "done", 1)] },
    settled({}),
  ],
  [
    "an ask no run came for is dispatched again",
    { comments: [command(1, "engineer", { at: ago(120) })] },
    settled({
      turn: { holder: "machine", agent: "engineer", ask: 1 },
      due: { kind: "redispatch", ask: 1 },
    }),
  ],
  // atomaton #1956
  [
    "a claimed request is never dispatched again",
    { comments: [command(1, "engineer", { at: ago(120) }), claim(2, 1)] },
    settled({}),
  ],
  [
    "an ask a run already ran for is not dispatched again",
    { comments: [command(1, "engineer", { at: ago(120) })], runs: [run({ live: false, createdAt: ago(100) })] },
    settled({}),
  ],
  [
    "a claim appended to the dispatch marker itself takes the ask",
    { comments: [c(1, { dispatches: true, dispatchedAgent: "engineer", tookAsk: 1, tookRun: 9, at: ago(120) })] },
    settled({}),
  ],
  [
    "a comment's run that claimed is the agent's run",
    {
      comments: [command(1, "engineer"), c(2, { tookAsk: 1, tookRun: 9 })],
      runs: [run({ workflow: "router", agent: undefined })],
    },
    settled({ turn: { holder: "agent", run: 9 } }),
  ],
  [
    "a comment's run cancelled before its claim is not dispatched again",
    {
      comments: [command(1, "engineer", { at: ago(120) })],
      runs: [run({ workflow: "router", id: undefined, live: false, unsuccessful: true, createdAt: ago(100) })],
    },
    settled({}),
  ],
  [
    "a comment's run that only routed does not stand for the ask",
    {
      comments: [command(1, "engineer", { at: ago(120) })],
      runs: [run({ workflow: "router", id: undefined, live: false, createdAt: ago(100) })],
    },
    settled({ turn: { holder: "machine", agent: "engineer", ask: 1 }, due: { kind: "redispatch", ask: 1 } }),
  ],
  // #2096, #2061
  [
    "closed after a dispatch marker",
    { open: false, comments: [c(1, { dispatches: true, dispatchedAgent: "atomaton" })] },
    settled({}),
  ],
  ["closed after a person's /engineer", { open: false, comments: [command(1, "engineer")] }, settled({})],
  [
    "closed with a live run",
    { open: false, runs: [run()] },
    settled({ turn: { holder: "agent", agent: "engineer", run: 9 } }),
  ],
];

describe("standNode", () => {
  test.each(cases)("%s", (_name, snapshot, expected) => {
    expect(stand(snapshot)).toEqual(expected);
  });

  test("an unread snapshot stands as unreadable", () => {
    expect(standNode({ read: false, why: "HTTP 502" }, NOW)).toEqual({ kind: "unreadable", why: "HTTP 502" });
  });

  const launched = waiting(1, { launched: true });
  const nothing = { kind: "launched-nothing", comment: 1 } as const;

  test("children recorded as launched that are nowhere is a contradiction", () => {
    expect(stand({ comments: [launched] })).toEqual({
      kind: "contradiction",
      findings: [nothing],
      notified: false,
      due: { kind: "notify", finding: nothing },
    });
  });

  test("a child closed after the launch is no contradiction", () => {
    const children = [{ number: 5, open: false, closedAt: ago(1) }];
    expect(stand({ comments: [launched], children }).kind).toBe("settled");
  });

  test("two running runs on one node is a contradiction, and a queued one is not", () => {
    expect(stand({ runs: [run(), run({ id: 10 })] })).toMatchObject({
      kind: "contradiction",
      findings: [{ kind: "two-runs", runs: [9, 10] }],
    });
    expect(stand({ runs: [run(), run({ id: 10, running: false })] }).kind).toBe("settled");
  });

  test("a contradiction already told to a person asks for nothing more", () => {
    expect(stand({ comments: [launched, c(2, { escalated: true, at: ago(1) })] })).toMatchObject({
      notified: true,
      due: { kind: "nothing" },
    });
  });
});
