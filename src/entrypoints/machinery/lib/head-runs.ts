/**
 * head-runs.ts — every workflow run on an update pull request's head, as a merge gate.
 *
 * ## Why `atomaton-check` alone is not enough
 *
 * The update merge waits for the required check and for `gh pr checks`. A run that
 * fails to START — a workflow file GitHub refuses to parse — ends as `startup_failure`
 * ("workflow file issue") and registers no check run, so neither read sees it: v0.45.15
 * merged with such a run on its head.
 *
 * GitHub's REST API reports it as a completed run whose `conclusion` is
 * `startup_failure` (it is in the documented conclusion enum next to `failure` and
 * `timed_out`). So the one read that sees it is `actions/runs?head_sha=`.
 *
 * ## Scope
 *
 * Only `update-atomaton.ts` calls this. The agent merge (`check_merge_readiness`) is not
 * made stricter here: a run on an agent's head that fails for an unrelated reason would
 * refuse merges nobody asked to refuse.
 *
 * `cancelled` and `skipped` are not failures: a superseded run is cancelled by design.
 */
import { ghRead } from "../../../adapters/github/gh.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { checkWaitOptions, type CheckWaitOptions } from "./wait-for-required-check.ts";

/** Conclusions that mean the run did not succeed. */
const FAILED_CONCLUSIONS: ReadonlySet<string> = new Set(["failure", "startup_failure", "timed_out"]);

interface RawRun {
  readonly name?: string;
  readonly status?: string;
  readonly conclusion?: string | null;
  readonly html_url?: string;
}

/** A run named the way a person can open it. */
export interface HeadRun {
  readonly name: string;
  readonly url: string;
  readonly conclusion: string;
}

export type HeadRunsVerdict =
  | { readonly kind: "failed"; readonly runs: readonly HeadRun[] }
  | { readonly kind: "pending"; readonly runs: readonly HeadRun[] }
  | { readonly kind: "clear" };

function describe(run: RawRun): HeadRun {
  return {
    name: run.name ?? "(unnamed workflow)",
    url: run.html_url ?? "",
    conclusion: run.conclusion ?? run.status ?? "unknown",
  };
}

/** Failure outranks pending: a run that already failed is not worth waiting out the others for. */
export function judgeHeadRuns(runs: readonly RawRun[]): HeadRunsVerdict {
  const failed = runs.filter((r) => r.status === "completed" && FAILED_CONCLUSIONS.has(r.conclusion ?? ""));
  if (failed.length > 0) return { kind: "failed", runs: failed.map(describe) };
  // Anything not `completed` may still finish red; naming the one finished value keeps a
  // status this file has not seen from reading as done.
  const pending = runs.filter((r) => (r.status ?? "completed") !== "completed");
  if (pending.length > 0) return { kind: "pending", runs: pending.map(describe) };
  return { kind: "clear" };
}

/** Why the wait ended without every run succeeding, in a sentence a person can act on. */
export function headRunsReason(verdict: Exclude<HeadRunsVerdict, { kind: "clear" }>): string {
  const list = verdict.runs.map((r) => `${r.name} (${r.conclusion}) ${r.url}`.trim()).join("; ");
  return verdict.kind === "failed" ? `runs on the head failed: ${list}` : `runs on the head did not finish: ${list}`;
}

/**
 * Wait until no run on the pull request's head is unfinished, then answer whether all
 * of them passed.
 *
 * A read that failed is not an answer and is not `clear`: it waits like a pending run
 * and, at the end of the bound, is reported as pending — a merge is never made on a
 * head whose runs were not read.
 */
export function waitForHeadRuns(
  repo: string,
  pr: number,
  options: CheckWaitOptions = checkWaitOptions(),
): HeadRunsVerdict {
  let last: HeadRunsVerdict = { kind: "pending", runs: [{ name: "(runs not read)", url: "", conclusion: "unknown" }] };
  for (let attempt = 0; attempt < options.attempts; attempt += 1) {
    last = readHeadRuns(repo, pr) ?? last;
    if (last.kind !== "pending") return last;
    if (attempt + 1 < options.attempts) Bun.sleepSync(options.intervalMs);
  }
  return last;
}

function readHeadRuns(repo: string, pr: number): HeadRunsVerdict | null {
  const head = readPullRequest<{ headRefOid?: string }>(repo, pr, "headRefOid");
  const sha = head.known ? (head.value.headRefOid ?? "") : "";
  if (!sha) return null;
  const read = ghRead("api", `repos/${repo}/actions/runs?head_sha=${encodeURIComponent(sha)}&per_page=100`);
  if (read.code !== 0) return null;
  try {
    const answer = JSON.parse(read.stdout || "{}") as { workflow_runs?: RawRun[] };
    return judgeHeadRuns(answer.workflow_runs ?? []);
  } catch {
    return null;
  }
}
