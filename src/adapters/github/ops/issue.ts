/**
 * issue.ts — the issue component: the one place an issue is opened, rewritten (title or
 * body) or closed. `tests/contract/issue-write-sites.test.ts` and
 * `tests/contract/issue-close-sites.test.ts` hold that.
 *
 * A close's comment is an argument of the close, not a separate post: `gh issue close
 * --comment` writes both in one command.
 */
import { gh, type RunResult } from "../gh.ts";

/** Open one issue. No retry: a create that is repeated can open two. */
export function createIssue(
  repo: string,
  issue: { title: string; body: string; labels?: readonly string[] },
): RunResult {
  return gh(
    "issue", "create", "--repo", repo, "--title", issue.title, "--body", issue.body,
    ...(issue.labels ?? []).flatMap((label) => ["--label", label]),
  );
}

/** Replace an issue's body, and its title when one is given. No retry. */
export function editIssue(
  repo: string,
  number: number | string,
  content: { title?: string; body: string },
): RunResult {
  const { title, body } = content;
  return gh(
    "issue", "edit", String(number), "--repo", repo,
    ...(title === undefined ? [] : ["--title", title]),
    "--body", body,
  );
}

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

/** Open a closed issue again. No retry. */
export function reopenIssue(repo: string, number: number | string): RunResult {
  return gh("api", "--method", "PATCH", `repos/${repo}/issues/${number}`, "-f", "state=open");
}

/** The same as `reopenIssue` through `gh issue reopen`, which `reopen-unfinished.ts` uses. */
export function reopenIssueByCommand(repo: string, number: number | string): RunResult {
  return gh("issue", "reopen", String(number), "--repo", repo);
}
