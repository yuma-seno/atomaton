/**
 * Keeping a run's uncommitted work: put an earlier run's back before the agent, snapshot
 * beside it, and save or discard after it. See `entrypoints/machinery/rescue-work-tree.ts`.
 */

import { TypedOutputsStep } from "../actions/base.ts";
import { EXPORTED_MACHINERY, scriptCommandWithArgs } from "../actions/script-call.ts";
import { ref as rescueRef } from "../../entrypoints/machinery/rescue-work-tree.ts";
import { RESCUE_DIR, RUN_DIR } from "./paths.ts";
import { claimTurnStep, hasTurn } from "./prepare.ts";
import { finishStep } from "./report.ts";

const PID_FILE = `${RESCUE_DIR}/watch.pid`;

/**
 * After everything that writes the session before the agent, since this appends to it;
 * and last among the things that touch the checkout, so environment setup does not run
 * what an unfinished run left in it.
 */
export const restoreRescueStep = new TypedOutputsStep({
  name: "Restore the work an unfinished run left",
  if: `${hasTurn} && ${claimTurnStep.rawOutputs.claimed} == 'true'`,
  shell: "bash",
  env: { GH_TOKEN: "${{ github.token }}" },
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, rescueRef, {
    mode: "restore",
    dir: RESCUE_DIR,
    worktree: "$GITHUB_WORKSPACE",
    number: "${{ inputs.number }}",
    agent: "${{ inputs.agent }}",
    "run-id": "${{ github.run_id }}",
    session: `${RUN_DIR}/session.json`,
  })}\n`,
});

/**
 * A background process, on the terms of the stop watcher: it holds a token, as the
 * runner user, which no tool server runs as. `setsid` gives it a group, so the step that
 * ends it takes a push in flight with it.
 */
export const startRescueWatcherStep = new TypedOutputsStep({
  name: "Save the work tree periodically",
  if: `${hasTurn} && ${claimTurnStep.rawOutputs.claimed} == 'true'`,
  shell: "bash",
  env: { GH_TOKEN: "${{ github.token }}" },
  run: `setsid nohup ${scriptCommandWithArgs(EXPORTED_MACHINERY, rescueRef, {
    mode: "watch",
    dir: RESCUE_DIR,
  })} > "${RESCUE_DIR}/watch.log" 2>&1 &
echo $! > "${PID_FILE}"
`,
});

/**
 * `always()`, and before the steps that write the run's comment, which carry what this
 * says. A cancelled or failed agent step publishes no ending word, which keeps the work.
 */
export const finishRescueStep = new TypedOutputsStep({
  name: "Save or discard the unfinished work",
  if: "always()",
  shell: "bash",
  env: { GH_TOKEN: "${{ github.token }}" },
  run: `if [ -f "${PID_FILE}" ]; then
  kill -- "-$(cat "${PID_FILE}")" 2>/dev/null || true
  cat "${RESCUE_DIR}/watch.log" || true
fi
${scriptCommandWithArgs(EXPORTED_MACHINERY, rescueRef, {
  mode: "finish",
  dir: RESCUE_DIR,
  "ended-because": finishStep.outputs.ended_because,
})}
`,
});
