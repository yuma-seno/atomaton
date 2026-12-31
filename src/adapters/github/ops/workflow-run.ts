/**
 * ops/workflow-run.ts — the workflow run component. Starting a run is `dispatchWorkflow`
 * in `../gh.ts`, which this does not do.
 */
import { gh, type RunResult } from "../gh.ts";

/** Ask GitHub to cancel one run. One attempt. */
export function cancelRun(repo: string, runId: number): RunResult {
  return gh("run", "cancel", String(runId), "--repo", repo);
}
