/**
 * The writes that edit, stop, close or merge a node, other than comments (those are in
 * `ops/comment.ts`). Each takes the view it was decided from and writes to the node that was
 * read, so a node named from an earlier read does not type-check (see `fresh.ts`).
 */
import type { Fresh, NodeRef } from "./fresh.ts";
import type { RunResult } from "./gh.ts";
import { deleteBranch, mergeIntoBranch } from "./ops/branch.ts";
import { closeIssue, closeIssueAsNotPlannedByRest, editIssue, reopenIssue } from "./ops/issue.ts";
import { closePullRequest, editPullRequest } from "./ops/pull-request.ts";
import { cancelRun } from "./ops/workflow-run.ts";

export function closeIssueFromView(view: Fresh<NodeRef>): RunResult {
  return closeIssue(view.repo, view.number);
}

/** `gh issue close` refuses a pull request. */
export function closePullFromView(view: Fresh<NodeRef>): RunResult {
  return closePullRequest(view.repo, view.number);
}

export function closeNotPlannedWithCommentFromView(view: Fresh<NodeRef>, comment: string): RunResult {
  return closeIssue(view.repo, view.number, { reason: "not planned", comment });
}

export function editIssueBodyFromView(view: Fresh<NodeRef>, body: string): RunResult {
  return editIssue(view.repo, view.number, { body });
}

export function editPullBodyFromView(view: Fresh<NodeRef>, body: string): RunResult {
  return editPullRequest(view.repo, view.number, { body });
}

export function closeNotPlannedFromView(view: Fresh<NodeRef>): RunResult {
  return closeIssueAsNotPlannedByRest(view.repo, view.number);
}

export function reopenFromView(view: Fresh<NodeRef>): RunResult {
  return reopenIssue(view.repo, view.number);
}

export function deleteBranchFromView(view: Fresh<NodeRef>, branch: string): RunResult {
  return deleteBranch(view.repo, branch);
}

export function cancelRunFromView(view: Fresh<NodeRef>, run: number): RunResult {
  return cancelRun(view.repo, run);
}

/** Merges `head` into `branch`: what the merge queue does to a queued pull request that is behind. */
export function mergeIntoBranchFromView(view: Fresh<NodeRef>, branch: string, head: string): RunResult {
  return mergeIntoBranch(view.repo, branch, head);
}
