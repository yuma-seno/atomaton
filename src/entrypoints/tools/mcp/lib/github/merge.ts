/**
 * merge.ts — the merge itself: the gate, the merge commit, the branch it leaves behind,
 * and the handoff that follows (`closeParentAndReport`, in `issues.ts`).
 */

import { gh } from "../../../../../adapters/github/gh.ts";
import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { report } from "../../../../../adapters/mcp/mcp-report.ts";
import { ORIGIN_AGENT_TAG, PARENT_ISSUE_TAG } from "../../../../../adapters/github/tags.ts";
import { decidePostMergeHandoff } from "../../../../../domain/work/handoff.ts";
import { readPullRequestOrThrow } from "../../../../../adapters/github/pull-request.ts";
import { isIssueRun, isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { dispatchCd, dispatchPostMergeAgent, dispatchPrValidation } from "../../../../../adapters/actions/dispatch-targets.ts";
import { decideMergeReadiness, formatBlockers } from "../../../../../domain/delivery/merge-readiness.ts";
import { gatherMergeSignals } from "../../../../../adapters/github/merge-signals.ts";
import { log, REPO, mcpFail } from "./plumbing.ts";
import { closeParentAndReport } from "./issues.ts";
import { isIssueClosed, stackedMergeFields } from "./pr-read.ts";
import { acceptedAddressee, addresseeName } from "../../../../../domain/work/addressee.ts";
import { agentResolver } from "../../../../../adapters/runner/agent-definitions.ts";

/**
 * Deletes the branch a merged pull request came from.
 *
 * A branch now appears only when a run commits, but an implemented issue still
 * leaves one behind for good, and they accumulate one per issue. Every CHANGE the
 * branch introduced is in the base by the time this runs -- not in the form of the
 * branch's own commits, because the merge commits them under `--merge` and the merge
 * commit's tree is what the base holds, but nothing the branch carried is left out
 * of it.
 *
 * Deleting it is also what lets the next piece of work on the same issue take
 * the plain `atomaton/issue-N` name again: with the merged branch gone, nothing is
 * left to count up from, and the new branch is cut from the base rather than
 * from released history — the same outcome the suffix exists to produce.
 *
 * Never fails the merge. The merge is the outcome the agent was asked for, and a
 * branch that outlives it is untidy, not broken.
 */
function deleteMergedBranch(branch: string): void {
  if (!branch) return;
  const { code, stderr, stdout } = gh("api", "-X", "DELETE", `repos/${REPO}/git/refs/heads/${branch}`);
  if (code) {
    // The merge is done and this does not undo it, but a token that cannot delete
    // a ref is an environment fault -- and this repository accumulated 72 stray
    // branches once already.
    report("warning", `merged, but could not delete the branch ${branch}: ${stderr || stdout}`);
    return;
  }
  log(`mergePr: deleted merged branch ${branch}`);
}

export async function mergePr(): Promise<string> {
  // The pull request this run sits on, and nothing else. There is no number
  // argument to name a different one: a merge is irreversible, and the node the
  // run is on is the one thing this run was started for. On an issue run there is
  // no pull request to name — the pull request that delivers this work is merged
  // by the run sitting on it, its reviewer once the checks pass, or the engineer
  // the review sends back.
  if (!isPrRun()) {
    mcpFail(
      "`merge_pr` merges the pull request this run is on and takes no number: the run's own node is the only " +
        "pull request it will merge. This run is on " +
        (isIssueRun() ? `issue #${nodeNumber()}` : "neither an issue nor a pull request") +
        ". A pull request is merged by the run sitting on it — its reviewer once the checks pass, or the engineer the review sends back.",
    );
  }
  const num = nodeNumber();
  if (num === undefined) {
    mcpFail("merge_pr could not read this run's own pull request number (the environment's NUMBER is unset or not a positive integer).");
  }

  // The gate, applied on the path every agent merge takes. The verdict itself is
  // the repository's own branch protection, re-read here rather than restated —
  // see domain/delivery/merge-readiness.ts. It is applied at this call site because an
  // agent merge is made with GITHUB_TOKEN, which the ruleset must exempt in order
  // to let the deployment job publish, so protection alone would not stop it.
  const { signals, refs } = gatherMergeSignals(REPO, num, mcpFail);
  const { headRefName, baseRefName } = refs;
  const readiness = decideMergeReadiness(signals);
  // On every answer, refusal and merge alike: a stacked merge skipped the three
  // checks that ask whether an agent may merge at all, and an answer that says
  // "merged" in one word is the one nobody can audit afterwards.
  const stackedMerge = stackedMergeFields(signals, refs);
  if (!readiness.ready) {
    log(`mergePr: refusing PR #${num} — ${readiness.blockers.map((b) => b.kind).join(", ")}`);
    // Validation, not the check workflow directly: only the mirror it writes satisfies a
    // required context. See `dispatchPrValidation`. Two reasons ask for one, and a single
    // run answers both: a required context nothing has written yet (`needsCiDispatch`),
    // and a mirror holding an older verdict than CI's own run of that name — the state
    // #807's merge was refused in, where the verdict exists and only the check run the
    // ruleset reads is behind it.
    const dispatched =
      (readiness.needsCiDispatch || readiness.needsValidationDispatch) && headRefName
        ? dispatchPrValidation(REPO, num, headRefName, { askedByPerson: false })
        : false;
    return JSON.stringify({
      merged: false,
      blockers: readiness.blockers,
      ...stackedMerge,
      // Which recovery this was, if any: the two are one dispatch but not one reason.
      ci_dispatched: dispatched && readiness.needsCiDispatch,
      validation_dispatched: dispatched && readiness.needsValidationDispatch,
      reason: `Not mergeable:\n${formatBlockers(readiness.blockers)}`,
    });
  }

  // A merge commit, so the commit that is released is the commit that was
  // reviewed. Squashing and rebasing both write a NEW commit: the branch's own
  // SHAs never become reachable from the base, which is why a tag on one of them
  // would not deploy (docs/pipeline/how-it-works.md) and why the approval recorded
  // on the pull request is attached to a commit that is not in the tree that ships.
  // The repository is configured to permit only this method -- the ruleset pins it
  // (`allowed_merge_methods`) and the squash and rebase switches are off -- so this
  // flag and that configuration say the same thing and either one alone would be
  // enough. It is passed explicitly because this is the only merge site; a person
  // merging from the web UI is constrained by the ruleset instead.
  const { code, stdout, stderr } = gh("pr", "merge", String(num), "--repo", REPO, "--merge");
  log(`mergePr: gh pr merge rc=${code}, out=${JSON.stringify(stdout)}, err=${JSON.stringify(stderr)}`);
  if (code) mcpFail(`gh pr merge failed (rc=${code}): ${stderr || stdout}`);
  logOp("merge_pr", { number: num });
  deleteMergedBranch(headRefName);

  // Nothing else will: this merge produced no `push` event, because GitHub starts
  // no workflow run for events GITHUB_TOKEN triggers.
  dispatchCd(baseRefName);

  const d = readPullRequestOrThrow<{ body?: string }>(REPO, num, "body");
  const body = d.body ?? "";
  // Prose only: a body quoting either tag in a fenced sample is not carrying it (#304).
  const parentIssue = PARENT_ISSUE_TAG.readProse(body);

  const handoff = decidePostMergeHandoff({
    parentIssue,
    parentAlreadyClosed: parentIssue !== undefined && isIssueClosed(parentIssue),
    // Resolved here, where the tag is read: the decision re-invokes a destination, and
    // a tag naming an agent with no definition re-invokes nobody (the close-directly
    // fallback below, the same route an absent tag takes).
    originAgent: acceptedAddressee(agentResolver()(ORIGIN_AGENT_TAG.readProse(body) ?? "")),
  });

  switch (handoff.kind) {
    case "no-parent":
      // Four different things used to serialise to the identical
      // `{merged: true, closed_issue: null}`: no parent, the parent was already
      // closed, the close failed, and the re-invocation was dispatched instead.
      // Only one of those leaves an issue open that should not be, and it was
      // the one the agent could not see -- the failure went to this server's
      // stderr. `parent_outcome` names which happened.
      return JSON.stringify({ merged: true, closed_issue: null, parent_outcome: "no-parent", ...stackedMerge });
    case "already-closed":
      log(`mergePr: parent issue #${handoff.parentIssue} already closed -- skipping post-merge re-invocation`);
      return JSON.stringify({
        merged: true,
        closed_issue: null,
        parent_issue: handoff.parentIssue,
        parent_outcome: "already-closed",
        ...stackedMerge,
        note: "GitHub closed the parent itself, from a \"Closes #N\" line. Nothing further was needed.",
      });
    case "reinvoke-origin-agent":
      if (dispatchPostMergeAgent(REPO, handoff.parentIssue, addresseeName(handoff.agent))) {
        return JSON.stringify({
          merged: true,
          closed_issue: null,
          parent_issue: handoff.parentIssue,
          parent_outcome: "reinvoked",
          reinvoked_agent: addresseeName(handoff.agent),
          ...stackedMerge,
        });
      }
      // The preferred handoff (re-invoking the origin agent) failed to
      // dispatch -- fall back to closing the parent directly ourselves,
      // same as the "close-directly" case below.
      return await closeParentAndReport(handoff.parentIssue, stackedMerge);
    case "close-directly":
      return await closeParentAndReport(handoff.parentIssue, stackedMerge);
  }
}
