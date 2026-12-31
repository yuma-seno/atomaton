/**
 * ops/branch.ts — the branch component: creating, deleting and merging into a branch on
 * GitHub. Pushing commits is `git`, not this.
 */
import { gh, type RunResult } from "../gh.ts";

/** Create `branch` at `sha`. No retry. */
export function createBranch(repo: string, branch: string, sha: string): RunResult {
  return gh("api", `repos/${repo}/git/refs`, "-X", "POST", "-f", `ref=refs/heads/${branch}`, "-f", `sha=${sha}`);
}

/** Delete `branch`. No retry: the caller decides what a refused delete means. */
export function deleteBranch(repo: string, branch: string): RunResult {
  return gh("api", "-X", "DELETE", `repos/${repo}/git/refs/heads/${branch}`);
}

/** Merge `head` into `branch` on GitHub's side. No retry: a repeat could merge a newer head. */
export function mergeIntoBranch(repo: string, branch: string, head: string): RunResult {
  return gh("api", `repos/${repo}/merges`, "--method", "POST", "-f", `base=${branch}`, "-f", `head=${head}`);
}
