/**
 * thread-standing.test.ts — the canonical read with real readers behind it (#1144).
 *
 * `domain/work/thread-standing.test.ts` pins the fold and the order the reads are made in.
 * This file pins the half that file cannot see: that a path asks for a fact beside the
 * thread and gets the ADAPTER's answer about THIS node — the run the claim names, the
 * children of this issue — and that a path which asks for nothing pays for nothing. The
 * last part is the property the thirteen existing paths depend on: they pass no flag for
 * the four new reads, so their standing must cost exactly the reads it cost before.
 *
 * Through the real modules against a fake `gh`, the seam `node-lock.test.ts` uses.
 *
 * `sessions` is not here: its read is git's against the `atomaton-data` branch, not `gh`'s,
 * and it is pinned where that branch's reads are (`atomaton-data.test.ts`).
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { linkHistoryRule } from "../testing/harness.ts";
import { threadStandingOn } from "./thread-standing.ts";

/** One `gh` call's answer, matched on a substring of the argv as the fake joins it. */
interface Rule {
  match: string[];
  stdout?: string;
  stderr?: string;
  code?: number;
}

/** The node's thread: an ask a run has taken, and the ending it has not written yet. */
const THREAD = {
  match: ["comments"],
  stdout: JSON.stringify([
    { id: 1001, body: "/engineer go ahead", user: { type: "User" }, created_at: "2026-12-01T00:00:00Z" },
    {
      id: 1002,
      body: "<!-- atomaton:took=1001 run=7 -->",
      user: { type: "Bot" },
      created_at: "2026-12-01T00:01:00Z",
    },
  ]),
};

/** The same thread where the claim names no run, which is an older format. */
const THREAD_WITHOUT_A_RUN = {
  match: ["comments"],
  stdout: JSON.stringify([
    { id: 1001, body: "/engineer go ahead", user: { type: "User" }, created_at: "2026-12-01T00:00:00Z" },
    {
      id: 1002,
      body: "<!-- atomaton:took=1001 run=0 -->",
      user: { type: "Bot" },
      created_at: "2026-12-01T00:01:00Z",
    },
  ]),
};

/** The node is open. `readTargetState` asks the issues endpoint, which answers for both kinds. */
const STATE = { match: ["issues/42"], stdout: JSON.stringify({ state: "open", labels: [] }) };

/** The claim's own run: reported as `in_progress`, which is not finished. */
const RUN_IN_PROGRESS = {
  match: ["actions/runs/7"],
  stdout: JSON.stringify({ status: "in_progress", conclusion: null }),
};

/** No run for the node in any of the three turn workflows. */
const NO_RUN_FOR_THE_NODE = { match: ["run list"], stdout: "[]" };

/**
 * Run `body` with a fake `gh` that answers from `rules`, and hand back every argv asked.
 *
 * `GITHUB_RUN_ID` is cleared for the call, so the read of the node's runs cannot exclude
 * itself as the asker on a machine that happens to be inside a run.
 */
function withFakeGh<T>(rules: Rule[], body: () => T): { result: T; calls: string[] } {
  const dir = mkdtempSync(join(tmpdir(), "thread-standing-"));
  const rulesPath = join(dir, "rules.json");
  const callsPath = join(dir, "calls.jsonl");
  const impl = join(dir, "fake-gh.ts");
  writeFileSync(rulesPath, JSON.stringify(rules));
  writeFileSync(callsPath, "");
  writeFileSync(
    impl,
    `import { appendFileSync, readFileSync } from "node:fs";\n` +
      `const rules = JSON.parse(readFileSync(${JSON.stringify(rulesPath)}, "utf8"));\n` +
      `const argv = process.argv.slice(2);\n` +
      `appendFileSync(${JSON.stringify(callsPath)}, JSON.stringify(argv) + "\\n");\n` +
      `const line = argv.join(" ");\n` +
      `const rule = rules.find((r) => r.match.every((m) => line.includes(m)));\n` +
      `if (!rule) {\n` +
      `  process.stderr.write("the fake gh has no rule for: " + line);\n` +
      `  process.exit(2);\n` +
      `}\n` +
      `process.stdout.write(rule.stdout ?? "");\n` +
      `process.stderr.write(rule.stderr ?? "");\n` +
      `process.exit(rule.code ?? 0);\n`,
  );
  const beforeFake = process.env.ATOMATON_FAKE_GH;
  const beforeRun = process.env.GITHUB_RUN_ID;
  process.env.ATOMATON_FAKE_GH = impl;
  delete process.env.GITHUB_RUN_ID;
  try {
    const result = body();
    const calls = readFileSync(callsPath, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => (JSON.parse(line) as string[]).join(" "));
    return { result, calls };
  } finally {
    if (beforeFake === undefined) delete process.env.ATOMATON_FAKE_GH;
    else process.env.ATOMATON_FAKE_GH = beforeFake;
    if (beforeRun === undefined) delete process.env.GITHUB_RUN_ID;
    else process.env.GITHUB_RUN_ID = beforeRun;
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("threadStandingOn", () => {
  test("a path that asks for nothing beside the thread pays for nothing beside it", () => {
    // What every one of the thirteen existing call sites does: two reads, as before.
    const { result, calls } = withFakeGh([THREAD, STATE], () => threadStandingOn({ repo: "o/r", number: 42 }));
    expect(result.readable).toBe(true);
    expect(result.readable && result.runLiveness).toBeUndefined();
    expect(result.readable && result.sessions).toBeUndefined();
    expect(result.readable && result.mergeSignals).toBeUndefined();
    expect(result.readable && result.siblings).toBeUndefined();
    expect(calls).toHaveLength(2);
    expect(calls.some((call) => call.includes("actions") || call.includes("graphql"))).toBe(false);
  });

  test("the run read is about the run the claim names, and about this node's own runs", () => {
    const { result, calls } = withFakeGh([THREAD, STATE, RUN_IN_PROGRESS, NO_RUN_FOR_THE_NODE], () =>
      threadStandingOn({ repo: "o/r", number: 42, runLiveness: true }),
    );
    expect(result.readable && result.runLiveness).toEqual({
      source: "run-infrastructure",
      claim: { read: true, finished: false },
      node: { read: true, live: false },
    });
    // The claim's run, not a guess: #1001's claim names run 7, and that is what was asked.
    expect(calls.filter((call) => call.includes("actions/runs/"))).toEqual(["api repos/o/r/actions/runs/7"]);
    // And the node's runs through every workflow that can be running for it — the
    // validation workflow among them since #1318, because a validation in flight IS what
    // is running for a pull request whose turn is held for its verdict. That is what
    // makes "nothing is coming" an answer rather than a silence.
    expect(calls.filter((call) => call.includes("run list"))).toHaveLength(4);
  });

  test("a claim naming no run is unknown, not a read of run 0", () => {
    const { result, calls } = withFakeGh([THREAD_WITHOUT_A_RUN, STATE, NO_RUN_FOR_THE_NODE], () =>
      threadStandingOn({ repo: "o/r", number: 42, runLiveness: true }),
    );
    expect(result.readable && result.runLiveness?.claim).toEqual({ read: false, why: "the claim names no run" });
    expect(calls.some((call) => call.includes("actions/runs/"))).toBe(false);
  });

  test("the children are read with whether each was started, reported, and finished", () => {
    const report = [
      "<!-- atomaton:llm-context=include -->",
      "<details><summary>Report</summary>",
      "",
      "**Sub-issue #9**",
      "",
      "done.",
    ].join("\n");
    // The children's own histories, answered as one batch: each is under #42, and what each
    // IS (title, state) is read here rather than from the sub-issue list.
    const histories = [
      linkHistoryRule(8, 42, { title: "still going" }),
      linkHistoryRule(9, 42, { title: "landed", state: "CLOSED", stateReason: "COMPLETED" }),
      linkHistoryRule(10, 42, { title: "somebody else's run" }),
    ];
    const repository = Object.assign(
      {},
      ...histories.map((r) => (JSON.parse(r.stdout ?? "{}") as { data: { repository: object } }).data.repository),
    );
    const rules: Rule[] = [
      // First: the history query names `comments`, which the node's thread rule below would claim.
      { match: ["graphql", "n10: issueOrPullRequest"], stdout: JSON.stringify({ data: { repository } }) },
      linkHistoryRule(42, null),
      // Per child, because `launched` is a fact of the CHILD's thread: #8 was dispatched
      // onto by an agent and #9 was not (#1278, #1283 — a bare dispatch marker is a run a
      // person started, which the parent does not wait for). Both rules sit before the
      // node's own thread below, which the fake would otherwise answer for either child.
      {
        match: ["issues/8/comments"],
        stdout: JSON.stringify([
          {
            id: 2001,
            body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->",
            user: { type: "Bot" },
            created_at: "2026-12-01T00:00:00Z",
          },
        ]),
      },
      // #10 was started too, but by a PERSON: a bare dispatch marker names the run and no
      // starter, so the parent does not wait for it (#1283).
      {
        match: ["issues/10/comments"],
        stdout: JSON.stringify([
          { id: 2002, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" }, created_at: "2026-12-01T00:00:00Z" },
        ]),
      },
      { match: ["issues/9/comments"], stdout: "[]" },
      {
        match: ["comments"],
        stdout: JSON.stringify([
          { id: 1001, body: "/engineer go ahead", user: { type: "User" }, created_at: "2026-12-01T00:00:00Z" },
          { id: 1002, body: report, user: { type: "Bot" }, created_at: "2026-12-02T00:00:00Z" },
        ]),
      },
      STATE,
      {
        match: ["graphql"],
        stdout: JSON.stringify({
          data: {
            repository: {
              issueOrPullRequest: {
                __typename: "Issue",
                parent: null,
                subIssues: {
                  nodes: [
                    { number: 8, title: "still going", state: "OPEN", stateReason: null, labels: { nodes: [] } },
                    { number: 9, title: "landed", state: "CLOSED", stateReason: "COMPLETED", labels: { nodes: [] } },
                    { number: 10, title: "somebody else's run", state: "OPEN", stateReason: null, labels: { nodes: [] } },
                  ],
                },
                closedByPullRequestsReferences: {
                  // The park a `create_pr` leaves: a leaf issue's pull request, in flight.
                  nodes: [{ number: 30, title: "an open one", state: "OPEN", merged: false, body: "" }],
                },
                timelineItems: {
                  nodes: [
                    {
                      // A stacked pull request is linked by the tag its body carries,
                      // not by a closing link (#171) — the timeline half of the read.
                      source: {
                        number: 31,
                        title: "a merged one",
                        state: "CLOSED",
                        merged: true,
                        body: "<!-- atomaton:parent-issue=42 -->\n\nPart of #42",
                      },
                    },
                  ],
                },
              },
            },
          },
        }),
      },
    ];
    const { result } = withFakeGh(rules, () => threadStandingOn({ repo: "o/r", number: 42, siblings: true }));
    expect(result.readable && result.siblings).toEqual({
      source: "issue-tree",
      read: true,
      awaited: [],
      children: [
        { number: 8, state: "open" },
        { number: 9, state: "done" },
        { number: 10, state: "open" },
      ],
      // Beside the children, because a turn parks on either (#1145 review) and a pull
      // request posts no completion report for the tree to carry.
      pullRequests: [
        { number: 30, state: "open" },
        { number: 31, state: "done" },
      ],
    });
  });

  test("a tree nobody could read is a failed read, not a node with no children", () => {
    const rules: Rule[] = [
      THREAD,
      STATE,
      { match: ["graphql"], code: 1, stderr: "HTTP 403: Resource not accessible by integration" },
    ];
    const { result } = withFakeGh(rules, () => threadStandingOn({ repo: "o/r", number: 42, siblings: true }));
    const siblings = result.readable ? result.siblings : undefined;
    expect(siblings?.read).toBe(false);
    expect(siblings?.read === false && siblings.why).toContain("GitHub could not be reached");
  });

  test("a pull request nobody could read is carried as unreadable, not thrown", () => {
    // `gatherMergeSignals` refuses by throwing; the canonical read is what turns that into
    // a fact, so the wiring passes the throw on rather than converting it twice.
    const rules: Rule[] = [
      THREAD,
      STATE,
      { match: ["pr", "view"], code: 1, stderr: "HTTP 403: Resource not accessible by integration" },
    ];
    const { result } = withFakeGh(rules, () => threadStandingOn({ repo: "o/r", number: 42, mergeSignals: true }));
    const merge = result.readable ? result.mergeSignals : undefined;
    expect(merge?.read).toBe(false);
    expect(merge?.read === false && merge.why).toContain("Resource not accessible");
  });

  test("a stop a person left after the claim is the thread's standing stop (#1232)", () => {
    const rules: Rule[] = [
      {
        match: ["comments"],
        stdout: JSON.stringify([
          { id: 1001, body: "/engineer go ahead", user: { type: "User" }, created_at: "2026-12-01T00:00:00Z" },
          { id: 1002, body: "<!-- atomaton:took=1001 run=7 -->", user: { type: "Bot" }, created_at: "2026-12-01T00:01:00Z" },
          {
            id: 1003,
            body: ["<!-- atomaton:llm-context=exclude -->", "<!-- atomaton:stop=requested -->", "Atomaton: the stop was received."].join("\n"),
            user: { type: "Bot" },
            created_at: "2026-12-01T00:02:00Z",
          },
        ]),
      },
      STATE,
    ];
    const { result } = withFakeGh(rules, () => threadStandingOn({ repo: "o/r", number: 42 }));
    // The stop takes no turn, so the thread still says a run holds it — and the stop is
    // exactly how a reader tells that the person's word is the newer one.
    expect(result.readable && result.holder).toBe("agent");
    expect(result.readable && result.standingStop).toEqual({ id: 1003 });
  });

  test("the receipt that preserves a removed command is a quotation, and the stop on it is still read (#297)", () => {
    const receipt = [
      "<!-- atomaton:llm-context=exclude -->",
      "<!-- atomaton:stop=requested -->",
      "<!-- atomaton:quotes=77 -->",
      "Atomaton: the stop was received; the command after it was not acted on.",
      "",
      "<details><summary>Your comment, as you wrote it</summary>",
      "",
      "```",
      "/stop",
      "/reviewer",
      "```",
      "",
      "</details>",
    ].join("\n");
    const rules: Rule[] = [
      {
        match: ["comments"],
        stdout: JSON.stringify([
          { id: 1001, body: "/engineer go ahead", user: { type: "User" }, created_at: "2026-12-01T00:00:00Z" },
          { id: 1002, body: "<!-- atomaton:took=1001 run=7 -->", user: { type: "Bot" }, created_at: "2026-12-01T00:01:00Z" },
          { id: 1003, body: receipt, user: { type: "Bot" }, created_at: "2026-12-01T00:02:00Z" },
        ]),
      },
      STATE,
    ];
    const { result } = withFakeGh(rules, () => threadStandingOn({ repo: "o/r", number: 42 }));
    // The shaping reads this body as somebody else's words, because it preserves a removed
    // comment — and the tag the machinery wrote above the fence is still the machinery's,
    // which is the same rule `watch-for-stop.ts` reads this body by.
    expect(result.readable && result.comments.find((comment) => comment.id === 1003)?.quoted).toBe(true);
    expect(result.readable && result.standingStop).toEqual({ id: 1003 });
  });

  test("a writer's command is the node's request", () => {
    const rules: Rule[] = [
      { match: ["collaborators/alice/permission"], stdout: "write" },
      {
        match: ["comments"],
        stdout: JSON.stringify([
          { id: 1001, body: "/engineer", user: { type: "User", login: "alice" }, created_at: "2026-12-01T00:00:00Z" },
        ]),
      },
      STATE,
    ];
    const { result } = withFakeGh(rules, () => threadStandingOn({ repo: "o/r", number: 42 }));
    expect(result.readable && result.request).toMatchObject({ read: true, request: { to: "agent", state: "waiting" } });
  });
});
