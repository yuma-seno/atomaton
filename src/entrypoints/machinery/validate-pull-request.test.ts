import { queueRecordBody } from "../../adapters/github/merge-queue-thread.ts";
import { turnCommentBody } from "../../adapters/github/turn-comment.ts";
import { describe, expect, test } from "bun:test";
import { readers } from "../../adapters/github/thread.ts";
import { askStanding, latestRequest } from "../../domain/work/thread.ts";
import { requestEntryOfBody } from "../../adapters/github/request-thread.ts";
import { requestOf } from "../../domain/work/request.ts";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { FAKE_GH_IMPL } from "./testing/fake-gh-env.ts";
import { AGENT_TAG, CHANGED_TAG, DEFINITION_DIFF_TAG, ENDED_TAG, LLM_CONTEXT_TAG, NEXT_ON_RED_TAG, NEXT_TAG, REPORT_HEAD_TAG } from "../../adapters/github/tags.ts";
import {
  hermeticEnv,
  makeConfigDir,
  parseGithubOutput,
  removeTemp,
  runWithFakeGh,
  scriptPath,
  type FakeGhRule,
  postedBody,
} from "./testing/harness.ts";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { ciWaitSummary } from "../../domain/delivery/ci-wait.ts";
import { MIRROR_EXTERNAL_ID } from "../../domain/delivery/standing-verdict.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import type { RunJob } from "../../domain/delivery/unfetched.ts";
import { findReusableCiRun, pickDispatchedRun } from "./validate-pull-request.ts";
import { ASSET_NAME } from "./lib/release-files.ts";
import { BASE, TARGET, TARGET_PATHS, overwriteHistory } from "./testing/overwrite-history.ts";
import { zipOf } from "./testing/update-fixture.ts";
import { reportsFor, verifyOverwrite } from "./verify-update-overwrite.ts";

/**
 * The workflow this fixture's config resolves to: the script reads `checks.your_workflow`
 * with the shipped name as its fallback, and the fixture declares no own workflow.
 *
 * It was a made-up `ci.yml` until #836 moved the name out of the step and into the
 * script. That was harmless while nothing compared it -- `ciDispatchArgs` reads the name
 * to tell a project's own workflow from the shipped one, and the stand-in chose the wrong
 * arm the moment that landed.
 */
const CI = DEFAULT_CI_WORKFLOW;

type Run = Parameters<typeof pickDispatchedRun>[0][number];
type CiRun = Parameters<typeof findReusableCiRun>[0][number];

function run(overrides: Partial<Run> = {}): Run {
  return {
    id: 1,
    status: "completed",
    conclusion: "success",
    head_sha: "abc123",
    // A run of the old form, dispatched AT the head: the title says nothing about it.
    display_title: "Atomaton Check",
    created_at: "2026-08-15T10:00:00Z",
    event: "workflow_dispatch",
    ...overrides,
  };
}

function ciRun(overrides: Partial<CiRun> = {}): CiRun {
  return {
    ...run(),
    path: ".github/workflows/atomaton-check.yml",
    ...overrides,
  };
}

/**
 * What the guard would do with a person's comment on this thread, through the real reader.
 *
 * In a child process for the reason `adapters/github/thread.test.ts` gives: the `gh` seam
 * is an environment variable and a running process does not see one set after it started.
 * The answer a test here asks for is `removed` — whose turn the thread's shaping leaves —
 * so no test has to re-derive the guard's rule beside the rule itself.
 */
function judgedByGuard(thread: unknown[], commentId: number): { removed: boolean; holder: string } {
  const script = `
    const { commentWouldBeRemoved } = await import(${JSON.stringify(join(import.meta.dir, "../../adapters/github/thread.ts"))});
    const answer = commentWouldBeRemoved("o/r", 7, ${commentId});
    process.stdout.write(JSON.stringify({ removed: answer.removed, holder: answer.holder }));
  `;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify([{ match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(thread) }]),
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
    },
  });
  const out = proc.stdout.toString();
  if (proc.exitCode !== 0) throw new Error(`the guard's read failed: ${proc.stderr.toString() || out}`);
  return JSON.parse(out);
}

// `gh workflow run` returns nothing identifying the run it started, so it has to
// be recognised afterwards. Everything here is about not adopting the wrong one.
describe("pickDispatchedRun", () => {
  test("finds the run dispatched for this commit", () => {
    const picked = pickDispatchedRun([run({ id: 7 })], "abc123", "2026-08-15T09:59:00Z");
    expect(picked?.id).toBe(7);
  });

  // The case that makes matching on SHA rather than branch worth it: a human
  // pushing to the same branch while an agent works produces a different commit,
  // and its run must not be read as this validation's result.
  test("ignores a run for a different commit on the same branch", () => {
    const picked = pickDispatchedRun([run({ head_sha: "def456" })], "abc123", "2026-08-15T09:59:00Z");
    expect(picked).toBeUndefined();
  });

  test("ignores runs that predate the dispatch", () => {
    const earlier = run({ created_at: "2026-08-15T09:00:00Z" });
    expect(pickDispatchedRun([earlier], "abc123", "2026-08-15T09:59:00Z")).toBeUndefined();
  });

  // A `pull_request` run sits on the same commit, held at `action_required`.
  // Adopting it would read the hold as this validation's verdict.
  test("ignores runs from other events", () => {
    const held = run({ event: "pull_request", status: "completed", conclusion: "action_required" });
    expect(pickDispatchedRun([held], "abc123", "2026-08-15T09:59:00Z")).toBeUndefined();
  });

  test("takes the newest when a commit was validated more than once", () => {
    const runs = [
      run({ id: 1, created_at: "2026-08-15T10:00:00Z" }),
      run({ id: 2, created_at: "2026-08-15T10:05:00Z" }),
    ];
    expect(pickDispatchedRun(runs, "abc123", "2026-08-15T09:59:00Z")?.id).toBe(2);
  });

  test("reports a run that is still going rather than hiding it", () => {
    const picked = pickDispatchedRun([run({ status: "in_progress", conclusion: null })], "abc123", "2026-08-15T09:59:00Z");
    expect(picked?.status).toBe("in_progress");
    expect(picked?.conclusion).toBeNull();
  });

  // The form CI is dispatched in now: the run is on the DEFAULT branch, so `head_sha`
  // is that branch's head and the pull request's commit is only in the title. A reader
  // that still matched `head_sha` would never find the run it started, wait out the
  // timeout, and write a failing check for a commit nothing was wrong with.
  test("finds a run dispatched from the default branch, which names the head in its title", () => {
    const fromDefault = run({
      id: 11,
      head_sha: "defaultbranchhead",
      display_title: "Atomaton Check on abc123",
    });
    expect(pickDispatchedRun([fromDefault], "abc123", "2026-08-15T09:59:00Z")?.id).toBe(11);
  });

  // The other pull request's run of the same workflow: same branch, different commit.
  test("ignores a default-branch dispatch that names a different head", () => {
    const other = run({ head_sha: "defaultbranchhead", display_title: "Atomaton Check on def456" });
    expect(pickDispatchedRun([other], "abc123", "2026-08-15T09:59:00Z")).toBeUndefined();
  });
});

/**
 * CI is dispatched more than once for the same commit -- `create_pr`,
 * `commit_and_push`, a person's `/agent` comment, and `check_merge_readiness` each
 * start a validation -- and each used to run CI again from scratch. This is the
 * reader that lets a validation adopt what is already there instead.
 *
 * Only a pass is adopted (#811). What CI checks depends on the default branch as well
 * as on this tree, so a red run can stay red after main is fixed -- and the head does
 * not move when main does, so nothing ever asks the question again. A failure is
 * therefore re-dispatched, not reported again.
 *
 * Its candidate list spans two events, and #471 is why. A person's `/reviewer` on a
 * pull request whose own `pull_request` run had already gone green dispatched a
 * second run for the same commit and posted "CI is running" under a page of green
 * checks. The green was there; this reader was looking at one event only.
 */
describe("findReusableCiRun", () => {
  const ci = "atomaton-check.yml";

  test("finds a completed run for this commit and workflow", () => {
    const found = findReusableCiRun([ciRun({ id: 9 })], ci, "abc123");
    expect(found?.id).toBe(9);
    expect(found?.conclusion).toBe("success");
  });

  // The whole point: a run that already exists is reused rather than duplicated.
  test("finds a run that is still going, so it can be waited for", () => {
    const found = findReusableCiRun([ciRun({ status: "in_progress", conclusion: null })], ci, "abc123");
    expect(found?.status).toBe("in_progress");
  });

  // A different commit is a different verdict, and reusing it would report the
  // previous head's result as this one's.
  test("ignores a run for a different commit", () => {
    expect(findReusableCiRun([ciRun({ head_sha: "def456" })], ci, "abc123")).toBeUndefined();
  });

  // A repository with its own CI names it in `checks.your_workflow`; a run of the
  // shipped workflow is not that project's verdict.
  test("ignores a run of a different workflow", () => {
    const other = ciRun({ path: ".github/workflows/other.yml" });
    expect(findReusableCiRun([other], ci, "abc123")).toBeUndefined();
  });

  // A `pull_request` run sits on the same commit held at `action_required` -- GitHub
  // holds a workflow a bot's pull request triggered. Adopting it would read the hold
  // as a verdict.
  test("ignores a held pull_request run on the same commit", () => {
    const held = ciRun({ event: "pull_request", conclusion: "action_required" });
    expect(findReusableCiRun([held], ci, "abc123")).toBeUndefined();
  });

  // #471: a person's `/reviewer` arrived on a pull request whose own `pull_request`
  // run was already green. Only `workflow_dispatch` runs were candidates, so that
  // green was invisible, CI was dispatched a second time, and the thread said "CI is
  // running" under a page of green checks.
  test("reuses a green pull_request run for this commit", () => {
    const green = ciRun({ id: 4, event: "pull_request", status: "completed", conclusion: "success" });
    expect(findReusableCiRun([green], ci, "abc123")?.conclusion).toBe("success");
  });

  // #811. A failure is a verdict about something, and not necessarily about this tree:
  // reusing it is what kept a commit red after the default branch it depends on was
  // fixed. The caller dispatches instead.
  test("does not reuse a failed run, whichever event produced it", () => {
    for (const event of ["workflow_dispatch", "pull_request"]) {
      const red = ciRun({ id: 5, event, status: "completed", conclusion: "failure" });
      expect(findReusableCiRun([red], ci, "abc123"), event).toBeUndefined();
    }
  });

  // The three conclusions GitHub reports as not-failing all count as a pass, so a
  // commit whose CI was skipped is not dispatched a second time for nothing.
  test("reuses a run that passed without running", () => {
    for (const conclusion of ["skipped", "neutral"]) {
      const passed = ciRun({ event: "pull_request", status: "completed", conclusion });
      expect(findReusableCiRun([passed], ci, "abc123")?.conclusion, conclusion).toBe(conclusion);
    }
  });

  // A cancelled run was superseded, not judged, so it is no verdict. It must not be
  // waited for either: it is already completed, so there is nothing left to wait on.
  test("ignores a cancelled run", () => {
    const cancelled = ciRun({ event: "pull_request", status: "completed", conclusion: "cancelled" });
    expect(findReusableCiRun([cancelled], ci, "abc123")).toBeUndefined();
  });

  // A `pull_request` run in flight is not waited for. The held one never counts down,
  // so waiting on it would burn the whole timeout and report no conclusion where a
  // dispatch would have answered in minutes.
  test("does not wait for a pull_request run in flight", () => {
    const running = ciRun({ event: "pull_request", status: "in_progress", conclusion: null });
    expect(findReusableCiRun([running], ci, "abc123")).toBeUndefined();
  });

  // A concluded run answers the question whether or not something else is still
  // going: waiting for a second run of the same workflow on the same commit learns
  // nothing.
  test("prefers a concluded run to one still going, whichever is newer", () => {
    const runs = [
      ciRun({ id: 1, event: "pull_request", status: "completed", conclusion: "success", created_at: "2026-08-15T09:00:00Z" }),
      ciRun({ id: 2, status: "in_progress", conclusion: null, created_at: "2026-08-15T10:00:00Z" }),
    ];
    expect(findReusableCiRun(runs, ci, "abc123")?.id).toBe(1);
  });

  // The mirror is judged against the newest run that judged the commit, so a pass older than
  // that run's failure must not be adopted: the mirror would stand on a pass the latest run
  // contradicts and every patrol would validate again.
  test("does not adopt a pass that an older-started failure's newer run contradicts", () => {
    const runs = [
      ciRun({ id: 1, display_title: "Atomaton Check on abc123", conclusion: "success", created_at: "2026-08-15T09:00:00Z" }),
      ciRun({ id: 2, display_title: "Atomaton Check on abc123", conclusion: "failure", created_at: "2026-08-15T10:00:00Z" }),
    ];
    expect(findReusableCiRun(runs, ci, "abc123")).toBeUndefined();
  });

  // A Re-run moves `run_started_at` and not `created_at`: the run created first but
  // re-run last is the newest, so its pass is the verdict and the later-created failure is not.
  test("a pass re-run after a failure that was created later is adopted", () => {
    const runs = [
      ciRun({ id: 1, display_title: "Atomaton Check on abc123", conclusion: "success", created_at: "2026-08-15T09:00:00Z", run_started_at: "2026-08-15T12:00:00Z" }),
      ciRun({ id: 2, display_title: "Atomaton Check on abc123", conclusion: "failure", created_at: "2026-08-15T10:00:00Z" }),
    ];
    expect(findReusableCiRun(runs, ci, "abc123")?.id).toBe(1);
  });

  // The other half of #811: with the failure out of the way, a run somebody already
  // started is the one worth waiting for. Dispatching a third would duplicate what is
  // already counting down.
  test("waits for a run in flight when the only concluded run failed", () => {
    const runs = [
      ciRun({ id: 1, status: "completed", conclusion: "failure", created_at: "2026-08-15T10:00:00Z" }),
      ciRun({ id: 2, status: "in_progress", conclusion: null, created_at: "2026-08-15T11:00:00Z" }),
    ];
    expect(findReusableCiRun(runs, ci, "abc123")?.id).toBe(2);
  });

  test("takes the newest when the commit has several runs", () => {
    const runs = [
      ciRun({ id: 1, created_at: "2026-08-15T10:00:00Z" }),
      ciRun({ id: 2, created_at: "2026-08-15T10:05:00Z" }),
    ];
    expect(findReusableCiRun(runs, ci, "abc123")?.id).toBe(2);
  });
});

/**
 * The "CI is running" comment, as the whole script posts it with a fake `gh`
 * answering.
 *
 * Neither half of the behaviour is reachable from the pure functions: the reuse
 * decision and the post live in `runCiAndWait`'s poll loop, so these run the script
 * the way the validate workflow does. `--timeout-seconds 1` bounds the wait -- the
 * poll interval is 10s, so one loop iteration is one test's worth, and the timeout
 * path reports "no conclusion" rather than hanging.
 *
 * The runs-list answer is read more than once -- the reuse check, then a poll -- and
 * `attempt` is what makes those different answers: first read, then poll. It is
 * counted per rule in the fake, so the fixtures here are per-test and exact.
 */
describe("notifyCiWaiting, through the whole script", () => {
  const RUN_ID = 4242;
  const OWN_RUN_ID = 999;

  /** The answer to the read of a run's jobs with their steps, one job per line. */
  const jobRules = (run: number, jobs: RunJob[] | undefined): FakeGhRule[] =>
    jobs === undefined
      ? []
      : [{ match: [`actions/runs/${run}/jobs`, "steps"], stdout: jobs.map((job) => JSON.stringify(job)).join("\n") }];

  const stoppedAt = (name: string, step: string, conclusion = "cancelled"): RunJob => ({
    name,
    conclusion,
    steps: [
      { name: "Set up job", conclusion: "success" },
      { name: step, conclusion },
    ],
  });
  const HEAD = "abc123def4567890abcdef1234567890abcdef12";

  /** One run as the Actions API lists it. */
  function ciActionRun(status: string, conclusion: string | null, event = "workflow_dispatch"): Record<string, unknown> {
    return {
      id: RUN_ID,
      status,
      conclusion,
      head_sha: HEAD,
      // The title of a run dispatched for this head; empty when the run is GitHub's own
      // `pull_request` run, which records the head in `head_sha` and nothing else.
      display_title: "Atomaton Check on " + HEAD,
      path: `.github/workflows/${CI}`,
      // Far past any test's clock: `pickDispatchedRun` filters `created_at >= since`,
      // and `since` is the script's own start time.
      created_at: "2099-01-01T00:00:00Z",
      event,
    };
  }

  /**
   * The red-verdict fixture: a commit whose CI already concluded failure, and whose
   * re-dispatch concludes failure again.
   *
   * Both halves matter since #811. A failure is no longer adopted, so a red conclusion
   * can only arrive from a run the validation itself dispatched -- and the failed run
   * already on the commit is the shape the reported incident had.
   */
  const redVerdict = { existing: ciActionRun("completed", "failure"), poll: ciActionRun("completed", "failure") };

  /**
   * The request a validation advances: the engineer's ending, addressed to `to`, waiting for the
   * checks of HEAD. Green, red or no-conclusion, it starts
   * the reviewer it names.
   */
  const requestWaiting = (to: "agent" | "person" | "subtree" = "agent", sha: string = HEAD) => [
    {
      id: 10,
      body: [
        AGENT_TAG.write("engineer"),
        ...(to === "agent" ? [NEXT_TAG.write("reviewer")] : []),
        ENDED_TAG.write({ verb: "handoff", answers: 1, run: 2, to, checksSha: sha }),
      ].join("\n"),
      user: { type: "Bot" },
    },
  ];

  /** The run listing and the pull request's state: what has to be readable for the turn to be handed back. */
  const readable: FakeGhRule[] = [
    { match: ["run", "list"], stdout: "[]" },
    // Read back by the label move that goes with the hand-over.
    {
      match: ["repos/o/r/issues/7"],
      notMatch: ["comments", "/labels"],
      stdout: JSON.stringify({ state: "open", body: "", labels: [], user: { login: "o", type: "User" } }),
    },
    { match: ["issue", "comment"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" },
  ];

  interface Validation {
    status: number | null;
    /** Every comment posted, as the `--body` each `gh issue comment` carried. */
    comments: string[];
    /** Every argv `gh` was invoked with, so a missing dispatch is assertable. */
    ghCalls: string[][];
    /** The script's own log, where its warnings and error annotations land. */
    stderr: string;
    /** Where the GitHub annotations a shared module prints land. */
    stdout: string;
    out: Record<string, string>;
  }

  /**
   * Run the whole script once.
   *
   * `existing` is what the reuse check (the first runs-list read) sees: a run this
   * validation may adopt or wait for, or nothing when CI must be dispatched.
   *
   * `poll` is what the read inside the wait sees. It is a run still going by default,
   * because `--timeout-seconds 1` ends the wait after one iteration and that is the one
   * shape reached here. A test about a red verdict passes it completed: since #811 a
   * failure is re-asked rather than adopted, so a red conclusion only ever arrives from
   * a run this call dispatched.
   */
  function runValidation(options: {
    existing?: Record<string, unknown>;
    poll?: Record<string, unknown>;
    asked?: boolean;
    /** The ask comment id the workflow passes as `--ask`: what comes down when nobody is dispatched. */
    ask?: number;
    /** The exit code the run is expected to end with. 2 is "the check did not happen" (see the script). */
    exit?: number;
    thread?: unknown[];
    agents?: string[];
    extraRules?: FakeGhRule[];
    headTree?: Record<string, string>;
    /**
     * For an exempted update given no `headTree`: whether its overwrite replaced something
     * this repository had written. `false` leaves nothing to follow up.
     */
    overwrote?: boolean;
    /** What `validate-deliverable.ts` would have said when it could not check the tree. */
    cannotCheck?: string;
    /**
     * The two files a real `validate-deliverable.ts` run wrote, used as they are.
     *
     * The fixture below writes both unconditionally, which is what the producer does on
     * every path — and that is exactly the kind of agreement a fixture can fake (#1185).
     * A test about the two halves composing runs the producer instead.
     */
    produced?: { report: string; cannotCheck: string };
    /**
     * What the second stage said about the definitions (#1375), one problem per line.
     *
     * Empty for every test that is not about it: the stage only runs for an update pull
     * request, so on every other tree its report is a file that is there and empty.
     */
    definitionsProblems?: string;
    /** What the two jobs ahead of the validation came to, as `needs.<job>.result`. */
    results?: { machinery?: string; definitions?: string };
    /** The jobs of the validation's own run, with their steps. */
    ownJobs?: RunJob[];
    /** The jobs of the CI run the validation reads, with their steps. */
    ciJobs?: RunJob[];
    /**
     * What `verify-update-overwrite.ts` wrote, in place of the ordinary pull request's two
     * empty files: a refusal naming the paths that differ, or an exemption saying why the
     * deliverable check does not apply.
     *
     * Both mean the deliverable step was SKIPPED, so its two files are absent here whether
     * or not `produced` is set — which is the state the script has to read as a decision
     * rather than as a step that died.
     */
    update?: { report?: string; exempt?: string; unfetched?: string };
    /**
     * The CI wait's own ceiling, in seconds. The default is 1 — "there is no wait" — so
     * every test here reaches the read past the wait; a test about the wait's loop itself
     * gives it room for the poll it is about.
     */
    timeoutSeconds?: string;
    /**
     * Whether the pull request's checkout carries a git history, as `fetch-depth: 0` gives
     * it. A test about what the update follow-up reads needs the commits, not the files.
     */
    headTreeGit?: boolean;
    /**
     * The pull request's head branch, as `--branch` carries it. A sub-issue's by default;
     * a test about an update pull request gives the update branch, because that is the
     * fact that says the pull request carries a release.
     */
    branch?: string;
    /**
     * The project's own CI workflow (`checks.your_workflow`), which is still waited for by
     * polling. Without it the shipped one is used, where a dispatch ends the run parked.
     */
    ownWorkflow?: boolean;
    /** A wait recorded on the head long enough ago to have used up its time. */
    overdue?: boolean;
    /** Files an exempted update's new release ships on top of the fixture's. */
    releaseAdds?: Record<string, string>;
  } = {}): Validation {
    const { existing, poll = ciActionRun("in_progress", null), asked = true } = options;
    const thread = options.thread ?? [];
    const agents = options.agents ?? [];
    const extraRules = options.extraRules ?? [];
    const headTreeFiles = options.headTree ?? {};
    // An exempted pull request is an update, so its tree has to carry an overwrite to read.
    const history =
      (options.update?.exempt ?? "") !== "" && options.headTree === undefined
        ? overwriteHistory({ adopter: options.overwrote === true })
        : undefined;
    // One read, scoped to the workflow. It is NOT filtered by `head_sha` any more: the
    // run this script dispatches is on the default branch, and the commit under test is
    // in its title.
    const workflow = options.ownWorkflow ? "ci.yml" : CI;
    const runsRule = { match: [`actions/workflows/${workflow}/runs`] };
    // A test whose `poll` is a finished run wants that verdict: with the shipped CI it is
    // reached by resuming, as CI's last job does, with the run named.
    const resumed = !options.ownWorkflow && options.poll !== undefined && options.poll.status === "completed";
    const waitRecord = ciWaitSummary({
      pr: 7,
      branch: "atomaton/issue-7",
      ask: "",
      askedByPerson: false,
      since: "2000-01-01T00:00:00Z",
    });
    const runs = (list: Record<string, unknown>[]) => JSON.stringify({ total_count: list.length, workflow_runs: list });
    const rules = [
      // A test's own answers come first: first-match-wins, so an override of one of the
      // fixtures below has to be in front of it.
      ...jobRules(OWN_RUN_ID, options.ownJobs),
      ...jobRules(RUN_ID, options.ciJobs),
      ...(resumed
        ? [
            {
              match: [`actions/runs/${RUN_ID}/jobs`],
              stdout: JSON.stringify({ status: "completed", conclusion: poll.conclusion }),
            },
            {
              match: [`repos/o/r/actions/runs/${RUN_ID}`],
              stdout: JSON.stringify({ ...poll, path: `.github/workflows/${CI}` }),
            },
          ]
        : []),
      ...extraRules,
      ...(options.overdue
        ? [
            {
              match: [`commits/${HEAD}/check-runs`],
              stdout: JSON.stringify({
                check_runs: [
                  {
                    id: 1,
                    name: CHECK_JOB_NAME,
                    status: "in_progress",
                    external_id: MIRROR_EXTERNAL_ID,
                    output: { title: "CI: waiting", summary: waitRecord },
                  },
                ],
              }),
            },
          ]
        : []),
      // First-match-wins in the fake, so the more specific rules come first: the
      // comments URL contains `issues/7` as a substring, and the runs URL contains
      // both `workflow` and `run`.
      { ...runsRule, stdout: runs(existing ? [existing] : []), attempt: 1 },
      { ...runsRule, stdout: runs([poll]), attempt: 2 },
      // The read past the wait: the sweep that adopts a verdict the last poll slept
      // through. A run still going is the truthful default — the run this validation
      // dispatched is real but not finished — and a test that wants the sweep to find
      // a conclusion overrides this rule ahead of it.
      { ...runsRule, stdout: runs([ciActionRun("in_progress", null)]), attempt: 3 },
      { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(thread) },
      { match: ["repos/o/r/issues/7"], stdout: "just a body" },
      // Two projections of one pull request, so two rules: the commit and base branch
      // this validation works against, and the body the origin agent is read out of.
      {
        match: ["pr", "view", "7", "headRefOid"],
        stdout: JSON.stringify({ headRefOid: HEAD, baseRefName: "main" }),
      },
      { match: ["pr", "view", "7", "body"], stdout: JSON.stringify({ body: "" }) },
      { match: ["repos/o/r/rules/branches/main"], stdout: "[]" },
      { match: ["repos/o/r/commits/"], stdout: "2099-01-01T00:00:00Z" },
      // The declaration read that decides WHICH dispatch form is valid: the workflow
      // GitHub would run, at the default branch. `--yaml` is what keeps this rule off
      // the dispatch below, which names the same file without asking for the file.
      {
        match: ["workflow", "view", CI, "--yaml"],
        stdout: "on:\n  workflow_dispatch:\n    inputs:\n      pr_head:\n        required: true\n",
      },
      // The dispatch itself, in either form the declaration above licenses: the head
      // commit as an input, or -- where the input is not declared yet -- the branch.
      { match: ["-f", "pr_head="], stdout: "" },
      { match: ["workflow", "run", workflow], stdout: "" },
      // The mirrored check's writes land by default, because an unanswered write now ends
      // the script red (#1987). Only `the mirrored check` tests override this, in front.
      { match: ["POST", "check-runs"], stdout: "{}" },
      { match: ["PATCH", "check-runs"], stdout: "{}" },
      // The follow-up of an exempted update: the two releases its history names, and the issue.
      ...(history === undefined
        ? []
        : [
            { match: ["v0.1.0", "release", "download"], writes: [{ name: ASSET_NAME, from: zipOf("base.zip", "v0.1.0", BASE) }] },
            { match: ["v0.2.0", "release", "download"], writes: [{ name: ASSET_NAME, from: options.releaseAdds === undefined
              ? zipOf("target.zip", "v0.2.0", TARGET)
              : zipOf("target-adds.zip", "v0.2.0", { ...TARGET_PATHS, ...options.releaseAdds }) }] },
            { match: ["issue", "list"], stdout: "[]" },
            { match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1502\n" },
          ]),
    ];
    const dir = mkdtempSync(join(tmpdir(), "atomaton-validate-"));
    // No `checks.your_workflow`: the SHIPPED check workflow, which is the arm #832
    // changed -- every dispatch form it can reach is decided by the declaration read
    // below. A project's own workflow has its own pair of shapes, and
    // `dispatch-targets.test.ts` is where those are asserted.
    const configDir = makeConfigDir(options.ownWorkflow ? { checks: { your_workflow: workflow } } : {});
    try {
      const report = options.produced?.report ?? join(dir, "deliverable-report");
      const cannotCheck = options.produced?.cannotCheck ?? join(dir, "deliverable-cannot-check");
      const definitionsReport = join(dir, "definitions-report");
      // Written unconditionally, like the two above: the step that hands it over runs on
      // every validation, so an absent file is that step not running, which the script
      // refuses.
      writeFileSync(definitionsReport, options.definitionsProblems ?? "");
      const updateReport = join(dir, "update-overwrite-problems");
      const updateExempt = join(dir, "update-exempt");
      // Written first, and unconditionally: this step always runs, and empty is the
      // ordinary pull request whose deliverable check has not been skipped.
      writeFileSync(updateReport, options.update?.report ?? "");
      writeFileSync(updateExempt, options.update?.exempt ?? "");
      const updateUnfetched = join(dir, "update-unfetched");
      writeFileSync(updateUnfetched, options.update?.unfetched ?? "");
      if (options.produced === undefined && options.update === undefined) {
        writeFileSync(report, "");
        // The other answer the same check gives: empty is "it ran", and a sentence is why it
        // could not. Absent would mean the step never ran, which the script refuses.
        writeFileSync(cannotCheck, options.cannotCheck ?? "");
      }
      const defDir = join(dir, "agent-definitions");
      mkdirSync(defDir);
      // A `/<agent>` line is only a request when a definition exists for it, so a
      // test that expects a dispatch has to give the name one.
      for (const agent of agents) writeFileSync(join(defDir, `${agent}.md`), "");
      // The pull request's own tree, as the workflow checks it out. Empty unless a
      // test is about what a tree carrying conflict markers does.
      const headTreeDir = join(dir, "pr-head");
      mkdirSync(headTreeDir);
      for (const [path, content] of Object.entries(headTreeFiles)) {
        mkdirSync(dirname(join(headTreeDir, path)), { recursive: true });
        writeFileSync(join(headTreeDir, path), content);
      }
      if (options.headTreeGit === true) {
        const git = (args: readonly string[]) => {
          const run = Bun.spawnSync({
            cmd: ["git", "-C", headTreeDir, ...args],
            stdout: "pipe",
            stderr: "pipe",
            env: hermeticEnv(),
          });
          if ((run.exitCode ?? 1) !== 0) throw new Error(`git ${args.join(" ")}: ${run.stderr?.toString("utf8") ?? ""}`);
          return run.stdout?.toString("utf8") ?? "";
        };
        git(["init", "-q", "-b", "main"]);
        git(["add", "-A"]);
        // `--allow-empty` because a fixture about history rather than files has no tree to
        // commit.
        git(["-c", "user.name=t", "-c", "user.email=t@e", "commit", "-q", "--allow-empty", "-m", "the pull request's tree"]);
      }
      const outputFile = join(dir, "out");
      writeFileSync(outputFile, "");
      const result = runWithFakeGh(
        scriptPath("validate-pull-request.ts"),
        [
          "--repo", "o/r",
          "--number", "7",
          "--branch", options.branch ?? "atomaton/issue-7",
          "--def-dir", defDir,
          "--deliverable-report", report,
          "--cannot-check", cannotCheck,
          "--head-tree", history ?? headTreeDir,
          "--definitions-report", definitionsReport,
          ...(options.results?.machinery === undefined ? [] : ["--machinery-result", options.results.machinery]),
          ...(options.results?.definitions === undefined ? [] : ["--definitions-result", options.results.definitions]),
          "--update-report", updateReport,
          "--update-exempt", updateExempt,
          "--update-unfetched", updateUnfetched,
          "--asked-by-person", asked ? "true" : "false",
          ...(options.ask === undefined ? [] : ["--ask", String(options.ask)]),
          "--timeout-seconds", options.timeoutSeconds ?? "1",
          ...(resumed ? ["--ci-run", String(RUN_ID)] : []),
        ],
        {
          rules,
          // Three retries of a failed check write, none of them waited for.
          env: { GITHUB_RUN_ID: String(OWN_RUN_ID), GITHUB_OUTPUT: outputFile, ATOMATON_MACHINERY_ROOT: configDir, ATOMATON_CHECK_WRITE_BACKOFF_SECONDS: "0,0,0", ATOMATON_CI_POLL_SECONDS: "1" },
        },
      );
      if (result.status !== (options.exit ?? 0)) throw new Error(`script failed: ${result.stderr}`);
      const comments = result.ghCalls
        .filter((call) => call[0] === "issue" && call[1] === "comment")
        .map((call) => call[call.indexOf("--body") + 1] ?? "");
      return {
        status: result.status,
        comments,
        ghCalls: result.ghCalls,
        stdout: result.stdout,
        stderr: result.stderr,
        out: parseGithubOutput(readFileSync(outputFile, "utf8")),
      };
    } finally {
      if (history !== undefined) removeTemp(history);
      removeTemp(dir);
      removeTemp(configDir);
    }
  }

  /** The fields of every check-run write this validation made. */
  const mirrored = (calls: string[][]): string[] => calls.filter((call) => call.some((arg) => arg.includes("check-runs"))).flat();

  const waiting = (bodies: string[]): string | undefined =>
    bodies.find((body) => body.includes("CI is running on this pull request"));

  const dispatchedCi = (calls: string[][]): boolean =>
    calls.some((call) => call[0] === "workflow" && call[1] === "run");

  /** The argv of the one `gh workflow run` this validation issued. */
  const dispatchArgs = (calls: string[][]): string[] | undefined =>
    calls.find((call) => call[0] === "workflow" && call[1] === "run");

  // The whole point of moving the comment off the workflow side: the most common
  // case for a person's `/agent` on a pull request was a CI run that had already
  // finished, and the old comment promised a wait that did not exist. A reused run
  // says nothing -- the person's command is the record, and the verdict is seconds
  // old.
  test("a reused run posts nothing", () => {
    const v = runValidation({ existing: ciActionRun("completed", "success") });
    expect(v.comments).toEqual([]);
    expect(v.out.conclusion).toBe("success");
  });

  /**
   * The pull request `create_pr` opens with `reviewer: ""` (#821): green CI, no agent
   * named, a thread nothing else holds. The verdict says so as a step output, and the
   * workflow moves the turn labels on it — `atomaton/waiting-for-person` on,
   * `atomaton/in-progress` off — which is the half a board or a filter can read.
   */
  test("green with a request addressed to a person reports the hand-over to a person", () => {
    const v = runValidation({ existing: ciActionRun("completed", "success"), thread: requestWaiting("person") });
    expect(v.out.next_agent).toBe("");
    expect(v.out.hand_to_person).toBe("true");
  });

  test("green hands the request waiting for this commit's checks to the agent it names, claiming its comment", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer", "engineer"],
      thread: requestWaiting(),
    });
    expect(v.out.next_agent).toBe("reviewer");
    expect(v.out.next_claim_kind).toBe("comment");
    expect(v.out.next_claim_id).toBe("10");
    expect(v.out.hand_to_person).toBe("false");
    expect(v.out.auto_merge, "an unmarked pull request is not the auto-merge job's").toBe("false");
  });

  /** The same request, naming who starts when the checks are red. */
  const splitRequest = () =>
    requestWaiting().map((comment) => ({ ...comment, body: `${NEXT_ON_RED_TAG.write("engineer")}\n${comment.body}` }));

  // The sender chose what follows red, so a red that finished before the request was
  // written answers it: CI is not run a second time to ask again.
  test("red that finished before the request starts the red agent without running CI again", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "failure"),
      agents: ["reviewer", "engineer"],
      thread: splitRequest(),
    });
    expect(v.out.next_agent).toBe("engineer");
    expect(v.out.conclusion).toBe("failure");
    expect(v.ghCalls.filter((call) => call.join(" ").includes("/dispatches") || call[0] === "workflow")).toEqual([]);
  });

  test("green that finished before the request starts the green agent", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer", "engineer"],
      thread: splitRequest(),
    });
    expect(v.out.next_agent).toBe("reviewer");
  });

  describe("a request waiting for another commit's checks", () => {
    const OTHER = "def4567890abcdef1234567890abcdef12345678";
    // The posted comments are part of the thread the script reads back, as on GitHub.
    const appending = (thread: unknown[]): FakeGhRule[] => [
      { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(thread), appendPosted: 7 },
      ...readable,
    ];
    /** The records closing the request, which are posted through the API rather than `gh issue comment`. */
    const closing = (v: Validation) => v.ghCalls.map(postedBody).filter((body) => /ended=done answers=10\b/.test(body));

    function validate(thread: unknown[], options: Parameters<typeof runValidation>[0], headNow?: string) {
      const head = (sha: string, attempt?: number): FakeGhRule => ({
        match: ["pr", "view", "7", "headRefOid"],
        stdout: JSON.stringify({ headRefOid: sha, baseRefName: "main" }),
        ...(attempt === undefined ? {} : { attempt }),
      });
      return runValidation({
        agents: ["reviewer", "engineer"],
        ...options,
        thread,
        extraRules: [...(headNow === undefined ? [] : [head(HEAD, 1), head(headNow)]), ...appending(thread)],
      });
    }

    test("is left open by the validation of an older head", () => {
      for (const verdict of [{ existing: ciActionRun("completed", "success") }, redVerdict]) {
        const v = validate(requestWaiting("agent", OTHER), verdict, OTHER);
        expect(closing(v), v.stderr).toEqual([]);
        expect(v.comments.join("\n")).not.toContain("a newer commit has arrived");
        expect(v.out.next_agent).toBe("");
        expect(v.out.hand_to_person).toBe("false");
      }
    }, WAIT);

    test("for an older commit is explained and mentions a person on red, when it is the ask", () => {
      const v = validate(requestWaiting("agent", OTHER), { ...redVerdict, ask: 10, asked: false });
      const brief = v.comments.find((body) => body.includes("a newer commit has arrived"));
      expect(brief, v.stderr).toContain("@o");
      expect(closing(v), v.stderr).toHaveLength(1);
    }, WAIT);

    test("for an older commit is explained on green, and closed only once", () => {
      const green = { existing: ciActionRun("completed", "success") };
      const first = validate(requestWaiting("agent", OTHER), green);
      expect(first.comments.join("\n"), first.stderr).toContain("a newer commit has arrived");
      const [record, ...more] = closing(first);
      expect(record, first.stderr).toBeDefined();
      expect(more).toEqual([]);

      const again = validate([...requestWaiting("agent", OTHER), { id: 11, body: record, user: { type: "Bot" } }], green);
      expect(closing(again), again.stderr).toEqual([]);
      expect(again.comments.join("\n")).not.toContain("a newer commit has arrived");
    }, WAIT);
  });

  describe("a pull request run that ends with hand_off_after_ci", () => {
    /** The real tool run in a scratch repository; `prHead` is what GitHub says the pull request's head is. */
    function callTool(args: Record<string, string>, prHead?: string) {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-hand-off-"));
      try {
        const git = (...args: string[]) =>
          Bun.spawnSync(["git", "-c", "user.name=t", "-c", "user.email=t@example.com", ...args], { cwd: dir })
            .stdout.toString()
            .trim();
        git("init", "-q");
        git("commit", "-q", "--allow-empty", "-m", "work");
        const sha = git("rev-parse", "HEAD");
        const tool = join(import.meta.dir, "../tools/mcp/lib/github/hand-off.ts");
        const script = join(dir, ".git", "call.ts");
        writeFileSync(
          script,
          `import { handOffAfterCi } from ${JSON.stringify(tool)};\n` +
            `handOffAfterCi(${JSON.stringify(args)});\n`,
        );
        const machinery = join(dir, ".git", "machinery");
        const definitions = join(machinery, ".github/atomaton/agent-definitions");
        mkdirSync(definitions, { recursive: true });
        for (const name of ["engineer", "reviewer"]) writeFileSync(join(definitions, `${name}.md`), "---\n---\n");
        const r = runWithFakeGh(script, [], {
          cwd: dir,
          env: {
            ATOMATON_MACHINERY_ROOT: machinery,
            ATOMATON_OPS_LOG: join(dir, ".git", "ops.log"),
            GITHUB_REPOSITORY: "o/r",
            TYPE: "pr",
            NUMBER: "7",
            AGENT: "engineer",
            GITHUB_RUN_ID: "77",
          },
          rules: [
            { match: ["pr", "view"], stdout: JSON.stringify({ headRefOid: prHead ?? sha, state: "OPEN" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/o/r/pull/7#issuecomment-10" },
          ],
        });
        const posted = r.ghCalls.find((call) => call[1] === "comment" || call.includes("repos/o/r/issues/7/comments"));
        return { sha, posted, stderr: r.stderr };
      } finally {
        removeTemp(dir);
      }
    }

    const ARGS = { on_green: "reviewer", on_red: "engineer", report: "Pushed the fix." };

    /** The comment the tool posts, with its scratch repository's commit read as `HEAD`. */
    function handedOff(): { id: number; body: string; user: { type: string } } {
      const { sha, posted, stderr } = callTool(ARGS);
      expect(posted, stderr).toBeDefined();
      return { id: 10, body: postedBody(posted).replaceAll(sha, HEAD), user: { type: "Bot" } };
    }

    test("posts nothing for an agent nothing defines, or a head that is not the pull request's", () => {
      for (const [args, prHead, why] of [
        [{ ...ARGS, on_green: "nobody-here" }, undefined, "nobody-here"],
        [{ ...ARGS, on_red: "" }, undefined, "on_red"],
        [ARGS, HEAD, "is not the head of #7"],
      ] as const) {
        const { posted, stderr } = callTool(args, prHead);
        expect(posted, why).toBeUndefined();
        expect(stderr).toContain(why);
      }
    }, WAIT);

    const agents = ["reviewer", "engineer"];

    // The link between the tool and the validation: the run's close arms the wait and
    // starts nobody itself.
    test("closes the run by arming the wait for checks, dispatching nobody", () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-closing-"));
      try {
        const out = join(dir, "out");
        writeFileSync(out, "");
        const r = runWithFakeGh(
          join(import.meta.dir, "decide-turn-ending.ts"),
          ["--outcome", "success", "--number", "7", "--type", "pr", "--run-id", "77", "--reported", "true"],
          {
            env: { GITHUB_OUTPUT: out, GITHUB_REPOSITORY: "o/r" },
            rules: [{ match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify([handedOff()]) }],
          },
        );
        const published = parseGithubOutput(readFileSync(out, "utf8"));
        expect(published.arm_checks, r.stderr).toBe("true");
        expect(published.dispatch_to).toBe("");
      } finally {
        removeTemp(dir);
      }
    }, WAIT);

    test("starts the one agent CI's answer names, once", () => {
      const thread = [handedOff()];
      for (const [conclusion, agent] of [["success", "reviewer"], ["failure", "engineer"]] as const) {
        const v = runValidation({
          existing: ciActionRun("in_progress", null),
          poll: ciActionRun("completed", conclusion),
          agents,
          thread,
        });
        expect(v.out.next_agent, conclusion).toBe(agent);
        expect(v.out.next_claim_id, conclusion).toBe("10");
      }
    }, WAIT);

    test("starts nobody once !stop has withdrawn it", () => {
      const stop = { id: 11, body: ENDED_TAG.write({ verb: "stopped", answers: 10, run: 0 }), user: { type: "Bot" } };
      const v = runValidation({ existing: ciActionRun("completed", "success"), agents, thread: [handedOff(), stop] });
      expect(v.out.next_agent).toBe("");
    }, WAIT);
  });

  test("green for a commit the request was not waiting on starts nobody", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer", "engineer"],
      thread: requestWaiting("agent", "def4567890abcdef1234567890abcdef12345678"),
    });
    expect(v.out.next_agent).toBe("");
  });

  test("green does not start a request that was already handed over", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer", "engineer"],
      thread: [...requestWaiting(), { id: 11, body: "<!-- atomaton:dispatches=10 -->", user: { type: "Bot" } }],
    });
    expect(v.out.next_agent).toBe("");
  });

  /**
   * A pull request marked for auto-merge, green: the `auto-merge` job owns the outcome. The
   * body even names a reviewer here, and still nobody is dispatched and no label is
   * written — a reviewer started beside the merge would race it.
   */
  const MARKED = "<!-- atomaton:auto-merge=release -->\n/reviewer\n";
  const VOUCHED = [{ context: "atomaton/auto-merge", state: "success", creator: { login: "github-actions[bot]" } }];
  const pullRules = ({ body = MARKED, bot = true, statuses = VOUCHED as object[] } = {}): FakeGhRule[] => [
    { match: ["pr", "view", "7", "body"], stdout: JSON.stringify({ body, author: { is_bot: bot } }) },
    { match: ["repos/o/r/issues/7", "--jq", ".body"], stdout: body },
    { match: [`commits/${HEAD}/statuses`], stdout: JSON.stringify(statuses) },
  ];
  const markedRules = pullRules();
  const openedThread = [
    {
      id: 600,
      body: "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting answers=0 run=2 -->\nOpened the pull request.",
      user: { type: "Bot" },
    },
  ];

  test("a green marked pull request starts nobody, writes no label, and is the auto-merge job's", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: openedThread,
      extraRules: markedRules,
    });
    expect(v.out.next_agent).toBe("");
    expect(v.out.hand_to_person).toBe("false");
    expect(v.out.auto_merge).toBe("true");
  });

  /**
   * A marker is a claim. Without what backs it the pull request is nobody's to merge, so it
   * goes on to the next agent like any other.
   */
  test.each([
    ["the marker is only inside a fence (a quoted release script)", { body: "```yaml\n<!-- atomaton:auto-merge=release -->\n```\n/reviewer\n" }],
    ["a person opened it", { bot: false }],
    ["the head has no provenance status", { statuses: [] }],
  ])("a green pull request is not the auto-merge job's when %s", (_name, facts) => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: openedThread,
      extraRules: pullRules(facts),
    });
    expect(v.out.auto_merge).toBe("false");
    expect(v.out.next_agent).toBe("reviewer");
  });

  test("a red marked pull request is not the auto-merge job's", () => {
    const v = runValidation({ ...redVerdict, extraRules: markedRules });
    expect(v.out.auto_merge).toBe("false");
  }, 30_000);

  // A head the merge queue holds (#2190): the queue decides what follows.
  const queuedThread = [
    ...openedThread,
    {
      id: 601,
      body: queueRecordBody(
        { kind: "entered", head: HEAD, base: "main", approvedAt: 1000 },
        turnCommentBody({ ended: "waiting", audience: "model", body: "LGTM" }),
      ),
      user: { type: "Bot", login: "github-actions[bot]" },
    },
  ];
  const approvedRules = [
    { match: ["repos/o/r/issues/7", "--jq", ".body"], stdout: "/reviewer\n" },
    { match: ["workflow", "run", "atomaton-merge-queue.yml"], stdout: "" },
  ];
  const startedQueue = (calls: string[][]) =>
    calls.some((c) => c[0] === "workflow" && c.includes("atomaton-merge-queue.yml") && c.includes("base=main"));

  test.each([
    ["green", { existing: ciActionRun("completed", "success") }],
    ["red", redVerdict],
  ])(
    "a %s verdict on an approved head starts no agent and starts the queue",
    (_name, verdict) => {
      const v = runValidation({ ...verdict, asked: false, agents: ["reviewer"], thread: queuedThread, extraRules: approvedRules });
      expect(v.out.next_agent).toBe("");
      expect(v.out.hand_to_person).toBe("false");
      expect(startedQueue(v.ghCalls)).toBe(true);
    },
    30_000,
  );

  // The queue sends a head with failing checks back to its author, so a head whose CI only
  // stopped at a fetch is taken out of it before the queue reads it (#2377).
  test("a queued head whose CI stopped at a fetch leaves the queue for a person", () => {
    const v = runValidation({
      ...redVerdict,
      asked: false,
      thread: queuedThread,
      extraRules: [...approvedRules, { match: ["issue", "comment", "--body"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" }],
      ciJobs: [stoppedAt("checks-w1 (test)", "Setup Bun")],
    });
    expect(startedQueue(v.ghCalls)).toBe(false);
    const posted = v.ghCalls.map((call) => call.join(" "));
    expect(posted.some((call) => call.includes("atomaton:queue=left"))).toBe(true);
    expect(v.out.next_agent).toBe("");
  }, 30_000);

  test("a queued head that nothing judged, for a fetch, leaves the queue for a person", () => {
    const v = runValidation({
      asked: false,
      thread: queuedThread,
      extraRules: [...approvedRules, { match: ["issue", "comment", "--body"], stdout: "https://github.com/o/r/issues/7#issuecomment-700" }],
      update: { unfetched: "fetch the pull request's history: timed out" },
    });
    expect(startedQueue(v.ghCalls)).toBe(false);
    expect(v.ghCalls.some((call) => call.join(" ").includes("atomaton:queue=left"))).toBe(true);
    expect(v.out.next_agent).toBe("");
  }, 30_000);

  // The validation hold is given back with a record that calls the turn a person's, which a
  // queued head's is not.
  test("a queued head's validation hold is not given back to a person", () => {
    const hold = {
      id: 602,
      body: "<!-- atomaton:hold=validation -->\nAtomaton: CI is running.",
      user: { type: "Bot", login: "github-actions[bot]" },
    };
    const v = runValidation({ ...redVerdict, asked: false, thread: [...queuedThread, hold], extraRules: approvedRules });
    expect(startedQueue(v.ghCalls)).toBe(true);
    // Posted through `gh api`, so it is not among `v.comments`.
    expect(v.ghCalls.some((c) => c.some((arg) => arg.includes("The validation of this commit is over")))).toBe(false);
  }, 30_000);

  test("a queued head that is marked for auto-merge is the queue's, not the auto-merge job's", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      asked: false,
      agents: ["reviewer"],
      thread: queuedThread,
      extraRules: [...markedRules, { match: ["workflow", "run", "atomaton-merge-queue.yml"], stdout: "" }],
    });
    expect(v.out.auto_merge).toBe("false");
    expect(startedQueue(v.ghCalls)).toBe(true);
  });

  test("a person's command on an approved head is still answered by the agent", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: queuedThread,
      extraRules: approvedRules,
    });
    expect(v.out.next_agent).toBe("reviewer");
    expect(startedQueue(v.ghCalls)).toBe(false);
  });

  test.each([
    ["green", { existing: ciActionRun("completed", "success") }],
    ["red", redVerdict],
  ])(
    "a queue that cannot be started on a %s approved head is handed to a person by name, once",
    (_name, verdict) => {
      const v = runValidation({
        ...verdict,
        asked: false,
        thread: queuedThread,
        extraRules: [
          { match: ["workflow", "run", "atomaton-merge-queue.yml"], code: 1, stdout: "HTTP 404" },
          { match: ["repos/o/r/issues/7", "--jq", ".user.login"], stdout: "alice" },
          // A required check left red: what the hand-off check would start validation again on.
          { match: ["pr", "view", "7", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "BLOCKED" }) },
          ...approvedRules,
          { match: ["issue", "comment"], notMatch: ["--paginate"], stdout: "" },
          // The node, as the freeze check and the label move read it. The fake applies the
          // label writes to it, so the move reads back as made.
          {
            match: ["repos/o/r/issues/7"],
            notMatch: ["--jq", "labels", "comments"],
            stdout: JSON.stringify({ state: "open", labels: [{ name: "atomaton/in-progress" }] }),
          },
        ],
      });
      const handedOver = v.comments.filter((body) => body.includes("merge queue could not be started. It is yours"));
      expect(handedOver.length).toBe(1);
      expect(handedOver[0]).toContain("atomaton:ended=done");
      expect(handedOver[0]).toMatch(/@[\w-]+ Atomaton:/);
      expect(v.ghCalls.some((c) => c.join(" ").includes("atomaton-validate-pr.yml") && c[0] === "workflow")).toBe(false);
      // The script moved the labels itself; the workflow step, which runs the hand-off check, must not.
      expect(v.out.hand_to_person).toBe("false");
      expect(v.ghCalls.some((c) => c.includes("labels[]=atomaton/waiting-for-person"))).toBe(true);
    },
    30_000,
  );

  test("a head with no approval starts the named agent and no queue", () => {
    const v = runValidation({
      asked: false,
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: openedThread,
      extraRules: approvedRules,
    });
    expect(v.out.next_agent).toBe("reviewer");
    expect(startedQueue(v.ghCalls)).toBe(false);
  });

  /**
   * #2030, from the release to the merge decision, with CI green both times: the workflows
   * CI ran are the base's, so only the overwrite check reads the incoming ones.
   *
   * The refused file is a reduction of v0.45.21's `atomaton-patrol.yml`: its `jobs.patrol.env`
   * line unchanged, the rest of the file dropped.
   */
  test.each([
    ["v0.45.21's job-level runner context", "false", "${{ runner.temp }}/gh-calls.jsonl"],
    ["a loadable workflow", "true", "gh-calls.jsonl"],
  ])("a take whose release ships %s: auto_merge=%s", (_name, autoMerge, value) => {
    const path = ".github/workflows/atomaton-patrol.yml";
    const content = `name: Atomaton Patrol
on:
  workflow_dispatch: {}
jobs:
  patrol:
    runs-on: ubuntu-latest
    env:
      ATOMATON_GH_CALLS_FILE: ${value}
    steps:
      - run: "true"
`;
    const root = mkdtempSync(join(tmpdir(), "atomaton-take-"));
    const git = (...args: string[]) =>
      expect(spawnSync("git", ["-c", "user.name=f", "-c", "user.email=f@example.test", ...args], { cwd: root }).status).toBe(0);
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
    writeFileSync(join(root, ".github/atomaton-release.json"), JSON.stringify({ version: "v2.0.0", files: [path] }));
    git("init", "-q");
    git("add", "-A");
    git("commit", "-q", "-m", "take");

    const verdict = verifyOverwrite({
      root,
      baseRoot: root,
      baseVersion: "v1.0.0",
      release: () => ({ manifest: { version: "v2.0.0", files: [path] }, files: new Map([[path, content]]) }),
    });
    const { problems, exempt } = reportsFor(verdict);
    if (autoMerge === "false") {
      expect(problems).toHaveLength(1);
      expect(problems[0]).toContain(path);
      expect(problems[0]).toContain("`runner` context");
    }

    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: openedThread,
      extraRules: markedRules,
      update: { report: problems.join("\n"), exempt: exempt.join("\n") },
    });
    expect(v.out.auto_merge).toBe(autoMerge);
    // What the reader of a refusal is told: not that this pull request is wrong.
    if (autoMerge === "false") {
      expect(v.comments).toHaveLength(1);
      expect(v.comments[0]).toContain("it needs a fixed release");
      expect(v.comments[0]).not.toContain("difference");
      expect(v.comments[0]).not.toContain("to ask for it");
    }
  }, 30_000);

  // Red deliberately does NOT report it. The label write runs the hand-off check
  // (#632), which dispatches a validation for a required check that is failing on the
  // head — on red, every time — and that validation's verdict would land here again.
  // Nothing to hand over either where the thread never reported: the checks are a
  // failure, which is a different thing to tell a person than this output carries.

  // Each test below that reaches the poll loop waits out one 10s interval inside the
  // script -- the sleep is hardcoded, so the bound here is 3x it plus startup.
  const WAIT = 30_000;
  /**
   * The same wait for a test that has to outlive the re-reads: a completed run with no
   * conclusion is read again twice at 10s (`LATE_CONCLUSION_READS`) after the 60s poll before
   * the wait accepts it. Only a project's own workflow is polled.
   */
  const WAIT_LATE_CONCLUSION = 120_000;

  test("a red verdict reports no hand-over, so the label write cannot loop", () => {
    const v = runValidation({ ...redVerdict });
    expect(v.out.hand_to_person).toBe("false");
  }, WAIT);

  test("a run that never reported reports no hand-over", () => {
    const v = runValidation({ asked: false });
    expect(v.out.conclusion).toBe("");
    expect(v.out.hand_to_person).toBe("false");
  }, WAIT);

  // #471, as the whole script meets it: a person's `/reviewer` on a pull request
  // whose own `pull_request` run was already green. Nothing is dispatched, nothing is
  // announced, and the green decides the verdict -- where before, that run was not a
  // candidate, CI was started a second time, and "CI is running" appeared under a page
  // of green checks.
  test("a green pull_request run on the head is reused instead of dispatched again", () => {
    const v = runValidation({ existing: ciActionRun("completed", "success", "pull_request") });
    expect(waiting(v.comments), "no wait is left to describe").toBeUndefined();
    expect(v.comments).toEqual([]);
    expect(dispatchedCi(v.ghCalls), "the same head is not run twice").toBe(false);
    expect(v.out.conclusion).toBe("success");
  });

  // The held run is the one shape that must not be mistaken for a verdict: it never
  // executed, so whatever its conclusion says, CI has not judged this commit. It must
  // also not be waited on -- it never counts down -- so this dispatches and waits for
  // its own run.
  test("a held pull_request run is not a verdict and does not block a dispatch", () => {
    const v = runValidation({ existing: ciActionRun("completed", "action_required", "pull_request") });
    expect(dispatchedCi(v.ghCalls), "the hold is not a verdict, so CI is dispatched").toBe(true);
  }, WAIT);

  const runsReads = (calls: string[][]): number =>
    calls.filter((call) => call.join(" ").includes(`actions/workflows/${CI}/runs`)).length;
  const checkWrites = (calls: string[][]): string[] =>
    calls.map((call) => call.join(" ")).filter((call) => /(POST|PATCH).*check-runs/.test(call));

  test("the shipped CI is dispatched and left: parked, one runs read, no verdict written", () => {
    const v = runValidation();
    expect(dispatchedCi(v.ghCalls)).toBe(true);
    expect(v.out.parked).toBe("true");
    expect(v.out.next_agent).toBe("");
    expect(v.out.conclusion).toBe("");
    expect(runsReads(v.ghCalls)).toBe(1);
    const writes = checkWrites(v.ghCalls);
    expect(writes.length).toBe(1);
    expect(writes[0]).toContain("status=in_progress");
    expect(writes[0]).toContain("atomaton-ci-wait ");
    expect(writes[0]).not.toContain("conclusion=");
  });

  test("a resume with a green run writes the success verdict", () => {
    const green = ciActionRun("completed", "success");
    const v = runValidation({ poll: green });
    expect(v.out.conclusion).toBe("success");
    expect(v.out.parked).toBe("false");
    expect(dispatchedCi(v.ghCalls)).toBe(false);
    expect(checkWrites(v.ghCalls).some((call) => call.includes("conclusion=success"))).toBe(true);
  });

  test("a resume while the run is still going takes the failed verdict job, without a new CI run", () => {
    const v = runValidation({
      poll: ciActionRun("completed", "failure"),
      // The run itself is still in progress: its last job is the one that resumed.
      extraRules: [
        {
          match: [`repos/o/r/actions/runs/${RUN_ID}`, "--paginate"],
          stdout: JSON.stringify({ status: "completed", conclusion: "failure" }),
        },
        {
          match: [`repos/o/r/actions/runs/${RUN_ID}`],
          stdout: JSON.stringify({ ...ciActionRun("in_progress", null), path: `.github/workflows/${CI}` }),
        },
      ],
    });
    expect(v.stderr).toContain(`CI run ${RUN_ID} concluded failure`);
    expect(v.out.conclusion).toBe("failure");
    expect(dispatchedCi(v.ghCalls)).toBe(false);
  });

  test("a run dispatched by this validation is announced, with the workflow's page", () => {
    const v = runValidation();
    expect(v.out.parked).toBe("true");
    const notice = waiting(v.comments);
    expect(notice, "the waiting comment is posted").toBeDefined();
    expect(notice).toContain(LLM_CONTEXT_TAG.write("exclude"));
    // `gh workflow run` names no run, and the parked wait does not look for one.
    expect(notice).toContain(`https://github.com/o/r/actions/workflows/${CI}`);
    expect(notice).toContain("Its result decides who works next");
    // The sentence is the fact, not a promise: what the result dispatches is
    // decided by the result.
    expect(notice).not.toContain("reviewer");
    expect(notice).not.toContain("engineer");
  }, WAIT);

  // The dispatch that replaced `--ref <the pull request's branch>`. Dispatching at the
  // branch runs that branch's own copy of the workflow and of every script it calls, so
  // a pull request judges itself -- and a self-applied release across a rename broke
  // exactly there. The default branch's workflow runs instead, and the commit under
  // test travels as an input.
  test("CI is dispatched from the default branch, with the head commit as its input", () => {
    const v = runValidation({ asked: false });
    const argv = dispatchArgs(v.ghCalls) ?? [];
    expect(argv, "the run takes its workflow file from the default branch").not.toContain("--ref");
    expect(argv, "and is told which commit to check out").toContain(`pr_head=${HEAD}`);
  }, WAIT);

  /**
   * The release a default branch cannot answer that way: its copy of the check workflow
   * does not declare `pr_head`, so a dispatch naming it would be refused and a dispatch
   * AT the pull request's branch would run that branch's own copy of the workflow -- the
   * pull request judging itself. That fallback was silent (#832), so it is a refusal now:
   * nothing is started, the required check fails, and the brief says which read answered
   * what.
   *
   * A pull request refused this way must not be mergeable, so the checks are failing and
   * the brief carries the reason as its sentence -- `dispatch-refused`, not
   * `deliverable-invalid`: nothing is wrong with this pull request's own `.github/atomaton/`,
   * and that headline would send its reader to the wrong tree.
   */
  test("a default branch that does not declare the input fails the check instead of dispatching at the branch", () => {
    const v = runValidation({
      asked: false,
      extraRules: [
        { match: ["workflow", "view", CI, "--yaml"], stdout: "on:\n  workflow_dispatch: {}\n" },
        // One required context, so the mirror loop writes exactly one check.
        {
          match: ["repos/o/r/rules/branches/main"],
          stdout: JSON.stringify([
            {
              type: "required_status_checks",
              parameters: { required_status_checks: [{ context: "atomaton-check" }] },
            },
          ]),
        },
        { match: ["POST", "check-runs"], stdout: "{}" },
      ],
    });
    expect(dispatchedCi(v.ghCalls), "no form can check this commit out").toBe(false);
    expect(v.stderr).toContain("::error::");
    // Failing checks, so the merge is blocked: what a rule set reads is the mirror this
    // script writes, and there is no CI conclusion behind this one.
    const written = v.ghCalls.filter((call) => call.includes("POST") && call.join(" ").includes("check-runs"));
    expect(written.length).toBe(1);
    expect(written[0]?.join(" ")).toContain("conclusion=failure");
    // And the reason reaches the thread, as the brief's own sentence: it is the only thing
    // that says what to do, and it must not be dressed as a defect in the pull request's
    // `.github/atomaton/`, which is not where the fault is.
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("does not declare the pr_head input");
    expect(v.comments[0]).not.toContain("internally consistent");
    expect(v.out.verdict_passed).toBe("false");
  }, WAIT);

  /**
   * The other kind of refusal, and the one that must NOT become the pull request's
   * verdict: the declaration could not be read at all. No run exists, so nothing is
   * written on the pull request — a failed read reported as a red check would be this
   * script inventing a verdict. `atomaton-validate-pr` reserves exit codes above 1 for
   * exactly this: the check did not happen.
   */
  test("a declaration that cannot be read ends the run with exit 2 and writes no verdict", () => {
    const v = runValidation({
      asked: false,
      exit: 2,
      extraRules: [{ match: ["workflow", "view", CI, "--yaml"], code: 1, stdout: "HTTP 404: Not Found" }, ...readable],
    });
    expect(dispatchedCi(v.ghCalls)).toBe(false);
    expect(v.stderr).toContain("::error::");
    expect(v.stderr).toContain(`could not read ${CI} at the default branch`);
    expect(v.comments).toHaveLength(1);
    expect(v.comments[0]).toContain("validation of this pull request failed");
    expect(v.ghCalls.some((call) => call.includes("POST") && call.join(" ").includes("check-runs"))).toBe(false);
    expect(v.out).toEqual({ failure_reported: "true" });
  }, WAIT);

  /**
   * The deliverable check that could not be performed at all (#1185).
   *
   * An old tree — one from a release whose asset carries no config declaration — is nobody's
   * defect, and it is still nobody's pass: no merge may rest on a check that did not happen.
   * What must NOT happen is the job dying on it, which is what the reporter found: no check
   * written, no comment, and a person's `/reviewer` left on the thread with nothing behind
   * it. So it is a verdict like every other one that dispatches nobody — failing checks, one
   * comment carrying the reason, and no CI run.
   */
  test("a deliverable that could not be checked writes failing checks and says why", () => {
    const v = runValidation({
      asked: false,
      cannotCheck: "v0.37.0's release asset carries no .github/atomaton-runtime/config-declaration.json",
    });
    expect(dispatchedCi(v.ghCalls), "there is no pipeline to run against a tree nothing can judge").toBe(false);
    // Failing, so the merge is blocked: what the ruleset reads is the mirror this script
    // writes, and a check that did not happen must not leave that context passing.
    const written = v.ghCalls.filter((call) => call.includes("POST") && call.join(" ").includes("check-runs"));
    expect(written.length).toBeGreaterThan(0);
    for (const call of written) expect(call.join(" ")).toContain("conclusion=failure");
    // The reason reaches the thread in the one comment, and it is not dressed as a defect in
    // the pull request's own `.github/atomaton/`, which was never checked at all.
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("could not be checked");
    expect(v.comments[0]).toContain("config-declaration.json");
    expect(v.comments[0]).not.toContain("internally consistent");
    expect(v.out.verdict_passed).toBe("false");
    expect(v.out.next_agent).toBe("");
    expect(v.out.hand_to_person).toBe("false");
    // The workflow reads this to keep the no-conclusion hand-back away: `conclusion` is
    // empty here too, and the two states are not the same absence.
    expect(v.out.cannot_check).toBe("true");
  }, WAIT);

  /**
   * The two halves composed, on the state this issue is actually about (#1185).
   *
   * Every other test here hands the verdict script a report file the producer's exit-2 path
   * used not to write — a fixture writing both files cannot tell "the refusals compose" from
   * "the workflow still dies at the next step". Measured by the reviewer of the first version
   * of this change: the deliverable step passed on the reason and `validate-pull-request.ts`
   * exited 1 at "no deliverable report", with nothing written — the state #1185 reports.
   *
   * So the producer runs for real, on a tree that cannot say which release it is, and its two
   * files are the verdict script's two inputs.
   */
  test("what the producer writes for a tree it cannot check is what the verdict script reads", () => {
    const tree = mkdtempSync(join(tmpdir(), "atomaton-composed-"));
    const report = join(tree, "deliverable-problems");
    const cannotCheck = join(tree, "deliverable-cannot-check");
    try {
      // No `.github/atomaton-release.json`: the rules a config is judged by are the release's,
      // and this tree names none — the shape of a pull request from an older release.
      const produced = spawnSync(
        "bun",
        ["run", scriptPath("validate-deliverable.ts"), "--root", tree, "--report", report, "--cannot-check", cannotCheck],
        { encoding: "utf8", env: hermeticEnv() },
      );
      expect(produced.status, produced.stderr).toBe(2);
      // Both, and the report empty: the next step refuses to run without it.
      expect(readFileSync(report, "utf8")).toBe("");
      expect(readFileSync(cannotCheck, "utf8")).toContain("is missing");

      const v = runValidation({ asked: false, produced: { report, cannotCheck } });
      expect(v.comments.length, "the reason reaches the thread").toBe(1);
      expect(v.comments[0]).toContain("could not be checked");
      expect(v.out.cannot_check).toBe("true");
      expect(dispatchedCi(v.ghCalls)).toBe(false);
    } finally {
      removeTemp(tree);
    }
  }, WAIT);

  // The ordinary validation, where the check ran: the file exists and is empty, and nothing
  // about it reaches the verdict.
  test("a check that ran says nothing about itself", () => {
    const v = runValidation({ asked: false, existing: ciActionRun("completed", "success") });
    expect(v.out.cannot_check).toBe("false");
    expect(v.comments.join("\n")).not.toContain("could not be checked");
  }, WAIT);

  /**
   * The update pull request's two answers (#1373), read by the script that decides.
   *
   * The deliverable step does not run for either of them, so its files are absent — and
   * an absent file used to mean the step died. What the script reads instead is the
   * update check's own two files, which say which of the two this is: an exemption is a
   * pull request that carries on to CI, and a refusal is a red verdict whose paths are
   * the comment.
   */
  test("an exempted update pull request goes on to CI without the deliverable check", () => {
    const v = runValidation({
      asked: false,
      update: { exempt: "the machinery this pull request carries is v0.43.0's, byte for byte" },
    });
    expect(v.status).toBe(0);
    expect(dispatchedCi(v.ghCalls), "CI is asked for, so the exemption is not a stop").toBe(true);
    expect(v.stderr).toContain("the deliverable check does not apply");
    expect(v.comments.join("\n")).not.toContain("could not be checked");
  }, WAIT);

  /**
   * The follow-up (#1374, #2203): filed before CI is asked for, and no passing check
   * without it. The head tree is a real update history and the releases are real assets,
   * so the script reads both as it does in a runner.
   */
  const exempted = { exempt: "the machinery this pull request carries is v0.43.0's, byte for byte" };

  test("the follow-up issue stands before CI is dispatched, on a run that stops to wait for it", () => {
    const v = runValidation({ asked: false, update: exempted, overwrote: true });
    const at = (first: string, second: string) => v.ghCalls.findIndex((call) => call[0] === first && call[1] === second);
    expect(v.out.parked).toBe("true");
    expect(at("issue", "create")).toBeGreaterThanOrEqual(0);
    expect(at("issue", "create")).toBeLessThan(at("workflow", "run"));
  }, WAIT);

  test("an update with nothing to restore goes green with no issue", () => {
    const v = runValidation({ update: exempted, existing: ciActionRun("completed", "success") });
    expect(v.ghCalls.filter((call) => call[0] === "issue" && call[1] === "create")).toEqual([]);
    expect(v.out.conclusion).toBe("success");
    expect(mirrored(v.ghCalls)).toContain("conclusion=success");
  }, WAIT);

  test.each([
    ["searched for", { match: ["issue", "list"], code: 1, stderr: "HTTP 403: search refused" }],
    ["created", { match: ["issue", "create"], code: 1, stderr: "HTTP 403: create refused" }],
  ])("a follow-up that cannot be %s is a red check with the reason, and CI is not asked for", (_what, refusal) => {
    const v = runValidation({ asked: false, update: exempted, overwrote: true, extraRules: [refusal] });
    expect(dispatchedCi(v.ghCalls)).toBe(false);
    expect(mirrored(v.ghCalls)).toContain("conclusion=failure");
    expect(mirrored(v.ghCalls)).not.toContain("conclusion=success");
    expect(v.comments.join("\n")).toContain(refusal.stderr);
  }, WAIT);

  test("an update whose history says nothing about the overwrite is not passed", () => {
    const v = runValidation({
      asked: false,
      update: exempted,
      headTree: { ".github/workflows/atomaton-check.yml": "name: check\n" },
      headTreeGit: true,
      existing: ciActionRun("completed", "success"),
    });
    expect(mirrored(v.ghCalls)).toContain("conclusion=failure");
    expect(v.comments.join("\n")).toContain("the follow-up issue for what this update replaced could not be established");
  }, WAIT);

  /**
   * The other half of the same answer: the green verdict is what a person approving the
   * governed-path merge sees, and the check on `.github/atomaton/` never ran. The
   * summary is the step output the next agent is handed, so the exemption goes there.
   */
  test("a green verdict on an exempted update says the deliverable check did not run", () => {
    const exempt = "the machinery this pull request carries is v0.43.0's, byte for byte (3 path(s))";
    const v = runValidation({ asked: false, existing: ciActionRun("completed", "success"), update: { exempt } });
    expect(v.out.summary).toContain("CI concluded success");
    expect(v.out.summary).toContain(`The deliverable check did not run: ${exempt}.`);
  }, WAIT);

  /**
   * A job ahead of the validation that did not finish has judged nothing (#2377): it is
   * neither a defect of the definitions nor anything an agent is asked to fix.
   */
  describe("a job that stopped before the definitions were judged", () => {
    const update = { exempt: "the machinery this pull request carries is v0.43.0's, byte for byte (3 path(s))" };
    const stopped = [
      {
        what: "Setup Bun was cancelled",
        results: { machinery: "cancelled", definitions: "skipped" },
        job: stoppedAt("machinery", "Setup Bun"),
      },
      {
        what: "the Atoma CLI fetch was cancelled",
        results: { machinery: "success", definitions: "cancelled" },
        job: stoppedAt("definitions", "Install Atoma CLI"),
      },
    ];

    for (const { what, results, job } of stopped) {
      test(`${what}: the fetch is reported, not the definitions`, () => {
        const v = runValidation({ asked: false, existing: ciActionRun("completed", "success"), update, results, ownJobs: [job] });
        expect(v.comments.join("\n")).toContain("CI did not run. The fetch did not finish");
        expect(v.comments.join("\n")).toContain("Re-run");
        expect(v.comments.join("\n")).not.toContain("not internally consistent");
        expect(v.comments.join("\n")).not.toContain("/engineer");
        expect(v.out.next_agent).toBe("");
        expect(v.out.cannot_check).toBe("true");
        expect(dispatchedCi(v.ghCalls)).toBe(false);
        expect(mirrored(v.ghCalls)).toContain("conclusion=failure");
      }, WAIT);
    }

    test("a stop that was not a fetch is only reported as unfinished", () => {
      const v = runValidation({
        asked: false,
        update,
        results: { machinery: "success", definitions: "failure" },
        ownJobs: [stoppedAt("definitions", "Judge this tree's definitions with the release's own verifier", "failure")],
      });
      expect(v.comments.join("\n")).toContain("the `definitions` job did not finish (failure)");
      expect(v.comments.join("\n")).not.toContain("fetch");
      expect(v.comments.join("\n")).not.toContain("not internally consistent");
      expect(v.out.cannot_check).toBe("true");
    }, WAIT);

    test("problems the release's verifier did report are still reported as an inconsistency", () => {
      const v = runValidation({
        asked: false,
        update,
        results: { machinery: "success", definitions: "failure" },
        definitionsProblems: "agent-definitions/engineer.md names a tool that does not exist",
      });
      expect(v.comments.join("\n")).toContain("not internally consistent");
    }, WAIT);
    test("an ordinary pull request's skipped `definitions` job is not an unfinished one", () => {
      const v = runValidation({
        asked: false,
        existing: ciActionRun("completed", "success"),
        results: { machinery: "success", definitions: "skipped" },
      });
      expect(v.out.summary).toContain("CI concluded success");
      expect(v.out.cannot_check).not.toBe("true");
      expect(mirrored(v.ghCalls)).toContain("conclusion=success");
    }, WAIT);

  });

  /**
   * The update check's own fetches, from the failed fetch through to what the pull request is
   * told: the machinery was never compared, so nothing may say that it differs.
   */
  describe("an update check whose fetch did not finish", () => {
    const manifestAt = ".github/atomaton-release.json";

    /** A one-commit-deep clone, naming another release than the base's, whose origin is gone. */
    function unreachableShallowClone(): { root: string; remove: () => void } {
      const origin = mkdtempSync(join(tmpdir(), "atomaton-unfetched-origin-"));
      const root = mkdtempSync(join(tmpdir(), "atomaton-unfetched-"));
      const git = (cwd: string, ...args: string[]) =>
        expect(spawnSync("git", ["-c", "user.name=f", "-c", "user.email=f@example.test", ...args], { cwd, env: hermeticEnv() }).status).toBe(0);
      git(origin, "init", "-q", "-b", "main");
      mkdirSync(join(origin, ".github"));
      writeFileSync(join(origin, manifestAt), JSON.stringify({ version: "v2.0.0", files: [] }));
      git(origin, "add", "-A");
      git(origin, "commit", "-q", "-m", "one");
      git(origin, "commit", "-q", "--allow-empty", "-m", "two");
      git(root, "clone", "-q", "--depth=1", `file://${origin}`, ".");
      git(root, "remote", "set-url", "origin", `file://${join(origin, "gone")}`);
      return {
        root,
        remove: () => {
          for (const dir of [origin, root]) rmSync(dir, { recursive: true, force: true });
        },
      };
    }

    const cases = [
      {
        what: "the history",
        verdict: () => {
          const clone = unreachableShallowClone();
          try {
            return verifyOverwrite({ root: clone.root, baseRoot: clone.root, baseVersion: "v1.0.0" });
          } finally {
            clone.remove();
          }
        },
        said: "fetch the pull request's history",
      },
      {
        what: "the release asset",
        verdict: () => {
          const clone = unreachableShallowClone();
          try {
            // A complete clone needs no history, so the asset is the first fetch.
            rmSync(join(clone.root, ".git", "shallow"));
            return verifyOverwrite({
              root: clone.root,
              baseRoot: clone.root,
              baseVersion: "v1.0.0",
              release: () => ({ why: "could not download v2.0.0's asset: i/o timeout", unfetched: true }),
            });
          } finally {
            clone.remove();
          }
        },
        said: "i/o timeout",
      },
    ];

    for (const { what, verdict, said } of cases) {
      test(`${what}: reported as a fetch, with nobody started and the check failing`, () => {
        const reports = reportsFor(verdict());
        const v = runValidation({
          asked: false,
          agents: ["reviewer", "engineer"],
          thread: requestWaiting(),
          existing: ciActionRun("completed", "success"),
          update: {
            report: reports.problems.join("\n"),
            exempt: reports.exempt.join("\n"),
            unfetched: reports.unfetched.join("\n"),
          },
        });
        const said_ = v.comments.join("\n");
        expect(said_).toContain("CI did not run. The fetch did not finish");
        expect(said_).toContain(said);
        expect(said_).toContain("Re-running this validation");
        expect(said_).not.toContain("is not the release");
        expect(said_).not.toContain("/engineer");
        expect(v.out.next_agent).toBe("");
        expect(v.out.cannot_check).toBe("true");
        expect(dispatchedCi(v.ghCalls)).toBe(false);
        expect(mirrored(v.ghCalls)).toContain("conclusion=failure");
      }, WAIT);
    }
  });

  describe("a CI run that stopped while fetching", () => {
    test("is reported as a fetch that did not finish, and starts nobody", () => {
      const v = runValidation({
        ...redVerdict,
        agents: ["reviewer", "engineer"],
        thread: requestWaiting(),
        ciJobs: [stoppedAt("checks-w1 (test)", "Setup Bun"), stoppedAt(CHECK_JOB_NAME, "Judge the checks", "failure")],
      });
      expect(v.comments.join("\n")).toContain("CI did not run. The fetch did not finish");
      expect(v.out.next_agent).toBe("");
      expect(mirrored(v.ghCalls)).toContain("conclusion=failure");
    }, WAIT);
    test("stays a red verdict when a check failed beside it", () => {
      const v = runValidation({
        ...redVerdict,
        ciJobs: [stoppedAt("checks-w1 (test)", "Setup Bun"), stoppedAt("checks-w1 (lint)", "Run this check's commands", "failure")],
      });
      expect(v.comments.join("\n")).toContain("CI concluded failure");
      expect(v.comments.join("\n")).not.toContain("fetch");
    }, WAIT);

  });

  test("a machinery that is not the release's is a red verdict naming the paths", () => {
    const v = runValidation({
      asked: false,
      update: { report: ".github/workflows/atomaton-validate-pr.yml differs from v0.43.0's release" },
    });
    expect(v.status).toBe(0);
    expect(dispatchedCi(v.ghCalls), "CI is not run for a machinery that is not the release's").toBe(false);
    expect(v.comments.length, "the paths reach the thread").toBe(1);
    expect(v.comments[0]).toContain(".github/workflows/atomaton-validate-pr.yml differs from v0.43.0's release");
    expect(v.comments[0]).not.toContain("is not internally consistent");
  }, WAIT);

  /**
   * The second stage's answer, read by the same script (#1375).
   *
   * An exempted update pull request reaches CI with no deliverable check behind it. What
   * replaces that check is the release's own verifier, run against the definitions the
   * follow-up commits wrote — and the whole point of it is that finding a problem there is a
   * red verdict rather than a green one nobody looked at. The list is folded into the same
   * one the deliverable check's problems go into, so it reaches the thread the same way.
   */
  test("the release's own check finding a problem is a red verdict, and CI is not asked for", () => {
    const problem = "agent-definitions/engineer.md names a tool no server offers";
    const v = runValidation({
      asked: false,
      update: { exempt: "the machinery this pull request carries is v0.43.0's, byte for byte" },
      definitionsProblems: `${problem}\n`,
    });
    expect(v.status).toBe(0);
    expect(dispatchedCi(v.ghCalls), "CI is not run over definitions the release's check refused").toBe(false);
    expect(v.comments.length, "the problem reaches the thread").toBe(1);
    expect(v.comments[0]).toContain(problem);
  }, WAIT);

  test("a red update pull request starts the repair agent, but not under a run that holds it", () => {
    const repair = (thread: unknown[]) =>
      runValidation({
        ...redVerdict,
        thread,
        agents: ["engineer"],
        update: { exempt: "the machinery this pull request carries is v0.43.0's, byte for byte" },
        // The repair request is posted for its id, which the thread's read rule would swallow.
        extraRules: [{ match: ["repos/o/r/issues/7/comments", "--method", "POST"], stdout: "700" }],
      }).out.next_agent;
    const claimed = [
      { id: 400, body: "/engineer", user: { type: "User" } },
      { id: 401, body: "<!-- atomaton:took=400 run=77 -->\nAtomaton: claimed this turn.", user: { type: "Bot" } },
    ];
    expect(repair([])).toBe("engineer");
    expect(repair(claimed)).toBe("");
  }, WAIT);

  describe("a release that changes the agent instructions", () => {
    const SKILL = { ".github/atomaton/skills/testing/SKILL.md": "new upstream\n" };
    const greenVerdict = { existing: ciActionRun("completed", "success"), poll: ciActionRun("completed", "success") };
    const judged = (options: Parameters<typeof runValidation>[0] = {}) =>
      runValidation({
        ...greenVerdict,
        asked: false,
        agents: ["engineer"],
        update: { exempt: "the machinery this pull request carries is v0.43.0's, byte for byte" },
        releaseAdds: SKILL,
        // The request is posted for its id, which the thread's read rule would swallow.
        extraRules: [{ match: ["repos/o/r/issues/7/comments", "--method", "POST"], stdout: "700" }],
        ...options,
      });
    const requests = (v: Validation) =>
      v.ghCalls.filter((call) => call.includes("POST")).flat().filter((arg) => arg.includes("atomaton:update-adopt"));
    /** What was posted through the API, where a comment whose id is needed goes. */
    const posted = (v: Validation) => v.ghCalls.filter((call) => call.includes("POST")).flat().join("\n");

    test("a green update starts the engineer with the brief", () => {
      const v = judged();
      expect(v.out.next_agent).toBe("engineer");
      expect(requests(v)).toHaveLength(1);
      expect(requests(v)[0]).toContain("/engineer");
      expect(requests(v)[0]).toContain("## 定義の差分");
      expect(requests(v)[0]).not.toContain("atomaton:update-repair");
    }, WAIT);

    test("the brief allows instruction-backed config migrations and forbids unrelated changes", () => {
      const brief = requests(judged())[0] ?? "";
      expect(brief).toContain("definition validation");
      expect(brief).toContain("## config.yaml の警告");
      expect(brief).toContain("## `setup_commands` から移す行");
      expect(brief).toContain("https://github.com/yuma-seno/atomaton/releases");
      expect(brief).toContain("docs/setup/upgrade-notes.md");
      expect(brief).toContain("Do not make any change to `config.yaml` or `models.yaml` that is not backed by one of those instructions.");
      expect(brief).toContain("cite the validation error, pull request body section, or release note version and step that backs it");
    }, WAIT);

    test("a red one is asked for both in one comment", () => {
      const v = judged(redVerdict);
      expect(v.out.next_agent).toBe("engineer");
      expect(requests(v)).toHaveLength(1);
      expect(requests(v)[0]).toContain("atomaton:update-repair");
    }, WAIT);

    test("only config.yaml changing starts nobody", () => {
      expect(judged().out.next_agent).toBe("engineer");
      expect(judged({ releaseAdds: { ".github/atomaton/config.yaml": "checks: []\n" } }).out.next_agent).toBe("");
    }, WAIT);

    test("it is asked once", () => {
      expect(judged().out.next_agent).toBe("engineer");
      const earlier = { id: 5, body: "<!-- atomaton:update-adopt=requested -->\nAtomaton: asked.", user: { type: "Bot" } };
      expect(judged({ thread: [earlier] }).out.next_agent).toBe("");
    }, WAIT);

    test("with no engineer a person is told, on the thread", () => {
      const v = judged({ agents: [] });
      expect(v.out.next_agent).toBe("");
      expect(posted(v)).toContain("there is no `engineer` definition");
    }, WAIT);

    test("a release that cannot be read leaves the pull request unchecked, not unchanged", () => {
      const v = judged({
        extraRules: [{ match: ["v0.2.0", "release", "download"], code: 1, stdout: "HTTP 502" }],
      });
      expect(v.out.cannot_check).toBe("true");
      expect(v.out.next_agent).toBe("");
      expect(requests(v)).toHaveLength(0);
    }, WAIT);

    test("a request that cannot be posted is told to a person", () => {
      const v = judged({
        extraRules: [
          { match: ["--method", "POST", "atomaton:update-adopt"], code: 1, stdout: "HTTP 502" },
        ],
      });
      expect(v.out.next_agent).toBe("");
      expect(posted(v)).toContain("the request could not be posted");
    }, WAIT);

    /** The pull request's body says the definitions' diff is not all there, or cannot be read. */
    const unreadable: FakeGhRule = { match: ["pr", "view", "7", "body"], code: 1, stdout: "HTTP 502" };
    const incomplete: FakeGhRule = {
      match: ["pr", "view", "7", "body"],
      stdout: JSON.stringify({ body: DEFINITION_DIFF_TAG.write("incomplete") }),
    };
    const post: FakeGhRule = { match: ["repos/o/r/issues/7/comments", "--method", "POST"], stdout: "700" };

    test.each([
      ["whose diff is not all there, green", incomplete, {}],
      ["whose diff is not all there, red", incomplete, redVerdict],
      ["whose body cannot be read", unreadable, {}],
    ] as const)("on a pull request %s, nobody is started and a person is told", (_what, body, verdict) => {
      const v = judged({ ...verdict, asked: false, extraRules: [body, post] });
      expect(v.out.next_agent).toBe("");
      expect(requests(v)).toHaveLength(0);
      expect(posted(v)).toContain("not all on the pull request");
    }, WAIT);

    test("a thread that cannot be read counts as already asked", () => {
      const v = judged({
        extraRules: [{ match: ["repos/o/r/issues/7/comments", "--paginate"], code: 1, stdout: "HTTP 404: Not Found" }],
      });
      expect(v.out.next_agent).toBe("");
      expect(requests(v)).toHaveLength(0);
    }, WAIT);
  });

  test("a run already going for this commit is announced, with its run URL", () => {
    const v = runValidation({ existing: ciActionRun("in_progress", null) });
    const notice = waiting(v.comments);
    expect(notice, "the waiting comment is posted").toBeDefined();
    expect(notice).toContain(`https://github.com/o/r/actions/runs/${RUN_ID}`);
  }, WAIT);

  // An agent's push starts the same validation and must not get the comment: the
  // tool that started the validation already told the agent, and a comment per push
  // would be noise on the thread the agent is working in.
  test("the same run asked for by an agent posts no waiting comment", () => {
    const v = runValidation({ asked: false, existing: ciActionRun("in_progress", null), overdue: true });
    expect(waiting(v.comments)).toBeUndefined();
    // What is suppressed is the waiting comment only -- the verdict still reports.
    // The recorded wait has used up its time against a run still going, so
    // the verdict is no-conclusion and the one comment here says that.
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("CI never reported a conclusion");
  }, WAIT);

  test("a run that never reported starts nobody, whatever the request names", () => {
    const v = runValidation({
      asked: false,
      existing: ciActionRun("in_progress", null),
      overdue: true,
      thread: requestWaiting(),
      agents: ["engineer", "reviewer"],
    });
    expect(v.out.next_agent).toBe("");
  }, WAIT);

  // The empty conclusion still has facts attached: the run it dispatched is real and
  // visible, so the comment names it instead of the old bare "a human should look",
  // which read as if nothing was running when in fact the run had just gone quiet.
  test("a no-conclusion brief names the run that is still going", () => {
    const v = runValidation({ asked: false, existing: ciActionRun("in_progress", null), overdue: true });
    expect(v.comments[0]).toContain("Run still in progress");
    expect(v.comments[0]).toContain(`https://github.com/o/r/actions/runs/${RUN_ID}`);
    expect(v.comments[0]).not.toContain("Failing run:");
  }, WAIT);

  /**
   * #1270's substance, at the wait that has to answer it: the run flips to `completed`
   * before GitHub records what it concluded, and the wait's read lands in the gap. hisho
   * PR #197 is that read — the verdict gave up on an empty conclusion, the expiry 13s later
   * read `failure`, and a person was handed a question CI had already answered.
   *
   * Read again rather than concluded on, and the RED path runs on the real answer: the
   * failure is the verdict, the brief is the failing-run brief, and the expiry that follows
   * a no-conclusion verdict never happens. A `success` on the second look is the same read
   * and the GREEN path; the wait has one answer either way.
   *
   * The wait is given room for its second poll (45s, ten-second cadence): with the default
   * "no wait" the read past the deadline would find the conclusion instead, which is the
   * other arm and not this one.
   */
  test("a conclusion that lands a moment after the status decides the verdict", () => {
    const late = JSON.stringify({ total_count: 1, workflow_runs: [ciActionRun("completed", null)] });
    const red = JSON.stringify({ total_count: 1, workflow_runs: [ciActionRun("completed", "failure")] });
    const v = runValidation({
      asked: false,
      ownWorkflow: true,
      // One 60s poll, then the two 10s re-reads.
      timeoutSeconds: "90",
      extraRules: [
        { match: [`actions/workflows/ci.yml/runs`], stdout: late, attempt: 2 },
        { match: [`actions/workflows/ci.yml/runs`], stdout: red, attempt: 3 },
      ],
    });
    expect(v.out.conclusion).toBe("failure");
    expect(v.comments[0] ?? "").toContain("Failing run:");
    expect(v.comments[0] ?? "").not.toContain("finished without recording a conclusion");
  }, WAIT_LATE_CONCLUSION);

  /**
   * A run GitHub calls `completed` with no conclusion in it: the run exists, the wait is
   * over, and no answer came out. It reaches the verdict with an empty conclusion like a
   * search that found nothing does — and the comment carries its URL, so the two must not
   * be worded the same. Denying this run's existence is the same contradiction #1158 is
   * about, one arm further in.
   */
  test("a run that completed without a conclusion is named, not denied", () => {
    // Every read from the first poll on: completed, and no conclusion ever recorded. The
    // wait re-reads it twice and then accepts it, which is the arm this test is about — so
    // the loop needs room for all three polls, and every one of them answers the same thing.
    const finished = JSON.stringify({ total_count: 1, workflow_runs: [ciActionRun("completed", null)] });
    const same = { match: [`actions/workflows/ci.yml/runs`], stdout: finished };
    const v = runValidation({
      asked: false,
      ownWorkflow: true,
      // One 60s poll, then the two 10s re-reads.
      timeoutSeconds: "90",
      extraRules: [
        { ...same, attempt: 2 },
        { ...same, attempt: 3 },
        { ...same, attempt: 4 },
      ],
    });
    const brief = v.comments[0] ?? "";
    expect(brief).toContain("finished without recording a conclusion");
    expect(brief).not.toContain("could not be found");
    expect(brief).toContain("Run finished without a conclusion");
    expect(brief).toContain(`https://github.com/o/r/actions/runs/${RUN_ID}`);
    expect(v.out.ci_run).toBe(String(RUN_ID));
    // The read that keeps the state from being the answer: one reuse read, then the loop
    // reads it a second and a third time before accepting it. Two reads is what the loop
    // does WITHOUT the re-read (reuse, then the first poll's verdict) — so the count is the
    // half of this test that holds the behaviour, and the wording is the other half.
    const reads = v.ghCalls.filter((call) => call.join(" ").includes(`actions/workflows/ci.yml/runs`)).length;
    expect(reads).toBe(4);
  }, WAIT_LATE_CONCLUSION);

  /**
   * The hisho PR #116 shape (#1158), which is what the line above used to get wrong: the
   * run never left Actions' queue, the wait ran out, and the brief called it "still in
   * progress" — a claim about a run that had not started. What the run was doing is in
   * the status the wait's last read returned, so the brief is written from that.
   */
  test("a run that never left the queue is reported as queued, not in progress", () => {
    const v = runValidation({ asked: false, existing: ciActionRun("queued", null), overdue: true });
    const brief = v.comments[0] ?? "";
    expect(brief).toContain("Run still queued");
    expect(brief).not.toContain("Run still in progress");
    expect(brief).toContain(`https://github.com/o/r/actions/runs/${RUN_ID}`);
    // What happened, that the machinery is what closed the check, and what to do.
    expect(brief).toContain("never started");
    expect(brief).toContain("recorded a failing check on this commit");
    expect(brief).toContain("Comment `/<agent>`");
    // The expiry that follows reads this run itself: it cannot guess an id.
    expect(v.out.ci_run).toBe(String(RUN_ID));
  }, WAIT);

  // The other side of the same read: a wait whose run was never found names no run at
  // all, and the brief says that rather than describing a state it did not see.
  test("a wait that found no run at all names none", () => {
    const v = runValidation({
      asked: false,
      ownWorkflow: true,
      extraRules: [{ match: [`actions/workflows/ci.yml/runs`], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }), attempt: 3 }],
    });
    expect(v.comments[0]).toContain("could not be found");
    expect(v.comments[0]).not.toContain("Run still");
    expect(v.out.ci_run).toBe("");
  }, WAIT);

  // The measured shape behind the sweep: run 46879864483 on PR #859's first head
  // took 34m18s against the 1800s its validation waited, expired at ~12:47, and
  // finished green four minutes after its machinery had posted "a human should look"
  // -- a failing check was written on a commit that did pass, and nothing ever read
  // the late verdict. One more read past the wait turns the timing into the verdict.
  test("a conclusion that arrived after the wait ended is adopted", () => {
    const v = runValidation({
      asked: false,
      ownWorkflow: true,
      extraRules: [
        // The run, as the sweep past the timeout finds it: same run, finished, green.
        {
          match: [`actions/workflows/ci.yml/runs`],
          stdout: JSON.stringify({ total_count: 1, workflow_runs: [ciActionRun("completed", "success")] }),
          attempt: 3,
        },
      ],
    });
    expect(v.out.conclusion).toBe("success");
    expect(v.comments.some((body) => body.includes("CI never reported a conclusion"))).toBe(false);
  }, WAIT);

  /**
   * The head carries the verdict whatever the base branch requires (#910).
   *
   * The dispatched check run's jobs post their own check runs on the commit the
   * workflow ran at -- the default branch's -- so the head the pull request holds
   * never sees them. Where the base branch's ruleset requires nothing,
   * `requiredContexts` is empty and the mirror loop used to write nothing at all: a
   * stacked pull request's round could pass CI entirely and leave the head with an
   * empty list, which every reader that convened on it (`get_check_runs` from a run,
   * the merge machinery, a person) then reported as "no check ever ran".
   *
   * The fixture is the incident's own shape: `rules/branches/main` answers `[]`, the
   * commit carries no mirror yet, and the write answers OK.
   */
  test("the verdict is mirrored on the head even where the base requires no checks", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      asked: false,
      extraRules: [
        { match: ["repos/o/r/commits/", "filter=all"], stdout: JSON.stringify({ total_count: 0, check_runs: [] }) },
        { match: ["POST", "check-runs"], stdout: "{}" },
      ],
    });
    expect(v.out.conclusion).toBe("success");
    const written = v.ghCalls.filter((call) => call.includes("POST") && call.join(" ").includes("check-runs"));
    expect(written.length).toBe(1);
    expect(written[0]?.join(" ")).toContain("name=atomaton-check");
    expect(written[0]?.join(" ")).toContain(`head_sha=${HEAD}`);
    expect(written[0]?.join(" ")).toContain("external_id=atomaton-mirror");
    expect(written[0]?.join(" ")).toContain("conclusion=success");
  }, WAIT);

  // A base branch whose ruleset names a context of its own: that requirement is
  // mirrored first, and CHECK_JOB_NAME goes beside it, so the machinery's own
  // verdict is on the head too.
  test("a base that requires its own context gets that name and the machinery's name mirrored", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      asked: false,
      extraRules: [
        {
          match: ["repos/o/r/rules/branches/main"],
          stdout: JSON.stringify([
            { type: "required_status_checks", parameters: { required_status_checks: [{ context: "their-ci" }] } },
          ]),
        },
        { match: ["repos/o/r/commits/", "filter=all"], stdout: JSON.stringify({ total_count: 0, check_runs: [] }) },
        { match: ["POST", "check-runs"], stdout: "{}" },
      ],
    });
    const written = v.ghCalls.filter((call) => call.includes("POST") && call.join(" ").includes("check-runs"));
    expect(written.length).toBe(2);
    expect(written.some((call) => call.join(" ").includes("name=their-ci"))).toBe(true);
    expect(written.some((call) => call.join(" ").includes("name=atomaton-check"))).toBe(true);
  }, WAIT);

  /**
   * A green verdict on a thread a run already holds starts nothing. The thread's
   * next word is that run's own report, and this workflow posts nothing on the
   * verdict -- no dispatch, and no notice either.
   *
   * The in-flight thread is the #546 shape: a chain dispatch the run claimed and
   * has not reported on.
   */
  test("a run already holding the thread dispatches nobody and posts nothing", () => {
    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      thread: [
        { id: 1, body: "<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting.", user: { type: "Bot" } },
        { id: 2, body: "<!-- atomaton:took=1 run=4 -->", user: { type: "Bot" } },
      ],
    });
    expect(v.out.conclusion).toBe("success");
    expect(v.out.next_agent).toBe("");
    // A run holds the turn, so no label claims a person does.
    expect(v.out.hand_to_person).toBe("false");
    expect(v.comments).toEqual([]);
  }, WAIT);

  /**
   * The command a verdict dispatches nobody for (#822).
   *
   * A person's `/<agent>` on a pull request reaches no runner: this validation is the
   * only thing that would ever have turned it into one — the dispatch step is gated on
   * `next_agent`, and nothing else listens for that comment. Where the verdict
   * dispatches nobody, the command is left behind looking exactly like a request still
   * waiting for its turn, which is what the reporter of #822 found: a `/reviewer` whose
   * turn a `/engineer` fifteen seconds later had already taken.
   *
   * So the last thing the script does with the ask is take it down, with the verdict's
   * own summary as the reason. The brief a red verdict posts goes first — it is what
   * whoever reads the pull request next needs — and only a person's ask is touched:
   * the take-down checks the author, the body and the thread itself.
   */
  describe("the ask a verdict dispatches nobody for", () => {
    const COMMAND = (id: number) => ({ id, body: "/reviewer", user: { type: "User", login: "mocha" } });

    /** The ask's own comment as the API answers one by id, and the DELETE that follows. */
    const askRules = (id: number): FakeGhRule[] => [
      // First: the fake is first-match-wins on substrings, and a rule for the comment's
      // path answers a DELETE on that path as well.
      { match: ["api", "--method", "DELETE"], stdout: "" },
      { match: ["api", `repos/o/r/issues/comments/${id}`], stdout: JSON.stringify({ body: "/reviewer", login: "mocha", type: "User" }) },
      { match: ["collaborators/mocha/permission"], stdout: "write" },
    ];

    const removed = (calls: string[][]): boolean => calls.some((call) => call.includes("DELETE"));

    test("a green verdict with nothing to dispatch removes it, and says why", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        thread: [COMMAND(9)],
        ask: 9,
        extraRules: askRules(9),
      });
      expect(v.out.next_agent).toBe("");
      expect(removed(v.ghCalls)).toBe(true);
      const notice = v.comments.find((body) => body.includes("/reviewer")) ?? "";
      expect(notice).toContain("atomaton:quotes=9");
      expect(notice).toContain("@mocha");
      expect(notice).toContain("nothing was dispatched");
    }, WAIT);

    test("a pull request handed to the auto-merge job keeps the person's command and answers it", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        agents: ["reviewer"],
        thread: [COMMAND(9)],
        ask: 9,
        extraRules: [...askRules(9), ...markedRules],
      });
      expect(v.out.auto_merge).toBe("true");
      expect(removed(v.ghCalls)).toBe(false);
      // Asked of the thread as the patrol and the guard read it: the job may yet refuse.
      const record = v.comments.find((body) => body.includes("auto-merge job")) ?? "";
      const thread = [
        { id: 9, body: "/reviewer", isHuman: true },
        { id: 10, body: record, isHuman: false },
      ];
      expect(askStanding(thread, readers, 9)).toBe("answered");
      expect(latestRequest("", thread, readers)).toBeUndefined();
      const request = requestOf(thread.map((c) => requestEntryOfBody(c.id, c.body, c.isHuman)));
      expect(request?.state).not.toBe("waiting");
    }, WAIT);

    test("a marked pull request the machinery does not merge keeps the person's command", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        agents: ["reviewer"],
        thread: [COMMAND(9)],
        ask: 9,
        extraRules: [
          ...askRules(9),
          { match: ["pr", "view", "7", "body"], stdout: JSON.stringify({ body: MARKED, author: { is_bot: false } }) },
        ],
      });
      expect(v.out.next_agent).toBe("reviewer");
      expect(removed(v.ghCalls)).toBe(false);
    }, WAIT);

    /**
     * The residue the reporter found, in the one case where nothing else would ever look at
     * it: the validation could not reach a verdict, so it died, and the `/reviewer` stayed on
     * the thread looking exactly like a request still waiting for its turn (#1185).
     */
    test("a deliverable that could not be checked takes the command down with the reason", () => {
      const v = runValidation({
        thread: [COMMAND(9)],
        ask: 9,
        extraRules: askRules(9),
        cannotCheck: "v0.37.0's release asset carries no .github/atomaton-runtime/config-declaration.json",
      });
      expect(v.out.next_agent).toBe("");
      expect(removed(v.ghCalls), "the command is a request nothing is coming for").toBe(true);
      const notice = v.comments.find((body) => body.includes("atomaton:quotes=9")) ?? "";
      expect(notice).toContain("Your `/reviewer` command will never be run");
      expect(notice).toContain("config-declaration.json");
    }, WAIT);

    test("a red verdict posts its brief first and the take-down after", () => {
      const v = runValidation({ ...redVerdict, thread: [COMMAND(9)], ask: 9, extraRules: askRules(9) });
      expect(v.out.next_agent).toBe("");
      expect(removed(v.ghCalls)).toBe(true);
      expect(v.comments[0]).toContain("CI concluded failure");
      expect(v.comments[1]).toContain("atomaton:quotes=9");
    }, WAIT);

    test("an ask a run took up in the meantime is kept", () => {
      // The claim is the record of work that started: the comment it answers stays.
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        thread: [COMMAND(9), { id: 10, body: "<!-- atomaton:took=9 run=4 -->", user: { type: "Bot" } }],
        ask: 9,
        extraRules: askRules(9),
      });
      expect(removed(v.ghCalls)).toBe(false);
    }, WAIT);

    test("a validation no person asked for removes nothing", () => {
      // The ask is a `waiting` ending `create_pr` left, or a push's comment: machinery,
      // and the author check would refuse it anyway. This is the cheap narrowing.
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        thread: [COMMAND(9)],
        ask: 9,
        asked: false,
        extraRules: askRules(9),
      });
      expect(removed(v.ghCalls)).toBe(false);
    }, WAIT);
  });

  /**
   * A red verdict posts its brief -- what CI concluded, and the failing run's URL --
   * and nothing else. It used to be followed by a second comment telling a person
   * that no agent had been dispatched; that comment is gone, and the brief is the
   * one thing left on the pull request.
   */
  test("a red verdict posts its brief and nothing else", () => {
    const v = runValidation({ ...redVerdict });
    expect(v.out.next_agent).toBe("");
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("CI concluded failure");
  }, WAIT);

  /**
   * #811, through the whole script: the failure a commit already carries is not the
   * answer. Reusing it is what left a pull request red after the default branch it
   * depends on was fixed, because the head does not move when the default branch does --
   * a person re-ran the old job by hand to get past it. So CI is dispatched again.
   */
  test("a failed run on the head is re-asked instead of reused", () => {
    const v = runValidation({ existing: ciActionRun("completed", "failure") });
    expect(dispatchedCi(v.ghCalls), "the old failure is not reused").toBe(true);
    expect(v.stderr).not.toContain("reusing CI run");
    expect(v.out.parked).toBe("true");
  }, WAIT);

  /**
   * Red meets the same gate as green, through the whole script (#616).
   *
   * A request waiting on the head's checks is what a red verdict dispatches, and the
   * name is the one the request carries -- not the opener's.
   * The brief is still posted, once: the run that starts reads what failed from it,
   * and its summary carries no line addressed to a person, because that summary is
   * the context a run starts with.
   */
  test("a red verdict starts the agent the request names, claiming its comment", () => {
    const v = runValidation({
      ...redVerdict,
      thread: requestWaiting(),
      agents: ["engineer", "reviewer"],
    });
    expect(v.out.next_agent).toBe("reviewer");
    expect(v.out.next_claim_id).toBe("10");
    expect(v.out.summary).not.toContain("Comment /");
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("CI concluded failure");
  }, WAIT);

  /**
   * #1041, through the whole script: the verdict reads the thread after CI and decides
   * "nobody was dispatched"; the brief is written seconds later, and a parallel
   * validation can have dispatched a run in between — the run's claim is on the thread,
   * and the brief would tell a person to ask for a fix under it. So the sentence passes
   * the shared handover judgment on a read taken at the post, and where the thread has
   * moved it says what the thread says instead.
   */
  test("a failure brief does not say nobody was dispatched over a run that claimed the turn", () => {
    const v = runValidation({
      ...redVerdict,
      ask: 400,
      thread: [
        { id: 400, body: "/engineer", user: { type: "User" } },
        { id: 401, body: "<!-- atomaton:took=400 run=77 -->\nAtomaton: claimed this turn.", user: { type: "Bot" } },
      ],
    });
    expect(v.out.next_agent).toBe("");
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("A run already holds the turn");
    expect(v.comments[0]).toContain("atomaton:took=400");
    expect(v.comments[0]).not.toContain("Nobody was dispatched");
  }, WAIT);

  /**
   * The other side of it: no newer claim, so the judgment stands and the brief keeps the
   * decision-time words — a person really is the one the verdict handed the node to.
   */
  test("a failure brief keeps its words when the thread has not moved", () => {
    const v = runValidation({
      ...redVerdict,
      ask: 400,
      thread: [{ id: 400, body: "/engineer", user: { type: "User" } }],
    });
    expect(v.out.next_agent).toBe("");
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("Nobody was dispatched to fix it.");
  }, WAIT);

  /**
   * A red verdict that dispatches nobody leaves the turn to a person, and the brief is
   * what tells them (#1742). The person is resolved from the thread; the fixture's issue
   * read carries no login, so it falls back to the repository owner, `o`.
   */
  describe("the failure brief's mention", () => {
    const OWNER = "@o ";
    const HEAD_REPORT = (text: string) => ({
      id: 55,
      body: [LLM_CONTEXT_TAG.write("include"), REPORT_HEAD_TAG.write(HEAD), text].join("\n"),
      user: { type: "Bot" },
    });

    test("mentions the person when the request waiting for the checks was addressed to them", () => {
      const v = runValidation({ ...redVerdict, thread: requestWaiting("person") });
      expect(v.out.next_agent).toBe("");
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).toContain(`${OWNER}Atomaton:`);
    }, WAIT);

    test("does not mention anyone when a run claimed the turn", () => {
      const v = runValidation({
        ...redVerdict,
        ask: 400,
        thread: [
          { id: 400, body: "/engineer", user: { type: "User" } },
          { id: 401, body: "<!-- atomaton:took=400 run=77 -->\nAtomaton: claimed this turn.", user: { type: "Bot" } },
        ],
      });
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).not.toContain("@o");
    }, WAIT);

    test("does not mention anyone when an agent is dispatched", () => {
      const v = runValidation({
        ...redVerdict,
        thread: requestWaiting(),
        agents: ["engineer", "reviewer"],
      });
      expect(v.out.next_agent).toBe("reviewer");
      expect(v.comments.join("\n")).not.toContain("@o");
    }, WAIT);

    test("a head already told keeps its one mention when validated again", () => {
      const v = runValidation({
        ...redVerdict,
        ask: 400,
        thread: [
          { id: 400, body: "/engineer", user: { type: "User" } },
          HEAD_REPORT(`${OWNER}Atomaton: CI concluded failure on an earlier round.`),
        ],
        extraRules: [{ match: ["PATCH"], code: 1, stdout: "HTTP 404: Not Found" }],
      });
      // The edit failed, so a new comment is posted, and it does not tell them again.
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).not.toContain("@o");
    }, WAIT);
  });

  /**
   * The ask a validation was started for is not always a turn event: `open_base_edit_pr`
   * posts its ask as a plain comment (`withLLMContext("exclude", …)` — no machinery hold,
   * no `/agent` line), so `eventOf` never reads it as one. The shared judgment used to ask
   * "is the anchor the thread's newest turn event" and answered "no" on a thread that had
   * not moved, so the brief dropped the decided words — the `Comment /<agent>` sentence
   * included — and said a newer turn was standing there, which the thread does not carry.
   */
  test("an ask that is no turn event keeps the decided words", () => {
    const v = runValidation({
      ...redVerdict,
      ask: 500,
      thread: [
        {
          id: 500,
          body: "Atomaton: opened this pull request from `atomaton/update-v0.2.0`. Running CI; the result routes what happens next.",
          user: { type: "Bot" },
        },
      ],
    });
    expect(v.out.next_agent).toBe("");
    expect(v.comments.length).toBe(1);
    expect(v.comments[0]).toContain("Nobody was dispatched to fix it.");
    expect(v.comments[0]).not.toContain("A newer turn is on the thread");
  }, WAIT);

  /**
   * A tree carrying conflict markers is waiting, not failing (#674).
   *
   * The update machinery leaves markers where a release and this tree both changed a
   * file, and the checks then report on a half-merged tree -- which reads on the pull
   * request as an unexplained red. The comment says which of the two it is, names the
   * files, and leaves the verdict alone: the check stays red, because a tree with
   * markers must not be mergeable.
   */
  describe("a tree carrying conflict markers", () => {
    /** What `git merge-file` writes, which is what the update machinery commits. */
    const MARKED = "<<<<<<< ours\nbase_branch: main\n=======\nbase_branch: trunk\n>>>>>>> theirs\n";
    const required = {
      match: ["repos/o/r/rules/branches/main"],
      stdout: JSON.stringify([
        { type: "required_status_checks", parameters: { required_status_checks: [{ context: "atomaton-check" }] } },
      ]),
    };
    const markerComment = (bodies: string[]): string | undefined =>
      bodies.find((body) => body.includes("waiting for its conflict markers"));
    /** Another commit: the head as it stands after a resolution push during the wait. */
    const RESOLVED_HEAD = "def456abc1237890abcdef1234567890abcdef12";

    test("says it is waiting and names the files, instead of reporting a failure", () => {
      const v = runValidation({
        ...redVerdict,
        headTree: { "src/marked.ts": `const a = 1;\n${MARKED}` },
      });
      const notice = markerComment(v.comments);
      expect(notice, "the waiting comment is posted").toBeDefined();
      expect(notice).toContain("`src/marked.ts`");
      expect(notice).toContain("the checks run their real judgement on the resolved tree");
      // One comment, and it is not the failure brief: what broke and which agent to ask
      // for a fix are not the next things here.
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).not.toContain("CI concluded failure");
      // The verdict is untouched: the checks still say the tree failed.
      expect(v.out.conclusion).toBe("failure");
      expect(v.out.verdict_passed).toBe("false");
    }, WAIT);

    // The scan changes what is said, not what runs: a marker tree still gets a real
    // check, so it is red rather than merely unjudged.
    test("CI is still dispatched for a marker tree", () => {
      const v = runValidation({ headTree: { "src/marked.ts": MARKED }, ownWorkflow: true });
      expect(dispatchedCi(v.ghCalls), "the check still runs").toBe(true);
      expect(markerComment(v.comments), "the waiting comment is posted").toBeDefined();
      // The brief for a run that never reported is replaced, not joined.
      expect(v.comments.some((body) => body.includes("CI never reported a conclusion"))).toBe(false);
    }, WAIT);

    test("the mirrored check is still written as failing", () => {
      const v = runValidation({
        ...redVerdict,
        extraRules: [required, { match: ["POST", "check-runs"], stdout: "{}" }],
        headTree: { "src/marked.ts": MARKED },
      });
      const written = v.ghCalls.filter((call) => call.includes("POST") && call.join(" ").includes("check-runs"));
      expect(written.length).toBe(1);
      expect(written[0]?.join(" ")).toContain("conclusion=failure");
      expect(markerComment(v.comments)).toBeDefined();
    }, WAIT);

    // Green is not a reason to stay quiet: a tree that can merge with markers in it is
    // worse than a red one, and the person reading the pull request needs to know the
    // check they are looking at did not judge the work.
    test("says it is waiting even when the check passed", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        headTree: { "docs/guide.md": MARKED },
      });
      const notice = markerComment(v.comments);
      expect(notice).toBeDefined();
      expect(notice).toContain("`docs/guide.md`");
      expect(notice).not.toContain("Failing run:");
    }, WAIT);

    // A file that only quotes a marker line is prose about conflicts, not a conflict.
    test("a tree with no markers gets the failure brief as before", () => {
      const v = runValidation({
        ...redVerdict,
        headTree: { "README.md": "Resolve the `<<<<<<< ours` lines first.\n" },
      });
      expect(markerComment(v.comments)).toBeUndefined();
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).toContain("CI concluded failure");
    }, WAIT);

    /**
     * #1042: the scan is of the tree checked out at the start of the run, and the notice
     * is written after the CI wait. A person resolving the markers and pushing in that
     * window moves the head, and the notice's file list is then the old commit's — the
     * pull request reads as waiting for markers that are not there any more. So the head
     * is read again at the post, and where it moved nothing is posted: the new head's own
     * validation is the one that can say whether IT is waiting.
     */
    test("a head that moved while CI ran gets no marker notice", () => {
      const v = runValidation({
        ...redVerdict,
        headTree: { "src/marked.ts": MARKED },
        extraRules: [
          // The head as this run scanned it, then the head as it stands at the post.
          { match: ["pr", "view", "7", "headRefOid"], attempt: 1, stdout: JSON.stringify({ headRefOid: HEAD, baseRefName: "main" }) },
          { match: ["pr", "view", "7", "headRefOid"], attempt: 2, stdout: JSON.stringify({ headRefOid: RESOLVED_HEAD, baseRefName: "main" }) },
        ],
      });
      expect(markerComment(v.comments), "the stale file list is not posted").toBeUndefined();
      expect(v.comments).toEqual([]);
      expect(v.stderr).toContain("head moved");
    }, WAIT);
  });

  /**
   * The report is one comment per head (#995).
   *
   * A head is validated more than once — `create_pr`, `commit_and_push`, a person's
   * `/agent`, `check_merge_readiness`, a re-validation after a token blip — and each
   * entrance posted a fresh copy of the same brief. The marker notice was worse: it had
   * no duplicate check at all, so an unresolved tree re-posted it in full every round.
   *
   * The head is the slot. A later validation of the same commit edits the report the
   * earlier one left, whichever of the two reports it now is; a new commit gets a comment
   * of its own, and the old one stays as the record of what that commit was told.
   */
  describe("the report comment, one per head", () => {
    /** Another commit, so "a different head" is a real value rather than an absent tag. */
    const OTHER_HEAD = "def456abc1237890abcdef1234567890abcdef12";
    const MARKED = "<<<<<<< ours\nbase_branch: main\n=======\nbase_branch: trunk\n>>>>>>> theirs\n";

    /** A report comment as the machinery wrote and a later validation reads it back. */
    const report = (id: number, head: string, text: string, type = "Bot") => ({
      id,
      body: [LLM_CONTEXT_TAG.write("include"), REPORT_HEAD_TAG.write(head), text].join("\n"),
      user: { type },
    });

    /** Every edit made to a comment on the thread, as argv. */
    const edits = (v: Validation): string[][] =>
      v.ghCalls.filter((call) => call.some((arg) => arg.includes("issues/comments/")) && call.includes("PATCH"));

    test("a head validated again edits its report instead of posting another", () => {
      const v = runValidation({
        ...redVerdict,
        thread: [report(55, HEAD, "Atomaton: CI concluded failure on an earlier round.")],
        extraRules: [{ match: ["--method", "PATCH"], stdout: "{}" }],
      });
      expect(v.comments, "no second comment").toEqual([]);
      const patched = edits(v);
      expect(patched.length).toBe(1);
      expect(patched[0]?.join(" ")).toContain("issues/comments/55");
      expect(patched[0]?.join(" ")).toContain("CI concluded failure");
      // The verdict still reaches the thread it was already on, and says the same head.
      expect(patched[0]?.join(" ")).toContain(REPORT_HEAD_TAG.write(HEAD));
    }, WAIT);

    test("with no report for this head yet, one is posted carrying its head", () => {
      const v = runValidation({ ...redVerdict });
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).toContain(REPORT_HEAD_TAG.write(HEAD));
      expect(edits(v)).toEqual([]);
    }, WAIT);

    // The history stays: a comment about a commit that is no longer the head is the
    // record of what that commit was told, and moving it would rewrite it.
    test("a report written for another head is left alone, and this head gets its own", () => {
      const v = runValidation({
        ...redVerdict,
        thread: [report(55, OTHER_HEAD, "Atomaton: CI concluded failure on an earlier round.")],
      });
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).toContain(REPORT_HEAD_TAG.write(HEAD));
      expect(edits(v)).toEqual([]);
    }, WAIT);

    // A person quoting the tag is prose about the format, and editing their comment is
    // not something a marker inside it licenses.
    test("a person's comment carrying the tag is not edited", () => {
      const v = runValidation({
        ...redVerdict,
        thread: [report(56, HEAD, "Quoting the machinery's marker, as people do.", "User")],
      });
      expect(v.comments.length).toBe(1);
      expect(edits(v)).toEqual([]);
    }, WAIT);

    // The marker notice IS this head's report: it replaces the brief in place rather than
    // standing beside it, so a re-validation of an unresolved tree is told once.
    test("the conflict-marker notice takes over this head's brief in place", () => {
      const v = runValidation({
        ...redVerdict,
        thread: [report(55, HEAD, "Atomaton: CI concluded failure on an earlier round.")],
        headTree: { "src/marked.ts": MARKED },
        extraRules: [{ match: ["--method", "PATCH"], stdout: "{}" }],
      });
      expect(v.comments, "no second comment").toEqual([]);
      const patched = edits(v);
      expect(patched.length).toBe(1);
      expect(patched[0]?.join(" ")).toContain("issues/comments/55");
      expect(patched[0]?.join(" ")).toContain("waiting for its conflict markers");
      expect(patched[0]?.join(" ")).not.toContain("CI concluded failure");
    }, WAIT);

    // A read that cannot answer is not "no report yet": the report still has to land, and
    // the duplicate it may leave is the cheaper mistake -- the same trade the check-run
    // mirror makes (#632, #807).
    //
    // `attempt: 5` is this comment's own read. One red verdict that starts nobody reads the
    // thread five times -- the record's, the written command's, the hold's release, the
    // brief's judgment, and this one -- and the report is the last.
    test("a thread that cannot be read posts the report as a new comment, and says so", () => {
      const v = runValidation({
        ...redVerdict,
        thread: [report(55, HEAD, "Atomaton: CI concluded failure on an earlier round.")],
        // The sixth read of the thread, and the one this test is about: the three requests', the
        // hold's release, the failure brief's own judgment (#1041) — then the report's, which
        // is the one that decides to post afresh.
        extraRules: [{ match: ["repos/o/r/issues/7/comments"], code: 1, stdout: "HTTP 404: Not Found", attempt: 6 }],
      });
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).toContain("CI concluded failure");
      expect(v.stderr).toContain("so the report is posted as a new comment");
    }, WAIT);

    test("an edit that does not land posts the report instead, with a warning", () => {
      const v = runValidation({
        ...redVerdict,
        thread: [report(55, HEAD, "Atomaton: CI concluded failure on an earlier round.")],
        extraRules: [{ match: ["PATCH"], code: 1, stdout: "HTTP 404: Not Found" }],
      });
      expect(v.comments.length).toBe(1);
      expect(v.comments[0]).toContain("CI concluded failure");
      expect(v.stderr).toContain("so a new one is posted");
    }, WAIT);
  });

  /**
   * The mirror is the only check a ruleset accepts (see the script's header), and a
   * write that failed used to be a warning with a green exit: the run looked fine, the
   * head commit carried no required check, and the pull request went to a person who
   * could not merge it (#632). It is retried with backoff now, and a write that never
   * lands is an error annotation naming the check and a red exit (#1987), taken after
   * the outputs and comments are written.
   */
  describe("the mirrored check", () => {
    /** One required context on the base branch, so the mirror loop writes exactly one. */
    const required = {
      match: ["repos/o/r/rules/branches/main"],
      stdout: JSON.stringify([
        { type: "required_status_checks", parameters: { required_status_checks: [{ context: "atomaton-check" }] } },
      ]),
    };

    const posts = (v: Validation): string[][] =>
      v.ghCalls.filter((call) => call.includes("POST") && call.join(" ").includes("check-runs"));

    const patches = (v: Validation): string[][] =>
      v.ghCalls.filter((call) => call.includes("PATCH") && call.join(" ").includes("check-runs"));

    /** Every write, whichever verb made it. */
    const writes = (v: Validation): string[][] => [...posts(v), ...patches(v)];

    /** What the list read answers: the check runs already on the commit. */
    const listed = (runs: Record<string, unknown>[]) => ({
      match: ["repos/o/r/commits/", "filter=all"],
      stdout: JSON.stringify({ total_count: runs.length, check_runs: runs }),
    });

    /** A check run as the list read reports one. The marker is what makes it a mirror. */
    // Every run here stands on the CI run the fixtures adopt, which passed.
    const listedRun = (id: number, conclusion: string, externalId = "atomaton-mirror", ciTitle = "CI: success") => ({
      id,
      name: "atomaton-check",
      status: "completed",
      conclusion,
      external_id: externalId,
      output: { title: ciTitle },
    });

    test("a write that fails once is retried, and the check is written", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 502", attempt: 1 },
          { match: ["POST", "check-runs"], stdout: "{}" },
        ],
      });
      expect(posts(v).length).toBe(2);
      expect(v.stderr).toContain("retrying in");
      expect(v.stderr).toContain('wrote check "atomaton-check" as success');
    }, WAIT);

    /**
     * #807: a validation used to `POST` a check run every time, so one commit carried a
     * run per validation and none of them was ever revisited. The verdict a ruleset reads
     * was therefore not necessarily the newest one — a failing mirror from before a CI
     * re-run outlived the green re-run, and the merge API answered `Required status check
     * atomaton-check is failing` with both of them on the head.
     *
     * So the mirror of a commit and context is one run, and a later verdict moves it.
     */
    test("an existing mirror is moved to the verdict rather than duplicated", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          listed([listedRun(11, "failure")]),
          { match: ["--method", "PATCH"], stdout: "{}" },
        ],
      });
      expect(posts(v).length, "nothing is created").toBe(0);
      expect(patches(v).length).toBe(1);
      expect(patches(v)[0]?.join(" ")).toContain("check-runs/11");
      expect(patches(v)[0]?.join(" ")).toContain("conclusion=success");
      expect(v.stderr).toContain('updated check "atomaton-check" as success');
    });

    // A head the old behaviour left with several mirrors is repaired by the next
    // validation: whichever of them a ruleset reads has to say the same thing, and which
    // one it reads is not visible from here.
    test("every stale mirror of the name is brought to the verdict", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          listed([
            listedRun(11, "failure"),
            listedRun(12, "failure", "atomaton-mirror"),
            listedRun(13, "success", "atomaton-mirror"),
            // A job's own run: `external_id` is its UUID, and it is not this script's to write.
            listedRun(99, "success", "b6b1f2d4-0000-4000-8000-000000000000"),
          ]),
          { match: ["--method", "PATCH"], stdout: "{}" },
        ],
      });
      const touched = patches(v).map((call) => call.find((arg) => arg.startsWith("repos/o/r/check-runs/")));
      expect(touched).toEqual(["repos/o/r/check-runs/11", "repos/o/r/check-runs/12"]);
    });

    test("a mirror already at the verdict is left alone", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [required, listed([listedRun(11, "success")])],
      });
      expect(writes(v).length).toBe(0);
      expect(v.stderr).toContain('check "atomaton-check" is already success');
    });

    // A mirror written before mirrors recorded their CI answer is moved once, to record it.
    test("a mirror that recorded no CI answer is moved to record it, and never twice", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [required, listed([listedRun(11, "success", "atomaton-mirror", "")]), { match: ["--method", "PATCH"], stdout: "{}" }],
      });
      expect(patches(v).length).toBe(1);
      expect(patches(v)[0]?.join(" ")).toContain("output[title]=CI: success");
    });

    // The commit the incident was about had no mirror at all under the old name rule, so
    // creation still has to work — and the run it makes carries the marker a later
    // validation recognises it by.
    test("with no mirror on the commit one is created, marked as the mirror", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [required, listed([]), { match: ["POST", "check-runs"], stdout: "{}" }],
      });
      expect(posts(v).length).toBe(1);
      expect(posts(v)[0]?.join(" ")).toContain("external_id=atomaton-mirror");
      expect(patches(v).length).toBe(0);
    });

    // A read that cannot answer is not "no mirror yet": the write still has to happen,
    // or the commit is left with no required check at all (#632).
    test("a list read that fails still writes the check", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          { match: ["repos/o/r/commits/", "filter=all"], code: 1, stdout: "HTTP 404: Not Found" },
          { match: ["POST", "check-runs"], stdout: "{}" },
        ],
      });
      expect(posts(v).length).toBe(1);
      expect(v.stderr).toContain("could not list the check runs");
    });

    // #1987: a 403 rate limit hit the write, the run ended green, and PR #1942's head never
    // carried the check. The write is retried with backoff (1 try + 3 retries) and, when it
    // never lands, the run ends red — after the outputs are written.
    test("a write that keeps failing on a rate limit is retried, then fails the run visibly", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        exit: 1,
        extraRules: [
          required,
          { match: ["POST", "check-runs"], code: 1, stdout: "gh: API rate limit exceeded for installation (HTTP 403)" },
        ],
      });
      expect(v.status).toBe(1);
      expect(posts(v).length).toBe(4);
      expect(v.stderr).toContain("::error::");
      expect(v.stderr).toContain('"atomaton-check"');
      // The outputs are written before the red exit.
      expect(v.out.conclusion).toBe("success");
      expect(v.out.verdict_passed).toBe("true");
    }, WAIT);

    test("a write that lands after rate-limit failures ends green", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 403 rate limit", attempt: 1 },
          { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 403 rate limit", attempt: 2 },
          { match: ["POST", "check-runs"], stdout: "{}" },
        ],
      });
      expect(v.status).toBe(0);
      expect(posts(v).length).toBe(3);
    }, WAIT);
  });

  describe("a validation that fails (#2195)", () => {
    const RULES = "repos/o/r/rules/branches/main";
    const RATE_LIMITED = "gh: API rate limit exceeded for installation (HTTP 403)";
    const FORBIDDEN = "gh: Resource not accessible by integration (HTTP 403)";
    const refusing = (stderr: string): FakeGhRule => ({ match: [RULES], code: 1, stderr });
    const ruleReads = (calls: string[][]): number => calls.filter((call) => call.includes(RULES)).length;
    const report = (bodies: string[]): string | undefined => bodies.find((body) => body.includes("validation of this pull request failed"));
    const person = (id: number, body: string) => ({ id, body, user: { type: "User" } });
    /** `create_pr`'s end: the turn is the machinery's, waiting on the checks. */
    const waiting = {
      id: 600,
      body: "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting answers=0 run=2 -->\nOpened the pull request.",
      user: { type: "Bot" },
    };
    test("a passing refusal of the rules is waited out, and nothing is reported", () => {
      const v = runValidation({ extraRules: [{ ...refusing(RATE_LIMITED), attempt: 1 }] });
      expect(ruleReads(v.ghCalls)).toBe(2);
      expect(dispatchedCi(v.ghCalls)).toBe(true);
      expect(report(v.comments)).toBeUndefined();
    });

    test.each([
      ["after an engineer ended waiting", false, [waiting]],
      ["for a person's request", true, [waiting, person(601, "/reviewer")]],
    ])("a refusal that stays is quoted and the turn goes to a person, %s", (_name, asked, thread) => {
      const v = runValidation({ exit: 1, asked, thread, extraRules: [refusing(RATE_LIMITED), ...readable] });
      expect(ruleReads(v.ghCalls)).toBe(4);
      expect(dispatchedCi(v.ghCalls)).toBe(false);
      expect(v.stderr).toContain(RATE_LIMITED);
      expect(v.out.failure_reported).toBe("true");
      const body = report(v.comments) ?? "";
      expect(body).toContain(RATE_LIMITED);
      expect(body).toContain("atomaton:validation-refused=");
      expect(body).toContain("atomaton:ended=done");
      const after = [...thread, { id: 700, body, user: { type: "Bot" } }, person(701, "/reviewer")];
      expect(judgedByGuard(after, 701).removed).toBe(false);
    });

    test("a permission refusal is reported without waiting", () => {
      const v = runValidation({ exit: 1, extraRules: [refusing(FORBIDDEN), ...readable] });
      expect(ruleReads(v.ghCalls)).toBe(1);
      expect(report(v.comments)).toContain(FORBIDDEN);
    });

    test("a required check that cannot be written is quoted and the turn goes to a person, green verdict or not", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        exit: 1,
        thread: [waiting],
        extraRules: [{ match: ["POST", "check-runs"], code: 1, stderr: RATE_LIMITED }, ...readable],
      });
      expect(v.out.failure_reported).toBe("true");
      const body = report(v.comments) ?? "";
      expect(body).toContain("the required check could not be written");
      expect(body).toContain(RATE_LIMITED);
      expect(body).toContain("atomaton:ended=done");
      expect(judgedByGuard([waiting, { id: 700, body, user: { type: "Bot" } }, person(701, "/reviewer")], 701).removed).toBe(false);
    }, WAIT);

    test("a report that cannot be posted is an error, and the workflow's step is left to try", () => {
      const v = runValidation({
        exit: 1,
        extraRules: [refusing(FORBIDDEN), { match: ["issue", "comment"], code: 1, stderr: "HTTP 403" }],
      });
      expect(v.stdout).toContain("::error::the failed validation could not be reported");
      expect(v.out.failure_reported).toBeUndefined();
    });
  });
});
