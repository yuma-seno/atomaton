/**
 * decide-turn-ending.test.ts — how a turn ended, decided off the thread (#1122).
 *
 * Every fact about the NODE is read by the script itself now: the thread, the run
 * listing behind the dispatch question, the issue tree behind the park, the pull
 * request's own record of its head, and the node's closure. These tests give it those
 * answers through the fake `gh`, which is the only way to say what the thread holds —
 * a step output would be a fixture about the runner, and the runner's word about the
 * node is exactly what #1122 deleted.
 *
 * What is still an argument is the run's own account of itself: its outcome, the core's
 * ending word, whether it reported, the chain's count. `--run-id` names the ending this
 * run wrote, which is where the next holder is read from.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { linkHistoryRule, parseGithubOutput, postedBody, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const RUN_ID = "42";
const NODE = "5";

interface Result {
  status: number;
  out: Record<string, string>;
  stderr: string;
}

function run(args: string[], rules: FakeGhRule[] = [], type = "issue"): Result {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-turn-ending-"));
  const outputFile = join(dir, "out");
  writeFileSync(outputFile, "");
  try {
    const r = runWithFakeGh(
      scriptPath("decide-turn-ending.ts"),
      ["--number", NODE, "--type", type, "--run-id", RUN_ID, ...args],
      // cwd stays the repository: the roster `atomaton:next` is resolved against is the
      // real one under `.github/atomaton/agent-definitions`, and a hand-off to an agent
      // that does not exist reads as no hand-off — which would make every case below pass.
      { env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile }, rules },
    );
    return { status: r.status ?? -1, out: parseGithubOutput(readFileSync(outputFile, "utf8")), stderr: r.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** The thread, oldest first. */
const thread = (...comments: unknown[]): FakeGhRule => ({
  match: [`repos/owner/repo/issues/${NODE}/comments`, "--paginate"],
  stdout: JSON.stringify(comments),
});

/** A result comment this run wrote, with the ending and the hand-off it decided. */
const result = (ended: string, over: { run?: string; next?: string } = {}) => ({
  id: 900,
  body:
    "<!-- atomaton:agent=engineer -->\n" +
    "<!-- atomaton:changed=no -->\n" +
    `<!-- atomaton:ended=${ended} answers=0 run=${over.run ?? RUN_ID} -->\n` +
    (over.next === undefined ? "" : `<!-- atomaton:next=${over.next} -->\n`) +
    "\nDone.\n",
  created_at: "2024-01-01T00:00:00Z",
  user: { type: "Bot" },
});

/** A dispatch marker nobody has claimed: the thread asking for a run. */
const asking = {
  id: 800,
  body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=reviewer -->\nAtomaton: `reviewer` starting on this node.",
  created_at: "2024-01-01T00:00:00Z",
  user: { type: "Bot" },
};

/** The run listing, as `--json` prints it. */
const liveRun = (status: string) => ({
  match: ["run", "list", "atomaton-runner.yml"],
  stdout: JSON.stringify([{ databaseId: 77, displayTitle: `reviewer on #${NODE}`, status }]),
});

const runListingRefused = { match: ["run", "list", "atomaton-runner.yml"], code: 1, stdout: "boom" };

/**
 * An issue with `count` open children, each of them launched — the park's own signal
 * (#1118).
 *
 * Launched matters since #1278: an open child nobody started is not work in progress, so
 * it does not park, and a fixture meaning "the parent is held" has to say a run was
 * started on the child. Since #1283 it has to say an AGENT started it — a bare dispatch
 * marker is a person's run, and the parent does not wait for that — so the markers carry
 * `atomaton:dispatched-by`. The links come from the one graphql answer this file's fake
 * gives.
 */
const childrenOpen = (count: number, launched = true): FakeGhRule[] => [
  linkHistoryRule(Number(NODE), null),
  // The children's histories are asked for in ONE batched query, and the first rule that
  // matches answers it whole, so one rule carries every alias, the node's own included.
  ...(count === 0
    ? []
    : [
        {
          match: ["graphql", "n100: issueOrPullRequest(number: 100)"],
          stdout: JSON.stringify({
            data: {
              repository: Object.assign(
                {},
                JSON.parse(linkHistoryRule(Number(NODE), null).stdout ?? "{}").data.repository,
                ...Array.from({ length: count }, (_, index) => {
                  const rule = linkHistoryRule(100 + index, Number(NODE), {
                    title: "#",
                    comments: launched
                      ? [
                          {
                            createdAt: "2026-06-01T00:00:00Z", // after the link event (2026-01-01), so the link was there before work began
                            body:
                              "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\n" +
                              "<!-- atomaton:dispatched-by=atomaton -->\nAtomaton: `engineer` starting on this node.",
                            author: { __typename: "Bot", login: "atomaton" },
                          },
                        ]
                      : [],
                  });
                  return JSON.parse(rule.stdout ?? "{}").data.repository;
                }),
              ),
            },
          }),
        } satisfies FakeGhRule,
      ]),
  {
    match: ["graphql"],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            parent: null,
            subIssues: {
              nodes: Array.from({ length: count }, (_, index) => ({
                number: 100 + index,
                title: "#",
                state: "OPEN",
                labels: { nodes: [] },
              })),
            },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  },
  ...Array.from({ length: count }, (_, index) => ({
    match: [`repos/owner/repo/issues/${100 + index}/comments`],
    stdout: launched
      ? JSON.stringify([
          {
            id: 950 + index,
            body:
              "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\n" +
              "<!-- atomaton:dispatched-by=atomaton -->\nAtomaton: `engineer` starting on this node.",
            created_at: "2024-01-01T00:00:00Z",
            user: { type: "Bot" },
          },
        ])
      : "[]",
  })),
];

const treeRefused: FakeGhRule = { match: ["graphql"], code: 1, stdout: "boom" };

const PR_VIEW: FakeGhRule = {
  match: ["pr", "view", NODE],
  stdout: '{"state":"open","headRefOid":"abc1234","baseRefName":"main","labels":[]}',
};
const BRANCH_RULES: FakeGhRule = {
  match: ["rules/branches/main"],
  stdout: '[{"type":"required_status_checks","parameters":{"required_status_checks":[{"context":"check"}]}}]',
};
const checkRuns = (status: string, conclusion?: string): FakeGhRule => ({
  match: ["commits/abc1234/check-runs"],
  stdout: JSON.stringify({ check_runs: [{ name: "check", status, ...(conclusion === undefined ? {} : { conclusion }) }] }),
});

describe("decide-turn-ending.ts", () => {
  describe("the run's own account", () => {
    test("a failed outcome is `failed`, whatever the thread says", () => {
      const r = run(["--outcome", "failure"], [thread(result("handoff", { next: "engineer" }))]);
      expect(r.status).toBe(0);
      expect(r.out.ended).toBe("failed");
      expect(r.out.dispatch_to, "a failed run's message is a fragment, not a hand-off").toBe("");
    });

    test("a run that said nothing is published as such", () => {
      const r = run(["--outcome", "success", "--reported", "false"], [thread()]);
      expect(r.out.ended).toBe("no-report");
    });

    test("and a run that did leave a report is finished", () => {
      expect(run(["--outcome", "success", "--reported", "true"], [thread()]).out.ended).toBe("finished");
    });

    /** A person's stop outranks a run on its way: the ending is the stop. */
    test("a stopped run is `stopped`, even with a run on its way", () => {
      const r = run(["--outcome", "success", "--ended-because", "stopped"], [thread(asking), liveRun("in_progress")]);
      expect(r.out.ended).toBe("stopped");
    });
  });

  describe("who runs next, read off the ending comment", () => {
    /** The acceptance criterion: the hand-off is a fact on the thread, not a passed value. */
    test("this run's own `atomaton:next` is what dispatches", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(result("handoff", { next: "engineer" }))]);
      expect(r.out.ended).toBe("handed-off");
      expect(r.out.dispatch_to).toBe("engineer");
    });

    /**
     * The one that used to be impossible to get right: another run's hand-off, on the
     * same thread, is not this run's. The step outputs could not tell them apart — both
     * were read from this run's own text — and a stale tag would dispatch a successor
     * for a turn that never wrote one.
     */
    test("a hand-off another run wrote is not this run's dispatch", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(result("handoff", { run: "7", next: "engineer" }))]);
      expect(r.out.dispatch_to).toBe("");
    });

    test("an ending that named nobody dispatches nobody", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(result("done"))]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.dispatch_to).toBe("");
    });

    test("a name that no longer resolves to an agent is not a hand-off", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(result("handoff", { next: "nobody-by-that-name" }))]);
      expect(r.out.dispatch_to).toBe("");
    });

    /** The chain's ceiling refuses the same hand-off, and starts nobody. */
    test("the chain's limit publishes who would have run, and dispatches nobody", () => {
      const r = run(
        ["--outcome", "success", "--reported", "true", "--loop-limit-reached", "true"],
        [thread(result("handoff", { next: "engineer" }))],
      );
      expect(r.out.ended).toBe("chain-over");
      expect(r.out.dispatch_to).toBe("");
      expect(r.out.chain_over_to).toBe("engineer");
    });
  });

  describe("the dispatch still on its way, off the thread", () => {
    test("an unclaimed ask and a live run hold the node, and hand nobody anything", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(asking), liveRun("in_progress")]);
      expect(r.out.ended, "a run on another node is not a hand-off here (#449)").toBe("finished");
      expect(r.out.dispatch_to).toBe("");
    });

    /** "Nobody could tell" is not "nothing is coming" (#1105): the ending is still the run's own. */
    test("a listing that could not be read does not change the ending", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(asking), runListingRefused]);
      expect(r.out.ended).toBe("finished");
    });
  });

  describe("the park, read off the issue tree", () => {
    test("work open under the node keeps the guard", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), ...childrenOpen(2)]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.held_by_open_work).toBe("true");
    });

    /**
     * #1277/#1278: an open child nobody started is not work in progress. Nothing collects
     * it — no run is coming and no aggregation re-invocation fires — so the node is handed
     * back rather than parked, and the completion mention is what asks a person.
     */
    test("an open child nobody started does not park the node", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), ...childrenOpen(1, false)]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.held_by_open_work).toBe("false");
    });

    test("a tree nobody could read parks, and holds the node", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), treeRefused]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.held_by_open_work).toBe("true");
    });

    test("no children open is not a park", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), ...childrenOpen(0)]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.held_by_open_work).toBe("false");
    });

    /** A hand-off written over a park wins the dispatch, and the park still holds the node. */
    test("a hand-off outranks the park, and the node stays held", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [
        thread(result("handoff", { next: "engineer" })),
        ...childrenOpen(1),
      ]);
      expect(r.out.ended).toBe("handed-off");
      expect(r.out.dispatch_to).toBe("engineer");
      expect(r.out.held_by_open_work).toBe("true");
    });
  });

  describe("the checks a pull request still owes", () => {
    const prRun = (rules: FakeGhRule[], args: string[] = []) => run(["--outcome", "success", "--reported", "true", ...args], [thread(), PR_VIEW, BRANCH_RULES, ...rules], "pr");

    test("a required check still running is the wait, and asks for the arm", () => {
      const r = prRun([checkRuns("in_progress")]);
      expect(r.out.ended).toBe("awaiting-checks");
      expect(r.out.arm_checks).toBe("true");
    });

    test("checks that landed are not a wait", () => {
      const r = prRun([checkRuns("completed", "success")]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.arm_checks).toBe("false");
    });

    /** A red check is a decision to return, not a wait: no validation changes it. */
    test("a failing required check is a judgement, not a wait", () => {
      const r = prRun([checkRuns("completed", "failure")]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.arm_checks).toBe("false");
    });

    /** The record a merge leaves is the node's closure, and it outranks the check state. */
    test("a closed node is a judgement delivered, whatever the checks said", () => {
      const r = prRun([
        checkRuns("in_progress"),
        { match: [`repos/owner/repo/issues/${NODE}`], stdout: '{"state":"closed","labels":[]}' },
      ]);
      expect(r.out.ended).toBe("finished");
      expect(r.out.arm_checks).toBe("false");
    });
  });

  /**
   * It runs under `if: always()`, and the dispatch, the wait's arm and the limit's notice
   * all hang off the outputs it writes, so nothing here may throw.
   */
  test("a node nobody could read still decides an ending rather than failing", () => {
    const r = run(["--outcome", "success"], [threadRefused(), runListingRefused, treeRefused]);
    expect(r.status).toBe(0);
    // The park, not a finish: a tree nobody could read may hold work, and handing a node
    // back whose subtree is working is the error nothing collects (#1118).
    expect(r.out.ended).toBe("parked");
    expect(r.out.held_by_open_work).toBe("true");
  });
});

function threadRefused(): FakeGhRule {
  return { match: [`repos/owner/repo/issues/${NODE}/comments`, "--paginate"], code: 1, stdout: "boom" };
}

/**
 * #2211: an answer handing work to an agent over a red required check, carried through one
 * thread — the result comment, then the ending and dispatch read off what it posted, then
 * the step that reports a run which left no ending.
 */
describe("a hand-off over a red check, from the result comment to the dispatch", () => {
  const claimedAsk = {
    id: 810,
    body:
      "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=reviewer -->\n" +
      `Atomaton: \`reviewer\` starting on this pull request.\n<!-- atomaton:took=810 run=${RUN_ID} -->`,
    created_at: "2024-01-01T00:00:00Z",
    user: { type: "Bot" },
  };
  const activeRun: FakeGhRule = {
    match: ["actions/runs?head_sha=abc1234"],
    stdout: JSON.stringify({ workflow_runs: [{ name: "Validate", status: "in_progress" }] }),
  };
  const rulesRefused: FakeGhRule = { match: ["rules/branches/main"], code: 1, stdout: "boom" };
  const post: FakeGhRule = { match: ["comments", "POST"], stdout: "900" };
  const red = checkRuns("completed", "failure");

  function postAnswer(rules: FakeGhRule[]): string {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-handoff-"));
    try {
      const answer = join(dir, "answer.txt");
      const output = join(dir, "out");
      writeFileSync(answer, "/engineer\nBring the base in and push.");
      writeFileSync(output, "");
      const r = runWithFakeGh(
        scriptPath("post-result-comment.ts"),
        ["--number", NODE, "--type", "pr", "--agent", "reviewer", "--ask", "810", "--run-id", RUN_ID,
          "--reported", "true", "--run-url", "http://example.com/run/1", "--output", answer],
        { env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output }, rules },
      );
      expect(r.status, r.stderr).toBe(0);
      const posted = r.ghCalls.filter((call) => call.includes("--method") && call.includes("POST"));
      expect(posted, r.stderr).toHaveLength(1);
      return postedBody(posted[0]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("is posted and dispatched while another run is on the head, with no missing-ending notice", () => {
    const head = [PR_VIEW, BRANCH_RULES, red, activeRun];
    const body = postAnswer([thread(claimedAsk), ...head, post]);
    expect(body).toContain(`<!-- atomaton:ended=handoff answers=810 run=${RUN_ID} -->`);

    const after = thread(claimedAsk, { id: 900, body, created_at: "2024-01-01T00:00:01Z", user: { type: "Bot" } });
    const decided = run(["--outcome", "success", "--reported", "true"], [after, ...head], "pr");
    expect(decided.out.ended, decided.stderr).toBe("handed-off");
    expect(decided.out.dispatch_to).toBe("engineer");

    const closing = runWithFakeGh(
      scriptPath("report-cancelled-run.ts"),
      ["--number", NODE, "--agent", "reviewer", "--ask", "810", "--run-id", RUN_ID],
      { env: { GITHUB_REPOSITORY: "owner/repo" }, rules: [after, ...head, post] },
    );
    expect(closing.status, closing.stderr).toBe(0);
    expect(closing.ghCalls.filter((call) => call.includes("POST"))).toHaveLength(0);
  });

  test("is posted when the merge signals cannot be read and the check has concluded", () => {
    expect(postAnswer([thread(claimedAsk), PR_VIEW, rulesRefused, red, post])).toContain("/engineer");
  });
});
