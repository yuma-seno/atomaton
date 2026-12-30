import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import type { IssueCommentCreatedEvent } from "@octokit/webhooks-types";
import { Condition, countGhCallLine, JobCondition, SCRIPT_JOB_TIMEOUT_MINUTES, startJob, TypedOutputsStep } from "./actions/base.ts";
import { githubEvent, githubEventRaw } from "./actions/github-context.ts";
import { ATOMATON_WORKFLOW_PERMISSIONS } from "./actions/permissions.ts";
import { WORKTREE_MACHINERY, scriptCommand, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { dispatchToAtomaRunner } from "./atomaton-runner.wac.ts";
import { ref as parseCommentCommandRef } from "../entrypoints/machinery/parse-comment-command.ts";
import { ref as freezeGuardRef } from "../entrypoints/machinery/freeze-guard.ts";
import { ref as guardCommentRef } from "../entrypoints/machinery/guard-comment-during-run.ts";
import { ref as guardCommandOnClosedRef } from "../entrypoints/machinery/guard-command-on-closed.ts";
import { ref as requestStopRef } from "../entrypoints/machinery/request-stop.ts";
import { ref as resolveResumeAgentRef } from "../entrypoints/machinery/resolve-resume-agent.ts";
import { ref as resumeSubtreeRef } from "../entrypoints/machinery/resume-subtree.ts";
import { ref as freezeTreeRef } from "../entrypoints/machinery/freeze-tree.ts";
import { ref as unfreezeTreeRef } from "../entrypoints/machinery/unfreeze-tree.ts";
import { ref as closeWithRemoveBranchRef } from "../entrypoints/machinery/close-with-remove-branch.ts";
import { ref as dispatchPrValidationRef } from "../entrypoints/machinery/dispatch-pr-validation.ts";
import { ref as dispatchUpdateRef } from "../entrypoints/machinery/dispatch-update.ts";
import { ref as writeIssueTreeDashboardRef } from "../entrypoints/machinery/write-issue-tree-dashboard.ts";
import { DISPATCH_TAG, LLM_CONTEXT_TAG } from "../adapters/github/tags.ts";

// Invoke agents via /agent-name slash command in issue/PR comments.
// Slash-command DISPATCH is restricted to people who can write to the repository
// (see `parse-comment-command.ts`), but the in-progress GUARD (see
// guardStep) runs for every human comment regardless of association --
// nobody's comment should sit unseen (or race a dispatch) while an Atomaton
// run is actively working on this issue/PR.
//
// Job graph:
//   parse --> run (atomaton-runner.yml, reusable)

// Bot comments are never guarded (Atomaton's own comments, e.g. dispatch
// confirmations, must never be self-deleted) -- only ever relevant for a
// human-authored comment.
const COMMENT_USER_TYPE = githubEventRaw<IssueCommentCreatedEvent>((e) => e.comment.user.type);
const COMMENT_BODY = githubEventRaw<IssueCommentCreatedEvent>((e) => e.comment.body);
const IS_HUMAN_COMMENT = JobCondition.isNot(COMMENT_USER_TYPE, "Bot");


// A slash command dispatches only for a person who can write to the repository, or for
// Atomaton's own dispatch marker. The workflow can only say "a person's comment or the
// marker": whether the person can write is asked of the API by the parse step itself
// (`parse-comment-command.ts`), because a step's `if:` cannot call one and the event's
// `author_association` is not the same answer as the permission.
//
// The job runs for every human, so guardStep can do its job; the parse step writes nothing
// for a command from a person who cannot write, which leaves `parsed` empty exactly as a
// skipped step does. A comment with no command in it is parsed for anyone (`parsed=true`,
// nothing matched, `commands=0`): it has nothing to run, and the guard's commands rule
// needs two.
//
// A `StepCondition`, because this one is a STEP's `if:` -- see `parseCommandStep`.
// The distinction is the whole point of the two types: a step may read `steps.`,
// and this condition is built from event references, which both contexts allow.
const PARSE_ALLOWED = Condition.is(COMMENT_USER_TYPE, "Bot")
  .and(Condition.of(`contains(${COMMENT_BODY}, '${DISPATCH_TAG.marker}')`))
  .or(Condition.isNot(COMMENT_USER_TYPE, "Bot"));

const parseCommandStep = new TypedOutputsStep(
  {
    name: "Parse slash command",
    id: "command",
    // No longer conditioned on the guard, because the guard now reads this step. What
    // the guard suppresses is the dispatch, which is what it was protecting all along
    // -- see `dispatchStep`.
    if: PARSE_ALLOWED,
    shell: "bash",
    env: {
      // The comment is READ BACK by the id the payload names, not taken from the payload:
      // a comment edited between the event and this step is not the command the thread
      // shows, and the entry must read what the thread reads (#1148). `GH_TOKEN` is here
      // because this step now makes an API call of its own.
      GH_TOKEN: "${{ github.token }}",
      ATOMATON_COMMENT_ID: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
    },
    run: `${scriptCommand(WORKTREE_MACHINERY, parseCommentCommandRef)}\n`,
  },
  ["parsed", "matched", "agent", "control", "session_mode", "error", "commands"] as const,
);

/**
 * A comment carrying a command, on a frozen tree, does nothing at all.
 *
 * A comment with no command is not asked about here: only the guard would write anything
 * about it, and it asks just before it deletes (`guard-comment-during-run.ts`), so that
 * ordinary talk costs no walk up the parents.
 */
const freezeGuardStep = new TypedOutputsStep(
  {
    name: "Leave a frozen tree alone",
    id: "freeze",
    if:
      `${parseCommandStep.rawOutputs.agent} != '' || ${parseCommandStep.rawOutputs.control} != '' || ` +
      `${parseCommandStep.rawOutputs.error} != ''`,
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
      CONTROL: parseCommandStep.outputs.control,
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, freezeGuardRef, { number: "\${NUMBER}", control: "\${CONTROL}" })}\n`,
  },
  ["frozen"] as const,
);

/** Every step after the freeze check goes through here, so that none of them can miss it. */
function unlessFrozen(steps: TypedOutputsStep<string>[]): TypedOutputsStep<string>[] {
  const open = `${freezeGuardStep.rawOutputs.frozen} != 'true'`;
  for (const { step } of steps) step.if = step.if === undefined ? open : `(${step.if}) && ${open}`;
  return steps;
}

/**
 * The guard, and the commands it must not eat.
 *
 * A slash command asks for work to START, and starting a second run on an issue that
 * already has one is the race this guard exists to prevent. A `!` control command is the
 * opposite: it acts on the node as it stands right now (`!stop` on the run in progress,
 * `!close_with_remove_branch` and `!resume` on the node's state), and each one refuses
 * for itself when the state does not allow it. A guard that deleted one would make it
 * unusable while the node is waiting, which is exactly when a person reaches for it.
 *
 * So the guard runs only for a comment that parsed to no control command.
 */
const guardStep = new TypedOutputsStep(
  {
    name: "Guard: reject comment while atomaton/in-progress",
    id: "guard",
    if: `(${IS_HUMAN_COMMENT}) && ${parseCommandStep.rawOutputs.control} == ''`,
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
      COMMENT_ID: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
      COMMENTER: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
      // The parse step's own word that it ran, and the node's state: the two facts the
      // commands rule (#217) needs to speak only where the machinery would have read the
      // comment at all. See `guard-comment-during-run.ts`.
      PARSED: parseCommandStep.outputs.parsed,
      COMMANDS: parseCommandStep.outputs.commands,
      STATE: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.state),
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, guardCommentRef, { number: "\${NUMBER}", "comment-id": "\${COMMENT_ID}", commenter: "\${COMMENTER}", parsed: "\${PARSED}", state: "\${STATE}", commands: "\${COMMANDS}" })}\n`,
  },
  ["blocked"] as const,
);

/**
 * The second guard: a command on an issue or pull request that is closed.
 *
 * Narrower than the in-progress guard in three ways, each of which would otherwise
 * make it fire where it has no business. It runs only once a command was actually
 * parsed -- an ordinary comment on a closed issue is just a comment, and a refusal
 * posted on one would be the machinery talking to itself. It skips `/stop`, because an
 * agent can close the issue it is working on and that is the one moment a stop is
 * needed. And it skips a comment the in-progress guard already caught, so a person
 * does not get two notices about one comment.
 */
const closedGuardStep = new TypedOutputsStep(
  {
    name: "Guard: refuse a command on a closed issue or pull request",
    id: "closed-guard",
    if:
      `(${IS_HUMAN_COMMENT}) && ${parseCommandStep.rawOutputs.control} != 'stop' && ` +
      `(${parseCommandStep.rawOutputs.agent} != '' || ${parseCommandStep.rawOutputs.control} != '') && ` +
      `${guardStep.rawOutputs.blocked} != 'true'`,
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
      COMMENTER: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
      FROM_COMMAND: parseCommandStep.outputs.agent,
      FROM_CONTROL: parseCommandStep.outputs.control,
    },
    run: `if [ -n "$FROM_COMMAND" ]; then COMMAND="/$FROM_COMMAND"; else COMMAND="!$FROM_CONTROL"; fi
${scriptCommandWithArgs(WORKTREE_MACHINERY, guardCommandOnClosedRef, {
  number: "\${NUMBER}",
  commenter: "\${COMMENTER}",
  command: "\${COMMAND}",
})}
`,
  },
  ["blocked"] as const,
);

/**
 * `!upgrade`: dispatch the update workflow, which takes a newer release onto this tree.
 *
 * The workflow — not a run on this node — because an update is an action on the
 * deployment, not work on the thread: it pushes its own branch and opens its own
 * pull request, and the thread that asked gets the answer from that run (the
 * workflow is started with this thread's number as its `source`). One update at a
 * time is the workflow's own concurrency group, so two `!upgrade` comments queue
 * rather than race.
 */
const upgradeStep = new TypedOutputsStep({
  name: "Dispatch the update workflow",
  if: `${parseCommandStep.rawOutputs.control} == 'upgrade' && ${guardStep.rawOutputs.blocked} != 'true' && ${closedGuardStep.rawOutputs.blocked} != 'true'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    REPO: "${{ github.repository }}",
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
  },
  // Through the bridge, not `gh workflow run` in this step: a comment command
  // starts a run by name, and the contract (`tests/contract/dispatch-sites.test.ts`)
  // keeps every such call in one module — the closed-target guard and the ops-log
  // entry travel with it. `NUMBER` is the thread that asked, so the update
  // answers where the request was made.
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, dispatchUpdateRef, { repo: "\${REPO}", source: "\${NUMBER}" })}\n`,
});

const targetStep = new TypedOutputsStep(
  {
    name: "Resolve target context",
    id: "target",
    shell: "bash",
    env: {
      NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
      IS_PR: `\${{ toJSON(${githubEventRaw<IssueCommentCreatedEvent>((e) => e.issue.pull_request)} != null) }}`,
      NOTIFY: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
    },
    run: `echo "number=\${NUMBER}" >> "$GITHUB_OUTPUT"
if [ "$IS_PR" = "true" ]; then
  echo "type=pr" >> "$GITHUB_OUTPUT"
else
  echo "type=issue" >> "$GITHUB_OUTPUT"
fi
echo "notify=\${NOTIFY}" >> "$GITHUB_OUTPUT"
`,
  },
  ["number", "type", "notify"] as const,
);

/**
 * `!close_with_remove_branch`: delete the branches under this issue and close it.
 *
 * Behind both guards: the in-progress guard is what refuses it while a run holds the
 * issue (and tells the person to `!stop` first), and the closed guard refuses a close of
 * what is already closed. The script refuses a pull request and a run further down the
 * tree itself, because those are facts about the tree and not about this comment.
 */
const closeWithRemoveBranchStep = new TypedOutputsStep({
  name: "Delete the branches and close the issue",
  if: `${parseCommandStep.rawOutputs.control} == 'close_with_remove_branch' && ${guardStep.rawOutputs.blocked} != 'true' && ${closedGuardStep.rawOutputs.blocked} != 'true'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    GITHUB_REPOSITORY: "${{ github.repository }}",
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    COMMENTER: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
    TYPE: targetStep.outputs.type,
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, closeWithRemoveBranchRef, { number: "\${NUMBER}", commenter: "\${COMMENTER}", type: "\${TYPE}" })}\n`,
});

/**
 * `/stop`: take the comment out of the thread and leave the request the run polls for.
 *
 * See `request-stop.ts`. Nothing here waits for the run to actually stop -- that is a
 * different job on a different machine, and the notice saying it stopped is posted by
 * that job, which is the only one that knows.
 */
const stopStep = new TypedOutputsStep({
  name: "Request a stop",
  if: `${parseCommandStep.rawOutputs.control} == 'stop'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    COMMENT_ID: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
    COMMENTER: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
    // The comment is about to be deleted, so its text has to travel with the step: the
    // receipt names the commands after the `/stop` and preserves the rest (#297).
    ATOMATON_COMMENT_BODY: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.body),
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, requestStopRef, {
    number: "\${NUMBER}",
    "comment-id": "\${COMMENT_ID}",
    commenter: "\${COMMENTER}",
  })}\n`,
});

/**
 * `!freeze` and `!unfreeze`. The closed guard refuses a freeze of what is closed and lets an
 * unfreeze through: a tree whose top was closed while frozen still has to be lifted.
 */
const freezeStep = new TypedOutputsStep({
  name: "Freeze this issue and the work under it",
  if: `${parseCommandStep.rawOutputs.control} == 'freeze' && ${closedGuardStep.rawOutputs.blocked} != 'true'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    GITHUB_REPOSITORY: "${{ github.repository }}",
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    COMMENT_ID: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, freezeTreeRef, { number: "\${NUMBER}", "comment-id": "\${COMMENT_ID}" })}\n`,
});

const unfreezeStep = new TypedOutputsStep({
  name: "Lift the freeze and start what it stopped",
  if: `${parseCommandStep.rawOutputs.control} == 'unfreeze'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    GITHUB_REPOSITORY: "${{ github.repository }}",
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    COMMENT_ID: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, unfreezeTreeRef, { number: "\${NUMBER}", "comment-id": "\${COMMENT_ID}" })}\n`,
});

/**
 * `/resume`: fill in the agent name from what last ran here, and dispatch it.
 *
 * A step and not part of the parser, because the answer is in the thread rather than
 * in the comment -- see `resolve-resume-agent.ts`.
 */
const resumeStep = new TypedOutputsStep(
  {
    name: "Resolve the agent to resume",
    id: "resume",
    if: `${parseCommandStep.rawOutputs.control} == 'resume'`,
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, resolveResumeAgentRef, { number: "\${NUMBER}" })}\n`,
  },
  ["agent"] as const,
);

/**
 * `/resume`: bring back the rest of what a stop held.
 *
 * The node the comment was typed on goes through the ordinary dispatch below, like
 * every other command. This starts its descendants, because a stop reaches the work
 * under an issue and a resume that did not would leave a chain half-running — and
 * would hand somebody the checklist the work tree exists to remove.
 *
 * It also decides whether the typed node gets that dispatch at all: a node with unfinished
 * work under it is put back to waiting, and `hold` says so (#2084).
 *
 * Best-effort: it starts runs and reports, and never fails the job. The run the person
 * asked for is already on its way by the time this matters.
 */
const resumeSubtreeStep = new TypedOutputsStep({
  name: "Resume the work this issue was stopped with",
  id: "resume-subtree",
  if: `${parseCommandStep.rawOutputs.control} == 'resume' && ${guardStep.rawOutputs.blocked} != 'true' && ${closedGuardStep.rawOutputs.blocked} != 'true'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    GITHUB_REPOSITORY: "${{ github.repository }}",
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    NOTIFY: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
    ASK: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
    ASKED_AT: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.created_at),
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, resumeSubtreeRef, {
    number: "\${NUMBER}",
    ask: "\${ASK}",
    "asked-at": "\${ASKED_AT}",
    notify: "\${NOTIFY}",
  })}\n`,
}, ["hold"] as const);

/**
 * The one agent name this job dispatches, from whichever command produced it.
 *
 * Also where the guard finally takes effect. It used to work by suppressing the
 * parse, which is no longer possible now that the guard reads the parse -- so what it
 * suppresses is the dispatch, which is the thing it was protecting all along.
 */
const dispatchStep = new TypedOutputsStep(
  {
    name: "Decide what to dispatch",
    id: "dispatch",
    shell: "bash",
    env: {
      FROM_COMMAND: parseCommandStep.outputs.agent,
      FROM_RESUME: resumeStep.outputs.agent,
      HOLD_RESUME: resumeSubtreeStep.outputs.hold,
      BLOCKED: guardStep.outputs.blocked,
      CLOSED: closedGuardStep.outputs.blocked,
    },
    run: `if [ "$BLOCKED" = "true" ] || [ "$CLOSED" = "true" ]; then
  AGENT=""
elif [ "$HOLD_RESUME" = "true" ]; then
  AGENT=""
else
  AGENT="\${FROM_COMMAND:-\${FROM_RESUME}}"
fi
echo "agent=\${AGENT}" >> "$GITHUB_OUTPUT"
echo "dispatching: \${AGENT:-nothing}"
`,
  },
  ["agent"] as const,
);

const commandErrorStep = new TypedOutputsStep({
  name: "Report invalid slash command",
  if: `${parseCommandStep.rawOutputs.error} != ''`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    NUMBER: targetStep.outputs.number,
    ERROR: parseCommandStep.outputs.error,
  },
  // Tagged `exclude`: this is addressed to the person who typed the command, not to
  // the model. An untagged copy joins the next run's context as something the agent
  // was told, when what it actually says is that somebody's command was malformed.
  //
  // Not a turn comment: the command never parsed, so it never became an `asked` event
  // and there is no turn here to end. Writing an ending would put a turn on the thread
  // that nobody started.
  run: `${countGhCallLine(["issue", "comment"])}
gh issue comment "\${NUMBER}" --body "${LLM_CONTEXT_TAG.write("exclude")}
Atomaton command error: \${ERROR}"
`,
});

/**
 * A command on a pull request goes through validation, not straight to the agent.
 *
 * The run a person is asking for is a judgement about a commit, and starting it
 * immediately means it reads a CI result that does not exist yet -- so it either
 * waits with nothing able to wake it, or reviews a commit whose checks have not
 * run. Validation is the thing that runs CI and waits, and it is the one place that
 * decides what a result may start.
 *
 * So this is the same path an agent's handoff takes, and the same one a push takes.
 * One place knows how to wait, and every agent start on a pull request goes through
 * it.
 *
 * `asked-by-person` is one bit now: whether the CI-waiting comment is worth a
 * person's thread while validation waits. It no longer routes the verdict -- red
 * and green are gated the same way, on where the thread's ball sits. See
 * `notifyCiWaiting` in `validate-pull-request.ts`.
 *
 * There is deliberately no "CI is waiting" comment in this workflow, though the wait
 * is minutes long. It used to be one, posted the moment the command was handed over
 * -- and it said "`<agent>` will start once CI finishes" before validation had
 * decided anything: validation reuses a CI run that already finished, so its most
 * common case promised a wait that did not exist -- and it promised an agent on
 * outcomes where nobody is dispatched at all (#271). The
 * comment now lives where the wait is known -- `validate-pull-request.ts`'s
 * `notifyCiWaiting`, posted only when CI actually runs and only for a person's
 * command.
 *
 * The branch is not read here. This step used to run
 * `gh pr view --json headRefName` and hand the answer straight on, which for a pull
 * request from a fork is a branch of the fork — or, worse, a same-named branch of this
 * repository — and validation runs CI with `--ref` against this repository (#344). It
 * now arrives inside `dispatch-pr-validation.ts`, resolved through the same three gates
 * a `pr` run's checkout uses, and a refusal is posted on the pull request addressed to
 * the person rather than left as a branch name that does not exist.
 */
const prValidationStep = new TypedOutputsStep({
  name: "Hand the pull request to validation, which waits for CI",
  if:
    `${dispatchStep.rawOutputs.agent} != '' && ${targetStep.rawOutputs.type} == 'pr' && ` +
    `${guardStep.rawOutputs.blocked} != 'true' && ${closedGuardStep.rawOutputs.blocked} != 'true'`,
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    REPO: "${{ github.repository }}",
    NUMBER: targetStep.outputs.number,
    // Who a refusal is addressed to. The comment is the only thing the person who
    // asked for this run will read; the job's red mark is for whoever looks at the
    // Actions tab.
    COMMENTER: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
    // The person's command IS the ask (#285): the run validation eventually
    // dispatches claims this comment, and the answers-request check verifies the
    // CI wait against it.
    ASK: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, dispatchPrValidationRef, {
    repo: "\${REPO}",
    number: "\${NUMBER}",
    commenter: "\${COMMENTER}",
    "asked-by-person": "true",
    ask: "\${ASK}",
  })}
`,
});

/**
 * A person's comment, on the dashboard's `lastHumanComment` (#2345).
 *
 * No token: the event holds everything, and the API budget is what this must not spend.
 * Not for a comment the in-progress guard deleted. Last in this job rather than a job of its
 * own, which would cost a runner per comment; the runner job waits for this one, so the step
 * is bounded and cannot fail it.
 */
const humanCommentStep = new TypedOutputsStep({
  name: "Write the person's comment time on the issue tree dashboard",
  if: `${COMMENT_USER_TYPE} == 'User' && ${guardStep.rawOutputs.blocked} != 'true'`,
  "continue-on-error": true,
  "timeout-minutes": 2,
  shell: "bash",
  env: {
    NUMBER: githubEvent<IssueCommentCreatedEvent>((e) => e.issue.number),
    COMMENT_BY: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),
    COMMENT_AT: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.created_at),
  },
  run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, writeIssueTreeDashboardRef, { node: "\${NUMBER}", "comment-by": "\${COMMENT_BY}", "comment-at": "\${COMMENT_AT}" })}\n`,
});

export const atomatonManualComment = new Workflow("atomaton-manual-comment", {
  name: "Atomaton Manual Comment",
  // The run's own name: the node and its kind (`formatRunTitle`, which a test holds this
  // to). The run watch (atomaton-run-watch) triggers on this workflow's completion and a
  // `workflow_run` event carries no inputs, so the title is how it learns the node.
  // `issue_comment` fires for pull requests too, where a PR command dispatches validation
  // and this run takes no turn. The `[manual-comment]` kind is what tells the watch such
  // a run owes no ending, so a pull request's run is named by its node as well and patrol
  // sees it as the node's live run.
  "run-name": "#${{ github.event.issue.number }} [manual-comment]",
  on: {
    issue_comment: { types: ["created"] },
  },
  permissions: ATOMATON_WORKFLOW_PERMISSIONS,
}).addJobs(
  startJob(
    "parse",
    {
      ghCalls: "data-branch",
      "runs-on": runsOn("default"),
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
      // Broader than PARSE_ALLOWED on purpose: this job now also needs to
      // run for ANY human comment (regardless of association) so guardStep
      // can reject it while atomaton/in-progress is active -- actual
      // parsing/dispatch stays restricted to PARSE_ALLOWED via
      // parseCommandStep's own `if:` above.
      if: IS_HUMAN_COMMENT.or(
        JobCondition.is(COMMENT_USER_TYPE, "Bot").and(
          JobCondition.of(`contains(${COMMENT_BODY}, '${DISPATCH_TAG.marker}')`),
        ),
      ),
      outputs: {
        agent: dispatchStep.outputs.agent,
        session_mode: parseCommandStep.outputs.session_mode,
        number: targetStep.outputs.number,
        type: targetStep.outputs.type,
        notify: targetStep.outputs.notify,
      },
    },
    [
      defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
      ...setupBunSteps(),
      // Parse first: the guard below has to know whether this is the one command it
      // must let through.
      parseCommandStep,
      freezeGuardStep,
      ...unlessFrozen([
        guardStep,
        closedGuardStep,
        targetStep,
        stopStep,
        freezeStep,
        unfreezeStep,
        upgradeStep,
        closeWithRemoveBranchStep,
        resumeStep,
        resumeSubtreeStep,
        dispatchStep,
        commandErrorStep,
        prValidationStep,
        humanCommentStep,
      ]),
    ],
  )
    // A pull request's command does NOT start the runner here. It goes through
    // validation, which runs CI and waits, and dispatches whoever the result calls
    // for -- see `prValidationStep`. Starting the runner directly would have the
    // agent read a CI result that does not exist yet.
    //
    // `JobCondition.isNot(parseJob.rawOutputs.type, "pr")` rather than a string. The
    // condition used to be written out by hand, and it named `targetStep` -- a step
    // reference in a job-level `if:`, which GitHub refuses as an unparseable file.
    // A `JobCondition` can only be built from a job's own output, so the mistake is
    // now a compile error.
    .then((parseJob) =>
      dispatchToAtomaRunner(
        parseJob,
        "inherit",
        parseJob.outputs.session_mode,
        JobCondition.isNot(parseJob.rawOutputs.type, "pr"),
        // The command this run consumes IS the ask (#285): the runner claims it at
        // start, and the ending it writes names the same comment back.
        "${{ github.event.comment.id }}",
      ),
    )
    .jobs(),
);
