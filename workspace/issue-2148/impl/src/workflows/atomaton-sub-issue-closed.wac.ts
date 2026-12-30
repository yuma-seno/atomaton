import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import type { IssuesClosedEvent } from "@octokit/webhooks-types";
import { DefinedJob, JobCondition, SCRIPT_JOB_TIMEOUT_MINUTES, startJob, TypedOutputsStep } from "./actions/base.ts";
import { githubEvent, githubEventRaw } from "./actions/github-context.ts";
import { ATOMATON_WORKFLOW_PERMISSIONS } from "./actions/permissions.ts";
import { WORKTREE_MACHINERY, scriptCommand, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ref as dispatchIfSiblingsDoneRef } from "../entrypoints/machinery/dispatch-if-siblings-done.ts";
import { ref as checkSubIssueClosureRef } from "../entrypoints/machinery/check-sub-issue-closure.ts";
import { ref as pruneAtomaDataRef } from "../entrypoints/machinery/prune-atomaton-data.ts";
import { ref as stopOnCloseRef } from "../entrypoints/machinery/stop-on-close.ts";
import { ref as resumeWaitingIssueRef } from "../entrypoints/machinery/resume-waiting-issue.ts";
import { ref as manageTurnLabelsRef } from "../entrypoints/machinery/manage-turn-labels.ts";
import { ref as freezeGuardRef } from "../entrypoints/machinery/freeze-guard.ts";
import { ref as reopenIfBranchRemainsRef } from "../entrypoints/machinery/reopen-if-branch-remains.ts";
import { ref as writeIssueTreeDashboardRef } from "../entrypoints/machinery/write-issue-tree-dashboard.ts";

// The closed issue's number, from whichever way this ran. `!close_with_remove_branch` closes
// with `GITHUB_TOKEN`, which raises no `issues: closed` event, so it starts this workflow by
// name with the number as an input; there is then no `issue` in the payload.
const ISSUE_NUMBER = "${{ github.event.issue.number || github.event.inputs.number }}";

// Whether this is that dispatch. Its sender is the dispatching token's bot, so what the event
// says about the closer is not the person: the command passes them as `closer`.
const DISPATCHED = "github.event_name == 'workflow_dispatch'";

// FALLBACK for manually closed sub-issues.
// Primary aggregation happens in atomaton-pr-closed.wac.ts (pull_request_target).
// This handles the case where a human closes a sub-issue manually.
//
// Job graph:
//   branch-guard --> every job below (skipped when it reopened the issue, or a freeze
//                    holds it: then nothing here writes, the reopen included)
//   check --> aggregate
//   prune            (independent; every closed issue, not only sub-issues)
//   stop-run         (independent; a person closing an issue an agent is working on)
//   strip-turn-labels (independent; every closed issue -- a closed node carries
//                     neither turn label, #352)
//   dashboard        (independent; every closed issue -- the page is regenerated so
//                     the node stops reading `needs you` before the next run)
//
// `stop-run` rides on this event for the same reason `prune` does: closing is the
// moment the question becomes askable, so the trigger and the condition are one thing.
// It is not about sub-issues either, and depends on nothing above it.

// Pruning rides on this event rather than on a schedule, because closing an issue is
// the moment its stored session becomes dead -- so the trigger and the condition are
// the same thing, and a cron would only be a worse approximation of it that also has
// to exist as a workflow of its own. Anything a run misses is picked up the next time
// any issue closes, which is why this needs no catch-up pass.
//
// It does not depend on `check`: that job answers a question about sub-issues, and a
// root issue's session is just as dead.
const pruneStep = new TypedOutputsStep(
  {
    name: "Prune stored data for issues that are over",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
    },
    run: `${scriptCommand(WORKTREE_MACHINERY, pruneAtomaDataRef)}\n`,
  },
  [] as const,
);

/**
 * A person closed an issue an agent is working on, so the run is asked to stop.
 *
 * Gated on the closer being a person. An agent closing the issue it is working on is
 * a normal path -- `domain/machinery/atomaton-data-pruning.ts` is built around it -- and
 * stopping that run would cut it off in the middle of finishing. The script checks
 * the in-progress label and does nothing when no run holds it, so this job is cheap
 * on the ordinary close.
 */
const stopOnCloseStep = new TypedOutputsStep(
  {
    name: "Stop the run this close did not stop",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: ISSUE_NUMBER,
      CLOSER: `\${{ ${DISPATCHED} && github.event.inputs.closer || github.event.sender.login }}`,
      CLOSER_TYPE: `\${{ ${DISPATCHED} && 'User' || github.event.sender.type }}`,
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, stopOnCloseRef, {
      number: "\${NUMBER}",
      closer: "\${CLOSER}",
      "closer-type": "\${CLOSER_TYPE}",
    })}
`,
  },
  [] as const,
);

/**
 * An environment issue closed as completed resumes the issue that waited for it.
 *
 * Not gated on the closer: unlike `stop-run`, the closer is usually an agent or a
 * merged pull request. The script reads the close reason and the body tag itself and
 * does nothing for an issue that names no waiter.
 */
const resumeWaitingStep = new TypedOutputsStep(
  {
    name: "Resume the issue waiting for this one",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: ISSUE_NUMBER,
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, resumeWaitingIssueRef, { number: "\${NUMBER}" })}
`,
  },
  [] as const,
);

const checkStep = new TypedOutputsStep(
  {
    name: "Check sub-issue closure (native parent link)",
    id: "check",
    shell: "bash",
    env: {
      CLOSED_NUM: ISSUE_NUMBER,
      GH_TOKEN: "${{ github.token }}",
      OWNER: "${{ github.repository_owner }}",
      REPO: githubEvent<IssuesClosedEvent>((e) => e.repository.name),
    },
    run: `${scriptCommand(WORKTREE_MACHINERY, checkSubIssueClosureRef)}\n`,
  },
  ["is_sub_issue", "parent_number"] as const,
);

/**
 * A closed issue carries neither turn label (#352).
 *
 * Independent of `check`, and riding this event for the same reason `prune` does:
 * closing is the moment the question becomes askable. Only a person's close
 * reaches this workflow — GITHUB_TOKEN's own actions raise no event cascade, so an
 * agent closing the issue it is finishing is the runner's end-of-run strip and the
 * write-point guard in `lib/turn-labels.ts` instead — and the label a turn left on
 * it, the `waiting-for-person` of a turn the person held when they decided to
 * close, comes off here rather than riding on the close.
 */
const stripTurnLabelsStep = new TypedOutputsStep(
  {
    name: "Take the turn labels off the closed issue",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      NUMBER: ISSUE_NUMBER,
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, manageTurnLabelsRef, { act: "closing", number: "\${NUMBER}" })}
`,
  },
  [] as const,
);

/**
 * The dashboard is regenerated the moment an issue closes (#1417).
 *
 * A node that ends `needs you` used to keep saying it until the next run started:
 * the page is otherwise written only at a run's start and end, so a close between
 * two runs left it stale for as long as nothing else happened. Closing is the moment
 * that state becomes wrong, so the trigger and the correction are the same thing —
 * the reason `prune` and `strip-turn-labels` ride this event too.
 *
 * It renders the closed issue as `done` on its own, without waiting for the label
 * job beside it: `classifyState` reads `CLOSED` before it reads any label. So this
 * depends on nothing, and a label write that failed cannot leave the page stale.
 *
 * No `--run-number`, because no run is writing this. The alternative was the
 * workflow's own `GITHUB_RUN_NUMBER`, which the script dropped as a fallback for
 * exactly this call site: the header would name a run of `atomaton-sub-issue-closed`
 * where a reader takes the number for the run of the issue.
 */
const writeDashboardStep = new TypedOutputsStep(
  {
    name: "Write the issue tree dashboard (an issue closed)",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: ISSUE_NUMBER,
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, writeIssueTreeDashboardRef, { node: "\${NUMBER}" })}
`,
  },
  [] as const,
);

/**
 * An issue closed with its own branch still on the remote is reopened (#1760).
 *
 * The first job, and every other job needs it: a close that was undone must not
 * aggregate into the parent, stop a run, strip labels, resume a waiter, prune the
 * session or mark the page `done`. It is a net under the tools' own check at the close,
 * which an agent's close (`GITHUB_TOKEN`, no event here) never reaches, and which a
 * person's close or a `not planned` one bypasses.
 */
const freezeGuardStep = new TypedOutputsStep(
  {
    name: "Leave a frozen tree alone",
    id: "freeze",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: ISSUE_NUMBER,
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, freezeGuardRef, { number: "\${NUMBER}" })}\n`,
  },
  ["frozen"] as const,
);

const branchGuardStep = new TypedOutputsStep(
  {
    name: "Reopen the issue if its branch is still on the remote",
    id: "guard",
    // Not for `!close_with_remove_branch`: it deleted the branches first, and the person asked.
    if: `!(${DISPATCHED}) && ${freezeGuardStep.rawOutputs.frozen} != 'true'`,
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      GITHUB_REPOSITORY: "${{ github.repository }}",
      NUMBER: ISSUE_NUMBER,
    },
    run: `${scriptCommand(WORKTREE_MACHINERY, reopenIfBranchRemainsRef)}\n`,
  },
  ["reopened"] as const,
);

const branchGuard = new DefinedJob(
  "branch-guard",
  {
    ghCalls: "data-branch",
    "runs-on": runsOn("default"),
    "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
    outputs: { reopened: branchGuardStep.outputs.reopened, frozen: freezeGuardStep.outputs.frozen },
  },
  [defaultBranchCheckout("Checkout the default branch, whose machinery this is"), ...setupBunSteps(), freezeGuardStep, branchGuardStep],
);

/** The close stood and no freeze holds the issue: every other job runs only then. */
const closeStood = JobCondition.isNot(branchGuard.rawOutputs.reopened, "true").and(
  JobCondition.isNot(branchGuard.rawOutputs.frozen, "true"),
);

export const atomatonSubIssueClosed = new Workflow("atomaton-sub-issue-closed", {
  name: "Atomaton Sub-Issue Closed",
  on: {
    issues: { types: ["closed"] },
    workflow_dispatch: {
      inputs: {
        number: { description: "The issue that was closed.", required: true, type: "string" },
        closer: { description: "The person whose command closed it.", required: true, type: "string" },
      },
    },
  },
  permissions: ATOMATON_WORKFLOW_PERMISSIONS,
}).addJobs(
  startJob(
    "check",
    {
      ghCalls: "data-branch",
      "runs-on": runsOn("default"),
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
      if: closeStood,
      needs: [branchGuard],
      // No trust guard here, and none is needed. This workflow fires on
      // `issues: closed`, and GitHub starts no run for an event its own token
      // raised -- so an agent closing a sub-issue (GITHUB_TOKEN) never reaches
      // it, and the only closes that do are a person's. A person can close a
      // sub-issue only as its author or with triage rights, and the author is
      // `github-actions[bot]`, so whoever gets here is a repository member.
      //
      // It used to guard on `issue.author_association`, which is the SUB-ISSUE's
      // author -- always the bot, always `NONE` -- so the condition was false for
      // every close and this job never ran. The parent was never re-invoked. The
      // guard was copied from `atomaton-entry.wac.ts`, where the issue's author IS
      // the person acting; here the actor is the closer, not the author.
      outputs: {
        is_sub_issue: checkStep.outputs.is_sub_issue,
        parent_number: checkStep.outputs.parent_number,
      },
    },
    [defaultBranchCheckout("Checkout the default branch, whose machinery this is"), ...setupBunSteps(), checkStep],
  )
    .then(
      (checkJob) =>
        new DefinedJob(
          "aggregate",
          {
            ghCalls: "data-branch",
            "runs-on": runsOn("default"),
            "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
            if: JobCondition.is(checkJob.rawOutputs.is_sub_issue, "true"),
            needs: [checkJob],
          },
          [
            defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
            ...setupBunSteps(),
            new TypedOutputsStep({
              name: "Check siblings and re-trigger atomaton",
              shell: "bash",
              env: {
                GH_TOKEN: "${{ github.token }}",
                OWNER: "${{ github.repository_owner }}",
                REPO: githubEvent<IssuesClosedEvent>((e) => e.repository.name),
                PARENT: checkJob.outputs.parent_number,
                CLOSED_NUM: ISSUE_NUMBER,
              },
              run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, dispatchIfSiblingsDoneRef, { repo: "\${OWNER}/\${REPO}", parent: "\${PARENT}", "closed-num": "\${CLOSED_NUM}" })}
`,
            }),
          ],
        ),
    )
    .jobs()
    .concat([
      branchGuard,
      new DefinedJob(
        "stop-run",
        {
          ghCalls: "data-branch",
          "runs-on": runsOn("default"),
          "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
          // A person's close. The dispatch is the command's close, made by a bot token on a
          // person's behalf, so it counts as a person's.
          if: JobCondition.isNot(githubEventRaw<IssuesClosedEvent>((e) => e.sender.type), "Bot").or(JobCondition.of(DISPATCHED)).and(closeStood),
          needs: [branchGuard],
        },
        [defaultBranchCheckout("Checkout the default branch, whose machinery this is"), ...setupBunSteps(), stopOnCloseStep],
      ),
      new DefinedJob(
        "strip-turn-labels",
        {
          ghCalls: "data-branch",
          "runs-on": runsOn("default"),
          "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
          if: closeStood,
          needs: [branchGuard],
        },
        [defaultBranchCheckout("Checkout the default branch, whose machinery this is"), ...setupBunSteps(), stripTurnLabelsStep],
      ),
      new DefinedJob("resume-waiting", { ghCalls: "data-branch", "runs-on": runsOn("default"), "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES, if: closeStood, needs: [branchGuard] }, [
        defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
        ...setupBunSteps(),
        resumeWaitingStep,
      ]),
      new DefinedJob("prune", { ghCalls: "data-branch", "runs-on": runsOn("default"), "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES, if: closeStood, needs: [branchGuard] }, [
        defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
        ...setupBunSteps(),
        pruneStep,
      ]),
      new DefinedJob("dashboard", { ghCalls: "data-branch", "runs-on": runsOn("default"), "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES, if: closeStood, needs: [branchGuard] }, [
        defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
        ...setupBunSteps(),
        writeDashboardStep,
      ]),
    ]),
);
