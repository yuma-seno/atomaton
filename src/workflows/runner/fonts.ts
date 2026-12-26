/**
 * The fonts an agent draws with: restored, completed, saved and installed before it starts.
 *
 * Here and not in the shared `environmentSetupSteps`, which checks and deployments
 * also run. A release replaces the workflow in every repository that has Atomaton,
 * while `config.yaml` and the skills stay as the repository left them.
 *
 * Saved by its own step, before the agent starts, so the entry holds what was
 * downloaded and nothing an agent left there. Every step that waits on the network
 * is bounded and may fail; the install step then tells the run what it cannot draw.
 */
import type { Step } from "@github-actions-workflow-ts/lib";
import { AGENT_FONTS, agentFontsKey } from "../../domain/machinery/agent-fonts.ts";
import { ref as fetchFontsRef } from "../../entrypoints/machinery/fetch-fonts.ts";
import { ref as installFontsRef } from "../../entrypoints/machinery/install-fonts.ts";
import { Condition, TypedOutputsStep } from "../actions/base.ts";
import { CacheRestoreAction, CacheSaveAction } from "../actions/cache.ts";
import { EXPORTED_MACHINERY, scriptCommandWithArgs } from "../actions/script-call.ts";
import { RUN_DIR } from "./paths.ts";

const cached = { path: "${{ runner.temp }}/atomaton-fonts", key: agentFontsKey(AGENT_FONTS) };
const DOWNLOADS = "${RUNNER_TEMP}/atomaton-fonts";

const restore = new CacheRestoreAction({
  name: "Restore fonts",
  id: "fonts-restore",
  "timeout-minutes": 2,
  "continue-on-error": true,
  with: cached,
});

const fetchStep = new TypedOutputsStep<"complete">(
  {
    name: "Fetch fonts",
    id: "fonts-fetch",
    "timeout-minutes": 3,
    "continue-on-error": true,
    shell: "bash",
    run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, fetchFontsRef, { dir: DOWNLOADS })}\n`,
  },
  ["complete"],
);

// Not after a restore that failed: the save would wait on the same cache service.
const save = new CacheSaveAction({
  name: "Save fonts",
  if: Condition.is(restore.rawOutcome, "success")
    .and(Condition.isNot(restore.rawOutputs["cache-hit"], "true"))
    .and(Condition.is(fetchStep.rawOutputs.complete, "true")),
  "timeout-minutes": 2,
  "continue-on-error": true,
  with: cached,
});

const install = new TypedOutputsStep({
  name: "Install fonts",
  "continue-on-error": true,
  shell: "bash",
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, installFontsRef, { from: DOWNLOADS, session: `${RUN_DIR}/session.json` })}\n`,
});

export const fontSteps: Step[] = [restore, fetchStep, save, install];
