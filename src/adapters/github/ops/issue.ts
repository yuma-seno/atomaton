/**
 * issue.ts — the issue component. It holds the close: the one place an issue is closed,
 * by either API. `tests/contract/issue-close-sites.test.ts` holds that.
 *
 * A close's comment is an argument of the close, not a separate post: `gh issue close
 * --comment` writes both in one command.
 */
import { gh, type RunResult } from "../gh.ts";

/** Close one issue. No retry: the caller decides what a refused close means. */
export function closeIssue(
  repo: string,
  number: number | string,
  options: { reason?: "not planned"; comment?: string } = {},
): RunResult {
  const { reason, comment } = options;
  return gh(
    "issue", "close", String(number), "--repo", repo,
    ...(reason === undefined ? [] : ["--reason", reason]),
    ...(comment === undefined ? [] : ["--comment", comment]),
  );
}

/**
 * The same close as not planned, over REST. Kept beside `closeIssue` because
 * `close-with-remove-branch.ts` has always made it this way.
 */
export function closeIssueAsNotPlannedByRest(repo: string, number: number | string): RunResult {
  return gh("api", "--method", "PATCH", `repos/${repo}/issues/${number}`, "-f", "state=closed", "-f", "state_reason=not_planned");
}

/**
 * Who opened the issue, which decides whether it is closed or its author is asked to.
 * Read once, not `ghRead`: its callers have never retried it.
 */
export function readIssueAuthorOnce(repo: string, number: number | string): RunResult {
  return gh("issue", "view", String(number), "--repo", repo, "--json", "author");
}
