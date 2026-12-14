/**
 * update-follow-up.ts — the wiring between "what the overwrite replaced" and the issue
 * that hands it back.
 *
 * Three things happen here, in this order, and each of them can decline:
 *
 *  1. The replaced paths are recomputed from the pull request's own history
 *     (`overwritten-paths.ts`). Nothing is read off the pull request's body.
 *  2. One issue is opened for them, unless this branch already has one
 *     (`follow-up-issue.ts`), and the body is `update-follow-up.ts`'s in the domain.
 *  3. Where `update.on_new_release: pr-agent` names an agent, it is started on the update
 *     pull request — the branch the restoring commits land on.
 *
 * Only an issue THIS call opened starts anything. An issue that already stood was given
 * to whoever the project names the first time it was validated, or it is waiting for a
 * person; starting a second run on the same work is the duplicate this module's search
 * exists to prevent.
 *
 * ## Where it belongs in the run
 *
 * `validate-pull-request.ts` calls this once, and only when the first-stage check has
 * said this pull request deploys a release's machinery exactly (`--update-exempt` is not
 * empty). That is the earliest moment the overwrite commit is known to be the release's,
 * and it is before the branch can merge — the update run does not merge a tree whose
 * paths it replaced, so the follow-up has the merge still ahead of it.
 */
import { tryGetUpdateConflictPolicy } from "../../../adapters/runner/config.ts";
import { dispatchUpdateFollowUpAgent } from "../../../adapters/actions/dispatch-targets.ts";
import { followUpBody, followUpMarker, followUpTitle, followUpTitleQuery } from "../../../domain/machinery/update-follow-up.ts";
import { ensureFollowUpIssue, type FollowUpOutcome } from "./follow-up-issue.ts";
import { overwrittenByTheUpdate } from "./overwritten-paths.ts";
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
  /**
   * The `pr-agent` answer. Read from config.yaml unless a caller passes one — the one
   * caller does not, and a test does.
   */
  readonly policy?: { readonly agent: string; readonly readable: boolean };
}

/**
 * File the follow-up issue for this update, if it has anything to hand back.
 *
 * A tree whose overwrite replaced nothing writes nothing: that update is complete, and
 * an issue saying so would be one per release forever.
 */
export function fileUpdateFollowUp(filing: FollowUpFiling): FollowUpOutcome {
  const nothing = { number: 0, opened: false, why: "" } as const;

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
    return { number: 0, opened: false, why: read.why };
  }
  if (read.differences.length === 0) {
    log(`#${filing.pullRequest} replaced nothing this repository had written; there is nothing to follow up`);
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
  };
  const filed = ensureFollowUpIssue({
    repo: filing.repo,
    title: followUpTitle(request.tag),
    query: followUpTitleQuery(request.tag),
    marker: followUpMarker(request.branch, request.tag),
    body: followUpBody(request),
  });
  if (!filed.opened) return filed;

  const policy = filing.policy ?? tryGetUpdateConflictPolicy();
  if (!policy.readable) {
    log(
      "WARN config.yaml could not be read, so whether an agent takes the follow-up up is unknown; " +
        "the issue stands for a person",
    );
    return filed;
  }
  if (policy.agent === "") {
    log(
      `#${filed.number} stands for a person: \`update.on_new_release\` does not name an agent for this ` +
        `(\`pr-agent\` with \`agents.on_update_conflict\` set is what starts one)`,
    );
    return filed;
  }
  const started = dispatchUpdateFollowUpAgent(filing.repo, filing.pullRequest, policy.agent, filed.number);
  log(
    started
      ? `started \`${policy.agent}\` on #${filing.pullRequest} to restore the paths #${filed.number} names`
      : `WARN could not start \`${policy.agent}\` on #${filing.pullRequest}; #${filed.number} stands for a person`,
  );
  return filed;
}
