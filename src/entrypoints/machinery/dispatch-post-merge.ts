#!/usr/bin/env bun
/**
 * dispatch-post-merge.ts — re-invoke the agent that opened a merged pull request,
 * so it judges whether what merged satisfies the issue it delivers.
 *
 * ## Why this exists as a job of its own
 *
 * `merge_pr` (the agent's own merge) already does this: `decidePostMergeHandoff`
 * names the `atomaton:origin-agent` tagged in the pull request body, and
 * `dispatchPostMergeAgent` re-invokes it. But a merge made by a PERSON — the only
 * route under `merge.policy: manual`, and always available — goes through
 * `atomaton-pr-closed.wac.ts` instead, and that workflow only aggregated the parent.
 *
 * So a sub-issue's pull request merged by hand skipped the judgement entirely: the
 * parent was aggregated while the sub-issue was still open, on the belief that a
 * merged pull request means the sub-issue is done. It does not — a merge is evidence
 * a change was accepted, not that a requirement was satisfied, which is the whole
 * reason the judgement exists (see `dispatchPostMergeAgent`'s doc comment).
 *
 * This is the workflow's half of that one decision. It reads the same two tags the
 * tool reads, applies the same `decidePostMergeHandoff`, and dispatches the same
 * `dispatchPostMergeAgent` — so the two routes agree by construction rather than by
 * two readers happening to match.
 *
 * ## The branch
 *
 * A person's merge deletes nothing, so the pull request's branch is deleted here, first:
 * whatever the handoff below turns out to be, and before anybody it starts can try to
 * close the issue.
 *
 * ## What it writes
 *
 * `reinvoked=true` when there was an origin agent to ask, so the aggregate job stands
 * down: either the judgement re-invokes the parent once the sub-issue is closed, or the
 * agent was not started and nothing has judged the issue (#2198). A `failed` or
 * `refused-outstanding` start also fails the step.
 * Otherwise `false`, and the aggregate job runs: there was nobody to ask.
 *
 * ## Where the tags come from (#1149)
 *
 * Not from the event payload's copy of the pull request body. `mergedNodeOn` reads the
 * node that was merged — its thread, then the statement it was opened with — at this
 * call, so the parent it names and the agent it names are what the node says now. The
 * `PR_BODY` this step used to be handed is gone from the workflow with it.
 *
 * Env: PR_NUMBER, OWNER, REPO
 */

import { dispatchPostMergeAgent } from "../../adapters/actions/dispatch-targets.ts";
import { holdOn } from "../../adapters/github/hold-gate.ts";
import { deleteBranchOfMergedPullRequest } from "../../adapters/github/merged-branch.ts";
import { commentOn } from "../../adapters/github/ops/comment.ts";
import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import { mergedNodeOn } from "../../adapters/github/merged-node.ts";
import { readTargetState } from "../../adapters/github/target-state.ts";
import { decidePostMergeHandoff } from "../../domain/work/handoff.ts";
import { defineScript } from "./lib/script-ref.ts";
import { acceptedAddressee, addresseeName } from "../../domain/work/addressee.ts";
import { agentResolver } from "../../adapters/runner/agent-definitions.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

function main(): void {
  const prNumber = (process.env.PR_NUMBER ?? "").trim();
  const repo = `${process.env.OWNER ?? ""}/${process.env.REPO ?? ""}`;

  const say = (message: string): void => console.error(message);

  deleteBranchOfMergedPullRequest(repo, Number(prNumber));

  // The node that was merged, read now: its thread, then the statement it was opened
  // with. Both tags are read out of the prose as they always were -- a body quoting one
  // in a fenced sample is not carrying it (#304) -- so what changed is the source, not
  // the reading. A node nobody could read ends the step: closing an issue on a failed
  // read is a decision nobody made.
  const word = mergedNodeOn(repo, Number(prNumber), (why) => {
    say(`could not read merged pull request #${prNumber}: ${why}`);
    process.exit(1);
  });
  const parentIssue = word.parentIssue;

  // A person reopened and merged a pull request a `!stop` had closed: the merge stands,
  // and nothing is started on it. Said here, and the aggregate job stands down.
  const held = holdOn(repo, Number(prNumber));
  if (held !== undefined) {
    const text = `${LLM_CONTEXT_TAG.write("exclude")}\nAtomaton: the work is stopped (${held}), so nothing was started on this merge.`;
    if (!commentOn(repo, Number(prNumber), text)) process.exitCode = 1;
    writeStepOutput({ reinvoked: true });
    return;
  }
  // The tag is a NAME; the destination is what the roster answers for it. Resolved
  // here, where the tag is read, so the decision below can only ever re-invoke an
  // agent a run could actually start -- and a tag naming a deleted agent falls through
  // to the aggregation the same way an absent one does.
  //
  // `acceptedAddressee`, not `addresseeOf`: this route STARTS a run, so it takes #823's
  // writer answer -- when the roster cannot be read it re-invokes what the tag names,
  // as it did before there was any check at all.
  const originAgent = acceptedAddressee(agentResolver()(word.originAgent ?? ""));
  // Read, not assumed. A pull request body names its parent only when it was opened
  // from an issue run; a root pull request has none, and there is nobody to re-invoke.
  //
  // `readTargetState` with an explicit repo: this job runs in a checkout of the
  // MACHINERY, which may not be the repository the pull request is in. An unread state
  // is treated as NOT closed, so the judgement is preferred over silently aggregating.
  const parentState = parentIssue === undefined ? undefined : readTargetState(parentIssue, repo);
  const parentAlreadyClosed = parentState?.known === true && parentState.state !== "open";

  const handoff = decidePostMergeHandoff({ parentIssue, parentAlreadyClosed, originAgent });

  switch (handoff.kind) {
    case "no-parent":
      say(`PR #${prNumber} has no parent issue; nothing to re-invoke.`);
      writeStepOutput({ reinvoked: false });
      return;
    case "already-closed":
      say(`Parent issue #${handoff.parentIssue} is already closed; nothing to re-invoke.`);
      writeStepOutput({ reinvoked: false });
      return;
    case "close-directly":
      // No origin agent tagged. This is the fallback the aggregate job already is, so
      // it is left to run rather than duplicated here.
      say(`PR #${prNumber} has no origin agent tagged; the parent will be aggregated.`);
      writeStepOutput({ reinvoked: false });
      return;
    case "reinvoke-origin-agent": {
      const outcome = dispatchPostMergeAgent(repo, handoff.parentIssue, addresseeName(handoff.agent), word.notify);
      writeStepOutput({ reinvoked: true });
      if (outcome === "dispatched") {
        say(`Re-invoked ${addresseeName(handoff.agent)} on #${handoff.parentIssue} to judge the merge.`);
      } else {
        say(`${addresseeName(handoff.agent)} was not started on #${handoff.parentIssue} (${outcome}); the parent is not aggregated.`);
        // The red run is the trace left when the thread could not be written either.
        if (outcome === "failed" || outcome === "refused-outstanding") process.exitCode = 1;
      }
      return;
    }
  }
}

if (import.meta.main) main();
