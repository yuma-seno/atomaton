/**
 * patrol-runner-health.ts — the patrol's look at the runners, beside its look at the turns.
 *
 * Two things, in `domain/delivery/runner-health.ts`:
 *
 * - the `ATOMATON_RUNS_ON*` variables, which arrive in the environment, are checked and each
 *   problem is printed as a `::warning::` annotation on the patrol run;
 * - workflow runs queued for more than `QUEUED_ALERT_MINUTES` are put on ONE open issue
 *   (found by its marker), which is edited while they stay queued and closed when none are.
 *   Editing in place is the de-duplication: a pass never opens a second notice.
 *
 * Usage:
 *
 *   patrol-runner-health.ts --repo OWNER/REPO
 *
 * Exits 0 whenever it ran. A listing that cannot be read is logged and nothing is written:
 * a pass that cannot see the queue must not read as "nothing is stuck".
 */
import { parseArgs } from "node:util";
import { gh, ghJson } from "../../adapters/github/gh.ts";
import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import {
  QUEUED_ALERT_MINUTES,
  RUNNER_STALL_MARKER,
  RUNNER_STALL_TITLE,
  runnerVariableWarnings,
  stalledQueuedRuns,
  stalledRunsBody,
  type WorkflowRunSummary,
  withoutJoblessRuns,
} from "../../domain/delivery/runner-health.ts";
import { defineScript } from "./lib/script-ref.ts";
import { findOpenNotice } from "./lib/notice-issue.ts";

/** CLI contract for this script, used by `atomaton-patrol.wac.ts` to build a typed argv. */
export interface PatrolRunnerHealthArgs {
  repo: string;
}

export const ref = defineScript<PatrolRunnerHealthArgs>(import.meta.url);

function log(message: string): void {
  console.log(`[patrol-runner-health] ${message}`);
}

/** Whether the repository is private, from the API rather than the event payload. */
function repositoryIsPrivate(repo: string): boolean | undefined {
  try {
    return ghJson<{ private?: boolean }>("api", `repos/${repo}`)?.private;
  } catch {
    return undefined;
  }
}

function checkVariables(repo: string): void {
  const isPrivate = repositoryIsPrivate(repo);
  // Unreadable means unknown, and unknown is not public: say nothing about visibility.
  for (const warning of runnerVariableWarnings(process.env, isPrivate !== false)) {
    console.log(`::warning title=Atomaton runner variables::${warning}`);
  }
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
  const stalled = withoutJoblessRuns(stalledQueuedRuns(runs, new Date()), (id) => {
    try {
      return ghJson<{ total_count?: number }>("api", `repos/${repo}/actions/runs/${id}/jobs?per_page=1`)?.total_count;
    } catch {
      return undefined;
    }
  });
  const notice = findOpenNotice(repo, { marker: RUNNER_STALL_MARKER, titleWords: RUNNER_STALL_TITLE });
  if (notice === null) {
    log("the open notice could not be looked up, so nothing was written");
    return;
  }
  if (stalled.length === 0) {
    if (notice > 0) {
      const closed = gh("issue", "close", String(notice), "--repo", repo, "--comment", `${LLM_CONTEXT_TAG.write("exclude")}\nNo run has been queued past the threshold in the latest pass.`);
      log(`#${notice}: no stalled run left; ${closed.code === 0 ? "closed" : "could not close it"}`);
    }
    return;
  }
  const body = stalledRunsBody(stalled, QUEUED_ALERT_MINUTES);
  const result =
    notice === 0
      ? gh("issue", "create", "--repo", repo, "--title", RUNNER_STALL_TITLE, "--body", body)
      : gh("issue", "edit", String(notice), "--repo", repo, "--body", body);
  console.log(`::warning title=Atomaton queued runs::${stalled.length} run(s) queued for over ${QUEUED_ALERT_MINUTES} minutes`);
  if (result.code !== 0) {
    console.error(`[patrol-runner-health] could not write the notice: ${(result.stderr || result.stdout).trim().split("\n")[0]}`);
  }
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { repo: { type: "string" } } });
  const repo = (values.repo ?? process.env.REPO ?? "").trim();
  if (!repo) {
    console.error("usage: patrol-runner-health.ts --repo OWNER/REPO");
    process.exit(2);
  }
  checkVariables(repo);
  checkQueue(repo);
}

if (import.meta.main) main();
