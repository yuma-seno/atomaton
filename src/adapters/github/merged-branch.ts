/**
 * merged-branch.ts — deletes the issue branch behind a merge a person made.
 *
 * `merge_pr` deletes the branch it merged (`merge-execution.ts`); a person's merge does
 * not, and a branch left on the remote holds its issue from closing as unmerged work.
 */
import { BRANCH_PREFIX, ordinalOfBranch } from "./branch-names.ts";
import { splitConcatenatedJson } from "./gh.ts";
import { listedIssueBranches } from "./issue-branches.ts";
import { deleteBranch } from "./ops/branch.ts";
import { listOpenPullRequestsIntoBase } from "./ops/pull-request.ts";
import { readPullRequestObject } from "./pull-request.ts";

interface MergedPull {
  merged_at?: string | null;
  head?: { ref?: string; sha?: string; repo?: { full_name?: string } | null };
}

function log(message: string): void {
  console.error(`[atomaton-merged-branch] ${message}`);
}

/** The open pull requests aimed at `branch`, or undefined when they cannot be listed. */
function openInto(repo: string, branch: string): number[] | undefined {
  const read = listOpenPullRequestsIntoBase(repo, branch);
  if (read.code) return undefined;
  const pages = splitConcatenatedJson(read.stdout);
  if (!pages.every(Array.isArray)) return undefined;
  return (pages.flat() as { number: number }[]).map((pull) => pull.number);
}

function deleteIfSafe(repo: string, number: number): void {
  const read = readPullRequestObject<MergedPull>(repo, number);
  if (!read.known) {
    log(`WARN kept the branch of #${number}: ${read.why}`);
    return;
  }
  const { merged_at, head } = read.value;
  const branch = head?.ref ?? "";
  const keep = (why: string): void => log(`kept the branch ${branch} of #${number}: ${why}`);

  if (!merged_at) return keep("the pull request is not merged");
  if (head?.repo?.full_name !== repo) return keep("it is not a branch of this repository");
  const issue = branch.startsWith(BRANCH_PREFIX) ? Number.parseInt(branch.slice(BRANCH_PREFIX.length), 10) : 0;
  if (!(issue > 0) || ordinalOfBranch(branch, issue) === 0) return keep("it is not an issue branch");

  const listed = listedIssueBranches(repo, issue);
  if (!listed.known) return keep(listed.why);
  const tip = listed.branches.find((each) => each.name === branch)?.tip;
  if (tip === undefined) return keep("it is already gone");
  if (tip !== head.sha) return keep("it has moved since the merge");

  // Deleting a ref through the API closes the pull requests aimed at it.
  const into = openInto(repo, branch);
  if (into === undefined) return keep("the pull requests based on it could not be listed");
  if (into.length > 0) return keep(`open pull requests are based on it: ${into.map((n) => `#${n}`).join(", ")}`);

  const deleted = deleteBranch(repo, branch);
  if (deleted.code) {
    log(`WARN could not delete the branch ${branch}: ${(deleted.stderr || deleted.stdout).trim()}`);
    return;
  }
  log(`deleted merged branch ${branch}`);
}

/**
 * Delete the head branch of merged pull request #number when nothing would be lost by it.
 *
 * Never throws: the handoff after the merge goes on either way, and a branch left behind
 * keeps its issue open until somebody looks.
 */
export function deleteBranchOfMergedPullRequest(repo: string, number: number): void {
  try {
    deleteIfSafe(repo, number);
  } catch (error) {
    log(`WARN kept the branch of #${number}: ${(error as Error).message}`);
  }
}
