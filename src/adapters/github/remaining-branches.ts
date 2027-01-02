/**
 * remaining-branches.ts — which of an issue's own branches are still on the remote.
 *
 * The one question every close asks: a branch that has been merged is deleted, so one
 * that is still there holds work nobody has taken in. A pure read, with no pull request
 * in it — whether a pull request merged is not what decides, the branch is.
 *
 * A read that fails answers "remains". Closing an issue on a guess that its branch is
 * gone is the direction that loses work; refusing on a guess costs one retry.
 */
import type { Fresh, NodeRef } from "./fresh.ts";
import { listedIssueBranches } from "./issue-branches.ts";

export interface RemainingBranches {
  /** The issue's branches that exist on the remote, empty when none do or the read failed. */
  readonly branches: readonly string[];
  /** Why the list could not be read; set only when the read failed. */
  readonly unreadable?: string;
  /** Whether the close must be held: a branch is there, or nobody could tell. */
  readonly remains: boolean;
}

/** The branches of #issue (`atomaton/issue-N`, `-2`, …) still on the remote. */
export function remainingIssueBranches(repo: string, issue: number): RemainingBranches {
  const listed = listedIssueBranches(repo, issue);
  if (!listed.known) return { branches: [], unreadable: listed.why, remains: true };
  const branches = listed.branches.map((branch) => branch.name);
  return { branches, remains: branches.length > 0 };
}

/** `remainingIssueBranches`, as a view a write may be decided from. */
export function restandRemainingBranches(repo: string, issue: number): Fresh<NodeRef & RemainingBranches> {
  return { ...remainingIssueBranches(repo, issue), repo, number: String(issue), fresh: true };
}
