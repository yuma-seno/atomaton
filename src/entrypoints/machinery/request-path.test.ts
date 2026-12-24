/**
 * request-path.test.ts — one thread carried through the four scripts that decide whether a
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
import { ENDED_TAG, HOLD_TAG } from "../../adapters/github/tags.ts";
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
/** The commit `commit_and_push` pushed, and the one CI then runs on. */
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
const pullRequestRules = (apiHead: string): FakeGhRule[] => [
  { match: ["pr", "view", PR, "headRefOid"], stdout: JSON.stringify({ headRefOid: apiHead, baseRefName: "main" }) },
  { match: ["pr", "view", PR], stdout: JSON.stringify({ headRefOid: apiHead, baseRefName: "main", body: "" }) },
  { match: [`repos/${REPO}/rules/branches/main`], stdout: "[]" },
];

function postResultComment(thread: Thread, apiHead: string): void {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-path-post-"));
  try {
    writeFileSync(join(dir, "output.txt"), "Fixed the failing test.\n\n/reviewer\nPlease review the new commit.");
    // The ops log is where `commit_and_push` recorded the sha it pushed: the value the
    // request waits on, which the API's own answer for the head must not replace.
    writeFileSync(join(dir, "ops.log"), JSON.stringify({ op: "commit_and_push", sha: PUSHED }) + "\n");
    const r = runWithFakeGh(
      scriptPath("post-result-comment.ts"),
      [
        "--number", PR, "--type", "pr", "--agent", "engineer", "--run-url", "http://example.com/run/42",
        "--output", join(dir, "output.txt"), "--ops-log", join(dir, "ops.log"),
        "--run-id", RUN_ID, "--ask", String(ASK_ID), "--outcome", "success",
      ],
      { env: { GITHUB_REPOSITORY: REPO }, rules: [...thread.rules(), ...pullRequestRules(apiHead)] },
    );
    expect(r.status, r.stderr).toBe(0);
    thread.absorb(r.ghCalls);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function decideEnding(thread: Thread, apiHead: string): Record<string, string> {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-path-decide-"));
  try {
    const output = join(dir, "output");
    writeFileSync(output, "");
    const r = runWithFakeGh(
      scriptPath("decide-turn-ending.ts"),
      ["--number", PR, "--type", "pr", "--run-id", RUN_ID, "--outcome", "success", "--reported", "true"],
      { env: { GITHUB_REPOSITORY: REPO, GITHUB_OUTPUT: output }, rules: [...thread.rules(), ...pullRequestRules(apiHead)] },
    );
    expect(r.status, r.stderr).toBe(0);
    return parseGithubOutput(readFileSync(output, "utf8"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/**
 * The hand-off step, run as the runner runs it. The ending after a push names no agent to
 * dispatch (the request waits for the checks), so the runner skips this step; the cases
 * below run it anyway, with the answer GitHub gave, because what Validate PR does must not
 * depend on how a dispatch the ending did not need to make would have gone.
 */
function dispatchNextAgent(thread: Thread, situation: "rate-limited" | "another-request-outstanding"): RunWithFakeGhResult {
  const configDir = makeConfigDir({});
  try {
    // The request this dispatch serves is the thread's newest one, until another agent's
    // hand-off lands after it: a request `requestOf` returns as waiting that this dispatch
    // is not serving, so it loses to it. Both stay on the thread afterwards, as on GitHub.
    const served = thread.comments.at(-1)?.id;
    if (situation === "another-request-outstanding") {
      thread.add(
        `<!-- atomaton:agent=atomaton -->\n<!-- atomaton:next=reviewer -->\n<!-- atomaton:ended=waiting answers=0 run=1 to=agent when=checks@${PUSHED} -->`,
        bot,
      );
      // Recent: a wait older than the stale-ask grace is no longer a request, and the
      // dispatch goes ahead — the other outcome, which is not what this case is about.
      // The standing-ask judgement reads the thread's command too, so every comment is recent.
      for (const comment of thread.comments) comment.created_at = new Date().toISOString();
    }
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
      ["deliverable-report", "deliverable-cannot-check", "definitions-report", "update-overwrite-problems", "update-exempt"].map((name) => [name, join(dir, name)]),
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
        "--update-report", files["update-overwrite-problems"]!, "--update-exempt", files["update-exempt"]!,
        "--asked-by-person", "true", "--timeout-seconds", "1",
      ],
      {
        env: { GITHUB_OUTPUT: output, ATOMATON_MACHINERY_ROOT: configDir },
        rules: [
          ...thread.rules(),
          // The API has caught up by the time CI has run: the head is the pushed commit.
          ...pullRequestRules(PUSHED),
          // The verdict's mirror check. Unanswered, its write is retried for over a minute.
          { match: ["POST", "check-runs"], stdout: "{}" },
          { match: [`actions/workflows/${CI}/runs`], stdout: runs },
          { match: [`repos/${REPO}/commits/`], stdout: "2099-01-01T00:00:00Z" },
          { match: ["repos/o/r/issues/7"], stdout: "just a body" },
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

describe("an engineer's push handed to the reviewer, through the four scripts", () => {
  test("the head the API still shows is not what the request waits on: green starts the reviewer", () => {
    const thread = engineerPushed(STALE_HEAD);
    const ending = decideEnding(thread, STALE_HEAD);
    // The turn is over, and nothing is dispatched yet: the reviewer waits for the checks.
    expect(ending.ended).toBe("handed-off");
    expect(ending.dispatch_to).toBe("");

    const verdict = validate(thread, "success");
    expect(verdict.out.next_agent).toBe("reviewer");
    expect(verdict.out.next_claim_kind).toBe("comment");
  }, 30_000);

  test("a dispatch GitHub deferred leaves the request waiting, and green starts the reviewer", () => {
    const thread = engineerPushed(PUSHED);
    const dispatched = dispatchNextAgent(thread, "rate-limited");
    expect(dispatched.stderr).toContain("Could not dispatch reviewer");
    expect(dispatched.ghCalls.some((call) => call[0] === "workflow")).toBe(false);
    thread.absorb(dispatched.ghCalls);

    expect(validate(thread, "success").out.next_agent).toBe("reviewer");
  }, 30_000);

  test("a dispatch refused for an outstanding request leaves the request waiting, and green starts the reviewer", () => {
    const thread = engineerPushed(PUSHED);
    const dispatched = dispatchNextAgent(thread, "another-request-outstanding");
    expect(dispatched.ghCalls.some((call) => call[0] === "workflow")).toBe(false);
    thread.absorb(dispatched.ghCalls);

    expect(validate(thread, "success").out.next_agent).toBe("reviewer");
  }, 30_000);

  test("red starts the engineer who pushed, not the reviewer", () => {
    const thread = engineerPushed(STALE_HEAD);
    expect(validate(thread, "failure").out.next_agent).toBe("engineer");
  }, 30_000);
});

/**
 * A pull request `create_pr` opened: the validation hold, and in the same comment the request
 * naming the reviewer, the agent that opened it and the commit the checks are for.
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

  test("red starts the agent that opened the pull request, not the reviewer", () => {
    expect(validate(openedPullRequest("reviewer"), "failure").out.next_agent).toBe("engineer");
  }, 30_000);

  test("with nobody named, green starts nobody and gives the turn back over the hold", () => {
    const verdict = validate(openedPullRequest(undefined), "success");
    expect(verdict.out.next_agent).toBe("");
    expect(verdict.posted.some((body) => ENDED_TAG.readProse(body)?.verb === "done")).toBe(true);
  }, 30_000);

  test("a verdict that starts somebody leaves the hold to the run that claims it", () => {
    const verdict = validate(openedPullRequest("reviewer"), "success");
    expect(verdict.posted.some((body) => ENDED_TAG.readProse(body) !== undefined)).toBe(false);
  }, 30_000);
});

describe("red repeated on the same commit, through Validate PR", () => {
  // A re-run of the same red verdict reads the same thread and must reach the same
  // decision: the agent who pushed, claiming the same request — never the reviewer.
  test("a second red on the same commit starts the same engineer for the same request", () => {
    const thread = engineerPushed(PUSHED);
    const first = validate(thread, "failure");
    const second = validate(thread, "failure");
    expect(first.out.next_agent).toBe("engineer");
    expect(second.out.next_agent).toBe("engineer");
    expect(second.out.next_claim_id).toBe(first.out.next_claim_id);
  }, 60_000);
});
