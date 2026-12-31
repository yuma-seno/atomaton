/**
 * request-path.test.ts — one thread carried through the four scripts that decide how often a
 * reviewer starts after an engineer's push: Post result comment → Decide how this turn ended
 * → Dispatch next agent → Validate PR.
 *
 * Each script is the real one, run against a fake `gh` whose thread is the comments the
 * earlier scripts actually wrote (`Thread.absorb`). Nothing about the thread is typed in by
 * hand after the first command, so a tag one script writes and another reads cannot drift
 * apart without a case here failing — which is what #1865 and int-agent-platform PR #22 were:
 * every script agreed with its own fixture and the four together started nobody.
 *
 * The scripts' own tests cover what each decides alone; this file holds the join.
 */
import { describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DISPATCHES_TAG, DISPATCH_TAG, ENDED_TAG, HOLD_TAG, TOOK_TAG } from "../../adapters/github/tags.ts";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import {
  commentWrites,
  linkHistoryRule,
  makeConfigDir,
  parseGithubOutput,
  runWithFakeGh,
  scriptPath,
  type FakeGhRule,
  type RunWithFakeGhResult,
} from "./testing/harness.ts";

const REPO = "o/r";
const PR = "7";
const CI = DEFAULT_CI_WORKFLOW;
/** The commit the engineer pushed, and the one CI then runs on. */
const PUSHED = "abc123def4567890abcdef1234567890abcdef12";
/** What the API still answers for the head in the seconds after the push. */
const STALE_HEAD = "0000000000000000000000000000000000000001";
const RUN_ID = "42";
const ASK_ID = 7;

interface ThreadComment {
  id: number;
  body: string;
  created_at: string;
  user: { type: "Bot" | "User"; login: string };
}

/** The comments on the pull request, as the earlier scripts left them. */
class Thread {
  readonly comments: ThreadComment[] = [];
  private clock = 0;

  add(body: string, user: ThreadComment["user"], id = 100 + this.comments.length): number {
    this.clock += 1;
    this.comments.push({ id, body, created_at: `2026-01-01T00:00:${String(this.clock).padStart(2, "0")}Z`, user });
    return id;
  }

  /** The id the next comment post will get; the fake answers it so a script can read its post back. */
  get nextId(): number {
    return 100 + this.comments.length;
  }

  /** Take on what a script wrote: its comments, and the ones it deleted. */
  absorb(calls: readonly (readonly string[])[]): void {
    for (const write of commentWrites(calls)) this.add(write.body, { type: "Bot", login: "atomaton" });
    for (const call of calls) {
      const deleted = call.includes("DELETE") ? /issues\/comments\/(\d+)/.exec(call.join(" "))?.[1] : undefined;
      if (deleted === undefined) continue;
      const at = this.comments.findIndex((c) => c.id === Number(deleted));
      if (at >= 0) this.comments.splice(at, 1);
    }
  }

  /** The thread's read and the post's answer, which every script here goes through. */
  rules(): FakeGhRule[] {
    return [
      { match: ["comments", "POST"], stdout: String(this.nextId) },
      { match: [`repos/${REPO}/issues/${PR}/comments`, "--paginate"], stdout: JSON.stringify(this.comments) },
    ];
  }
}

const bot = { type: "Bot", login: "atomaton" } as const;
const person = { type: "User", login: "yuma-seno" } as const;

/** What the API says about the pull request's head: the commit it has caught up to. */
/** The pull request's body, for the cases where it names an agent. */
let PR_BODY = "";
/** The run a start began, as GitHub answers it while that run works and after. */
let STARTED_RUN = "in_progress";
const startedRunRules = (): FakeGhRule[] => [
  {
    match: [`repos/${REPO}/actions/runs/43`],
    stdout: JSON.stringify({ status: STARTED_RUN, conclusion: STARTED_RUN === "completed" ? "success" : null, created_at: "2026-01-01T00:00:00Z" }),
  },
];
const pullRequestRules = (apiHead: string): FakeGhRule[] => [
  { match: ["pr", "view", PR, "headRefOid"], stdout: JSON.stringify({ headRefOid: apiHead, baseRefName: "main" }) },
  { match: ["pr", "view", PR], stdout: JSON.stringify({ headRefOid: apiHead, baseRefName: "main", body: PR_BODY }) },
  { match: [`repos/${REPO}/rules/branches/main`], stdout: "[]" },
];

function postResultComment(
  thread: Thread,
  apiHead: string,
  { agent = "engineer", answer = "Fixed the failing test.\n\n/reviewer\nPlease review the new commit.", head = [] as FakeGhRule[], runId = RUN_ID, ask = String(ASK_ID) } = {},
): void {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-path-post-"));
  try {
    writeFileSync(join(dir, "output.txt"), answer);
    const r = runWithFakeGh(
      scriptPath("post-result-comment.ts"),
      [
        "--number", PR, "--type", "pr", "--agent", agent, "--run-url", "http://example.com/run/42",
        "--output", join(dir, "output.txt"),
        "--run-id", runId, "--ask", ask, "--outcome", "success",
      ],
      { env: { GITHUB_REPOSITORY: REPO }, rules: [...thread.rules(), ...head, ...pullRequestRules(apiHead)] },
    );
    expect(r.status, r.stderr).toBe(0);
    thread.absorb(r.ghCalls);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function decideEnding(thread: Thread, apiHead: string, head: FakeGhRule[] = []): Record<string, string> {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-path-decide-"));
  try {
    const output = join(dir, "output");
    writeFileSync(output, "");
    const r = runWithFakeGh(
      scriptPath("decide-turn-ending.ts"),
      ["--number", PR, "--type", "pr", "--run-id", RUN_ID, "--outcome", "success", "--reported", "true"],
      { env: { GITHUB_REPOSITORY: REPO, GITHUB_OUTPUT: output }, rules: [...thread.rules(), ...head, ...pullRequestRules(apiHead)] },
    );
    expect(r.status, r.stderr).toBe(0);
    return parseGithubOutput(readFileSync(output, "utf8"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** The hand-off step, run as the runner runs it on the ending's `dispatch_to`. */
function dispatchNextAgent(
  thread: Thread,
  situation: "accepted" | "rate-limited",
  served: number | undefined = thread.comments.at(-1)?.id,
): RunWithFakeGhResult {
  const configDir = makeConfigDir({});
  try {
    const marker = thread.nextId;
    const read = [
      ...thread.comments,
      { id: marker, body: "<!-- atomaton:dispatch=reviewer -->", created_at: new Date().toISOString(), user: bot },
    ];
    const rules: FakeGhRule[] = [
      linkHistoryRule(Number(PR), null),
      { match: ["comments", "POST"], stdout: String(marker) },
      { match: ["api", `issues/${PR}/comments`], stdout: JSON.stringify(read) },
      situation === "rate-limited"
        ? { match: ["api", `repos/${REPO}/issues/${PR}`], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" }
        : { match: ["api", `repos/${REPO}/issues/${PR}`], stdout: JSON.stringify({ state: "open", labels: [] }) },
      { match: ["api", "DELETE"] },
      { match: ["workflow", "run"] },
    ];
    const r = runWithFakeGh(
      scriptPath("dispatch-agent.ts"),
      [
        "--agent", "reviewer", "--number", PR, "--type", "pr", "--repo", REPO, "--run-id", RUN_ID,
        "--ask", String(served), "--fulfils", String(served),
        "--context", "the engineer handed off",
      ],
      { cwd: configDir, rules },
    );
    expect(r.status, r.stderr).toBe(0);
    return r;
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

interface Verdict {
  out: Record<string, string>;
  /** The comments the script wrote. */
  posted: string[];
}

/** Validate PR on the pushed commit, with CI concluding `conclusion` on it. */
function validate(thread: Thread, conclusion: "success" | "failure"): Verdict {
  const ciRun = {
    id: 4242,
    status: "completed",
    conclusion,
    head_sha: PUSHED,
    display_title: `Atomaton Check on ${PUSHED}`,
    path: `.github/workflows/${CI}`,
    created_at: "2099-01-01T00:00:00Z",
    event: "workflow_dispatch",
  };
  const runs = JSON.stringify({ total_count: 1, workflow_runs: [ciRun] });
  const dir = mkdtempSync(join(tmpdir(), "atomaton-path-validate-"));
  const configDir = makeConfigDir({});
  try {
    // The producer's own answers: nothing to report about the deliverable, definitions or update.
    const files = Object.fromEntries(
      ["deliverable-report", "deliverable-cannot-check", "definitions-report", "update-overwrite-problems", "update-exempt", "update-unfetched"].map((name) => [name, join(dir, name)]),
    );
    for (const file of Object.values(files)) writeFileSync(file, "");
    const defDir = join(dir, "agent-definitions");
    mkdirSync(defDir);
    for (const agent of ["engineer", "reviewer"]) writeFileSync(join(defDir, `${agent}.md`), "");
    const headTree = join(dir, "pr-head");
    mkdirSync(headTree);
    const output = join(dir, "out");
    writeFileSync(output, "");
    const r = runWithFakeGh(
      scriptPath("validate-pull-request.ts"),
      [
        "--repo", REPO, "--number", PR, "--branch", "atomaton/issue-7", "--def-dir", defDir,
        "--deliverable-report", files["deliverable-report"]!, "--cannot-check", files["deliverable-cannot-check"]!,
        "--head-tree", headTree, "--definitions-report", files["definitions-report"]!,
        "--update-report", files["update-overwrite-problems"]!, "--update-exempt", files["update-exempt"]!, "--update-unfetched", files["update-unfetched"]!,
        "--asked-by-person", "true", "--timeout-seconds", "1",
        // CI's last job names its run; a red run nobody names is run again instead of judged.
        "--ci-run", "4242",
      ],
      {
        env: { GITHUB_OUTPUT: output, ATOMATON_MACHINERY_ROOT: configDir },
        rules: [
          ...thread.rules(),
          ...startedRunRules(),
          // The API has caught up by the time CI has run: the head is the pushed commit.
          ...pullRequestRules(PUSHED),
          // The verdict's mirror check. Unanswered, its write is retried for over a minute.
          { match: ["POST", "check-runs"], stdout: "{}" },
          { match: [`repos/${REPO}/actions/runs/4242`], stdout: JSON.stringify(ciRun) },
          { match: [`actions/workflows/${CI}/runs`], stdout: runs },
          { match: [`repos/${REPO}/commits/`], stdout: "2099-01-01T00:00:00Z" },
          { match: ["repos/o/r/issues/7"], stdout: PR_BODY || "just a body" },
          { match: ["workflow", "view", CI, "--yaml"], stdout: "on:\n  workflow_dispatch:\n    inputs:\n      pr_head:\n        required: true\n" },
          { match: ["workflow", "run"], stdout: "" },
        ],
      },
    );
    expect(r.status, r.stderr).toBe(0);
    return { out: parseGithubOutput(readFileSync(output, "utf8")), posted: commentWrites(r.ghCalls).map((write) => write.body) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
    rmSync(configDir, { recursive: true, force: true });
  }
}

/** A thread where a person asked the engineer, and the engineer pushed and handed off to the reviewer. */
function engineerPushed(apiHead: string): Thread {
  const thread = new Thread();
  thread.add("/engineer fix the failing test", person, ASK_ID);
  postResultComment(thread, apiHead);
  return thread;
}

const workflowRuns = (r: RunWithFakeGhResult) => r.ghCalls.filter((call) => call[0] === "workflow" && call[1] === "run");

describe("an engineer's push handed to the reviewer, through the four scripts", () => {
  for (const conclusion of ["success", "failure"] as const) {
    test(`the reviewer is dispatched once in total, at once, and CI's ${conclusion} starts nobody`, () => {
      const thread = engineerPushed(STALE_HEAD);
      const ending = decideEnding(thread, STALE_HEAD);
      expect(ending.ended).toBe("handed-off");
      expect(ending.dispatch_to).toBe("reviewer");
      expect(thread.comments.some((c) => c.body.includes("when=checks@"))).toBe(false);

      const dispatched = dispatchNextAgent(thread, "accepted");
      expect(workflowRuns(dispatched)).toHaveLength(1);
      thread.absorb(dispatched.ghCalls);

      const verdict = validate(thread, conclusion);
      // A verdict was reached: a parked validation would name nobody for another reason.
      expect(verdict.out.conclusion).toBe(conclusion);
      expect(verdict.out.next_agent).toBe("");
    }, 30_000);
  }

  test("validation of the pushed commit does not pick up a dispatch GitHub deferred", () => {
    const thread = engineerPushed(PUSHED);
    const dispatched = dispatchNextAgent(thread, "rate-limited");
    expect(dispatched.stderr).toContain("Could not dispatch reviewer");
    expect(workflowRuns(dispatched)).toHaveLength(0);
    thread.absorb(dispatched.ghCalls);

    expect(validate(thread, "success").out.next_agent).toBe("");
  }, 30_000);
});

/** A head with a workflow run still going on it: its checks are not in. */
const stillRunning: FakeGhRule[] = [
  { match: [`commits/${PUSHED}/check-runs`], stdout: JSON.stringify({ check_runs: [] }) },
  { match: [`actions/runs?head_sha=${PUSHED}`], stdout: JSON.stringify({ workflow_runs: [{ name: "Check", status: "in_progress" }] }) },
];

/** A thread where a run on the pull request ended while the head's checks were still running. */
function endedBeforeChecks(agent: string, answer: string): Thread {
  const thread = new Thread();
  thread.add("/reviewer", person, ASK_ID);
  thread.add(TOOK_TAG.write({ ask: ASK_ID, run: Number(RUN_ID) }), bot);
  postResultComment(thread, PUSHED, { agent, answer, head: stillRunning });
  return thread;
}

describe("a run that ended before the head's checks did", () => {
  for (const conclusion of ["success", "failure"] as const) {
    test(`the reviewer calling itself back is started by CI's ${conclusion}, not by its ending`, () => {
      const thread = endedBeforeChecks("reviewer", "The checks are still running.\n\n/reviewer\nLook again.");
      const ending = decideEnding(thread, PUSHED, stillRunning);
      expect(ending.ended).toBe("awaiting-checks");
      expect(ending.dispatch_to).toBe("");
      expect(ending.arm_checks).toBe("true");
      // The checks may have landed by the time the ending is decided: the comment's word holds.
      expect(decideEnding(thread, PUSHED).ended).toBe("awaiting-checks");

      expect(validate(thread, conclusion).out.next_agent).toBe("reviewer");
    }, 30_000);
  }

  test("a call to another agent is not held for the checks", () => {
    const thread = endedBeforeChecks("reviewer", "One defect.\n\n/engineer\nFix it.");
    expect(decideEnding(thread, PUSHED, stillRunning).dispatch_to).toBe("engineer");
  }, 30_000);

  test("naming nobody, green releases the pull request to a person", () => {
    const thread = endedBeforeChecks("reviewer", "The checks are still running.");
    const verdict = validate(thread, "success");
    expect(verdict.out.next_agent).toBe("");
    expect(verdict.out.hand_to_person).toBe("true");
    expect(verdict.out.park_record).not.toBe("");
    const released = verdict.posted.map((body) => ENDED_TAG.readProse(body)).find((ended) => ended?.verb === "done");
    // Naming the claim's ask is what closes it, so the guard stops taking comments down.
    expect(released?.answers).toBe(ASK_ID);
  }, 30_000);
});

/**
 * A pull request `create_pr` opened: the validation hold, and in the same comment the request
 * naming the reviewer and the commit the checks are for.
 */
function openedPullRequest(reviewer: string | undefined): Thread {
  const thread = new Thread();
  const request =
    reviewer === undefined
      ? ""
      : `<!-- atomaton:agent=engineer -->\n<!-- atomaton:next=${reviewer} -->\n<!-- atomaton:ended=waiting answers=0 run=0 to=agent when=checks@${PUSHED} -->\n`;
  thread.add(
    `${HOLD_TAG.write({ head: PUSHED, ask: ASK_ID, run: 42 })}\n${request}Atomaton: CI is running on this pull request; the result routes what happens next.`,
    bot,
  );
  return thread;
}

describe("a pull request opened with create_pr(reviewer=...), through Validate PR", () => {
  test("green starts the reviewer it named, claiming the hold", () => {
    const thread = openedPullRequest("reviewer");
    const verdict = validate(thread, "success");
    expect(verdict.out.next_agent).toBe("reviewer");
    expect(verdict.out.next_claim_kind).toBe("comment");
    expect(verdict.out.next_claim_id).toBe(String(thread.comments[0]!.id));
  }, 30_000);

  test("a hold written with next= before the upgrade still starts its reviewer on green", () => {
    const thread = new Thread();
    thread.add(HOLD_TAG.write({ head: PUSHED, ask: ASK_ID, run: 42, next: "reviewer", from: "engineer" }), bot);
    expect(validate(thread, "success").out.next_agent).toBe("reviewer");
  }, 30_000);

  test("red starts the reviewer it named, not the agent that opened the pull request", () => {
    expect(validate(openedPullRequest("reviewer"), "failure").out.next_agent).toBe("reviewer");
  }, 30_000);

  test("with nobody named, green starts nobody and gives the turn back over the hold", () => {
    const verdict = validate(openedPullRequest(undefined), "success");
    expect(verdict.out.next_agent).toBe("");
    expect(verdict.out.hand_to_person).toBe("true");
    expect(verdict.posted.some((body) => ENDED_TAG.readProse(body)?.verb === "done")).toBe(true);
  }, 30_000);

  test("a verdict that starts somebody leaves the hold to the run that claims it", () => {
    const verdict = validate(openedPullRequest("reviewer"), "success");
    expect(verdict.posted.some((body) => ENDED_TAG.readProse(body) !== undefined)).toBe(false);
  }, 30_000);
});

describe("red repeated on the same commit, through Validate PR", () => {
  // A re-run of the same red verdict reads the same thread and must reach the same
  // decision: the named agent, claiming the same request.
  test("a second red on the same commit starts the same reviewer for the same request", () => {
    const thread = openedPullRequest("reviewer");
    const first = validate(thread, "failure");
    const second = validate(thread, "failure");
    expect(first.out.next_agent).toBe("reviewer");
    expect(second.out.next_agent).toBe("reviewer");
    expect(second.out.next_claim_id).toBe(first.out.next_claim_id);
  }, 60_000);
});

/**
 * How many runs one request starts (#1872): every place that can start an agent gets its
 * chance — the ending's own dispatch, then Validate PR and the dispatch step it hands its
 * `next_agent` to, which checks the claim again — and the run that starts claims its ask
 * before the next validation reads the thread. A start is a `workflow run` call.
 */
interface Starts {
  steps: string[];
  starts: number;
}

/** The step after Validate PR: `dispatch-agent` with the claim the verdict named. The run's `ask`, or undefined when nothing started. */
function dispatchVerdict(thread: Thread, out: Record<string, string>): string | undefined {
  const configDir = makeConfigDir({});
  try {
    const kind = out.next_claim_kind ?? "";
    const r = runWithFakeGh(
      scriptPath("dispatch-agent.ts"),
      [
        "--agent", out.next_agent!, "--number", PR, "--type", "pr", "--repo", REPO, "--run-id", "9999",
        "--claim-kind", kind, "--claim-id", kind === "comment" ? (out.next_claim_id ?? "") : "",
        "--verdict-passed", out.verdict_passed ?? "false",
        "--context", "validation finished",
      ],
      {
        cwd: configDir,
        rules: [
          linkHistoryRule(Number(PR), null),
          { match: ["api", "DELETE"] },
          { match: ["comments", "POST"], stdout: String(thread.nextId) },
          { match: ["api", `repos/${REPO}/issues/${PR}`, "--jq"], stdout: PR_BODY },
          { match: [`issues/${PR}/comments`], stdout: JSON.stringify(thread.comments) },
          { match: ["api", `repos/${REPO}/issues/${PR}`], stdout: JSON.stringify({ state: "open", labels: [], body: PR_BODY }) },
          ...startedRunRules(),
          { match: ["workflow", "run"] },
        ],
      },
    );
    expect(r.status, r.stderr).toBe(0);
    thread.absorb(r.ghCalls);
    const run = workflowRuns(r)[0];
    return run === undefined ? undefined : (run.find((arg) => arg.startsWith("ask=")) ?? "ask=").slice("ask=".length);
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

/** The started run takes its ask; a body-started run mints its marker first (#636). Returns the ask. */
function startedRunClaims(thread: Thread, ask: string): number {
  const id =
    Number(ask) > 0
      ? Number(ask)
      : thread.add(`${DISPATCH_TAG.write("reviewer")}\n${DISPATCHES_TAG.write({ kind: "body" })}\nAtomaton: \`reviewer\` starting on this pull request.`, bot);
  thread.add(TOOK_TAG.write({ ask: id, run: 43 }), bot);
  return id;
}

/** Validate PR and its dispatch step, tallied. */
function validateAndDispatch(thread: Thread, conclusion: "success" | "failure", tally: Starts, label: string): string | undefined {
  const verdict = validate(thread, conclusion);
  for (const body of verdict.posted) thread.add(body, bot);
  if ((verdict.out.next_agent ?? "") === "") {
    tally.steps.push(`${label}: nobody`);
    return undefined;
  }
  const ask = dispatchVerdict(thread, verdict.out);
  tally.steps.push(`${label}: ${verdict.out.next_agent} ${ask === undefined ? "refused" : "started"}`);
  if (ask !== undefined) tally.starts += 1;
  return ask;
}

function checksAtEnding(state: "running" | "done", conclusion: string): FakeGhRule[] {
  const run = state === "running" ? { name: "Check", status: "in_progress", conclusion: null } : { name: "Check", status: "completed", conclusion };
  return [
    { match: [`commits/${PUSHED}/check-runs`], stdout: JSON.stringify({ check_runs: state === "running" ? [] : [run] }) },
    { match: [`actions/runs?head_sha=${PUSHED}`], stdout: JSON.stringify({ workflow_runs: [run] }) },
  ];
}

describe("one request starts one run, whichever place starts it (#1872)", () => {
  test.each([
    ["no checks yet", "success"],
    ["no checks yet", "failure"],
    ["checks running", "success"],
    ["checks running", "failure"],
    ["checks done", "success"],
    ["checks done", "failure"],
  ] as const)("an engineer's push handed to the reviewer, %s, CI %s: one start", (checks, conclusion) => {
    STARTED_RUN = "in_progress";
    const tally: Starts = { steps: [], starts: 0 };
    const thread = new Thread();
    thread.add("/engineer fix the failing test", person, ASK_ID);
    thread.add(TOOK_TAG.write({ ask: ASK_ID, run: Number(RUN_ID) }), bot);
    const head = checks === "no checks yet" ? [] : checksAtEnding(checks === "checks running" ? "running" : "done", conclusion);
    postResultComment(thread, PUSHED, { head });
    const ending = decideEnding(thread, PUSHED, head);
    let ask: string | undefined;
    if ((ending.dispatch_to ?? "") !== "") {
      const d = dispatchNextAgent(thread, "accepted");
      tally.starts += workflowRuns(d).length;
      thread.absorb(d.ghCalls);
      ask = String([...thread.comments].reverse().find((c) => c.body.includes("atomaton:dispatch="))?.id ?? "");
    }
    ask = validateAndDispatch(thread, conclusion, tally, "validation") ?? ask;
    expect(ask).toBeDefined();
    startedRunClaims(thread, ask!);
    validateAndDispatch(thread, conclusion, tally, "validation while the run works");
    // The ending names its `to` whatever the checks say (m2487), so the run is the ending's
    // and Validate PR leaves it alone -- not even a start the dispatch step then refuses.
    expect(ending.dispatch_to).toBe("reviewer");
    expect(tally.steps).toEqual(["validation: nobody", "validation while the run works: nobody"]);
    expect(tally.starts, tally.steps.join("; ")).toBe(1);
  }, 120_000);

  test.each(["success", "failure"] as const)(
    "create_pr(reviewer) with /reviewer in the body, CI %s: the body line does not start the reviewer again",
    (conclusion) => {
      STARTED_RUN = "in_progress";
      PR_BODY = "Fixes #1.\n\n/reviewer\nPlease review.";
      try {
        const tally: Starts = { steps: [], starts: 0 };
        const thread = openedPullRequest("reviewer");
        const ask = validateAndDispatch(thread, conclusion, tally, "validation");
        // The run's ask is the dispatch's marker, which records the hold it served.
        expect(thread.comments.find((c) => String(c.id) === ask)?.body).toContain(`atomaton:dispatches=${thread.comments[0]!.id} `);
        const id = startedRunClaims(thread, ask!);
        validateAndDispatch(thread, conclusion, tally, "validation while the reviewer works");
        postResultComment(thread, PUSHED, { agent: "reviewer", answer: "Looks good to me.", runId: "43", ask: String(id) });
        STARTED_RUN = "completed";
        validateAndDispatch(thread, conclusion, tally, "validation after the reviewer ended");
        expect(tally.steps).toEqual([
          "validation: reviewer started",
          "validation while the reviewer works: nobody",
          "validation after the reviewer ended: nobody",
        ]);
      } finally {
        PR_BODY = "";
      }
    },
    120_000,
  );
});

/**
 * The hand-off's marker and Validate PR's claim reaching for one request before any run has
 * taken it up (#2478): whichever goes first, the other starts nothing.
 */
describe("one request dispatched from both places before a run claims it (#2478)", () => {
  const claimOf = (ask: number) => ({ next_agent: "reviewer", next_claim_kind: "comment", next_claim_id: String(ask), verdict_passed: "true" });

  test("Validate PR dispatches first: the hand-off's marker dispatch starts nobody", () => {
    const thread = openedPullRequest("reviewer");
    const served = thread.comments[0]!.id;
    expect(dispatchVerdict(thread, claimOf(served))).toBeDefined();
    const second = dispatchNextAgent(thread, "accepted", served);
    expect(workflowRuns(second)).toEqual([]);
  }, 60_000);

  test("the hand-off's marker goes first: Validate PR starts nobody and writes nothing over the request", () => {
    const thread = openedPullRequest("reviewer");
    const served = thread.comments[0]!.id;
    thread.absorb(dispatchNextAgent(thread, "accepted", served).ghCalls);
    const before = thread.comments.map((comment) => comment.body);
    expect(dispatchVerdict(thread, claimOf(served))).toBeUndefined();
    expect(thread.comments.map((comment) => comment.body)).toEqual(before);
  }, 60_000);

  test("Validate PR dispatches twice: the second starts nobody", () => {
    const thread = openedPullRequest("reviewer");
    const served = thread.comments[0]!.id;
    expect(dispatchVerdict(thread, claimOf(served))).toBeDefined();
    expect(dispatchVerdict(thread, claimOf(served))).toBeUndefined();
  }, 60_000);
});
