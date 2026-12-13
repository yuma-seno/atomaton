/**
 * search-issues.ts — `search_public_issues`: another repository's issues and pull
 * requests, found by keyword.
 *
 * GitHub's issue search is `GET /search/issues`, and it is one endpoint for both kinds
 * — a result says which it is by carrying a `pull_request` object. That is the fact
 * this tool's answer is built on: the two share one number space, so a caller that
 * does not know which it found cannot know what `read_public_thread` will return.
 *
 * A single page, deliberately. `per_page` is the caller's `limit`, and `total_count` is
 * GitHub's own count of the same query — so the answer can say "20 of 1,806" instead
 * of leaving a page's length to be read as the number of matches. Paging further is
 * not what a search is for: the caller narrows the query, which is the tool it already
 * has, or reads the one thread it wants.
 */
import { positiveInt, z } from "../../../../../adapters/mcp/mcp-tool.ts";
import { EXTERNAL_REPO_ARG, fail, restGet } from "./read.ts";

export const SEARCH_PUBLIC_ISSUES_DESCRIPTION =
  "Search ANOTHER repository's issues and pull requests by keyword. This is the search to reach for when the " +
  "repository is not the one this run is working on: `search_issues` and `search_remote_code` answer for this " +
  "repository only. Results are summaries — `number`, `title`, `kind`, `state`, `url` — and `kind` is \"issue\" or " +
  "\"pull_request\", because the two share one number space and a thread is read differently depending on which " +
  "it is. GitHub's search syntax works in `query`, so `is:issue`, `is:pr`, `label:x`, `-word` and quoted phrases " +
  "all narrow it. `total` is GitHub's count of the same query and `returned` is how many are in `results`, so a " +
  "`total` above `returned` means this is one page of them. Reads only: nothing here writes to that repository.";

export const SEARCH_PUBLIC_ISSUES_SCHEMA = z.object({
  repo: EXTERNAL_REPO_ARG,
  query: z
    .string()
    .min(1)
    .describe(
      "What to look for, in GitHub's issue-search syntax: words, `\"a quoted phrase\"`, `is:issue`, `is:pr`, " +
        "`label:bug`, `-excluded`.",
    ),
  limit: positiveInt("Maximum results to return. Defaults to 20; maximum 100.").max(100).optional(),
});

/** What one search returns when the caller named no limit: a screenful of titles. */
const DEFAULT_LIMIT = 20;

/**
 * The fields of one result, and nothing else.
 *
 * `gh api` answers the whole REST object, which carries the author's avatar URL, the
 * label objects, the reactions URL and more — none of which a caller deciding which
 * thread to open needs, and all of which is resent on every later turn of the session.
 */
interface SearchAnswer {
  total_count?: number;
  incomplete_results?: boolean;
  items?: {
    number?: number;
    title?: string;
    state?: string;
    html_url?: string;
    pull_request?: unknown;
  }[];
}

export function searchPublicIssues(a: z.infer<typeof SEARCH_PUBLIC_ISSUES_SCHEMA>): string {
  const limit = a.limit ?? DEFAULT_LIMIT;
  // `repo:` is the scope, and the whole of what stops a keyword search from being a
  // search of GitHub: the qualifier goes through the same encoding as the words, so a
  // query cannot close it and name somewhere else.
  const q = `repo:${a.repo} ${a.query.trim()}`;
  const answer = restGet<SearchAnswer>(`search/issues?q=${encodeURIComponent(q)}&per_page=${limit}`);
  // A missing `items` is not "no results": every successful search answers with the
  // array, empty or not, so its absence means the request reached something else.
  if (!Array.isArray(answer.items)) {
    fail("GitHub returned no `items` for that search — the answer is not an issue search, so nothing can be read from it.");
  }
  if (typeof answer.total_count !== "number") {
    fail("GitHub returned no `total_count` for that search, so how many matched is unknown and this page would read as all of them.");
  }
  const results = answer.items.map((item) => ({
    number: item.number,
    title: item.title,
    kind: item.pull_request === undefined ? "issue" : "pull_request",
    state: item.state,
    url: item.html_url,
  }));
  return JSON.stringify({
    repo: a.repo,
    query: a.query.trim(),
    total: answer.total_count,
    returned: results.length,
    results,
    // GitHub's own warning that the search hit its time limit and the count is a
    // floor rather than a count. Said only when it is true, because it is the one
    // thing that makes `total` mean something other than what it says.
    ...(answer.incomplete_results === true ? { incomplete_results: true } : {}),
  });
}
