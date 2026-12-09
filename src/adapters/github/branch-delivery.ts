/**
 * branch-delivery.ts — whether an issue's branch has been taken in by the branch
 * its work merges into, asked at the moment an issue is about to close as
 * complete (#1156).
 *
 * A sub-issue's branch is delivered when a pull request from it has merged into
 * the parent's branch; a root issue's, when one has merged into the base. What
 * the close used to ask was nothing: `request_close_issue` closed on the agent's
 * say-so, and #1069 closed that way with six children's pull requests merged into
 * `atomaton/issue-1069` and none out of it — the parent issue, its branch, and
 * the aggregation it promised were all done, and main had none of it.
 *
 * The read is the resume rule's own question, asked in
 * `issue-branches.ts`'s `tipDelivered`: a branch is delivered when a merged
 * pull request FROM it has landed its current tip, by whichever method the
 * landing used. It is re-asked here, fail-closed, because the two callers want
 * opposite things from a read that failed — resuming a branch that has nothing
 * left costs a run, and closing an issue on a guess loses one.
 */
import { branchOfIssue } from "./branch-names.ts";
import { baseBranch } from "./branch-reads.ts";
import { collectIssueBranches } from "./issue-branches.ts";
import { parentIssueOf } from "./parent-issue.ts";

/**
 * The issue's own branches whose current tip has landed in no merged pull
 * request.
 *
 * Empty is the ordinary answer for an issue that produced no code — an
 * investigation, a report — and for one whose branch was deleted on landing.
 * Either is closeable; the gate has nothing to hold on.
 */
export type UndeliveredBranchesRead =
  | { readonly known: true; readonly branches: string[] }
  | { readonly known: false; readonly why: string };

/** The branches of #issue whose work has not been landed anywhere, or that this cannot tell. */
export function readUndeliveredBranches(repo: string, issue: number): UndeliveredBranchesRead {
  const collected = collectIssueBranches(repo, issue);
  if (!collected.known) return { known: false, why: collected.why };
  // One branch whose delivery could not be read stops the whole answer: the gate
  // does not close an issue on a partial read, and "the branches I could read are
  // delivered" is exactly that.
  const unreadable = collected.branches.find((branch) => branch.unreadable !== undefined);
  if (unreadable) return { known: false, why: unreadable.unreadable! };
  return {
    known: true,
    branches: collected.branches.filter((branch) => !branch.merged).map((branch) => branch.name),
  };
}

/**
 * The branch an issue's work merges into: the parent's branch for a sub-issue,
 * the base branch for a root.
 *
 * Where a delivery pull request aims, in other words — the same resolution
 * `branch-placement.ts` cuts a branch from and `create_pr` opens one against.
 * It is read for the close gate's message, which tells the agent where the
 * undelivered work has to go, and an unread answer degrades only the message:
 * the verdict is the branch's own delivery read, which does not need the name.
 */
export type DestinationBranchRead =
  | { readonly known: true; readonly branch: string }
  | { readonly known: false; readonly why: string };

/** Where the work on #issue has to land to be delivered. */
export function readDestinationBranch(repo: string, issue: number): DestinationBranchRead {
  const parent = parentIssueOf(repo, issue);
  if (!parent.known) return { known: false, why: parent.why };
  if (parent.parent !== 0) return { known: true, branch: branchOfIssue(parent.parent) };
  const base = baseBranch();
  return base.known ? { known: true, branch: base.branch } : { known: false, why: base.why };
}
