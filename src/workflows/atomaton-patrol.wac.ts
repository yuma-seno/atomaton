import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import { DefinedJob, JobCondition, startJob, SCRIPT_JOB_TIMEOUT_MINUTES, TypedOutputsStep } from "./actions/base.ts";
import { ref as pruneRescueRef } from "../entrypoints/machinery/prune-rescue-branches.ts";
import { ref as logRateLimitRef } from "../entrypoints/machinery/log-rate-limit.ts";
import { WORKTREE_MACHINERY, scriptCommand, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ref as patrolTurnsRef } from "../entrypoints/machinery/patrol-turns.ts";
import { ref as patrolRunnerHealthRef } from "../entrypoints/machinery/patrol-runner-health.ts";
import { ref as writeIssueTreeDashboardRef } from "../entrypoints/machinery/write-issue-tree-dashboard.ts";
import { ref as collectMetricsRef } from "../entrypoints/machinery/collect-metrics.ts";

// The half-hourly look for a turn nobody is taking up.
//
// ## Why the machinery has to look at all
//
// Every other workflow here answers an event. The state this one is for has no event:
// an agent was asked for, the dispatch that was to start it did not take, and nothing
// will ever look again — so the thread keeps saying "a run is coming" and none is. The
// pass reads the open nodes' threads and asks the question the dispatch hold already
// asks (`domain/work/stale-lock.ts`), and when the answer is "nothing can still take
// this up" it dispatches again. `patrol-turns.ts` is the whole of the reasoning; this
// file is the schedule and the permission to act on it.
//
// ## Half an hour, and what it costs
//
// The interval is not the grace. A request has to be `ASK_RUN_GRACE_MINUTES` old before
// any pass will act on it, because a pull request's command waits through a validation
// whose run the listing cannot attribute to the node — so the pass that finally acts is
// the first one after that grace, not the next one after the dispatch failed.
//
// A pass reads one thread per open node and lists runs only for the few that look
// stranded, so the cost is one API call per open node per half hour, in a job that
// starts nothing unless it found something.
//
// ## One pass at a time
//
// Two passes interleaving would each read a thread the other is about to act on and
// dispatch twice for one stranded ask. The marker a dispatch posts makes the second
// refusal likely rather than certain — and "likely" is not what a guard is for. No
// cancellation either: a pass that is already starting runs should finish the sweep.
//
// ## The dashboard rebuild
//
// A job of its own, after the pass has finished changing what the page shows, reads every
// issue and pull request again — when the last such read is 45 minutes old or more, so
// once an hour on a half-hourly schedule (`write-issue-tree-dashboard.ts`). The runs' own
// writes read only around their node; this is what brings what no run looked at, and what
// repairs a write that failed. It holds `contents: write` to push the `atomaton-dashboard`
// branch, as `collect` below does for its ledger: the pass that dispatches runs gets neither.
//
// ## The metrics collection rides the same schedule
//
// `collect` brings what is new since the last pass into the metrics ledger on
// `atomaton-data` (`collect-metrics.ts`), so the report reads the ledger rather than
// every comment and artifact of the repository. It is its own job because it writes the
// repository's contents, and a job's permissions are the only way to keep that write away
// from the pass above. `patrol.mode` does not switch it off: it is the measuring, not the
// acting.
//
// ## The disable switch is `patrol.mode`
//
// Not deleting this workflow: the file is Atomaton's tree and every release replaces it,
// so a project that wants the pass off sets `patrol.mode: off` in config.yaml and the
// script returns before it lists anything. The dashboard job does not read the switch: a
// project with the pass off still gets its page repaired.
export const atomatonPatrol = new Workflow("atomaton-patrol", {
  name: "Atomaton Patrol",
  on: {
    schedule: [{ cron: "*/30 * * * *" }],
    workflow_dispatch: {},
  },
  // Narrower than ATOMATON_WORKFLOW_PERMISSIONS -- no `contents: write` -- because the
  // pass reads a tree and writes nothing to it (`dashboard`, `collect` and `prune-rescue` declare their own). The five keys are what it reaches:
  // `contents: read` for the checkout it runs from; `issues: write` for the comments and
  // the turn labels on an issue; `actions: write` for the dispatch; `pull-requests: write`
  // for the same two labels on a pull request -- a pull request's labels are not
  // `issues: write`, which is what refused this workflow's hand-over until #1154 -- and
  // for the escalation's own hand-over, which runs the same `ensureMergeableAtHandoff` a
  // run's own hand-off does: it reads the pull request, its base branch's rules and its
  // head's check runs to repair the #632 merge (a pull request handed to a person with a
  // required check missing from its head), and without that read the repair degrades to a
  // warning on exactly the state it exists for.
  permissions: {
    contents: "read",
    issues: "write",
    actions: "write",
    "pull-requests": "write",
    checks: "read",
  },
  concurrency: { group: "atomaton-patrol", "cancel-in-progress": false },
}).addJobs([
  ...startJob(
    "patrol",
    {
      "runs-on": runsOn("watch"),
      // The shared script budget. A pass is one listing plus one thread read per open
      // node, and a dispatch for the few that need one — minutes, not the shape of a
      // job that waits for anything. A killed pass is safe by construction: every node
      // it acted on carries the record of what it did.
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
    },
    [
      defaultBranchCheckout("Checkout the default branch, the tree the patrol reads"),
      ...setupBunSteps(),
      new TypedOutputsStep({
        name: "Log the API quota (start of job)",
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}" },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, logRateLimitRef, { phase: "start" })}\n`,
      }),
      new TypedOutputsStep({
        name: "Look for a turn nobody is taking up",
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          REPO: "${{ github.repository }}",
        },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, patrolTurnsRef, { repo: "\${REPO}" })}\n`,
      }),
      // Its own step so a failure here cannot cost the pass above, and the other way round.
      new TypedOutputsStep({
        name: "Report runs stuck in the queue",
        shell: "bash",
        env: {
          GH_TOKEN: "${{ github.token }}",
          REPO: "${{ github.repository }}",
        },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, patrolRunnerHealthRef, { repo: "\${REPO}" })}\n`,
      }),
      new TypedOutputsStep({
        name: "Log the API quota (end of job)",
        if: "always()",
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}" },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, logRateLimitRef, { phase: "end" })}\n`,
      }),
    ],
  )
    .then(
      (patrolJob) =>
        new DefinedJob(
          "dashboard",
          {
            needs: [patrolJob],
            // After the pass, whatever it did: a pass that failed changed less, not nothing.
            if: JobCondition.of("!cancelled()"),
            "runs-on": runsOn("watch"),
            "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
            ghCalls: "data-branch",
            // A page that could not be rebuilt is repaired by the next pass; it must not turn
            // the patrol's run red, which is what a person reads as "the pass failed".
            "continue-on-error": true,
            // A job's permissions replace the workflow's: read the tree, write the branch.
            permissions: {
              contents: "write",
              issues: "read",
              "pull-requests": "read",
              checks: "read",
            },
          },
          [
            defaultBranchCheckout("Checkout the default branch, the tree the dashboard script is in"),
            ...setupBunSteps(),
            new TypedOutputsStep({
              name: "Log the API quota (start of job)",
              shell: "bash",
              env: { GH_TOKEN: "${{ github.token }}" },
              run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, logRateLimitRef, { phase: "start" })}\n`,
            }),
            new TypedOutputsStep({
              name: "Rebuild the issue tree dashboard (when the last full read is old)",
              shell: "bash",
              env: {
                GH_TOKEN: "${{ github.token }}",
                GITHUB_REPOSITORY: "${{ github.repository }}",
              },
              run: `${scriptCommand(WORKTREE_MACHINERY, { runtimePath: writeIssueTreeDashboardRef.runtimePath })} --rebuild-if-stale\n`,
            }),
            new TypedOutputsStep({
              name: "Log the API quota (end of job)",
              if: "always()",
              shell: "bash",
              env: { GH_TOKEN: "${{ github.token }}" },
              run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, logRateLimitRef, { phase: "end" })}\n`,
            }),
          ],
        ),
    )
    .jobs(),
  ...startJob(
    "collect",
    {
      "runs-on": runsOn("watch"),
      // A pass reads a half hour of comments and artifacts. The first pass reads every
      // comment of the repository -- hundreds of pages -- and the most artifacts one pass
      // downloads, so it gets twice the shared script budget. A killed pass loses nothing:
      // `since` moves only in the commit that keeps what was read.
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES * 2,
      // `contents: write` for the ledger's commit; `issues` and `pull-requests` to read the
      // comments of both; `actions` to list and download the artifacts.
      permissions: { contents: "write", issues: "read", "pull-requests": "read", actions: "read" },
      ghCalls: "data-branch",
    },
    [
      defaultBranchCheckout("Checkout the default branch, which holds the machinery"),
      ...setupBunSteps(),
      new TypedOutputsStep({
        name: "Log the API quota (start of job)",
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}" },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, logRateLimitRef, { phase: "start" })}\n`,
      }),
      new TypedOutputsStep({
        name: "Collect the metrics records into the ledger",
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}" },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, collectMetricsRef, {})}\n`,
      }),
      new TypedOutputsStep({
        name: "Log the API quota (end of job)",
        if: "always()",
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}" },
        run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, logRateLimitRef, { phase: "end" })}\n`,
      }),
    ],
  ).jobs(),
  // A job of its own, so that deleting branches does not give the pass above `contents: write`.
  new DefinedJob(
    "prune-rescue",
    {
      "runs-on": runsOn("watch"),
      "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
      permissions: { contents: "write", issues: "read", "pull-requests": "read" },
      ghCalls: "data-branch",
    },
    [
      defaultBranchCheckout("Checkout the default branch, whose machinery this is"),
      ...setupBunSteps(),
      new TypedOutputsStep({
        name: "Delete the rescue branches of closed issues",
        shell: "bash",
        env: { GH_TOKEN: "${{ github.token }}" },
        run: `${scriptCommand(WORKTREE_MACHINERY, pruneRescueRef)}\n`,
      }),
    ],
  ),
]);
