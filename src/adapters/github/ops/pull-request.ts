/**
 * ops/pull-request.ts — the pull request component: the one place a pull request is
 * opened, edited, closed, merged, or looked for by a condition.
 * `tests/contract/pr-find-create-sites.test.ts` holds that. Reading one pull request by
 * its number is `../pull-request.ts`, held by `tests/contract/pr-read-sites.test.ts`.
 *
 * ## Why there are several searches
 *
 * They differ in condition (state, head, base, body text), in retry and in identity, and
 * each caller depends on its own. A caller picks the question; none of them picks the
 * argv.
 */
import { gh, ghAs, ghJson, ghRead, ghReadAs, ghWithStdin, type RunResult } from "../gh.ts";
import type { UpdateToken } from "../update-token.ts";

/** Open one pull request. An empty `base` leaves the choice to `gh`: the default branch. */
export function createPullRequest(
  repo: string,
  pr: { title: string; head: string; base?: string; body?: string },
): RunResult {
  const { title, head, base, body } = pr;
  const argv = [
    "pr", "create", "--repo", repo, "--title", title, "--head", head,
    ...(body ? ["--body-file", "-"] : []),
    ...(base ? ["--base", base] : []),
  ];
  // Pass body on stdin so multi-release update PRs do not exceed Windows' argv limit.
  return body ? ghWithStdin(body, ...argv) : gh(...argv);
}

/** Replace a pull request's body, and its title when one is given. No retry. */
export function editPullRequest(
  repo: string,
  number: number | string,
  content: { title?: string; body: string },
): RunResult {
  const { title, body } = content;
  return ghWithStdin(
    body,
    "pr", "edit", String(number), "--repo", repo,
    ...(title === undefined ? [] : ["--title", title]),
    "--body-file", "-",
  );
}

/** Close one pull request without merging it, saying `comment` on it when given. No retry. */
export function closePullRequest(repo: string, number: number | string, comment?: string): RunResult {
  return gh("pr", "close", String(number), "--repo", repo, ...(comment === undefined ? [] : ["--comment", comment]));
}

/**
 * Merge one pull request with a merge commit, only while its head is `headOid`. As `token`
 * when one is given. No retry.
 *
 * Call it from `merge-execution.ts` only, which asks whether the merge is allowed first.
 * `tests/contract/merge-sites.test.ts` holds that.
 */
export function mergeAtHead(repo: string, number: number, headOid: string, token?: UpdateToken): RunResult {
  const argv = ["pr", "merge", String(number), "--repo", repo, "--merge", "--match-head-commit", headOid];
  return token === undefined ? gh(...argv) : ghAs(token, ...argv);
}

/** Pull requests of every base and head, in one state. One attempt. */
export function listPullRequestsOnce(repo: string, state: string, limit: number): RunResult {
  return gh(
    "pr", "list", "--repo", repo, "--state", state, "--limit", String(limit),
    "--json", "number,title,state,headRefName,baseRefName",
  );
}

/**
 * OPEN pull requests of every base and head with their head branches, with retries: a
 * fork's are included, and told apart by `isCrossRepository`.
 */
export function listOpenPullRequestHeads(repo: string, limit: number): RunResult {
  return ghRead(
    "pr", "list", "--repo", repo, "--state", "open", "--limit", String(limit),
    "--json", "number,headRefName,isCrossRepository",
  );
}

/**
 * OPEN pull requests whose head branch is named `branch`, a fork's included: the caller
 * tells them apart by `isCrossRepository`. One attempt.
 */
export function listOpenPullRequestsOnHeadOnce(repo: string, branch: string): RunResult {
  return gh("pr", "list", "--repo", repo, "--head", branch, "--state", "open", "--json", "number,isCrossRepository");
}

/** The same head in EVERY state, with retries, asked as the update token. */
export function listPullRequestsOnHeadAs(token: UpdateToken, repo: string, branch: string): RunResult {
  return ghReadAs(
    token,
    "pr", "list", "--repo", repo, "--head", branch, "--state", "all", "--json", "number,isCrossRepository,state",
  );
}

/**
 * Every state, over REST, from this repository's own `branch`: a fork's same-named branch
 * is not asked for. The answer carries `merged_at` and the merge commit. One attempt, and
 * one page of 100.
 */
export function listPullRequestsFromBranchOnce(repo: string, branch: string): RunResult {
  const owner = repo.split("/", 1)[0] ?? "";
  return gh("api", `repos/${repo}/pulls?state=all&per_page=100&head=${owner}:${branch}`);
}

/** OPEN pull requests aimed at `base`, every page, over REST, with retries. */
export function listOpenPullRequestsIntoBase(repo: string, base: string): RunResult {
  return ghRead("api", `repos/${repo}/pulls?state=open&base=${encodeURIComponent(base)}&per_page=100`, "--paginate");
}

/**
 * Candidates whose text matches `search`, in every state, with retries. GitHub tokenizes a
 * query, so the caller confirms each row on its body.
 */
export function searchPullRequests(repo: string, search: string, limit: number, json: string): RunResult {
  return ghRead("pr", "list", "--repo", repo, "--state", "all", "--limit", String(limit), "--search", search, "--json", json);
}

/** The same search in one attempt, parsed. Throws when `gh` refuses it. */
export function searchPullRequestsOnce<T>(repo: string, search: string, limit: number, json: string): T[] {
  return ghJson<T[]>(
    "pr", "list", "--repo", repo, "--state", "all", "--search", search, "--limit", String(limit), "--json", json,
  ) ?? [];
}
