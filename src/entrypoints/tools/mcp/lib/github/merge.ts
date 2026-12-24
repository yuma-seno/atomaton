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

import { logDispatch, logOp } from "../../../../../adapters/runner/ops-log.ts";
import { dispatchMergeQueue } from "../../../../../adapters/actions/dispatch-targets.ts";
import { postTurnCommentDetailed, recordEndingComment } from "../../../../../adapters/github/ending-comment.ts";
import { queueRecordBody, readMergeQueue } from "../../../../../adapters/github/merge-queue-thread.ts";
import type { PullRequestRefs } from "../../../../../adapters/github/merge-signals.ts";
import { turnCommentBody } from "../../../../../adapters/github/turn-comment.ts";
import { mergeRoute } from "../../../../../domain/delivery/merge-queue.ts";
import { isIssueRun, isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { formatBlockers } from "../../../../../domain/delivery/merge-readiness.ts";
import { executeMerge } from "../../../../../adapters/github/merge-execution.ts";
import { handOffAfterMerge } from "../../../../../adapters/post-merge.ts";
import { resumeWaiters } from "../../../../machinery/resume-waiting-issue.ts";
import { endingIdentity, runAgent } from "../../../lib/turn-identity.ts";
import { log, REPO, mcpFail } from "./plumbing.ts";
import { stackedMergeFields } from "./pr-read.ts";

export async function mergePr(args: { report?: string } = {}): Promise<string | { text: string; meta: { session_ends: true } }> {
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
  const execution = executeMerge({
    repo: REPO,
    number: num,
    actor: "agent",
    throwOnFailure: mcpFail,
    hold: ({ blockers, refs, validationInFlight }) => {
      // The queue is read only where it can change the answer.
      const alone = mergeRoute({ blockers, validationInFlight, queue: [] });
      if (alone !== "merge") return alone === "enqueue";
      return mergeRoute({ blockers, validationInFlight, queue: readMergeQueue(REPO, refs.baseRefName, num) }) === "enqueue";
    },
  });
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
  if (execution.stage === "held") return enqueue(num, execution.refs, args.report ?? "");
  if (execution.stage === "not-ready") {
    // Not the verdict's own list: `behind` hides a red check, and the caller has to hear
    // of it to return the pull request rather than call again.
    const blockers = execution.queueBlockers ?? readiness.blockers;
    log(`mergePr: refusing PR #${num} — ${blockers.map((b) => b.kind).join(", ")}`);
    return JSON.stringify({
      merged: false,
      blockers,
      ...stackedMerge,
      reason: `Not mergeable:\n${formatBlockers([...blockers])}`,
    });
  }
  // Allowed, and it did not happen anyway — the API refused it. That is not a verdict
  // for an agent to read and act on, so it fails the tool, as it did when the call was
  // made here.
  if (execution.stage === "refused") mcpFail(execution.detail);
  logOp("merge_pr", { number: num });

  const handoff = await handOffAfterMerge({
    repo: REPO,
    number: num,
    ending: endingIdentity(),
    onClosed: (issue) => resumeWaiters(REPO, issue),
  });
  return JSON.stringify({ merged: true, ...handoff, ...stackedMerge });
}

/**
 * Queue the pull request and end the session: the mark on this comment is the record that
 * `merge_pr` was called on this head, and the comment is the run's report.
 */
function enqueue(num: number, refs: PullRequestRefs, report: string): { text: string; meta: { session_ends: true } } {
  const base = refs.baseRefName;
  const note =
    `Atomaton: PR #${num} is queued to merge into \`${base}\`. The queue merges the base in and waits for CI ` +
    "as needed, then merges; a conflict or a failing check brings it back.";
  const posted = postTurnCommentDetailed({
    number: String(num),
    repo: REPO,
    body: queueRecordBody(
      { kind: "entered", head: refs.headRefOid, base, approvedAt: Math.floor(Date.now() / 1000) },
      turnCommentBody({
        ended: "waiting",
        audience: "model",
        agent: runAgent(),
        body: report.trim() === "" ? note : `${report.trim()}\n\n${note}`,
        ...endingIdentity(),
      }),
    ),
  });
  if (!posted.ok) mcpFail(`PR #${num} was not queued: the record could not be posted (${posted.error}).`);
  recordEndingComment(posted.commentId, String(num));
  // What holds the node's in-progress label past this run (see `create_pr`).
  logDispatch("pr", "", { number: num, elsewhere: true });
  logOp("merge_pr", { number: num, queued: true });
  // A start that fails is picked up by the patrol, so the record alone is enough to end on.
  if (!dispatchMergeQueue(REPO, base)) log(`merge_pr: the queue of ${base} could not be started`);
  return { text: JSON.stringify({ merged: false, queued: true, base }), meta: { session_ends: true } };
}
