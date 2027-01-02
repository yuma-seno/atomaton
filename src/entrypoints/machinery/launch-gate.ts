#!/usr/bin/env bun
/**
 * launch-gate.ts -- settles a launch that `launch_sub_agent` held for CI.
 *
 * `launch_sub_agent` does not start children while the parent's branch has no green CI
 * run: it records the launch on the parent (`LAUNCH_GATE_TAG`) and ends its run. This is
 * where the record is read again, from two places that call the same function:
 *
 *   - the `launch-gate` job at the end of `atomaton-check`, for the run that just finished;
 *   - the patrol, for a record whose run was cancelled, never reached that job, belonged to
 *     a project's own CI, or whose branch head moved.
 *
 * Green starts every child. Red starts the parent's agent again with what failed. Neither
 * starts an LLM run that was not asked for: a red is the one extra run, and it is capped.
 *
 * ## Double launch
 *
 * Several runs of one commit can finish together (CI is also dispatched by hand), and each
 * ends in this function. Three things keep that to one launch: the job's concurrency group
 * serialises them per parent; each reads the thread again and stops at a record already
 * marked settled; and a child that carries a dispatch marker newer than the record is
 * skipped. The last is the only guard against the patrol overlapping a job by seconds,
 * and it is not atomic -- two readers that see no marker in the same instant can both
 * dispatch, and the children's own dispatch refusal (`refused-outstanding`) is what is
 * left after that.
 *
 * Only comments the machinery wrote are read as records (anyone can comment on a public
 * repository, and a forged record would start an agent on an issue of the commenter's choice).
 */
import { parseArgs } from "node:util";
import { ghRead } from "../../adapters/github/gh.ts";
import { doneBody, gateEntries, newGateId, parentBranch, readBranchHead, recordBody } from "../../adapters/github/launch-gate-thread.ts";
import { commentFromView, commentOn } from "../../adapters/github/ops/comment.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { restandThread, type NodeThread } from "../../adapters/github/node-snapshot.ts";
import { listComments, type Comment } from "../../adapters/github/thread.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { DISPATCH_TAG, LAUNCH_GATE_DONE_TAG, LAUNCH_GATE_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { childCheck } from "../../adapters/github/parent-issue.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { dispatchRunner } from "../../adapters/actions/dispatch.ts";
import { aboutHead, findReusableCiRun, listCiRuns, type CiRun } from "../../adapters/actions/ci-run.ts";
import { startCi, type CiStart } from "../../adapters/actions/dispatch-targets.ts";
import { getWorkflowName } from "../../adapters/runner/config.ts";
import { agentResolver, unresolvedAddresseeRefusal } from "../../adapters/runner/agent-definitions.ts";
import { acceptedAddressee } from "../../domain/work/addressee.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { DEFAULT_CI_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import {
  decideLaunchGate,
  gateStanding,
  type GateEntry,
  type GateStanding,
  type LaunchGateDoneFields,
  type LaunchGateRecordFields,
  type LaunchTask,
} from "../../domain/work/launch-gate.ts";
import { dispatchSubAgent } from "../tools/lib/dispatch-sub-agent.ts";
import { launchRefusal } from "../tools/lib/launch-readiness.ts";
import { judgeReopen } from "../tools/lib/reopen-unfinished.ts";
import { defineScript } from "./lib/script-ref.ts";
import { leftFrozen } from "../../adapters/github/freeze-gate.ts";

export interface LaunchGateArgs {
  repo: string;
  parent: string;
  /** The commit the CI run judged. */
  sha: string;
  /** The verdict job's result: `success`, `failure`, `cancelled`, `skipped`. */
  result: string;
  "run-id": string;
}

export const ref = defineScript<LaunchGateArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[launch-gate] ${message}`);
}

/** What the settling needs from outside, so every branch can be run without GitHub. */
export interface GateDeps {
  readonly thread: () => Fresh<NodeThread>;
  readonly branchHead: () => string | undefined;
  /** Why the parent may not launch at all (`launchRefusal`), if so. */
  readonly parentRefusal: () => string | undefined;
  /** Why this child may not be launched under the parent, if so. */
  readonly childProblem: (task: LaunchTask) => string | undefined;
  /** Whether a machinery dispatch marker newer than `since` is on the child. */
  readonly dispatchedSince: (issue: number, since: string | undefined) => boolean;
  /** Starts one child, unless a launch's run is already on it. Throws with the reason when it cannot. */
  readonly launch: (task: LaunchTask, by: string) => "already-started" | void;
  readonly post: (seen: Fresh<NodeRef>, body: string) => void;
  /** Starts the agent that asked, with `text` as the reason. Returns whether it started. */
  readonly startAgent: (seen: Fresh<NodeRef>, agent: string, text: string) => boolean;
  /** Tells a person. */
  readonly tellPerson: (text: string) => void;
  /** What failed, for the red comment. */
  readonly failureSummary: () => string;
}

export interface GateRun {
  readonly sha: string;
  readonly conclusion: string;
  readonly url: string;
}

export type SettleOutcome =
  | { readonly kind: "ignored"; readonly why: string }
  | { readonly kind: "launched"; readonly launched: readonly number[]; readonly skipped: readonly number[] }
  | { readonly kind: "refused"; readonly reason: string }
  | { readonly kind: "red"; readonly reds: number; readonly escalated: boolean }
  | { readonly kind: "no-conclusion" };

/**
 * What a finished CI run means for the launch waiting on its commit, and doing it.
 *
 * Reads the thread afresh every time (the record may have been settled or replaced since
 * the caller looked), so calling it twice for one run, or from two places, is safe.
 */
export function settleLaunchGate(run: GateRun, deps: GateDeps): SettleOutcome {
  const seen = deps.thread();
  const standing = gateStanding(gateEntries(seen.comments));
  // The branch head is read only when a launch is actually waiting: this runs at the end of
  // every CI run of a parent's head, and a run with nothing to settle must not depend on an
  // API read that can fail.
  const waiting = standing !== undefined && standing.done === undefined;
  const action = decideLaunchGate({
    standing,
    runSha: run.sha,
    conclusion: run.conclusion,
    branchHead: waiting ? deps.branchHead() : undefined,
  });
  if (action.kind === "ignore") return { kind: "ignored", why: action.why };
  const { record, recordedAt } = standing!;
  const settle = (outcome: LaunchGateDoneFields["outcome"], reds: number, text: string): void =>
    deps.post(seen, doneBody({ id: record.id, outcome, reds }, text));
  // The settled mark is written first, so a failed start would leave nobody holding the
  // launch. Nothing was launched on these paths, so the request is written down again as a
  // new record: the patrol finds it unsettled, starts CI again and, after enough tries,
  // hands it to a person (`unsettledTail`).
  const wakeOrRetry = (text: string): void => {
    if (deps.startAgent(seen, record.by, text)) return;
    deps.post(seen, recordBody({ ...record, id: newGateId() }, "The parent's agent could not be started to take up the last result; the launch is held again."));
  };

  if (action.kind === "no-conclusion") {
    settle("no-conclusion", record.reds, `CI did not conclude for \`${run.sha.slice(0, 7)}\` (${run.conclusion || "no verdict"}): ${run.url}`);
    deps.tellPerson(
      `CI for the head of the parent's branch did not give a verdict (${run.conclusion || "none"}), so the children were not launched: ${run.url}\n` +
        "Rerun CI on that commit, or call `launch_sub_agent` again from the parent.",
    );
    return { kind: "no-conclusion" };
  }

  if (action.kind === "red") {
    const summary = deps.failureSummary();
    const text =
      `CI is red on \`${run.sha.slice(0, 7)}\`, the head of the parent's branch, so no child was launched: ${run.url}\n\n${summary}`;
    if (action.escalate) {
      settle("escalated", action.reds, `${text}\n\nThis launch has been red ${action.reds} times; a person is asked instead.`);
      deps.tellPerson(`The launch has been red ${action.reds} times in a row and was not retried: ${run.url}`);
      return { kind: "red", reds: action.reds, escalated: true };
    }
    settle("red", action.reds, text);
    wakeOrRetry(
      `${text}\n\nFix this on your branch, \`commit_and_push\`, then call \`launch_sub_agent\` again with the same tasks.`,
    );
    return { kind: "red", reds: action.reds, escalated: false };
  }

  // Green. Every child is checked before any is started: a plan with one bad member
  // launches nothing, because a dispatch cannot be taken back.
  const problems = [
    deps.parentRefusal(),
    ...record.tasks.map((task) => {
      const why = deps.childProblem(task);
      return why === undefined ? undefined : `#${task.issue}: ${why}`;
    }),
  ].filter((why): why is string => why !== undefined);
  if (problems.length > 0) {
    const reason = problems.join("; ");
    settle("refused", record.reds, `CI is green, but nothing was launched: ${reason}`);
    wakeOrRetry(`CI is green on \`${run.sha.slice(0, 7)}\`, but the launch was refused and nothing was started: ${reason}`);
    return { kind: "refused", reason };
  }

  const launched: number[] = [];
  const skipped: number[] = [];
  const failed: string[] = [];
  for (const task of record.tasks) {
    if (deps.dispatchedSince(task.issue, recordedAt)) {
      skipped.push(task.issue);
      continue;
    }
    try {
      (deps.launch(task, record.by) === "already-started" ? skipped : launched).push(task.issue);
    } catch (error) {
      failed.push(`#${task.issue}/${task.agent}: ${(error as Error).message}`);
    }
  }
  const list = (issues: readonly number[]): string => issues.map((n) => `#${n}`).join(", ") || "none";
  if (failed.length > 0) {
    const reason = `some children could not be started (${failed.join("; ")}). Started: ${list(launched)}; already started: ${list(skipped)}.`;
    settle("refused", record.reds, `CI is green. ${reason}`);
    // Not `wakeOrRetry`: a new record would put the children that did start back among the
    // ones a launch may still make, so a failed wake-up here goes to a person instead.
    const text = `CI is green on \`${run.sha.slice(0, 7)}\`, but ${reason} Launch the rest with \`launch_sub_agent\`.`;
    if (!deps.startAgent(seen, record.by, text)) {
      deps.tellPerson(`${text}\nThe parent's agent could not be started to take it up.`);
    }
    return { kind: "refused", reason };
  }
  settle("launched", record.reds, `CI is green on \`${run.sha.slice(0, 7)}\` (${run.url}). Launched: ${list(launched)}; already started: ${list(skipped)}.`);
  return { kind: "launched", launched, skipped };
}

/** The last ~30 lines of every failed job's log, with the failed steps, for the parent to act on. */
function failureSummaryOf(repo: string, runId: string): string {
  const read = ghRead("api", `repos/${repo}/actions/runs/${runId}/jobs?per_page=100`);
  if (read.code !== 0) return `(the failed jobs could not be read: ${read.stderr.trim()})`;
  const { jobs = [] } = JSON.parse(read.stdout || "{}") as {
    jobs?: { id: number; name: string; conclusion: string | null; steps?: { name: string; conclusion: string | null }[] }[];
  };
  const failed = jobs.filter((job) => job.conclusion === "failure").slice(0, 5);
  if (failed.length === 0) return "(no failed job was found in the run)";
  return failed
    .map((job) => {
      const steps = (job.steps ?? []).filter((step) => step.conclusion === "failure").map((step) => step.name);
      const logRead = ghRead("api", `repos/${repo}/actions/jobs/${job.id}/logs`);
      const tail = logRead.code === 0 ? logRead.stdout.trimEnd().split("\n").slice(-30).join("\n") : "(log unavailable)";
      return `**${job.name}**${steps.length ? ` — failed step: ${steps.join(", ")}` : ""}\n\n\`\`\`text\n${tail.replaceAll("```", "'''")}\n\`\`\``;
    })
    .join("\n\n");
}

/** The real dependencies for one parent. */
export function liveDeps(repo: string, parent: number, runId: string): GateDeps {
  const notify = (): string => resolveNotify(repo, parent);
  const resolveAgent = agentResolver();
  return {
    thread: () => restandThread(repo, parent),
    branchHead: () => readBranchHead(repo, parentBranch(parent)),
    parentRefusal: () => launchRefusal(repo, parent),
    childProblem: ({ issue, reopenNote }) => {
      const checked = childCheck(repo, issue, parent);
      if (!checked.child) return checked.unreadable ? `could not read its parent (${checked.what})` : `not a child of #${parent} (${checked.what})`;
      // An unfinished child is closed until `launch` opens it.
      try {
        const judged = judgeReopen(repo, issue, reopenNote);
        if (judged.kind !== "plain") return judged.kind === "refused" ? judged.why : undefined;
      } catch (error) {
        return (error as Error).message;
      }
      const state = ghRead("api", `repos/${repo}/issues/${issue}`, "--jq", ".state");
      if (state.code !== 0) return "its state could not be read";
      return state.stdout.trim() === "open" ? undefined : "it is not open";
    },
    dispatchedSince: (issue, since) => {
      // No time on the record means the marker cannot be ordered against it: treat any
      // machinery marker as a launch already made, which errs towards not doing it twice.
      return listComments(repo, issue).some(
        (comment) =>
          actorOfUserType(comment.user?.type) !== "person" &&
          DISPATCH_TAG.hasProse(comment.body ?? "") &&
          (since === undefined || (comment.created_at ?? "") >= since),
      );
    },
    launch: (task, by) => {
      const resolution = resolveAgent(task.agent);
      const refusal = unresolvedAddresseeRefusal(resolution);
      if (refusal) throw new Error(refusal);
      const addressee = acceptedAddressee(resolution);
      if (addressee === undefined) throw new Error(`agent must be a valid lowercase agent name, got: ${task.agent}`);
      if (dispatchSubAgent(task.issue, addressee, notify(), by, task.reopenNote).alreadyStarted) return "already-started";
    },
    post: (seen, body) => {
      if (!commentFromView(seen, body).ok) throw new Error(`could not write the settled record on #${parent}`);
    },
    startAgent: (seen, agent, text) => {
      commentFromView(seen, withLLMContext("include", text));
      const outcome = dispatchRunner({
        context: `${agent} was to be told the launch on #${parent} was not carried out`,
        agent,
        type: "issue",
        number: parent,
        notify: notify(),
        repo,
      });
      return outcome === "dispatched";
    },
    tellPerson: (text) => {
      const who = notify();
      commentOn(repo, parent, withLLMContext("exclude", `${who ? `@${who} ` : ""}${text}`));
    },
    failureSummary: () => failureSummaryOf(repo, runId),
  };
}

/** The workflow CI runs in, as `validate-pull-request` reads it. */
const ciWorkflow = () => getWorkflowName("ci", DEFAULT_CI_WORKFLOW);

/** A record is stale for the patrol once nothing has settled it for this long. */
export const LAUNCH_GATE_STALE_MS = 30 * 60 * 1000;

/**
 * The patrol's half: a launch record nothing settled. It acts only on a record that is
 * old, unsettled and whose commit has no CI run going, and does exactly one of:
 *
 *   - a finished run of that commit exists: settle with its verdict (a cancelled run, a
 *     last job that never ran, a project's own CI);
 *   - the branch head moved: record again for the new head and start CI for it;
 *   - nothing started: record again and start CI.
 *
 * Each of the last two writes a new record, so the number of unsettled records in a row is
 * the number of tries, and `attemptLimit` of them hands the launch to a person.
 */
export function patrolLaunchGate(
  repo: string,
  parent: number,
  attemptLimit: number,
  now: number = Date.now(),
  io: PatrolIo = livePatrolIo(repo, parent),
): string | undefined {
  const seen = io.deps.thread();
  const entries = gateEntries(seen.comments);
  const standing: GateStanding | undefined = gateStanding(entries);
  if (standing === undefined || standing.done !== undefined) return undefined;
  const recordedAt = standing.recordedAt === undefined ? NaN : Date.parse(standing.recordedAt);
  if (!Number.isFinite(recordedAt) || now - recordedAt < LAUNCH_GATE_STALE_MS) return undefined;

  if (io.frozen()) return undefined;

  const workflow = ciWorkflow();
  const runs = io.runs(workflow);
  const { record } = standing;
  const unresolved = findReusableCiRun(runs, workflow, record.sha);
  if (unresolved !== undefined && unresolved.status !== "completed") return undefined; // CI is going: its last job settles it.

  const deps = io.deps;
  let head: string | undefined;
  try {
    head = deps.branchHead();
  } catch (error) {
    log(`#${parent}: ${(error as Error).message}`);
    return undefined;
  }

  const finished = latestFinishedRun(runs, record.sha, standing.recordedAt);
  if (head === record.sha && finished !== undefined) {
    const run: GateRun = { sha: record.sha, conclusion: io.verdictOf(finished), url: `https://github.com/${repo}/actions/runs/${finished.id}` };
    const outcome = settleLaunchGate(run, { ...deps, failureSummary: () => io.failureSummary(finished) });
    return `settled from run ${finished.id}: ${outcome.kind}`;
  }

  const tries = unsettledTail(entries);
  if (tries >= attemptLimit) {
    deps.post(seen, doneBody({ id: record.id, outcome: "escalated", reds: record.reds }, "CI could not be started or settled for this launch, and the patrol stopped trying."));
    deps.tellPerson(`The launch held for CI was tried ${tries} times by the patrol and nothing settled it. Start CI on the parent's branch, or call \`launch_sub_agent\` again.`);
    return "escalated";
  }
  if (head === undefined) {
    deps.post(seen, doneBody({ id: record.id, outcome: "refused", reds: record.reds }, `The parent branch ${parentBranch(parent)} no longer exists, so the launch was dropped.`));
    const text = `The launch was held for CI, but ${parentBranch(parent)} no longer exists on origin. Launch again once it does.`;
    if (!deps.startAgent(seen, record.by, text)) deps.tellPerson(`${text}\nThe parent's agent could not be started to take it up.`);
    return "branch gone";
  }
  deps.post(seen, recordBody({ ...record, id: newGateId(), sha: head }, `CI is started again on \`${head.slice(0, 7)}\`${head === record.sha ? "" : " (the branch moved)"}; the children launch when it is green.`));
  const started = io.startCi(head);
  return started.started ? "CI started again" : `CI could not be started: ${started.reason}`;
}

/** What the patrol reads and does outside the thread, so it can be run without GitHub. */
export interface PatrolIo {
  readonly deps: GateDeps;
  readonly runs: (workflow: string) => CiRun[];
  /** The run's verdict, as `GateRun.conclusion` reads it. */
  readonly verdictOf: (run: CiRun) => string;
  readonly failureSummary: (run: CiRun) => string;
  readonly startCi: (head: string) => CiStart;
  /** A frozen parent's launch is neither settled nor tried again: the record stays. */
  readonly frozen: () => boolean;
}

function livePatrolIo(repo: string, parent: number): PatrolIo {
  return {
    deps: liveDeps(repo, parent, ""),
    runs: (workflow) => listCiRuns(repo, workflow),
    verdictOf: (run) => verdictOfRun(run, readJobs(repo, run.id)),
    failureSummary: (run) => failureSummaryOf(repo, String(run.id)),
    startCi: (head) => startCi(repo, ciWorkflow(), head, parentBranch(parent)),
    frozen: () => leftFrozen(repo, parent, "the launch held for CI on"),
  };
}

/**
 * What a finished run says about the commit: the verdict job's own result, as the
 * `launch-gate` job reads it. The run's conclusion is not it -- a run is red when the
 * launch-gate job itself failed, or went down after launching the children, with every
 * check green, and reading that as a red CI would wake the parent over a defect it does not have.
 * A CI that has no verdict job (a project's own) has only the run's conclusion to go on.
 */
export function verdictOfRun(run: CiRun, jobs: readonly { name: string; conclusion: string | null }[] | undefined): string {
  const verdict = jobs?.find((job) => job.name === CHECK_JOB_NAME);
  const conclusion = verdict === undefined ? run.conclusion : verdict.conclusion;
  return conclusion === "success" || conclusion === "failure" ? conclusion : "";
}

function readJobs(repo: string, runId: number): { name: string; conclusion: string | null }[] | undefined {
  const read = ghRead("api", `repos/${repo}/actions/runs/${runId}/jobs?per_page=100`);
  if (read.code !== 0) throw new Error(`could not read the jobs of run ${runId}: ${read.stderr.trim()}`);
  return (JSON.parse(read.stdout || "{}") as { jobs?: { name: string; conclusion: string | null }[] }).jobs;
}

/** The newest finished run of `sha` that began after the record was written. */
function latestFinishedRun(runs: readonly CiRun[], sha: string, since: string | undefined): CiRun | undefined {
  return [...runs]
    .filter((run) => run.status === "completed" && aboutHead(run, sha) && (since === undefined || run.created_at >= since))
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))[0];
}

/** How many launch records at the end of the thread were never settled. */
export function unsettledTail(entries: readonly GateEntry[]): number {
  let count = 0;
  const settled = new Set(entries.filter((e) => !e.isHuman && e.done).map((e) => e.done!.id));
  for (const entry of [...entries].reverse()) {
    if (entry.isHuman || entry.record === undefined) continue;
    if (settled.has(entry.record.id)) break;
    count += 1;
  }
  return count;
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      parent: { type: "string" },
      sha: { type: "string" },
      result: { type: "string" },
      "run-id": { type: "string" },
    },
  });
  const repo = (values.repo ?? "").trim();
  const parent = Number(values.parent);
  const sha = (values.sha ?? "").trim();
  if (!repo || !Number.isInteger(parent) || parent <= 0 || !sha) {
    log("usage: launch-gate.ts --repo OWNER/REPO --parent N --sha SHA --result R --run-id ID");
    process.exit(2);
  }
  const runId = (values["run-id"] ?? "").trim();
  // The job result is the verdict job's own: `success` is a pass, `failure` a red, and
  // `cancelled`/`skipped` no verdict at all.
  const run: GateRun = {
    sha,
    conclusion: values.result === "success" ? "success" : values.result === "failure" ? "failure" : "",
    url: `https://github.com/${repo}/actions/runs/${runId}`,
  };
  // The record stays unsettled, and the patrol takes it after the freeze.
  if (leftFrozen(repo, parent, "settling the launch held on")) return;
  log(`#${parent}: ${JSON.stringify(settleWithoutFailing(run, () => liveDeps(repo, parent, runId)))}`);
}

/**
 * `settleLaunchGate`, never throwing. This runs as a job of the pull request's CI, whose
 * conclusion is the whole run's: a launch that could not be settled must not turn checks
 * that all passed into a red pull request. The record stays unsettled and the patrol takes it.
 */
export function settleWithoutFailing(run: GateRun, makeDeps: () => GateDeps): SettleOutcome | { readonly kind: "error"; readonly message: string } {
  try {
    // Built inside the `try`: `liveDeps` reads the agent definitions, and an unreadable one
    // must not fail the job either.
    return settleLaunchGate(run, makeDeps());
  } catch (error) {
    const message = (error as Error).message;
    console.error(`::warning::launch-gate could not settle the launch on ${run.sha}: ${message}`);
    return { kind: "error", message };
  }
}

if (import.meta.main) main();
