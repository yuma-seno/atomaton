/** ops/code-search.ts — GitHub code search. */
import { gh, type RunResult } from "../gh.ts";

/**
 * One attempt, not `ghRead`: the caller waits out the rate limit itself and counts that
 * time against a budget, which retries in here would spend without being counted.
 */
export function searchCodeOnce(repo: string, query: string): RunResult {
  return gh("search", "code", query, "--repo", repo, "--limit", "30");
}
