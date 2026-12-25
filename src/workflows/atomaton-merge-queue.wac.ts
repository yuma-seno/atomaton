import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import { DefinedJob, TypedOutputsStep } from "./actions/base.ts";
import { WORKTREE_MACHINERY, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ref as mergeQueueRef } from "../entrypoints/machinery/merge-queue.ts";

// The merge queue (#2190): walks the queue of one base branch. `merge_pr`, a validation of a
// queued head and the patrol start it.
//
// `statuses: write` is for one thing: carrying the auto-merge provenance status to the head the
// queue itself made by merging the base into a vouched one (#2320). The queue's record stays a
// mark on the pull request's thread. `ATOMATON_UPDATE_TOKEN` is what an update is merged with.

const advanceStep = new TypedOutputsStep(
  {
    name: "Advance the queue",
    shell: "bash",
    env: {
      GH_TOKEN: "${{ github.token }}",
      ATOMATON_UPDATE_TOKEN: "${{ secrets.ATOMATON_UPDATE_TOKEN }}",
      REPO: "${{ github.repository }}", BASE: "${{ inputs.base }}",
    },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, mergeQueueRef, { repo: "\${REPO}", base: "\${BASE}" })}\n`,
  },
  [] as const,
);

const advance = new DefinedJob(
  "advance",
  {
    ghCalls: "data-branch",
    "runs-on": runsOn("default"),
    "timeout-minutes": 60,
    concurrency: { group: "atomaton-merge-queue-${{ inputs.base }}", "cancel-in-progress": false },
  },
  [defaultBranchCheckout("Checkout the default branch"), ...setupBunSteps(), advanceStep],
);

export const atomatonMergeQueue = new Workflow("atomaton-merge-queue", {
  name: "Atomaton Merge Queue",
  on: {
    workflow_dispatch: {
      inputs: {
        base: { description: "Base branch whose queue to advance.", required: true, type: "string" },
      },
    },
  },
  permissions: { contents: "write", issues: "write", "pull-requests": "write", checks: "read", actions: "write", statuses: "write" },
}).addJobs([advance]);
