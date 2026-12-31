/**
 * The writes that edit, stop, close or merge a node, other than comments (those are in
 * `comments.ts`). Each takes the view it was decided from and writes to the node that was
 * read, so a node named from an earlier read does not type-check (see `fresh.ts`).
 */
import type { Fresh, NodeRef } from "./fresh.ts";
import { gh, type RunResult } from "./gh.ts";

export function closeIssueFromView(view: Fresh<NodeRef>): RunResult {
  return gh("issue", "close", view.number, "--repo", view.repo);
}

/** `gh issue close` refuses a pull request. */
export function closePullFromView(view: Fresh<NodeRef>): RunResult {
  return gh("pr", "close", view.number, "--repo", view.repo);
}

export function closeNotPlannedWithCommentFromView(view: Fresh<NodeRef>, comment: string): RunResult {
  return gh("issue", "close", view.number, "--repo", view.repo, "--reason", "not planned", "--comment", comment);
}

export function editIssueBodyFromView(view: Fresh<NodeRef>, body: string): RunResult {
  return gh("issue", "edit", view.number, "--repo", view.repo, "--body", body);
}

export function editPullBodyFromView(view: Fresh<NodeRef>, body: string): RunResult {
  return gh("pr", "edit", view.number, "--repo", view.repo, "--body", body);
}

export function closeNotPlannedFromView(view: Fresh<NodeRef>): RunResult {
  return gh("api", "--method", "PATCH", `repos/${view.repo}/issues/${view.number}`, "-f", "state=closed", "-f", "state_reason=not_planned");
}

export function reopenFromView(view: Fresh<NodeRef>): RunResult {
  return gh("api", "--method", "PATCH", `repos/${view.repo}/issues/${view.number}`, "-f", "state=open");
}

export function deleteBranchFromView(view: Fresh<NodeRef>, branch: string): RunResult {
  return gh("api", "-X", "DELETE", `repos/${view.repo}/git/refs/heads/${branch}`);
}

export function cancelRunFromView(view: Fresh<NodeRef>, run: number): RunResult {
  return gh("run", "cancel", String(run), "--repo", view.repo);
}

/** Merges `head` into `branch`: what the merge queue does to a queued pull request that is behind. */
export function mergeIntoBranchFromView(view: Fresh<NodeRef>, branch: string, head: string): RunResult {
  return gh("api", `repos/${view.repo}/merges`, "--method", "POST", "-f", `base=${branch}`, "-f", `head=${head}`);
}
