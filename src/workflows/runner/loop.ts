/**
 * What happens after the agent stops: whether the work continues, the label that
 * says so, and the step that dispatches whoever is next.
 */

import { TypedOutputsStep } from "../actions/base.ts";
import { EXPORTED_MACHINERY, scriptCommandWithArgs } from "../actions/script-call.ts";
import { ref as manageTurnLabelsRef } from "../../entrypoints/machinery/manage-turn-labels.ts";
import { ref as manageDispatchLoopRef } from "../../entrypoints/machinery/manage-dispatch-loop.ts";
import { ref as decideTurnEndingRef } from "../../entrypoints/machinery/decide-turn-ending.ts";
import { ref as dispatchAgentRef } from "../../entrypoints/machinery/dispatch-agent.ts";
import { ref as dispatchPrValidationRef } from "../../entrypoints/machinery/dispatch-pr-validation.ts";
import { ref as expireChecksWaitRef } from "../../entrypoints/machinery/expire-checks-wait.ts";
import { ref as reportConfigFindingsRef } from "../../entrypoints/machinery/report-config-findings.ts";
import { ref as postLoopLimitNoticeRef } from "../../entrypoints/machinery/post-loop-limit-notice.ts";
import { RUN_DIR, RUN_DIR_EXPR } from "./paths.ts";
import { notifyStep } from "./preflight.ts";
import { resolvePrBranchStep } from "./branch.ts";
import { UNTRUSTED_USER } from "../../domain/machinery/machinery-layout.ts";
import { claimTurnStep } from "./prepare.ts";
import { finishStep, postResultCommentStep, reportCancelledStep } from "./report.ts";

export const dirtyStep = new TypedOutputsStep(
  {
    name: "Check for uncommitted changes",
    id: "dirty",
    if: `${finishStep.rawOutcome} == 'success'`,
    shell: "bash",
    // The tree's `.git` was writable by the agent's shell, and `status` runs what it names.
    run: `if [ -n "$(sudo -n -u "${UNTRUSTED_USER}" -- env -i PATH="$PATH" HOME="$HOME" git status --porcelain)" ]; then
  echo "has_changes=true" >> "$GITHUB_OUTPUT"
fi
`,
  },
  ["has_changes"] as const,
);

/**
 * A defect atoma found in the tools file, opened as an issue with an agent on it.
 *
 * `atoma` checks the tools file before it starts any server and writes one
 * machine-readable line per defect to the run log, then carries on -- stopping
 * would not close a guard that has stopped guarding, it would only remove the
 * agent's ability to repair the configuration. So the line has to be read
 * afterwards, and this is where.
 *
 * `always()`, because the finding is written before the agent runs and a run that
 * failed later still reported it. The step is idempotent: an OPEN issue carrying
 * the finding's own hash is left alone, so a defect that persists across runs is
 * one issue rather than one per run.
 *
 * The agent comes from `agents.on_config_finding`, which is required -- a workflow
 * reacting to a condition has no thread to read a name from, so there is nothing to
 * fall back to. `configProblems` reports a missing key on the pull request that
 * would ship it, and the script reads the name itself so an empty one stops it before
 * an issue is opened with nobody on it.
 */
export const configFindingsStep = new TypedOutputsStep({
  name: "Report configuration findings atoma made",
  if: "always()",
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    REPO: "${{ github.repository }}",
  },
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, reportConfigFindingsRef, {
    repo: "\${REPO}",
    "logs-file": `${RUN_DIR}/atomaton_logs.txt`,
  })}\n`,
});

export const loopControlStep = new TypedOutputsStep(
  {
    name: "Manage auto-dispatch loop control",
    id: "loop-control",
    if: `${finishStep.rawOutcome} == 'success'`,
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}" },
    // The target number and nothing else. The count is read from that object's
    // comments rather than carried in the session, so `new_event_count` and the
    // directive are not inputs -- see `domain/work/progress.ts` for why a stored
    // counter could never reach 1.
    //
    // This must stay AFTER `postResultCommentStep`: the count includes this run's
    // own result comment, so counting before it is posted is counting one short.
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, manageDispatchLoopRef, {
      number: "${{ inputs.number }}",
    })}\n`,
  },
  ["loop_limit_reached", "stop_reason"] as const,
);

// How this turn ended is a domain decision -- see `domain/work/turn.ts` for the
// ten endings and what each one means -- and not something to express as
// hand-built GitHub Actions `if:` expressions. This step reads the NODE once, through
// the canonical standing (`domain/work/turn-standing.ts`), and publishes one output
// per question the steps below ask.
//
// It takes no step output about the node any more (#1122). A run on its way, work open
// under the node, the head's checks and who the turn handed to used to arrive as four
// published values read by steps of their own; the script now reads the thread itself,
// in the process that decides, and reads the hand-off off the result comment it wrote.
// What is still passed in is the run's own account of itself: its outcome, the core's
// ending word, whether it reported, and the chain's count -- each a fact the thread
// cannot carry.
//
// It was two decisions taken two ways. This step asked the domain;
// `DISPATCH_NEXT_GUARD`, thirty lines down, computed "does the chain continue" from four
// of the same six signals as a four-term expression, in the syntax
// `docs/concepts/how-it-works.md` forbids, beside the
// paragraph forbidding it.
//
// `always()`, because the dispatch, the arm and the limit's notice all hang off it, and
// each has to be decided even when "Run agent" failed or was skipped entirely. The label
// move is not among them any more: `removeLabelStep` reconciles from the thread itself
// (#1122 group 3) and stands down on its own when the turn is not this run's to move.
export const turnEndingStep = new TypedOutputsStep(
  {
    name: "Decide how this turn ended",
    id: "turn-ending",
    if: "always()",
    shell: "bash",
    env: {
      // The read is GitHub's, and made in this process (#1122): the thread, the node's
      // closure, the run listing behind the dispatch question, the head's checks on a
      // pull request, and the issue tree under anything else.
      GH_TOKEN: "${{ github.token }}",
      REPO: "${{ github.repository }}",
      NUMBER: "${{ inputs.number }}",
      TYPE: "${{ inputs.type }}",
      RUN_ID: "${{ github.run_id }}",
    },
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, decideTurnEndingRef, {
      outcome: finishStep.outcome,
      number: "\${NUMBER}",
      type: "\${TYPE}",
      // This run's own id: the ending it wrote on the thread is the one carrying it, and
      // the `atomaton:next` tag on that comment is who runs next (#1122).
      "run-id": "\${RUN_ID}",
      "ended-because": finishStep.outputs.ended_because,
      // The chain's own count, from the one step that owns it: it is a thread tally,
      // and the notice it may post is built from the same answer.
      "loop-limit-reached": loopControlStep.outputs.loop_limit_reached,
      reported: finishStep.outputs.reported,
    })}\n`,
  },
  ["ended", "dispatch_to", "chain_over_to", "arm_checks", "held_by_open_work"] as const,
);

export const removeLabelStep = new TypedOutputsStep({
  name: "Move the turn labels: the labels the thread now says",
  // `always()`, and nothing of this run's in the condition: the labels are a projection
  // of the node's thread (#1122 group 3), and what this run's steps published about
  // themselves is not that. It used to fire on two step outputs — the guard and the
  // claim — which is how `palm` #4 and `atoma` #25 ended with the turn a person's and
  // `atomaton/in-progress` still on the node: the bookkeeping did not both arrive, so no
  // label ever moved. The script reads the standing at the call and stands down itself
  // when the turn is not this run's to move.
  if: "always()",
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    NUMBER: "${{ inputs.number }}",
  },
  // What the thread says, not what this run decided: an ending that answered the ask
  // leaves the turn with a person, a parked or handed-off turn keeps the guard (a run is
  // working or on its way), and a closed node gets neither (#352).
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, manageTurnLabelsRef, {
    act: "reconciling",
    number: "\${NUMBER}",
  })}
`,
});

// A closed node carries neither turn label (#352) — and this is the one strip the
// runner can make that the release step above cannot reach: the endings that keep
// the guard (`handed-off`, `parked`) skip that step by design, so a run that closed
// its own node inside one of them — `merge_pr` merging the pull request it is
// reviewing, `request_close_issue` closing the issue it is concluding — would
// otherwise leave `in-progress` on work that is over (#348 wore it for exactly that
// reason). `always()` and unconditional on the ending, because "is the node closed"
// is the script's question to read, not this step's to guess: it strips only a node
// the read says is closed, and on a node the read says is open — the ordinary
// hand-back whose release above just applied `waiting-for-person`, the park whose
// skipped release left `in-progress` holding — it writes nothing.
export const stripClosedLabelsStep = new TypedOutputsStep({
  name: "Take the turn labels off the node if it closed (#352)",
  if: "always()",
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    NUMBER: "${{ inputs.number }}",
  },
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, manageTurnLabelsRef, { act: "closing", number: "\${NUMBER}" })
}`,
});

/**
 * Hand this run's work to the agent its directive named.
 *
 * Through `scripts/dispatch-agent.ts`, and so through `adapters/actions/dispatch.ts`, rather than
 * the `gh workflow run atomaton-runner.yml` this step used to write itself. That copy
 * refused no closed target, wrote no ops-log entry and sent no `reload_count` -- the
 * three things `dispatchRunner` exists to make unforgettable, missing from the
 * busiest hand-off in the system. It also carried its own copy of
 * `AGENT_NAME_PATTERN`, spliced into bash; the script validates the name instead.
 *
 * `GH_TOKEN` still carries the CALLER's token (an `issue_comment` event's, say), so
 * the dispatched run keeps the permissions the trigger had. That was the reason this
 * step used `gh` rather than a `workflow_call`, and it is unchanged: the script shells
 * out to the same `gh` with the same environment.
 *
 * `ATOMATON_OPS_LOG` is set so the dispatch entry lands in this run's own log rather
 * than in `/tmp`, where `adapters/runner/ops-log.ts` puts it when nobody says otherwise.
 */
export const dispatchNextAgentStep = new TypedOutputsStep({
  name: "Dispatch next agent",
  // `!cancelled()`, so a label move refused above (a rate limit, #2125) still fails the job
  // without stopping the hand-off; a cancelled run starts nobody. The loop control has to
  // have succeeded: without its count the ending was decided with no chain limit, and this
  // step would dispatch past it.
  if: `!cancelled() && ${loopControlStep.rawOutcome} == 'success' && ${turnEndingStep.rawOutputs.dispatch_to} != ''`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    ATOMATON_OPS_LOG: `${RUN_DIR_EXPR}/atomaton_ops.log`,
    // The agent the ENDING names, not the raw directive. The two agreed, because
    // the condition above re-derived the ending from the same directive -- which is
    // the arrangement this replaces. One decision, one source.
    DIRECTIVE: turnEndingStep.outputs.dispatch_to,
    NUMBER: "${{ inputs.number }}",
    TYPE: "${{ inputs.type }}",
    NOTIFY: notifyStep.outputs.notify,
  },
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, dispatchAgentRef, {
    agent: "\${DIRECTIVE}",
    number: "\${NUMBER}",
    // A sub-issue the machinery already closed continues on its parent, since a hand-off
    // aimed at a closed node is refused (#1551); an open node keeps its own hand-off.
    "to-parent": "true",
    type: "\${TYPE}",
    notify: "\${NOTIFY}",
    context: "the agent on \${TYPE} #\${NUMBER} handed off to \${DIRECTIVE}",
    // The hand-off directive IS the ask the next run claims (#285): this run's own
    // result comment carries it, and its id is what the claim names and the ending
    // answers back. The marker the dispatch also posts stays the ordering check's
    // instrument; the claim names the directive.
    ask: postResultCommentStep.outputs.comment_id,
    // The same comment, as the request this dispatch's MARKER went out for (#1299).
    // The successor's run claims the marker and its ending answers the marker, so
    // without this record the hand-off comment kept no trace of having been served and
    // read as a standing request — a second run for work already done.
    fulfils: postResultCommentStep.outputs.comment_id,
    // This run's id, so a REFUSED hand-off can record the settlement honestly (#194):
    // a closed target or an unconfirmable marker writes
    // `ended=refused answers=<this ask> run=<this run>`, and a call GitHub refuses
    // settles a handover that never completed (`atomaton:handover=wrapped-up`); either
    // way the label is released, instead of leaving the thread's newest word at "a
    // hand-off" with no run coming. See #938.
    "run-id": "${{ github.run_id }}",
  })}
`,
});

/**
 * Arm the wait for the checks a turn ended needing (#937).
 *
 * A reviewer told by `check_merge_readiness` that a required check has not landed
 * reports that and ends, and its turn ends `awaiting-checks`: the merge decision is
 * outstanding and the ball is the machinery's. The same ending follows a readiness read
 * that FAILED (#947): nobody knows whether a check is missing, so there is no verdict
 * to act on, and the validation armed here is what reads the answer again. This is the
 * machinery holding it —
 * one Validate PR for this pull request, whose run is where the waiting happens: it
 * dispatches CI, waits for it, writes the verdict the ruleset reads, and dispatches
 * whoever the verdict calls for — which after #1402 is a COMMENT's request, never the
 * pull request's own body line, because that line is spent by the first dispatch that
 * served it. So a green verdict here ends the wait and records the verdict, and where the
 * thread carries no call it dispatches nobody and the pull request is a person's, with the
 * park written off (#1347). Red and no-conclusion are the paths they already are.
 *
 * One arm per ending, and `arm_checks` is that rule: a step runs once per run, so the
 * arming is a property of the shape rather than of a flag. It is deliberately NOT
 * suppressed by a dispatch that already happened. `create_pr` and `commit_and_push`
 * start a validation that names no ask of its own — the verdict's dispatch takes its request from
 * the pull request's thread instead (#1230), whichever call that thread still carries.
 * Two runs in `atomaton-validate-<number>` cancel each other on that group, so arming
 * over the earlier one costs a cancelled start and is the only way the wait ends with a
 * dispatch that can actually deliver.
 *
 * The ask is this run's result comment (`postResultCommentStep`), the same identity a
 * hand-off uses: the comment the reviewer's own report landed on, and what the run
 * this validation eventually dispatches claims (`#285`). It is a machinery comment, so
 * the person-command take-down (#822) does not apply — nothing of a person's comes
 * down while the node is held.
 */
export const armChecksWaitStep = new TypedOutputsStep({
  name: "Arm the wait for the required checks",
  id: "arm-checks-wait",
  // Not when the ending was stood down (#1318): there is no result comment for the
  // dispatch to answer, so arming would fail on the empty ask and its expiry would hand
  // the node back over a turn another flow owns — the state that put a "nothing is
  // running" notice on a pull request whose validation was running (#1316).
  // Nor on an issue (#1701): the validation this arms is a pull request's, and an issue
  // number has none, so the park would wait for a run that cannot come.
  // The loop control, for the reason the dispatch above gives: the validation this arms
  // goes on to start an agent, past a chain limit nobody counted.
  if: `!cancelled() && ${loopControlStep.rawOutcome} == 'success' && ${turnEndingStep.rawOutputs.arm_checks} == 'true' && ${postResultCommentStep.rawOutputs.stood_down} != 'true' && inputs.type == 'pr'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    ATOMATON_OPS_LOG: `${RUN_DIR_EXPR}/atomaton_ops.log`,
    REPO: "${{ github.repository }}",
    NUMBER: "${{ inputs.number }}",
    // The head branch this run already resolved for the pull request it is on. Passing
    // it keeps the dispatch off `dispatch-pr-validation.ts`'s other entrance — the one
    // for a person's command, which resolves the branch itself and, when it cannot,
    // posts a notice addressed to whoever asked. Nobody asked here.
    BRANCH: resolvePrBranchStep.outputs.branch,
    ASK: postResultCommentStep.outputs.comment_id,
  },
  // The ask is the guard, not an assumption (#933 review): the result comment's POST
  // can fail, and an arm without an ask dispatches a validation whose green verdict
  // starts nobody — the answers-request check refuses an ask-less dispatch silently
  // (`dispatch.ts`), `next_agent` is still set so the no-conclusion expiry does not
  // fire, and the node sits held with nothing running. Failing HERE is what hands the
  // node back: the expiry below fires on `outcome == 'failure'`, and a step skipped
  // by an `if` on the same fact never reaches an outcome at all.
  run: `if [ -z "$ASK" ]; then
  echo "::error::the result comment was not posted, so the wait has no ask to carry: handing the node back"
  exit 1
fi
${scriptCommandWithArgs(EXPORTED_MACHINERY, dispatchPrValidationRef, {
  repo: "\${REPO}",
  number: "\${NUMBER}",
  branch: "\${BRANCH}",
  ask: "\${ASK}",
})}
`,
});

/**
 * Hand the node back when the wait could not be armed (#937).
 *
 * `dispatch-pr-validation.ts` exits non-zero when its dispatch failed, and the ending
 * has already written `waiting` and held the guard: no validation is coming, so nothing
 * will ever conclude the wait. Left alone the node wears `atomaton/in-progress` for a
 * run that does not exist, which is the shape this ending was added to remove rather
 * than to create.
 *
 * `expire-checks-wait.ts` is where that hand-back lives, because the validation's own
 * `no-conclusion` path needs the same one (see `atomaton-validate-pr.wac.ts`): the
 * notice naming a person, and the two labels moved together. The ask is this run's own
 * result comment — the comment carrying the `waiting` ending — and it is what the
 * expiry re-reads the thread against before it says the turn is a person's (#961): a
 * wait that went stale behind a newer dispatch or claim stands down instead.
 *
 * A run whose ending was stood down never reaches this step (#1318): the arm above is
 * skipped on `stood_down`, because a withheld comment leaves no ask to dispatch with and
 * the flow that owns the turn is the one that speaks for the node. Firing the expiry
 * there is how a pull request whose validation WAS running was told "the validation that
 * would have waited on them could not be started" (#1316).
 */
export const expireChecksWaitStep = new TypedOutputsStep({
  name: "Hand the node back: the wait for the required checks could not be armed",
  if: `always() && steps.arm-checks-wait.outcome == 'failure'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    REPO: "${{ github.repository }}",
    NUMBER: "${{ inputs.number }}",
    ASK: postResultCommentStep.outputs.comment_id,
  },
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, expireChecksWaitRef, {
    repo: "\${REPO}",
    number: "\${NUMBER}",
    why: "not-armed",
    ask: "\${ASK}",
  })}\n`,
});

export const loopLimitCommentStep = new TypedOutputsStep({
  name: "Comment on loop limit reached",
  // The hand-off the limit refused, and nothing else: this notice exists to withdraw a
  // promise, so it fires on the runs that made one. `chain_over_to` is
  // `refusedByChainLimit`'s answer — non-empty only when the ending was `chain-over`
  // AND it named a next agent.
  if: `!cancelled() && ${turnEndingStep.rawOutputs.chain_over_to} != ''`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    NUMBER: "${{ inputs.number }}",
    // Who WOULD have run. The ending carries it for exactly this sentence.
    DIRECTIVE: turnEndingStep.outputs.chain_over_to,
    NOTIFY: notifyStep.outputs.notify,
    RUN_URL: "${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}",
    // The whole sentence, from the step that decided, rather than assembled here.
    // This step knows the refusal and who would have run; why the chain stopped is
    // the count's answer, and a second telling of it here is how the message once
    // came to name a number that was not the limit in force.
    REASON: loopControlStep.outputs.stop_reason,
    // The refusal's identity (#194): the hand-off the limit refused is the ask the
    // successor would have claimed -- this run's own result comment -- and this run
    // is the one withdrawing the promise.
    ASK_COMMENT: postResultCommentStep.outputs.comment_id,
    RUN_ID: "${{ github.run_id }}",
    // Whether work is open under this node (#1118). The limit is decided above the
    // park, so a chain-over with a child running is both: the hand-off is refused AND
    // the node is not a person's to restart. The notice still withdraws the promise
    // (`ended=refused`), and withholds the invitation while this is true.
    HELD: turnEndingStep.outputs.held_by_open_work,
  },
  // The body and the post are `post-loop-limit-notice.ts` now: the tags come from
  // `adapters/github/tags.ts` rather than from `printf`s, and the comment is read back
  // before this step claims it wrote an ending. Inline bash could do neither — and its
  // failure was judged by `gh`'s exit status alone, which is the shape every writer of
  // an ending here stopped using.
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, postLoopLimitNoticeRef, {
    number: "\${NUMBER}",
    directive: "\${DIRECTIVE}",
    reason: "\${REASON}",
    notify: "\${NOTIFY}",
    held: "\${HELD}",
    "ask-comment": "\${ASK_COMMENT}",
    "run-id": "\${RUN_ID}",
    "run-url": "\${RUN_URL}",
  })}\n`,
});
