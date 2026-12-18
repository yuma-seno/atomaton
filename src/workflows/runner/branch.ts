/**
 * The branch this run works on: the workspace restored and the branch resolved.
 */

import { TypedOutputsStep } from "../actions/base.ts";
import { EXPORTED_MACHINERY, scriptCommandWithArgs } from "../actions/script-call.ts";
import { ref as resolveIssueBranchRef } from "../../entrypoints/machinery/resolve-issue-branch.ts";
import { ref as syncAncestorBranchesRef } from "../../entrypoints/machinery/sync-ancestor-branches.ts";
import { ref as wakeHeldChildrenRef } from "../../entrypoints/machinery/wake-held-children.ts";
import { ref as resolvePrBranchRef } from "../../entrypoints/machinery/resolve-pr-branch.ts";
import { ref as restoreWorkspaceRef } from "../../entrypoints/machinery/restore-workspace.ts";
import { WORKSPACE_DIR } from "./paths.ts";

export const restoreWorkspaceStep = new TypedOutputsStep(
  {
    name: "Restore the agent's workspace",
    id: "workspace",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}" },
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, restoreWorkspaceRef, {
      type: "${{ inputs.type }}",
      number: "${{ inputs.number }}",
      dest: WORKSPACE_DIR,
      repo: "${{ github.repository }}",
    })}\n`,
  },
  ["root_issue", "restored", "restored_tree"] as const,
);

export const resolveIssueBranchStep = new TypedOutputsStep(
  {
    name: "Resolve the issue's branch",
    id: "issue-branch",
    if: "inputs.type == 'issue'",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}" },
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, resolveIssueBranchRef, {
      repo: "${{ github.repository }}",
      issue: "${{ inputs.number }}",
    })}\n`,
  },
  ["branch", "stack", "base"] as const,
);

/**
 * Bring the branches above this issue up to the base, and hold the run when one will not
 * take it. `held` is read by the claim, so a held run takes no turn and starts no agent:
 * the hold is on the thread (`lib/base-sync-gate.ts`), where the labels are rebuilt from.
 *
 * `github.token` carries `contents: write` (`ATOMATON_WORKFLOW_PERMISSIONS`), which the
 * merges API needs. After the resolution and before the checkout, so a run starts from
 * the tree the merges produced.
 */
export const syncAncestorBranchesStep = new TypedOutputsStep(
  {
    name: "Bring the ancestor branches up to the base",
    id: "ancestor-sync",
    if: "inputs.type == 'issue' || inputs.type == 'pr'",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}" },
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, syncAncestorBranchesRef, {
      repo: "${{ github.repository }}",
      issue: "${{ inputs.number }}",
      type: "${{ inputs.type }}",
      agent: "${{ inputs.agent }}",
      "dispatched-by": "${{ inputs.dispatched_by }}",
      ask: "${{ inputs.ask }}",
      "run-id": "${{ github.run_id }}",
    })}\n`,
  },
  ["held"] as const,
);

/**
 * Start again the children held on this node's branch, once it holds what it follows.
 *
 * Last in the job and `always()`: a node whose run failed or was held can still have a
 * branch a person or an earlier run brought up to date, and the wake judges that by the
 * branch, not by how this run went. It starts no agent on its own authority — the
 * woken child goes through the gate again (`lib/wake-held-children.ts`).
 */
export const wakeHeldChildrenStep = new TypedOutputsStep({
  name: "Wake the children held on this branch",
  if: "always() && inputs.type == 'issue'",
  shell: "bash",
  env: {
    GH_TOKEN: "${{ github.token }}",
    ATOMATON_OPS_LOG: "${{ runner.temp }}/atomaton-run/atomaton_ops.log",
    NUMBER: "${{ inputs.number }}",
    TYPE: "${{ inputs.type }}",
  },
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, wakeHeldChildrenRef, {
    repo: "${{ github.repository }}",
    issue: "${{ inputs.number }}",
  })}\n`,
});

/**
 * The branch the pull request a `pr` run is on is already from.
 *
 * A `pr` run checks `refs/pull/N/head` out, and that is not a branch: git leaves
 * the run detached, so `git rev-parse --abbrev-ref HEAD` answers `HEAD`, and
 * `commit_and_push` built a refspec out of git's own description of that state --
 * `fatal: invalid refspec '(HEAD detached at pull/802/head)'`. This is the path
 * `atomaton-validate-pr.yml` dispatches when CI fails, so the one agent whose job
 * is to push a fix onto a red pull request was the one that could not. Observed
 * twice: #247, and the run that filed #803.
 *
 * Best-effort, exactly like the issue's own resolution: an empty output means
 * there is no branch this run may push to, it stays on the detached checkout, and
 * the tool that needs a branch says so.
 */
export const resolvePrBranchStep = new TypedOutputsStep(
  {
    name: "Resolve the pull request's head branch",
    id: "pr-branch",
    if: "inputs.type == 'pr'",
    shell: "bash",
    env: { GH_TOKEN: "${{ github.token }}" },
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, resolvePrBranchRef, {
      repo: "${{ github.repository }}",
      number: "${{ inputs.number }}",
    })}\n`,
  },
  ["branch"] as const,
);
