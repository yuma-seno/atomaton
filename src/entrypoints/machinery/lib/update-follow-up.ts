/**
 * update-follow-up.ts — the wiring between "what the overwrite replaced" and the issue
 * that hands it back.
 *
 * Two things happen here, in this order, and each of them can decline:
 *
 *  1. The replaced paths are recomputed from the pull request's own history
 *     (`overwritten-paths.ts`). Nothing is read off the pull request's body.
 *  2. One issue is opened for them, unless this branch already has one
 *     (`follow-up-issue.ts`), and the body is `update-follow-up.ts`'s in the domain.
 *
 * The issue stands for a person, who restores the paths on the update pull request's
 * branch. Only an issue THIS call opened is new; one that already stood is left as it is,
 * which is the duplicate this module's search exists to prevent.
 *
 * ## Where it belongs in the run
 *
 * `validate-pull-request.ts` calls this once, and only when the first-stage check has
 * said this pull request deploys a release's machinery exactly (`--update-exempt` is not
 * empty). It calls it before CI is asked for, and writes no passing check unless the
 * answer is `done`: a validation that is cancelled or fails part-way must not leave a
 * green head with no follow-up (#2203).
 */
import { followUpBody, followUpMarker, followUpTitle, followUpTitleQuery } from "../../../domain/machinery/update-follow-up.ts";
import { closeStandingFollowUp, ensureFollowUpIssue, type FollowUpOutcome } from "./follow-up-issue.ts";
import { changesAgentInstructions } from "./definition-diff.ts";
import { git } from "./git-read.ts";
import { modifiedLeftovers, overwrittenByTheUpdate } from "./overwritten-paths.ts";
import type { ReleaseLookup } from "./release-files.ts";

function log(message: string): void {
  console.error(`[update-follow-up] ${message}`);
}

export interface FollowUpFiling {
  readonly repo: string;
  /** The update pull request the restoring commits land on. */
  readonly pullRequest: number;
  /** Its head branch. */
  readonly branch: string;
  /** The pull request's own checkout, from `--head-tree`: full history, no writes. */
  readonly headTree: string;
  /** Where a release's files come from. Injected so the comparison is testable without a network. */
  readonly release?: ReleaseLookup;
}

/**
 * File the follow-up issue for this update, if it has anything to hand back.
 *
 * A tree whose overwrite replaced nothing writes nothing: that update is complete, and
 * an issue saying so would be one per release forever.
 *
 * `instructionsChanged` rides on the answer because the two releases are read here, and
 * once is enough. A release that could not be read is `done: false`, never "unchanged".
 */
export function fileUpdateFollowUp(filing: FollowUpFiling): FollowUpOutcome & { readonly instructionsChanged?: true } {
  const read = overwrittenByTheUpdate({
    root: filing.headTree,
    ...(filing.release ? { release: filing.release } : {}),
  });
  if ("why" in read) {
    // Loud, and no issue: a list that could not be established would name paths that may
    // never have been replaced. The overwrite commit and its parent are in the branch's
    // history either way, so what is lost here is the index, not the content.
    log(
      `WARN the paths this update replaced could not be established in ${filing.headTree}: ${read.why} — ` +
        `no follow-up issue was opened for #${filing.pullRequest}`,
    );
    return { done: false, why: read.why };
  }
  const changed = changesAgentInstructions(read.base.files, read.target.files)
    ? ({ instructionsChanged: true } as const)
    : {};
  const nothing = { done: true, number: 0, opened: false, ...changed } as const;
  const left = modifiedLeftovers({ root: filing.headTree, base: read.base, target: read.target });
  if ("why" in left) {
    // Not an empty list: an issue filed without these would read as the whole of the work.
    log(`WARN the files the update left for a person could not be established: ${left.why}`);
    return { done: false, why: left.why };
  }
  const { modified } = left;
  // Only the refused paths still on the head: one a person already deleted is settled.
  const refused = read.trail.refused.filter(
    (path) => git(filing.headTree, ["cat-file", "-e", `HEAD:${path}`]).code === 0,
  );
  if (read.differences.length === 0 && modified.length === 0 && refused.length === 0) {
    log(`#${filing.pullRequest} replaced nothing this repository had written and left nothing for a person; there is nothing to follow up`);
    // An issue an earlier validation opened from the detection that listed definitions
    // (which the update never writes) is a false positive once the list is empty.
    closeStandingFollowUp(
      {
        repo: filing.repo,
        query: followUpTitleQuery(read.trail.tag),
        marker: followUpMarker(filing.branch, read.trail.tag),
      },
      `No machinery path was overwritten by ${read.trail.tag}; this issue was a false positive of the earlier detection, which listed definition paths the update never writes.`,
    );
    return nothing;
  }

  const request = {
    pullRequest: filing.pullRequest,
    branch: filing.branch,
    tag: read.trail.tag,
    from: read.trail.from,
    overwriteCommit: read.trail.commit,
    parentCommit: read.trail.parent,
    differences: read.differences,
    modified,
    refused,
  };
  const filed = ensureFollowUpIssue({
    repo: filing.repo,
    title: followUpTitle(request.tag),
    query: followUpTitleQuery(request.tag),
    marker: followUpMarker(request.branch, request.tag),
    body: followUpBody(request),
  });
  return { ...filed, ...changed };
}
