/**
 * merge.ts — `merge_pr`'s own half of a merge: which pull request this run may merge,
 * and the handoff that follows it (`closeParentAndReport`, in `issues.ts`).
 *
 * The merge itself is not here. One module makes every merge in this repository —
 * `adapters/github/merge-execution.ts` — because the gate against an agent merging a
 * change to its own machinery lived in this file and was skipped by the two paths that
 * did not go through it. What is left here is the part that is this tool's alone: the
 * node rule, the recovery dispatch, and which issue hears about it afterwards.
 */

import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { mergedNodeOn } from "../../../../../adapters/github/merged-node.ts";
import { decidePostMergeHandoff } from "../../../../../domain/work/handoff.ts";
import { isIssueRun, isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { dispatchPostMergeAgent } from "../../../../../adapters/actions/dispatch-targets.ts";
import { formatBlockers } from "../../../../../domain/delivery/merge-readiness.ts";
import { executeMerge } from "../../../../../adapters/github/merge-execution.ts";
import { log, REPO, mcpFail } from "./plumbing.ts";
import { closeParentAndReport } from "./issues.ts";
import { isIssueClosed, stackedMergeFields } from "./pr-read.ts";
import { acceptedAddressee, addresseeName } from "../../../../../domain/work/addressee.ts";
import { agentResolver } from "../../../../../adapters/runner/agent-definitions.ts";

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

  // The gate and the merge are `merge-execution.ts`'s: it gathers these signals, asks
  // `decideMergeReadiness` for a verdict, and cannot reach the merge API without one.
  // This call site supplies the actor (an agent), and nothing here builds a merge
  // command — which is what `tests/contract/merge-sites.test.ts` holds.
  const execution = executeMerge({ repo: REPO, number: num, actor: "agent", throwOnFailure: mcpFail });
  const { declared } = execution;
  const readiness = execution.readiness;
  // On every answer, refusal and merge alike: a stacked merge skipped the three
  // checks that ask whether an agent may merge at all, and an answer that says
  // "merged" in one word is the one nobody can audit afterwards.
  const stackedMerge = {
    ...stackedMergeFields(declared),
    // The merge stands, but a branch that could not be deleted keeps its issue open
    // (#1760), and the agent is the one that can see to it.
    ...(execution.branchRemains
      ? {
          branch_remains: execution.branchRemains,
          branch_remains_note: `The pull request merged, but its branch ${execution.branchRemains} could not be deleted and is still on the remote. An issue is not closed while its branch remains.`,
        }
      : {}),
  };
  if (execution.stage === "not-ready") {
    log(`mergePr: refusing PR #${num} — ${readiness.blockers.map((b) => b.kind).join(", ")}`);
    return JSON.stringify({
      merged: false,
      blockers: readiness.blockers,
      ...stackedMerge,
      reason: `Not mergeable:\n${formatBlockers(readiness.blockers)}`,
    });
  }
  // Allowed, and it did not happen anyway — the API refused it. That is not a verdict
  // for an agent to read and act on, so it fails the tool, as it did when the call was
  // made here.
  if (execution.stage === "refused") mcpFail(execution.detail);
  logOp("merge_pr", { number: num });

  // The node that was just merged, read now — its thread, then the statement it was
  // opened with (#1149). This used to re-read the pull request's body alone, and the
  // workflow's half used the event payload's copy of it; one source now, and the newer of
  // the two places a tag can stand. Both are still read out of the prose (#304), so what
  // changed is where they are read from.
  const word = mergedNodeOn(REPO, num, mcpFail);

  const handoff = decidePostMergeHandoff({
    parentIssue: word.parentIssue,
    parentAlreadyClosed: word.parentIssue !== undefined && isIssueClosed(word.parentIssue),
    // Resolved here, where the tag is read: the decision re-invokes a destination, and
    // a tag naming an agent with no definition re-invokes nobody (the close-directly
    // fallback below, the same route an absent tag takes).
    originAgent: acceptedAddressee(agentResolver()(word.originAgent ?? "")),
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
    case "reinvoke-origin-agent": {
      const outcome = dispatchPostMergeAgent(REPO, handoff.parentIssue, addresseeName(handoff.agent), word.notify);
      // Sub-issues are still working there (#2073). Not a failed hand-off: closing the
      // issue instead would close the work under it.
      if (outcome === "refused-working-children") {
        return JSON.stringify({
          merged: true,
          closed_issue: null,
          parent_issue: handoff.parentIssue,
          parent_outcome: "held",
          ...stackedMerge,
          note: `No agent was started on #${handoff.parentIssue}, because sub-issues there are still working. It is not closed; it is taken up when they finish.`,
        });
      }
      if (outcome === "dispatched") {
        return JSON.stringify({
          merged: true,
          closed_issue: null,
          parent_issue: handoff.parentIssue,
          parent_outcome: "reinvoked",
          reinvoked_agent: addresseeName(handoff.agent),
          ...stackedMerge,
        });
      }
      // Nothing judged the merge, so closing here would complete an issue nobody looked at.
      if (outcome === "refused-busy") {
        return JSON.stringify({
          merged: true,
          closed_issue: null,
          parent_issue: handoff.parentIssue,
          parent_outcome: "busy",
          ...stackedMerge,
          note: `#${handoff.parentIssue} was left open and ${addresseeName(handoff.agent)} was not started on it: work under it is running, or could not be read. The reason is on its thread.`,
        });
      }
      if (outcome === "refused-unreadable") {
        log(`mergePr: the state of #${handoff.parentIssue} could not be read, so it was left open`);
        return JSON.stringify({
          merged: true,
          closed_issue: null,
          parent_issue: handoff.parentIssue,
          parent_outcome: "unreadable",
          ...stackedMerge,
          note: `#${handoff.parentIssue} was left open and ${addresseeName(handoff.agent)} was not started on it: its state could not be read. How to start it is on its thread, unless that write failed too.`,
        });
      }
      // The preferred handoff (re-invoking the origin agent) failed to
      // dispatch -- fall back to closing the parent directly ourselves,
      // same as the "close-directly" case below.
      return await closeParentAndReport(handoff.parentIssue, stackedMerge);
    }
    case "close-directly":
      return await closeParentAndReport(handoff.parentIssue, stackedMerge);
  }
}
