/**
 * dispatch-targets.test.ts — which form a pull request's check workflow is started in,
 * and what happens when there is no form to start it in (#832).
 *
 * The assertion this file exists for is the ABSENCE of `--ref` on the shipped path,
 * whatever the declaration read answers. A dispatch at the pull request's branch runs
 * that branch's copy of the workflow and of every script it calls, so the pull request
 * judges itself. Reaching that form from a read that failed or found nothing was the
 * silent fallback #832 closed: it is now a refusal, and a refusal is something the step
 * exits on and the log names.
 *
 * Run through a subprocess, like `dispatch.test.ts` and `dispatch-cd.test.ts`: the
 * script reads `config.yaml` off its cwd and shells out to `gh`, and mutating either
 * inside the long-lived bun:test process has given wrong results before.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { ciDispatchArgs } from "./dispatch-targets.ts";
import {
  githubWrites,
  importable,
  makeConfigDir,
  removeTemp,
  runWithFakeGh,
  scriptPath,
  type FakeGhRule,
} from "../../entrypoints/machinery/testing/harness.ts";
import { rootPullReads } from "../../entrypoints/machinery/testing/fake-gh-env.ts";

const SHA = "4f2a1c0e9b7d3a5f6c8e0d1b2a3c4d5e6f708192";
const BRANCH = "atomaton/issue-832";

/** `gh workflow view --yaml`, cut down to the part that answers the question. */
const DECLARES_PR_HEAD = `
'on':
  workflow_dispatch:
    inputs:
      pr_head:
        type: string
`;

/** The default branch as a release BEFORE `pr_head` existed declares its workflow. */
const DECLARES_NO_PR_HEAD = `
'on':
  workflow_dispatch:
    inputs:
      ref:
        type: string
`;

interface Dispatch {
  status: number | null;
  stderr: string;
  /** The one `gh workflow run`, if one was made at all. */
  run?: string[];
  /** Whether the declaration was read. */
  viewed: boolean;
}

/**
 * Run `dispatch-ci.ts` with a config of the test's own, never this repository's.
 *
 * `view` is what `gh workflow view --yaml` answers; omitting it means the fake has no
 * rule for that call at all, so a probe made would show up as a failed read rather than
 * as a quiet answer.
 */
function dispatch(config: Record<string, unknown>, view?: { stdout?: string; code?: number }): Dispatch {
  const dir = makeConfigDir(config);
  try {
    const rules: FakeGhRule[] = [];
    if (view) rules.push({ match: ["workflow", "view"], ...view });
    rules.push({ match: ["workflow", "run"], stdout: "" });
    const r = runWithFakeGh(
      scriptPath("dispatch-ci.ts"),
      ["--repo", "o/r", "--pr-head", SHA, "--branch", BRANCH],
      { cwd: dir, rules },
    );
    return {
      status: r.status,
      stderr: r.stderr,
      run: r.ghCalls.find((call) => call[0] === "workflow" && call[1] === "run"),
      viewed: r.ghCalls.some((call) => call[0] === "workflow" && call[1] === "view"),
    };
  } finally {
    removeTemp(dir);
  }
}

describe("dispatch-ci.ts", () => {
  test("the shipped workflow is started at the default branch, with the head as its input", () => {
    const r = dispatch({}, { stdout: DECLARES_PR_HEAD });
    expect(r.status).toBe(0);
    const call = r.run ?? [];
    expect(call).toContain(DEFAULT_CI_WORKFLOW);
    expect(call, "the commit under test travels as data").toContain(`pr_head=${SHA}`);
    expect(call.join(" "), "a dispatch at the branch would run the pull request's own copy").not.toContain(
      "--ref",
    );
  });

  /**
   * The half #832 is about. A default branch whose check workflow does not declare
   * `pr_head` used to be dispatched AT the pull request's branch, which runs that
   * branch's workflow — the pull request judging itself, chosen by a read, reported by
   * nothing. There is no form that is safe instead, so nothing is started and the step
   * exits on the reason.
   */
  test("a default branch that does not declare the input is refused, not dispatched at the branch", () => {
    const r = dispatch({}, { stdout: DECLARES_NO_PR_HEAD });
    expect(r.run, "no form can check this commit out").toBeUndefined();
    expect(r.status, "nothing was started, and the step says so").toBe(1);
    expect(r.stderr).toContain("::error::");
    expect(r.stderr).toContain("does not declare the pr_head input");
  });

  /** The other half: a read that could not answer is not an answer of "not declared". */
  test("a declaration that cannot be read is refused with the read's failure, not fallen back from", () => {
    const r = dispatch({}, { code: 1, stdout: "HTTP 404: Not Found" });
    expect(r.run).toBeUndefined();
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("::error::");
    expect(r.stderr).toContain(`could not read ${DEFAULT_CI_WORKFLOW} at the default branch`);
  });

  /**
   * A project's own workflow, and the two shapes
   * `docs/how-to/keep-your-own-workflows.md`
   * documents for it: one that declares `pr_head` is started from the default branch with
   * the head commit as its input, exactly as the shipped one is. Dropping that form is not
   * this issue's to do, and it would leave a workflow that marks `pr_head` required
   * undispatched -- `--ref` names no inputs at all.
   */
  test("a project's own workflow that declares pr_head gets the default-branch form too", () => {
    const r = dispatch({ checks: { your_workflow: "mine.yml" } }, { stdout: DECLARES_PR_HEAD });
    expect(r.status).toBe(0);
    const call = r.run ?? [];
    expect(call).toContain("mine.yml");
    expect(call, "the commit under test travels as data, from their own workflow").toContain(`pr_head=${SHA}`);
    expect(call.join(" "), "their file at the pull request's branch would judge it").not.toContain("--ref");
  });

  /** The other documented shape: no `pr_head` declared, so their file runs from the branch. */
  test("a project's own workflow that declares no pr_head is started at the branch", () => {
    const r = dispatch({ checks: { your_workflow: "mine.yml" } }, { stdout: DECLARES_NO_PR_HEAD });
    expect(r.status).toBe(0);
    const call = r.run ?? [];
    expect(call).toContain("mine.yml");
    expect(call).toContain("--ref");
    expect(call, "the pull request's branch, as their file expects").toContain(BRANCH);
  });
});

/**
 * The two arguments a form cannot be built without.
 *
 * Answered without a `gh` call, which is why these are asserted here rather than through
 * the script: the script refuses an empty `--pr-head` or `--branch` before it starts,
 * and these are the refusals for a caller that reaches the shared code with one.
 */
describe("ciDispatchArgs' refusals", () => {
  test("no head commit cannot be turned into the head form", () => {
    const form = ciDispatchArgs("o/r", DEFAULT_CI_WORKFLOW, "", BRANCH);
    expect(form.form).toBe("refused");
    expect(form.form === "refused" ? form.kind : "").toBe("machinery");
    expect(form.form === "refused" ? form.reason : "").toContain("no head commit was given");
  });

  test("no branch cannot be turned into the branch form", () => {
    const form = ciDispatchArgs("o/r", "mine.yml", SHA, "");
    expect(form.form).toBe("refused");
    expect(form.form === "refused" ? form.kind : "").toBe("machinery");
    expect(form.form === "refused" ? form.reason : "").toContain("no branch was given");
  });
});

/**
 * One validation per head (#1318), which is the second half of #1316's report.
 *
 * Paths in one run start a validation for the same commit — `commit_and_push`, then
 * the arm behind a parked turn — and each dispatch cancels the one before it in the
 * workflow's `concurrency` group, so one push started several runs and all but one died
 * mid-flight. The funnel asks the two facts that answer "is this head
 * already being validated": the newest hold on the pull request (every dispatch path posts
 * one, naming its head) and a validation run that has not finished, created after that
 * hold. Anything it cannot read dispatches, because a spare run only costs a cancellation
 * while a wrongly skipped one costs a commit nothing validates.
 */
describe("dispatchPrValidation, one validation per head", () => {
  const HOLD_AT = "2026-10-24T09:00:00Z";
  /** The holds on the pull request, oldest first, as `--paginate` hands the thread over. */
  const holds = (...marks: { head: string; at?: string }[]): FakeGhRule => ({
    match: ["api", "repos/o/r/issues/7/comments"],
    stdout: JSON.stringify(
      marks.map((mark, index) => ({
        id: 900 + index,
        body: `<!-- atomaton:hold=validation head=${mark.head} ask=12 run=34 -->\nAtomaton: CI is running.`,
        created_at: mark.at ?? HOLD_AT,
        user: { type: "Bot" },
      })),
    ),
  });
  /** One hold: what a dispatch path posts before it starts anything, naming the head. */
  const hold = (head: string, at = HOLD_AT): FakeGhRule => holds({ head, at });
  /** A validation run for the pull request that has not finished, created at `at`. */
  const validating = (at: string): FakeGhRule => ({
    match: ["run", "list", "atomaton-validate-pr.yml"],
    stdout: JSON.stringify([{ databaseId: 4242, displayTitle: "#7", status: "in_progress", createdAt: at }]),
  });
  /** The pull request's changed files, which the workflow-change notice reads first. */
  const NO_FILES: FakeGhRule = { match: ["api", "pulls/7/files"], stdout: "[]" };
  /** A dispatch that GitHb accepts: the one `gh workflow run` this test counts. */
  const DISPATCHED: FakeGhRule = { match: ["workflow", "run"], stdout: "" };

  /** `dispatchPrValidation` called once, in a child process, with `rules` answering `gh`. */
  function once(options: { head?: string }, rules: FakeGhRule[]): { dispatched: boolean; calls: string[][] } {
    const dir = mkdtempSync(join(tmpdir(), "dispatch-pr-validation-"));
    const shim = join(dir, "shim.ts");
    writeFileSync(
      shim,
      `import { dispatchPrValidation } from "${join(import.meta.dir, "dispatch-targets.ts")}";
const started = dispatchPrValidation("o/r", 7, ${JSON.stringify(BRANCH)}, ${JSON.stringify({ head: options.head })});
console.log(JSON.stringify(started));
`,
    );
    try {
      const r = runWithFakeGh(shim, [], { rules: [NO_FILES, ...rules, DISPATCHED] });
      if (r.status !== 0) throw new Error(`child failed: ${r.stderr}`);
      return {
        dispatched: JSON.parse(r.stdout.trim()) as boolean,
        calls: r.ghCalls.filter((call) => call[0] === "workflow" && call[1] === "run"),
      };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("a head whose validation is already running starts no second run", () => {
    const answer = once({ head: SHA }, [hold(SHA), validating("2026-10-24T09:00:05Z")]);
    // True is "a validation for this head is on its way", which is what every caller's
    // boolean means — a reuse is not a failure to start one.
    expect(answer.dispatched).toBe(true);
    expect(answer.calls).toEqual([]);
  });

  test("no validation running for the head dispatches", () => {
    const answer = once({ head: SHA }, [hold(SHA)]);
    expect(answer.dispatched).toBe(true);
    expect(answer.calls).toHaveLength(1);
  });

  /** A push that moved the head: the live run is the one started BEFORE the new hold. */
  test("a run started before this head's hold is an older head's, and is not reused", () => {
    const answer = once({ head: SHA }, [hold(SHA), validating("2026-10-24T08:59:00Z")]);
    expect(answer.dispatched).toBe(true);
    expect(answer.calls).toHaveLength(1);
  });

  test("a hold naming another head is not this head's validation", () => {
    const answer = once({ head: SHA }, [hold("0000000000000000000000000000000000000000"), validating("2026-10-24T09:00:05Z")]);
    expect(answer.calls).toHaveLength(1);
  });

  /** Nothing to read the head off is not "already validating": it dispatches. */
  test("a caller that names no head always dispatches", () => {
    const answer = once({}, [hold(SHA), validating("2026-10-24T09:00:05Z")]);
    expect(answer.calls).toHaveLength(1);
  });

  /**
   * The reuse's own hold (#1320's review). A path that reuses a validation still posts a
   * hold, because "a validation is on its way" is true either way — and that hold is
   * newer than the run it is reusing. Anchored on the newest hold, the head's second
   * announcement made the live run look older than the head, and the next dispatch started
   * a run that cancelled it: the cancellation this rule exists to prevent, caused by the
   * rule itself. The earliest hold naming the head is the anchor, and a later one cannot
   * move it.
   */
  /** A run this dispatch made (created far in the future of any clock), and what its jobs read says. */
  const startedRun = (conclusion = ""): FakeGhRule => ({
    match: ["run", "list", "atomaton-validate-pr.yml"],
    stdout: JSON.stringify([
      { databaseId: 4242, displayTitle: "#7", status: conclusion ? "completed" : "queued", conclusion, createdAt: "2099-01-01T00:00:00Z" },
    ]),
  });
  const jobs = (answer: Partial<FakeGhRule>): FakeGhRule => ({ match: ["api", "runs/4242/jobs"], ...answer }) as FakeGhRule;

  test("a run with no jobs is started again, and stops at the limit", () => {
    const answer = once({ head: SHA }, [startedRun(), jobs({ stdout: '{"total_count":0}' })]);
    expect(answer.dispatched).toBe(true);
    // The first dispatch and two relaunches.
    expect(answer.calls).toHaveLength(3);
  });

  test("a run that died at startup is started again", () => {
    const answer = once({ head: SHA }, [startedRun("startup_failure")]);
    expect(answer.calls).toHaveLength(3);
  });

  test("a run with jobs is not started again", () => {
    const answer = once({ head: SHA }, [startedRun(), jobs({ stdout: '{"total_count":2}' })]);
    expect(answer.dispatched).toBe(true);
    expect(answer.calls).toHaveLength(1);
  });

  test("a jobs read that failed is not 'no jobs' and starts nothing again", () => {
    const answer = once({ head: SHA }, [startedRun(), jobs({ code: 1, stderr: "HTTP 404: Not Found" })]);
    expect(answer.dispatched).toBe(true);
    expect(answer.calls).toHaveLength(1);
  });

  test("a second hold for the same head does not make the live run look older than it", () => {
    const answer = once({ head: SHA }, [
      holds({ head: SHA, at: "2026-10-24T09:00:00Z" }, { head: SHA, at: "2026-10-24T09:00:10Z" }),
      validating("2026-10-24T09:00:05Z"),
    ]);
    expect(answer.dispatched).toBe(true);
    expect(answer.calls).toEqual([]);
  });
});

describe("the dispatches of a frozen pull request start nothing", () => {
  const FREEZE = { id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };

  test("dispatchPrValidation and dispatchMergeQueue return true and start no workflow on a frozen pull request", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-dispatch-targets-frozen-"));
    const shim = join(dir, "shim.ts");
    writeFileSync(
      shim,
      `import { dispatchMergeQueue, dispatchPrValidation } from "${importable(join(import.meta.dir, "dispatch-targets.ts"))}";
console.log(JSON.stringify({
  validation: dispatchPrValidation("o/r", 7, "atomaton/issue-7"),
  queue: dispatchMergeQueue("o/r", "main", 7),
}));
`,
    );
    try {
      const r = runWithFakeGh(shim, [], {
        rules: [
          { match: ["api", "repos/o/r/issues/7/comments"], stdout: JSON.stringify([FREEZE]) },
          ...rootPullReads(7),
          { match: ["workflow", "run"], stdout: "" },
        ],
      });
      expect(JSON.parse(r.stdout.trim() || "{}")).toEqual({ validation: true, queue: true });
      expect(githubWrites(r.ghCalls)).toEqual([]);
    } finally {
      removeTemp(dir);
    }
  });
});
