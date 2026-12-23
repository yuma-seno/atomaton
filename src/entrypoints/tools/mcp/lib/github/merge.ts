/**
 * merge.ts — `merge_pr`'s own half of a merge: which pull request this run may merge,
 * and the answer it gives.
 *
 * The merge itself is not here. One module makes every merge in this repository —
 * `adapters/github/merge-execution.ts` — because the gate against an agent merging a
 * change to its own machinery lived in this file and was skipped by the two paths that
 * did not go through it. What follows a merge for the tree is `adapters/post-merge.ts`,
 * which a workflow can call too. What is left here is the node rule.
 */

import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { isIssueRun, isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { formatBlockers } from "../../../../../domain/delivery/merge-readiness.ts";
import { executeMerge } from "../../../../../adapters/github/merge-execution.ts";
import { handOffAfterMerge } from "../../../../../adapters/post-merge.ts";
import { endingIdentity } from "../../../lib/turn-identity.ts";
import { log, REPO, mcpFail } from "./plumbing.ts";
import { stackedMergeFields } from "./pr-read.ts";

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

  const handoff = await handOffAfterMerge({ repo: REPO, number: num, ending: endingIdentity() });
  return JSON.stringify({ merged: true, ...handoff, ...stackedMerge });
}
