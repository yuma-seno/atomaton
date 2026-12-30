import { describe, expect, test } from "bun:test";
import {
  standNode,
  twoRunsOf,
  type ChildNode,
  type Due,
  type NodeComment,
  type NodeSnapshot,
  type RunRecord,
  type Turn,
} from "./node-standing.ts";

const NOW = Date.parse("2026-01-02T00:00:00Z");
/** Minutes before `NOW`. */
const ago = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString();

const c = (id: number, fields: Partial<NodeComment> = {}): NodeComment => ({ id, isHuman: false, at: ago(5), ...fields });
const command = (id: number, agent: string, fields: Partial<NodeComment> = {}) =>
  c(id, { isHuman: true, author: "owner", command: agent, ...fields });
const claim = (id: number, ask: number, run = 9) => c(id, { tookAsk: ask, tookRun: run });
const ending = (id: number, verb: string, answers = 0, run = 0, fields: Partial<NodeComment> = {}) =>
  c(id, { agent: "engineer", ended: { verb, answers }, ...(run === 0 ? {} : { endedRun: run }), ...fields });
/** The record `launch_sub_agent` hands a node to its children with. */
const handedOver = (id: number, fields: Partial<NodeComment> = {}) => ending(id, "launched", 0, 0, { launched: true, ...fields });
/** A pull request's wait for CI before `agent` is started (`create_pr`, a push). */
const hold = (id: number, agent: string, fields: Partial<NodeComment> = {}) =>
  c(id, { next: agent, ended: { verb: "done", answers: 0, to: "agent", checksSha: "abc1234" }, ...fields });
const marker = (id: number, agent: string, fields: Partial<NodeComment> = {}) =>
  c(id, { dispatches: true, dispatchedAgent: agent, ...fields });
const agentRun = (fields: Partial<RunRecord> = {}): RunRecord => ({
  id: 9,
  workflow: "agent",
  live: true,
  running: true,
  createdAt: ago(4),
  ...fields,
});

interface Facts {
  open?: boolean;
  isPullRequest?: boolean;
  comments?: NodeComment[];
  heldLaunch?: { sha: string };
  queued?: true;
  /** Runs that are not over, by id. */
  alive?: number[];
  runs?: RunRecord[];
  children?: ChildNode[];
  /** Logins that may not write. */
  strangers?: string[];
  /** The read that throws. */
  broken?: "liveRun" | "runsSince" | "children";
}

/** `standNode` on the facts, with what it read. */
function stand(facts: Facts) {
  const reads: string[] = [];
  const read = (name: NonNullable<Facts["broken"]> | "canWrite", detail: string) => {
    reads.push(detail === "" ? name : `${name} ${detail}`);
    if (facts.broken === name) throw new Error("HTTP 502");
  };
  const node: NodeSnapshot = {
    open: facts.open ?? true,
    isPullRequest: facts.isPullRequest ?? false,
    comments: facts.comments ?? [],
    ...(facts.heldLaunch === undefined ? {} : { heldLaunch: facts.heldLaunch }),
    ...(facts.queued === undefined ? {} : { queued: facts.queued }),
    liveRun: (runs) => {
      read("liveRun", runs.join(","));
      return runs.find((run) => facts.alive?.includes(run));
    },
    runsSince: (at) => {
      read("runsSince", "");
      return (facts.runs ?? []).filter((run) => run.createdAt >= at);
    },
    children: () => {
      read("children", "");
      return facts.children ?? [];
    },
    canWrite: (login) => {
      read("canWrite", login ?? "");
      return !facts.strangers?.includes(login ?? "");
    },
  };
  return { standing: standNode({ read: true, node }, NOW), reads };
}

const person: Turn = { holder: "person" };
const onRun: Turn = { holder: "machine", on: "run" };
const onStart: Turn = { holder: "machine", on: "start" };
const onChecks: Turn = { holder: "machine", on: "checks" };
const child = (...open: number[]): Turn => ({ holder: "child", open });
const nothing: Due = { kind: "nothing" };

const due = (ask: number) => ({ kind: "redispatch" as const, ask });

const launchedChildren = (id: number) => handedOver(id, { launchedChildren: true });
/** The aggregation gate's marker, with the parent's run claimed on it and ended. */
const collected = (id: number) => [
  marker(id, "engineer", { aggregated: true, tookAsk: id, tookRun: 9 }),
  ending(id + 1, "done", id, 9),
];

describe("children that were collected are not waited for again", () => {
  test("launched, aggregated, claimed, done: a person's turn, and the children are not read", () => {
    const { standing, reads } = stand({ comments: [launchedChildren(1), ...collected(2)] });
    expect(standing).toMatchObject({ turn: { holder: "person" }, due: { kind: "nothing" } });
    expect(reads).not.toContain("children");
  });

  test("a launch after the aggregation is waited for", () => {
    const { standing } = stand({ comments: [launchedChildren(1), ...collected(2), launchedChildren(4)], children: [{ number: 7, open: true }] });
    expect(standing).toMatchObject({ turn: { holder: "child", open: [7] } });
  });

  test("a pull request's record is not collected with the children", () => {
    const { reads } = stand({ comments: [handedOver(1), ...collected(2)] });
    expect(reads).toContain("children");
  });

  test("a merged pull request's record is not waited for again, and the children's is", () => {
    const merged = marker(2, "engineer", { mergeCollected: true, tookAsk: 2, tookRun: 9 });
    const ended = ending(3, "done", 2, 9);
    expect(stand({ comments: [handedOver(1), merged, ended] }).reads).not.toContain("children");
    expect(stand({ comments: [launchedChildren(1), merged, ended] }).reads).toContain("children");
  });

  test("a run that claimed nothing does not take the wait back", () => {
    const { standing } = stand({ comments: [launchedChildren(1), ending(2, "done", 0, 9)], children: [{ number: 7, open: true }] });
    expect(standing).toMatchObject({ turn: { holder: "child", open: [7] } });
  });
});

const cases: [string, Facts, Turn, Due?][] = [
  ["nothing on the thread", {}, person],

  // machine, on a run
  ["a claim whose run is alive", { comments: [command(1, "engineer"), claim(2, 1)], alive: [9] }, onRun],
  ["a claim whose run is gone", { comments: [command(1, "engineer"), claim(2, 1)] }, person, due(1)],
  [
    "a claimed request whose run is gone is left to restartDecision (#1956)",
    { comments: [command(1, "engineer", { at: ago(120) }), claim(2, 1)] },
    person,
    due(1),
  ],
  [
    "a run tidying up after its end mark holds nothing",
    { comments: [command(1, "engineer"), claim(2, 1), ending(3, "done", 1, 9)], alive: [9] },
    person,
  ],
  [
    "a waiting end mark ends the claim too",
    { comments: [command(1, "engineer"), claim(2, 1), handedOver(3, { endedRun: 9 })], alive: [9], children: [{ number: 5, open: true }] },
    child(5),
  ],

  // machine, on the start of a run
  ["a request no run has started yet", { comments: [command(1, "engineer")] }, onStart],
  ["a launched child has only its dispatch marker", { comments: [marker(1, "engineer")] }, onStart],
  [
    "an old request a run is queued for",
    { comments: [command(1, "engineer", { at: ago(120) })], runs: [agentRun({ running: false, createdAt: ago(100) })] },
    onStart,
  ],
  [
    "every child has just closed: the parent is about to resume",
    { comments: [handedOver(1, { at: ago(100) })], children: [{ number: 5, open: false, closedAt: ago(5) }] },
    onStart,
  ],
  [
    "a resume that did not come in 30 minutes",
    { comments: [handedOver(1, { at: ago(100) })], children: [{ number: 5, open: false, closedAt: ago(40) }] },
    person,
    { kind: "resume", agent: "engineer" },
  ],

  [
    "a run that finished without claiming the request: it is no longer waiting to start",
    { comments: [command(1, "engineer")], runs: [agentRun({ live: false })] },
    person,
    due(1),
  ],

  // past the grace with no run
  [
    "a request no run came for",
    { comments: [command(1, "engineer", { at: ago(120) })] },
    person,
    { kind: "redispatch", ask: 1 },
  ],
  [
    "a request a run already ran for is left to restartDecision",
    { comments: [command(1, "engineer", { at: ago(120) })], runs: [agentRun({ live: false, createdAt: ago(100) })] },
    person,
    due(1),
  ],
  [
    "a comment's run cancelled before its claim is left to restartDecision",
    {
      comments: [command(1, "engineer", { at: ago(120) })],
      runs: [agentRun({ workflow: "router", live: false, unsuccessful: true, createdAt: ago(100) })],
    },
    person,
    due(1),
  ],
  [
    "a comment's run that only routed does not stand for the request",
    { comments: [command(1, "engineer", { at: ago(120) })], runs: [agentRun({ workflow: "router", live: false, createdAt: ago(100) })] },
    person,
    { kind: "redispatch", ask: 1 },
  ],

  [
    "a hand-back to a person written after a request leaves nothing to dispatch (#1872)",
    {
      isPullRequest: true,
      comments: [hold(1, "reviewer", { at: ago(120) }), c(2, { ended: { verb: "done", answers: 0 }, at: ago(90) })],
    },
    person,
  ],

  // machine, on checks
  [
    "an old thread's hold, written `waiting`, still waits for CI",
    {
      isPullRequest: true,
      comments: [c(1, { next: "reviewer", ended: { verb: "waiting", answers: 0, to: "agent", checksSha: "abc1234" } })],
    },
    onChecks,
  ],
  [
    "a pull request's request waits for CI until the start mark (#2227)",
    { isPullRequest: true, comments: [hold(1, "reviewer")] },
    onChecks,
  ],
  [
    "a person's command on a pull request goes through CI",
    { isPullRequest: true, comments: [command(1, "engineer")] },
    onChecks,
  ],
  [
    "the start mark ends the wait for CI",
    { isPullRequest: true, comments: [hold(1, "reviewer"), marker(2, "reviewer", { dispatchedFor: 1 })] },
    onStart,
  ],
  [
    "CI that is still running past the grace",
    {
      isPullRequest: true,
      comments: [hold(1, "reviewer", { at: ago(120) })],
      runs: [agentRun({ workflow: "validation", createdAt: ago(10) })],
    },
    onChecks,
  ],
  [
    "CI that never ran",
    { isPullRequest: true, comments: [hold(1, "reviewer", { at: ago(120) })] },
    person,
    { kind: "redispatch", ask: 1 },
  ],
  ["a pull request in the merge queue", { isPullRequest: true, queued: true }, onChecks],
  [
    "a launch of children waiting for CI",
    { comments: [ending(1, "waiting")], heldLaunch: { sha: "abc1234" } },
    onChecks,
  ],
  [
    "a launch held for CI, written `done` with the run's claim answered",
    {
      comments: [command(1, "atomaton"), claim(2, 1), ending(3, "done", 1, 9)],
      heldLaunch: { sha: "abc1234" },
    },
    onChecks,
  ],
  [
    "a wait for an environment issue, written `done` with `awaits=`",
    {
      comments: [command(1, "engineer"), claim(2, 1), ending(3, "done", 1, 9, { awaits: true })],
      children: [{ number: 40, open: true }],
    },
    child(40),
  ],

  // child
  [
    "open children hold the node, however old they are",
    { comments: [handedOver(1, { at: ago(10_000) })], children: [{ number: 5, open: true }] },
    child(5),
  ],


  [
    "an old park written `to=subtree` after the launch takes nothing back",
    {
      comments: [
        handedOver(1, { at: ago(300) }),
        ending(2, "waiting", 0, 0, { ended: { verb: "waiting", answers: 0, to: "subtree" as "agent" } }),
        ending(3, "done", 1),
      ],
      children: [{ number: 5, open: true }],
    },
    child(5),
  ],
  [
    "an old `waiting` followed by a later run's ending is not read as a wait",
    { comments: [ending(1, "waiting"), claim(2, 1), ending(3, "done", 1, 9)], children: [{ number: 5, open: true }] },
    person,
  ],
  [
    "a later run that ended with a child still open leaves the node waiting on it",
    { comments: [handedOver(1, { at: ago(300) }), claim(2, 1), ending(3, "done", 1, 9)], children: [{ number: 5, open: true }] },
    child(5),
  ],
  [
    "a child that closed before the newest run claimed the node is not waited for again",
    {
      comments: [handedOver(1, { at: ago(300) }), { ...claim(2, 1), at: ago(50) }, ending(3, "done", 1, 9)],
      children: [{ number: 5, open: false, closedAt: ago(100) }],
    },
    person,
  ],

  // a handover with no child (#1946)
  ["children recorded as launched that are nowhere", { comments: [handedOver(1)] }, person, { kind: "notify", comment: 1 }],
  [
    "a child closed after the launch is no defect",
    { comments: [handedOver(1, { at: ago(100) })], children: [{ number: 5, open: false, closedAt: ago(1) }] },
    onStart,
  ],
  [
    "a defect already told to a person asks for nothing more",
    { comments: [handedOver(1), c(2, { escalated: true, at: ago(1) })] },
    person,
  ],
  // #1946, #1959, #1872/#1910, #2067: `ended=waiting` that launched nothing holds nothing.
  ["a question left as a wait", { comments: [ending(1, "waiting")] }, person],

  // closed (#2096, #2061)
  ["closed after a dispatch marker", { open: false, comments: [marker(1, "atomaton")] }, person],
  ["closed after a person's command", { open: false, comments: [command(1, "engineer")] }, person],
  ["closed with open children", { open: false, comments: [handedOver(1)], children: [{ number: 5, open: true }] }, person],
  ["closed with a live run", { open: false, comments: [marker(1, "engineer"), claim(2, 1)], alive: [9] }, onRun],

  ["a stopped request", { comments: [command(1, "engineer"), ending(2, "stopped", 1)] }, person],
  ["a command from somebody who cannot write", { comments: [command(1, "engineer")], strangers: ["owner"] }, person],
];

describe("standNode", () => {
  test.each(cases)("%s", (_name, facts, turn, due = nothing) => {
    expect(stand(facts).standing).toEqual({ kind: "settled", turn, due });
  });

  test("an unread snapshot is unreadable", () => {
    expect(standNode({ read: false, why: "HTTP 502" }, NOW)).toEqual({ kind: "unreadable", why: "HTTP 502" });
  });

  test.each<[string, Facts]>([
    ["liveRun", { comments: [command(1, "engineer"), claim(2, 1)] }],
    ["runsSince", { comments: [command(1, "engineer")] }],
    ["children", { comments: [handedOver(1)] }],
  ])("a %s read that fails is unreadable, not a turn", (broken, facts) => {
    expect(stand({ ...facts, broken: broken as Facts["broken"] }).standing).toEqual({ kind: "unreadable", why: "HTTP 502" });
  });

  test.each<[string, Facts, string[]]>([
    ["an idle node", {}, []],
    ["a claim", { comments: [marker(1, "engineer"), claim(2, 1)], alive: [9] }, ["liveRun 9"]],
    [
      "several open claims",
      { comments: [marker(1, "engineer"), claim(2, 1), claim(3, 1, 11)], alive: [11] },
      ["liveRun 9,11"],
    ],
    ["a request younger than 30 seconds", { comments: [command(1, "engineer", { at: ago(0.25) })] }, ["canWrite owner"]],
    ["an older request", { comments: [command(1, "engineer", { at: ago(1) })] }, ["canWrite owner", "runsSince"]],
    [
      "a handover to children",
      { comments: [command(1, "engineer"), claim(2, 1), handedOver(3, { endedRun: 9 })], children: [{ number: 5, open: true }] },
      ["children"],
    ],
  ])("%s reads only what it needs", (_name, facts, reads) => {
    expect(stand(facts)).toMatchObject({ reads, standing: { kind: "settled" } });
  });
});

describe("twoRunsOf", () => {
  test("two agent runs executing at once", () => {
    expect(twoRunsOf([agentRun(), agentRun({ id: 10 })])).toEqual([9, 10]);
  });

  test("a queued or finished run is not a second one", () => {
    expect(twoRunsOf([agentRun(), agentRun({ id: 10, running: false }), agentRun({ id: 11, live: false })])).toBeUndefined();
  });
});
