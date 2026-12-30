/**
 * patrol-runner-health.ts — the patrol's look at the runners, beside its look at the turns.
 *
 * - workflow runs queued for more than `QUEUED_ALERT_MINUTES` that have jobs are put on ONE
 *   open issue (found by its marker), which is edited while they stay queued and closed when
 *   none are. Editing in place is the de-duplication: a pass never opens a second notice. The
 *   repository owner is mentioned when the issue is opened, never on an edit.
 * - such runs with NO job are not waiting on a runner: GitHub made nothing to run and refuses
 *   to cancel or delete them. They go on a second issue, which lists the ones still stuck: a
 *   listed run is dropped only once it is read as recovered or gone.
 *
 * Usage:
 *
 *   patrol-runner-health.ts --repo OWNER/REPO
 *
 * Exits 0 whenever it ran. A listing that cannot be read is logged and nothing is written:
 * a pass that cannot see the queue must not read as "nothing is stuck".
 */
import { parseArgs } from "node:util";
import { ghJson } from "../../adapters/github/gh.ts";
import { closeIssue } from "../../adapters/github/ops/issue.ts";
import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import { judgeRun, readRunState, runHasJobs } from "../../adapters/github/run-status.ts";
import {
  JOBLESS_RUN_MARKER,
  JOBLESS_RUN_TITLE,
  joblessRunsBody,
  knownJoblessRunIds,
  QUEUED_ALERT_MINUTES,
  RUNNER_STALL_MARKER,
  RUNNER_STALL_TITLE,
  splitStalledRuns,
  stalledQueuedRuns,
  stalledRunsBody,
  type StalledRun,
  type WorkflowRunSummary,
} from "../../domain/delivery/runner-health.ts";
import { defineScript } from "./lib/script-ref.ts";
import { findOpenNotice, writeNotice } from "./lib/notice-issue.ts";

/** CLI contract for this script, used by `atomaton-patrol.wac.ts` to build a typed argv. */
export interface PatrolRunnerHealthArgs {
  repo: string;
}

export const ref = defineScript<PatrolRunnerHealthArgs>(import.meta.url);

function log(message: string): void {
  console.log(`[patrol-runner-health] ${message}`);
}

function checkQueue(repo: string): void {
  let runs: WorkflowRunSummary[];
  try {
    // The newest 100 queued runs. A pool with none registered stalls the oldest ones
    // first, and any one of a hundred past the threshold is enough to say so.
    runs = ghJson<{ workflow_runs?: WorkflowRunSummary[] }>(
      "api",
      `repos/${repo}/actions/runs?status=queued&per_page=100`,
    )?.workflow_runs ?? [];
  } catch (error) {
    log(`the queued runs could not be read, so nothing was said: ${(error as Error).message.split("\n")[0]}`);
    return;
  }
  const stalled = stalledQueuedRuns(runs, new Date());
  // Jobless is the shared "dead" verdict; an unknown one stays "waiting for a runner".
  const createdAt = new Map(runs.map((run) => [run.id, run.created_at ?? ""]));
  const joblessIds = new Set(
    stalled.filter((run) =>
      judgeRun({ status: "queued", conclusion: "", createdAt: createdAt.get(run.id) ?? "" }, () => runHasJobs(repo, run.id)).kind === "dead",
    ).map((run) => run.id),
  );
  const { waiting, jobless } = splitStalledRuns(stalled, joblessIds);
  syncWaitingNotice(repo, waiting);
  syncJoblessNotice(repo, jobless);
}

interface WaitingNoticePorts {
  findOpenNotice: typeof findOpenNotice;
  writeNotice: typeof writeNotice;
  closeIssue: typeof closeIssue;
}

export function syncWaitingNotice(
  repo: string,
  stalled: readonly StalledRun[],
  ports: WaitingNoticePorts = { findOpenNotice, writeNotice, closeIssue },
): void {
  const notice = ports.findOpenNotice(repo, { marker: RUNNER_STALL_MARKER, titleWords: RUNNER_STALL_TITLE });
  if (notice === null) {
    log("the open notice could not be looked up, so nothing was written");
    return;
  }
  if (stalled.length === 0) {
    if (notice > 0) {
      const closed = ports.closeIssue(repo, notice, { comment: `${LLM_CONTEXT_TAG.write("exclude")}\nNo run has been queued past the threshold in the latest pass.` });
      log(`#${notice}: no stalled run left; ${closed.code === 0 ? "closed" : "could not close it"}`);
    }
    return;
  }
  // The mention rides on the creation only; an edit rewrites the body without it.
  const body = notice === 0 ? stalledRunsBody(stalled, QUEUED_ALERT_MINUTES, repo.split("/")[0]) : stalledRunsBody(stalled);
  const result = ports.writeNotice(repo, notice, { title: RUNNER_STALL_TITLE, body });
  console.log(`::warning title=Atomaton queued runs::${stalled.length} run(s) queued for over ${QUEUED_ALERT_MINUTES} minutes`);
  if (result.code !== 0) {
    console.error(`[patrol-runner-health] could not write the notice: ${(result.stderr || result.stdout).trim().split("\n")[0]}`);
  }
}

/**
 * Whether a listed run is positively no longer a queued run without jobs. A read that did
 * not answer is not a recovery. A 404 is an answer: the run was deleted, which is what the
 * notice asks GitHub Support to do.
 */
function joblessRunRecovered(repo: string, runId: number): boolean {
  const state = readRunState(repo, runId);
  if (!state.read) return /HTTP 404/.test(state.why);
  if (state.status !== "queued") return true;
  const jobs = runHasJobs(repo, runId);
  return jobs.read && jobs.hasJobs;
}

/** The jobless-run notice lists what is stuck now; it is written only when that list changes. */
function syncJoblessNotice(repo: string, jobless: readonly StalledRun[]): void {
  const notice = findOpenNotice(repo, { marker: JOBLESS_RUN_MARKER, titleWords: JOBLESS_RUN_TITLE });
  if (notice === null) {
    log("the open jobless-run notice could not be looked up, so nothing was written");
    return;
  }
  let existing: string | null = null;
  if (notice > 0) {
    try {
      existing = ghJson<{ body?: string | null }>("api", `repos/${repo}/issues/${notice}`)?.body ?? null;
    } catch {
      existing = null;
    }
    if (existing === null) {
      log(`#${notice}: its body could not be read, so nothing was written`);
      return;
    }
  }
  // Each listed run this pass did not find jobless is read on its own: the listing is only
  // the newest 100 queued runs, and an unreadable job count counts as waiting there.
  const stillJobless = new Set(jobless.map((run) => run.id));
  const listed = [...knownJoblessRunIds(existing ?? "")];
  const recovered = new Set(listed.filter((id) => !stillJobless.has(id) && joblessRunRecovered(repo, id)));
  const remaining = new Set([...listed.filter((id) => !recovered.has(id)), ...stillJobless]).size;

  const body = joblessRunsBody(jobless, existing, recovered);
  if (body !== null) {
    const result = writeNotice(repo, notice, { title: JOBLESS_RUN_TITLE, body });
    if (result.code !== 0) {
      console.error(`[patrol-runner-health] could not write the jobless-run notice: ${(result.stderr || result.stdout).trim().split("\n")[0]}`);
      return;
    }
    if (remaining > 0) {
      console.log(`::warning title=Atomaton jobless runs::${remaining} queued run(s) have no jobs and cannot be cleared by the repository`);
    }
  }
  if (remaining === 0 && notice > 0) {
    const closed = closeIssue(repo, notice, { comment: `${LLM_CONTEXT_TAG.write("exclude")}\nNo queued run without jobs is left in the latest pass.` });
    log(`#${notice}: no jobless run left; ${closed.code === 0 ? "closed" : "could not close it"}`);
  }
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { repo: { type: "string" } } });
  const repo = (values.repo ?? process.env.REPO ?? "").trim();
  if (!repo) {
    console.error("usage: patrol-runner-health.ts --repo OWNER/REPO");
    process.exit(2);
  }
  checkQueue(repo);
}

if (import.meta.main) main();
