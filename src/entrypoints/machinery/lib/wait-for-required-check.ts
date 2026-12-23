/**
 * wait-for-required-check.ts — hold a merge until the ruleset's required status
 * check is actually reported on the pull request.
 *
 * ## Why the wait exists at all
 *
 * The check the ruleset requires is written by the validator as its last act, after
 * CI has concluded. So on a pull request opened moments ago the required context is
 * NOT in the rollup yet, while every check that IS visible can be green. A merge
 * fired in that state is a merge the base branch policy refuses — measured, on #573 —
 * and it looks like a ruleset bug rather than a race.
 *
 * ## Why it is one function
 *
 * `release.yml`'s merge step is the one caller, through the CLI over this function. The
 * update does not wait: its `auto-merge` job starts once the validation is green
 * (`atomaton-validate-pr.wac.ts`).
 *
 * ## Why a finished validation ends the wait
 *
 * The validator is what writes the check, so once the pull request's newest validation
 * run is over and the rollup still lacks it, nothing is coming: a run that exits before
 * starting CI would otherwise be waited on for the whole bound (#2093).
 *
 * ## Why the bounds come from the environment
 *
 * The same seam `runWaitOptions()` uses, for the same reason: a test exercises the
 * ANSWER rather than the clock, and 360 polls ten seconds apart is an hour.
 * Absent, zero and nonsense all fall back, because neither bound has a useful zero —
 * an interval of `0` spends the poll count in seconds and reports a check that was
 * still coming as one that never registered.
 */
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { runFinished, startedValidationRun } from "../../../adapters/github/run-status.ts";
import { CHECK_JOB_NAME } from "../../../domain/delivery/required-check.ts";

/** How long a wait may last, and how often it asks. */
export interface CheckWaitOptions {
  /** Number of reads, the first one included. */
  readonly attempts: number;
  /** Milliseconds between reads. */
  readonly intervalMs: number;
}

/** The poll count and the interval, as the process was configured with them. */
export const CHECK_WAIT_ATTEMPTS_VAR = "ATOMATON_CHECK_WAIT_ATTEMPTS";
export const CHECK_WAIT_INTERVAL_MS_VAR = "ATOMATON_CHECK_WAIT_INTERVAL_MS";

/**
 * Three hundred sixty polls ten seconds apart: an hour. The check is written after CI
 * has concluded, so a busy Actions queue delays it without anything being wrong — a
 * release failed on a 15 minute bound with the check 21 seconds late (#1855). Only a
 * check that stays absent for this long is reported as one that never registered.
 * `release.yml`'s merge job allows three hours, so the wait fits inside it.
 */
const DEFAULT_ATTEMPTS = 360;
const DEFAULT_INTERVAL_MS = 10_000;

/**
 * How many rollup reads pass between two reads of the run listing: a minute at the
 * default interval. Not every poll, because a long wait would double its API calls; not
 * the first, because a validation just dispatched may not be listed yet and an earlier,
 * finished one would be taken for the newest.
 */
const POLLS_PER_RUN_LOOK = 6;

function positiveInt(raw: string | undefined, fallback: number): number {
  const value = Number((raw ?? "").trim());
  return Number.isInteger(value) && value > 0 ? value : fallback;
}

/** The wait bounds this process was configured with. */
export function checkWaitOptions(env: NodeJS.ProcessEnv = process.env): CheckWaitOptions {
  return {
    attempts: positiveInt(env[CHECK_WAIT_ATTEMPTS_VAR], DEFAULT_ATTEMPTS),
    intervalMs: positiveInt(env[CHECK_WAIT_INTERVAL_MS_VAR], DEFAULT_INTERVAL_MS),
  };
}

/** The validation run that ended without the check. */
export interface FinishedValidation {
  readonly id: number;
  readonly conclusion: string;
}

/**
 * What a bounded wait saw: whether the check arrived, and how many reads it took.
 * `ended` is set when the wait stopped early because no check can still arrive.
 */
export interface RequiredCheckWait {
  readonly found: boolean;
  readonly polls: number;
  readonly ended?: FinishedValidation;
}

/**
 * Wait for `CHECK_JOB_NAME` to appear in the pull request's `statusCheckRollup`.
 *
 * A read that failed is not an answer, so it waits like a rollup without the check
 * in it — the alternative is reporting "never registered" about a GitHub that did
 * not answer. Any OTHER name in the rollup is not a reason to stop either: the
 * visible checks passing while the required one is missing is exactly the state
 * this exists to refuse to merge in.
 */
export function waitForRequiredCheck(
  repo: string,
  pr: number,
  options: CheckWaitOptions = checkWaitOptions(),
): RequiredCheckWait {
  let ended: FinishedValidation | undefined;
  for (let attempt = 0; attempt < options.attempts; attempt += 1) {
    const rollup = readPullRequest<{ statusCheckRollup?: Array<{ name?: string }> }>(repo, pr, "statusCheckRollup");
    if (rollup.known) {
      const seen = (rollup.value.statusCheckRollup ?? []).some((check) => check.name === CHECK_JOB_NAME);
      if (seen) return { found: true, polls: attempt + 1 };
      // `ended` was seen on an earlier turn, so this read is from after the run was over.
      if (ended) return { found: false, polls: attempt + 1, ended };
    }
    if ((attempt + 1) % POLLS_PER_RUN_LOOK === 0) {
      // An unreadable listing is not a finished run: `ended` stays unset and the wait goes on.
      const newest = startedValidationRun(repo, pr, 0);
      ended =
        newest.read && newest.run && runFinished(newest.run.status)
          ? { id: newest.run.id, conclusion: newest.run.conclusion }
          : undefined;
    }
    if (attempt + 1 < options.attempts) Bun.sleepSync(options.intervalMs);
  }
  return { found: false, polls: options.attempts };
}
