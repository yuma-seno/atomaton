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
// `statuses: read` only: the queue's record is a mark on the pull request's thread, and a second
// writer of commit statuses would weaken what the provenance status proves.

const advanceStep = new TypedOutputsStep(
  {
    name: "Advance the queue",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}", REPO: "${{ github.repository }}", BASE: "${{ inputs.base }}" },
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
  permissions: { contents: "write", issues: "write", "pull-requests": "write", checks: "read", actions: "write", statuses: "read" },
}).addJobs([advance]);
