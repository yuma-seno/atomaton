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
 * ## What it writes
 *
 * `reinvoked=true` when the origin agent was dispatched, so the aggregate job stands
 * down (the judgement re-invokes the parent once the sub-issue is closed), and when the
 * start was refused because work under the issue is running or its state could not be
 * read, since nothing judged it. Otherwise
 * `false`, and the aggregate job runs as before: there was no origin agent to ask, or
 * the dispatch failed, and aggregating is the fallback either way — the same fallback
 * `mergePr` takes when its own `dispatchPostMergeAgent` fails.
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
      if (outcome === "refused-working-children") {
        // Held, not failed (#2073): `reinvoked` stands the aggregate job down, which
        // would otherwise count this issue as done and wake the one above it.
        say(`Sub-issues of #${handoff.parentIssue} are still working, so nobody was started; it is taken up when they finish.`);
        writeStepOutput({ reinvoked: true });
      } else if (outcome === "refused-busy") {
        // `reinvoked` stands the aggregate job down, and it has to here too: nothing
        // judged this issue, so it is not to be reported upward as finished.
        say(`Work under #${handoff.parentIssue} is running, so ${addresseeName(handoff.agent)} was not started; the parent is not aggregated.`);
        writeStepOutput({ reinvoked: true });
      } else if (outcome === "refused-unreadable") {
        say(`The state of #${handoff.parentIssue} could not be read, so ${addresseeName(handoff.agent)} was not started; the parent is not aggregated.`);
        writeStepOutput({ reinvoked: true });
      } else if (outcome === "dispatched") {
        say(`Re-invoked ${addresseeName(handoff.agent)} on #${handoff.parentIssue} to judge the merge.`);
        writeStepOutput({ reinvoked: true });
      } else {
        // The intended hand-off failed. Aggregate as the fallback, the same choice
        // `mergePr` makes when its dispatch returns false -- better than a silent wait.
        say(`Could not re-invoke ${addresseeName(handoff.agent)} on #${handoff.parentIssue}; the parent will be aggregated.`);
        writeStepOutput({ reinvoked: false });
      }
      return;
    }
  }
}

if (import.meta.main) main();
