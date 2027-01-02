/**
 * A wake-up lost to a failed API call (#2299): each way a parked issue is woken is one job
 * run by one event, so when GitHub refuses it (a spent rate limit) only a later patrol pass
 * can start the run. Each case runs the failing job against a fake `gh`, then the patrol
 * over the thread that job left behind.
 */
import { describe, expect, test } from "bun:test";
import { MERGED_DIRECTIVE_OPENING } from "../../adapters/github/tags.ts";
import { linkHistoryRule, makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const RATE_LIMITED = "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)";
const refused = (...match: string[]): FakeGhRule => ({ match, code: 1, stderr: RATE_LIMITED });
/** `gh issue comment`. `notMatch`: without it the pair also matches every `api .../issues/N/comments`. */
const refusedIssueComment: FakeGhRule = { ...refused("issue", "comment"), notMatch: ["api"] };

const hoursAgo = (hours: number): string => new Date(Date.now() - hours * 3_600_000).toISOString().replace(/\.\d+Z$/, "Z");

const bot = (id: number, body: string, hours: number) => ({ id, body, user: { type: "Bot" }, created_at: hoursAgo(hours) });

/** A run of `atomaton` on #5 that started work under it and parked, four hours ago. */
const parked = (extra = "") => [
  bot(1, "<!-- atomaton:dispatch=atomaton -->\nAtomaton: `atomaton` starting.\n<!-- atomaton:took=1 run=100 -->", 5),
  bot(2, `<!-- atomaton:ended=waiting answers=1 run=100 -->\n${extra}Atomaton: waiting.`, 4),
];

const LAUNCHED = "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->";

/**
 * The comment the fake's POST answers with (1001), already on the thread: a dispatch is only
 * started once its marker is read back, and this fake does not keep what is posted.
 */
const withPostedSlot = (thread: unknown[]) =>
  thread.some((c) => (c as { id: number }).id === 1001) ? thread : [...thread, bot(1001, "a comment with no tag on it", 0)];

interface Child {
  number: number;
  /** Hours since it closed; absent while it is open. */
  closed?: number;
  /** Never handed to an agent. */
  unlaunched?: boolean;
}

interface World {
  thread: unknown[];
  children?: Child[];
  /** A pull request of #5's own, merged this many hours ago. */
  merged?: number;
  extra?: FakeGhRule[];
}

/**
 * The children's histories. They are read in one request, so the answer to it has to hold
 * every child: a rule per child would answer for the first and drop the others.
 */
function childHistories(children: Child[]): FakeGhRule[] {
  const launched = { createdAt: "2026-01-02T00:00:00Z", body: LAUNCHED, author: { __typename: "Bot", login: "github-actions" } };
  const each = children.map((child) =>
    linkHistoryRule(child.number, 5, {
      labels: ["atomaton/sub-issue"],
      comments: child.unlaunched === true ? [] : [launched],
      ...(child.closed === undefined ? {} : { state: "CLOSED", stateReason: "COMPLETED", closedAt: hoursAgo(child.closed) }),
    }),
  );
  if (each.length < 2) return each;
  const repository = Object.assign({}, ...each.map((rule) => JSON.parse(rule.stdout!).data.repository));
  return [{ match: each.flatMap((rule) => rule.match), stdout: JSON.stringify({ data: { repository } }) }, ...each];
}

function rules({ thread, children = [], merged, extra = [] }: World): FakeGhRule[] {
  const gql = (issueOrPullRequest: unknown) => JSON.stringify({ data: { repository: { issueOrPullRequest } } });
  const pullRequests =
    merged === undefined
      ? []
      : [{ source: { number: 70, title: "#70", state: "MERGED", merged: true, mergedAt: hoursAgo(merged), body: "<!-- atomaton:parent-issue=5 -->" } }];
  return [
    ...extra,
    linkHistoryRule(5, null),
    ...childHistories(children),
    {
      match: ["graphql", "number=5"],
      notMatch: ["REOPENED_EVENT"],
      stdout: gql({
        __typename: "Issue",
        subIssues: { nodes: children.map(({ number }) => ({ number })) },
        closedByPullRequestsReferences: { nodes: [] },
        timelineItems: { nodes: pullRequests },
      }),
    },
    {
      match: ["graphql"],
      stdout: gql({ __typename: "Issue", subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] } }),
    },
    ...children.map((child): FakeGhRule => ({
      match: ["api", `issues/${child.number}/comments`],
      stdout: JSON.stringify(child.unlaunched === true ? [] : [{ id: 1, body: LAUNCHED, user: { type: "Bot" } }]),
    })),
    { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5 }]) },
    { match: ["api", "issues/5/comments", "POST"], stdout: "1001" },
    { match: ["api", "issues/5/comments"], stdout: JSON.stringify(withPostedSlot(thread)) },
    { match: ["api", "issues/70/comments"], stdout: "[]" },
    { match: ["pr", "view", "70"], stdout: JSON.stringify({ body: "<!-- atomaton:parent-issue=5 -->\n<!-- atomaton:origin-agent=engineer -->" }) },
    { match: ["issue", "comment"], stdout: "" },
    { match: ["label", "create"], stdout: "" },
    { match: ["api", "labels"], stdout: "" },
    { match: ["run", "list"], stdout: "[]" },
    { match: ["api", "issues/5"], stdout: JSON.stringify({ state: "open", login: "alice", type: "User", labels: [] }) },
    { match: ["workflow", "run"] },
  ];
}

function run(script: string, args: string[], world: World, env: Record<string, string> = {}) {
  const configDir = makeConfigDir({ patrol: { mode: "on" }, agents: { on_agent_issue: "atomaton" } });
  try {
    const r = runWithFakeGh(scriptPath(script), args, { cwd: configDir, rules: rules(world), env });
    const dispatches = r.ghCalls.filter((c) => c[0] === "workflow" && c[1] === "run").length;
    return { ...r, dispatches };
  } finally {
    removeTemp(configDir);
  }
}

const patrol = (world: World) => run("patrol-turns.ts", ["--repo", "acme/repo"], world);
const aggregate = (world: World) => run("aggregate-sub-issues.ts", ["--repo", "acme/repo", "--parent", "5", "--closed-num", "6"], world);

/** The comment a job posted on #5, as GitHub would hold it `hours` later. */
function postedBy(calls: string[][], hours: number) {
  const post = calls.find((c) => c.includes("POST") && c.some((a) => a.includes("issues/5/comments")));
  const body = post?.find((a) => a.startsWith("body="));
  if (body === undefined) throw new Error("the job posted nothing on #5");
  return bot(1001, body.slice("body=".length), hours);
}

const done: Child = { number: 6, closed: 3 };

describe("a parent whose run ended with its children launched", () => {
  const launched = [parked()[0]!, bot(2, "<!-- atomaton:ended=launched answers=1 run=100 -->\nAtomaton: Launched sub-agent(s):\n- #6→engineer", 4)];

  test("the patrol starts the aggregation once every child has closed", () => {
    expect(patrol({ thread: launched, children: [done] }).dispatches).toBe(1);
  });
});

describe("path 1: the aggregation marker could not be posted", () => {
  const world: World = { thread: parked(), children: [done] };

  test("the job starts nothing, and the patrol wakes the parent", () => {
    const job = aggregate({ ...world, extra: [refused("api", "issues/5/comments", "POST"), refusedIssueComment] });
    expect(job.dispatches).toBe(0);
    expect(job.stderr).toContain("could not write the aggregation marker");

    expect(patrol(world).dispatches).toBe(1);
  });

  test("with a later phase not handed out yet, the parent is still woken", () => {
    expect(patrol({ ...world, children: [done, { number: 7, unlaunched: true }] }).dispatches).toBe(1);
  });
});

describe("path 2: the dispatch failed and the marker could not be taken back", () => {
  const failing = [refused("workflow", "run"), refused("api", "DELETE"), refused("api", "PATCH"), refusedIssueComment];

  for (const [name, children] of [
    ["every child closed", [done]],
    ["a later phase not handed out yet", [done, { number: 7, unlaunched: true }]],
  ] as const) {
    test(`${name}: the patrol starts the run the job could not`, () => {
      const world: World = { thread: parked(), children: [...children] };
      const job = aggregate({ ...world, extra: failing });
      expect(job.ghCalls.some((c) => c.includes("DELETE"))).toBe(true);
      const marker = postedBy(job.ghCalls, 2);

      expect(patrol({ ...world, thread: [...parked(), marker] }).dispatches).toBe(1);
    }, 30_000);
  }
});

describe("path 3: a waiting issue whose one event was lost", () => {
  const AWAITS = "<!-- atomaton:awaits=40 -->\n";
  const closed40 = (reason: string): FakeGhRule => ({
    match: ["api", "issues/40"],
    notMatch: ["comments"],
    stdout: JSON.stringify({ state: "closed", state_reason: reason, closed_at: hoursAgo(3), body: "<!-- atomaton:waiting-issue=5 -->" }),
  });
  const world: World = { thread: parked(AWAITS), extra: [closed40("completed")] };

  test("the resume job could not read the closed issue: the patrol resumes the waiter", () => {
    const job = run("resume-waiting-issue.ts", ["--number", "40"], { ...world, extra: [refused("api", "issues/40")] });
    expect(job.dispatches).toBe(0);

    expect(patrol(world).dispatches).toBe(1);
  });

  test("an awaited issue closed as not planned resumes the waiter", () => {
    const pass = patrol({ ...world, extra: [closed40("not_planned")] });
    expect(pass.dispatches).toBe(1);
    expect(pass.ghCalls.flat().join("\n")).toContain("not completed: #40.");
  });

  test("the post-merge job could not post its directive: the patrol re-invokes the origin agent", () => {
    const merged: World = { thread: parked(), merged: 3 };
    const job = run("dispatch-post-merge.ts", [], { ...merged, extra: [refused("api", "issues/5/comments", "POST")] }, {
      PR_NUMBER: "70",
      OWNER: "acme",
      REPO: "repo",
    });
    expect(job.dispatches).toBe(0);

    const pass = patrol(merged);
    expect(pass.dispatches).toBe(1);
    expect(pass.ghCalls.flat()).toContain("agent=engineer");
  });
});

describe("the patrol leaves alone", () => {
  const AWAITS = "<!-- atomaton:awaits=40 -->\n";
  const issue40 = (state: object): FakeGhRule => ({
    match: ["api", "issues/40"],
    notMatch: ["comments"],
    stdout: JSON.stringify({ body: "<!-- atomaton:waiting-issue=5 -->", ...state }),
  });

  const stays = (world: World) => expect(patrol(world).dispatches).toBe(0);

  test("a parent with a child still working", () => {
    stays({ thread: parked(), children: [done, { number: 7 }] });
  });

  test("a parent a person stopped", () => {
    stays({ thread: [...parked(), bot(3, "<!-- atomaton:stop=requested -->\nAtomaton: stop requested.", 3.5)], children: [done] });
  });

  test("a parent already woken for this completion", () => {
    const woken = bot(
      3,
      "<!-- atomaton:dispatch=atomaton -->\n<!-- atomaton:aggregated=6 -->\nAtomaton: all done.\n<!-- atomaton:took=3 run=101 -->",
      2,
    );
    const ended = bot(4, "<!-- atomaton:ended=waiting answers=3 run=101 -->\nAtomaton: waiting.", 1);
    stays({ thread: [...parked(), woken], children: [done] });
    stays({ thread: [...parked(), woken, ended], children: [done] });
  });

  /** #2477: a collected launch is no longer a wait, so it costs no read of the links or the thread. */
  test("a parent that collected its children and then answered: nothing is read for a lost wake-up", () => {
    const thread = [
      parked()[0]!,
      bot(2, "<!-- atomaton:ended=launched answers=1 run=100 -->\nAtomaton: Launched sub-agent(s):\n- #6→engineer", 4),
      bot(3, "<!-- atomaton:dispatch=atomaton -->\n<!-- atomaton:aggregated=6 -->\nAtomaton: all done.\n<!-- atomaton:took=3 run=101 -->", 2),
      bot(4, "<!-- atomaton:ended=done answers=3 run=101 -->\nAtomaton: which one do you want?", 1),
    ];
    const pass = patrol({ thread, children: [done] });
    expect(pass.dispatches).toBe(0);
    const calls = pass.ghCalls.map((c) => c.join(" "));
    // As many as before the change, when the collected launch held nothing (+3 / +1 graphql from reconcileLabels unlessFrozen -> leftFrozen).
    expect(calls.length).toBeLessThanOrEqual(18);
    expect(calls.filter((c) => c.includes("graphql")).length).toBeLessThanOrEqual(5);
  });

  test("a parent whose merged pull request was judged: nothing is read for a lost wake-up", () => {
    const thread = [
      parked()[0]!,
      bot(2, "<!-- atomaton:ended=launched answers=1 run=100 -->\nAtomaton: PR #70 created (url). Running CI.", 4),
      bot(3, `<!-- atomaton:dispatch=engineer -->\n${MERGED_DIRECTIVE_OPENING}\n<!-- atomaton:took=3 run=101 -->`, 2),
      bot(4, "<!-- atomaton:ended=done answers=3 run=101 -->\nAtomaton: which one do you want?", 1),
    ];
    const pass = patrol({ thread, merged: 3 });
    expect(pass.dispatches).toBe(0);
    // As many as before the change (+3 / +1 graphql from reconcileLabels unlessFrozen -> leftFrozen).
    expect(pass.ghCalls.length).toBeLessThanOrEqual(17);
    expect(pass.ghCalls.filter((c) => c.join(" ").includes("graphql")).length).toBeLessThanOrEqual(4);
  });

  test("a child that closed moments ago, whose own job may still be running", () => {
    stays({ thread: parked(), children: [{ number: 6, closed: 0.01 }] });
  });

  test("a child that closed before the parent parked", () => {
    stays({ thread: parked(), children: [{ number: 6, closed: 6 }] });
  });

  test("a waiter whose awaited issue is still open", () => {
    stays({ thread: parked(AWAITS), extra: [issue40({ state: "open" })] });
  });

  test("a parent already woken after the merge, which then parked again", () => {
    const woken = bot(3, "<!-- atomaton:dispatch=engineer -->\nAtomaton: merged.\n<!-- atomaton:took=3 run=101 -->", 2);
    const ended = bot(4, "<!-- atomaton:ended=waiting answers=3 run=101 -->\nAtomaton: waiting.", 1);
    stays({ thread: [...parked(), woken, ended], merged: 3 });
  });

  test("a waiter handed to a person by an earlier release, when its awaited issue closed unfixed", () => {
    const handover = bot(3, "<!-- atomaton:ended=done answers=0 run=0 -->\n<!-- atomaton:unfixed=40 -->\nAtomaton: yours to decide.", 2);
    stays({ thread: [...parked(AWAITS), handover], extra: [issue40({ state: "closed", state_reason: "not_planned", closed_at: hoursAgo(3) })] });
  });

  test("a waiter already resumed for the closed issue", () => {
    // The note `resume-waiting-issue.ts` leaves; it asks for no run, so only the tag holds the patrol back.
    const resumed = bot(3, "<!-- atomaton:resumed-by=40 -->\nAtomaton: #40 was closed as completed.", 2);
    const closed = issue40({ state: "closed", state_reason: "completed", closed_at: hoursAgo(3) });
    stays({ thread: [...parked(AWAITS), resumed], extra: [closed] });
  });

  /** #6 was started by a person, so it is not the parent's to wait for, and its run is going. */
  const personsRun = (world: World): World => ({
    ...world,
    children: [{ number: 6, unlaunched: true }],
    extra: [
      ...(world.extra ?? []),
      {
        match: ["api", "issues/6/comments"],
        stdout: JSON.stringify([bot(1, "Atomaton: `engineer` starting.\n<!-- atomaton:took=1 run=200 -->", 1)]),
      },
      { match: ["api", "actions/runs/200"], stdout: JSON.stringify({ status: "in_progress", conclusion: null }) },
    ],
  });
  const comments = (calls: string[][]) =>
    calls.filter((c) => (c[0] === "issue" && c[1] === "comment") || (c.includes("POST") && c.some((a) => a.includes("/comments"))));

  const lost: [string, World][] = [
    ["after a merge", { thread: parked(), merged: 3 }],
    ["whose awaited issue closed", { thread: parked(AWAITS), extra: [issue40({ state: "closed", state_reason: "completed", closed_at: hoursAgo(3) })] }],
  ];
  for (const [name, world] of lost) {
    test(`a parent ${name}, while a person's run works under it: no start and no comment`, () => {
      const pass = patrol(personsRun(world));
      expect(pass.dispatches).toBe(0);
      expect(comments(pass.ghCalls)).toEqual([]);
    });
  }
});


// #2438: `!stop` on #1, then a person's request there, which the copy of the stop on #5
// cannot show.
describe("a stop copied onto #5 from its parent #1", () => {
  const stopCopy = bot(3, "<!-- atomaton:stop=requested -->\\n<!-- atomaton:stop-from=1 -->\\nAtomaton: stopped.", 3.5);
  const under = (askedOnParent: boolean): FakeGhRule[] => [
    linkHistoryRule(5, 1),
    linkHistoryRule(1, null),
    {
      match: ["api", "issues/1/comments"],
      stdout: JSON.stringify(askedOnParent ? [bot(1, `<!-- atomaton:person-asked=${Date.now()} -->`, 0)] : []),
    },
    { match: ["api", "issues/1"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open", labels: [] }) },
    // With a stop on the thread, the patrol first asks whether the run it names still goes.
    { match: ["api", "actions/runs/100"], stdout: JSON.stringify({ status: "completed", conclusion: "success" }) },
  ];
  const world = (asked: boolean): World => ({ thread: [...parked(), stopCopy], children: [done], extra: under(asked) });

  test("the patrol leaves #5 alone while nobody has asked again", () => {
    expect(patrol(world(false)).dispatches).toBe(0);
  }, 30_000);

  test("the patrol wakes #5 once a person has asked on #1", () => {
    expect(patrol(world(true)).dispatches).toBe(1);
  }, 30_000);
});
