import { runsOn } from "./actions/runs-on.ts";
import { Workflow } from "@github-actions-workflow-ts/lib";
import { DefinedJob, JobCondition, SCRIPT_JOB_TIMEOUT_MINUTES, TypedOutputsStep } from "./actions/base.ts";
import { WORKTREE_MACHINERY, scriptCommandWithArgs } from "./actions/script-call.ts";
import { defaultBranchCheckout } from "./actions/machinery-checkout.ts";
import { setupBunSteps } from "./actions/setup-bun.ts";
import { ref as mergeQueueRef } from "../entrypoints/machinery/merge-queue.ts";

// The approval merge queue (#2190): `record` writes a reviewer's approval on the head it
// read, `advance` walks the queue of one base branch. Nothing starts it yet.
//
// Holds `statuses: write`, as only the release and update workflows do besides: the approval is
// a commit status, and the workflow token's login is what tells it from a forged one.

const recordStep = new TypedOutputsStep(
  {
    name: "Record the approval",
    id: "record",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}", REPO: "${{ github.repository }}", NUMBER: "${{ inputs.number }}", SHA: "${{ inputs.sha }}" },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, mergeQueueRef, { job: "record", repo: "\${REPO}", number: "\${NUMBER}", sha: "\${SHA}" })}\n`,
  },
  ["base"] as const,
);

const record = new DefinedJob(
  "record",
  {
    if: JobCondition.of("inputs.number != ''"),
    "runs-on": runsOn("default"),
    "timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,
    // Writes a status and merges nothing.
    permissions: { contents: "read", "pull-requests": "read", statuses: "write" },
    outputs: { base: recordStep.outputs.base },
  },
  [defaultBranchCheckout("Checkout the default branch"), ...setupBunSteps(), recordStep],
);

const advanceStep = new TypedOutputsStep(
  {
    name: "Advance the queue",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}", REPO: "${{ github.repository }}", BASE: "${{ needs.record.outputs.base || inputs.base }}" },
    run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, mergeQueueRef, { job: "advance", repo: "\${REPO}", base: "\${BASE}" })}\n`,
  },
  [] as const,
);

const advance = new DefinedJob(
  "advance",
  {
    ghCalls: "data-branch",
    needs: [record],
    // Also without a record; never after a failed one.
    if: JobCondition.of("!failure() && !cancelled()"),
    "runs-on": runsOn("default"),
    "timeout-minutes": 60,
    concurrency: { group: "atomaton-merge-queue-${{ needs.record.outputs.base || inputs.base }}", "cancel-in-progress": false },
  },
  [defaultBranchCheckout("Checkout the default branch"), ...setupBunSteps(), advanceStep],
);

export const atomatonMergeQueue = new Workflow("atomaton-merge-queue", {
  name: "Atomaton Merge Queue",
  on: {
    workflow_dispatch: {
      inputs: {
        number: { description: "Approved pull request. Leave empty to only advance.", required: false, type: "string" },
        sha: { description: "The head the reviewer read.", required: false, type: "string" },
        base: { description: "Base branch whose queue to advance, when no number is given.", required: false, type: "string" },
      },
    },
  },
  permissions: { contents: "write", issues: "write", "pull-requests": "write", checks: "read", actions: "write", statuses: "write" },
}).addJobs([record, advance]);
