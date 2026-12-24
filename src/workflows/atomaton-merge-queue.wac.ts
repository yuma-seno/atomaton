import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import { DefinedJob, TypedOutputsStep } from "./actions/base.ts";
import { WORKTREE_MACHINERY, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ref as mergeQueueRef } from "../entrypoints/machinery/merge-queue.ts";

// The approval merge queue (#2190): walks the queue of one base branch. Nothing starts it yet.
//
// Holds `statuses: write`, as only the release and update workflows do besides: the approval is
// a commit status, and the workflow token's login is what tells it from a forged one.
//
// No job here records a first approval. Every agent run dispatches as the same login, so a
// dispatched job cannot tell a reviewer from any other agent.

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
  permissions: { contents: "write", issues: "write", "pull-requests": "write", checks: "read", actions: "write", statuses: "write" },
}).addJobs([advance]);
