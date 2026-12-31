/**
 * The agent job's two caches of its own: each restored, and saved before the pull
 * request's tree has run anything (#2503). The caller places the halves.
 */
import { ref as fetchRerankerRef } from "../../entrypoints/machinery/fetch-reranker.ts";
import { MODEL_CACHE_DIR } from "../../domain/machinery/model-cache.ts";
import { CONFIG_FILE as CONFIG_FILE_PATH, TOOL_PACKAGES_FILE } from "../../domain/machinery/machinery-layout.ts";
import { Condition, TypedOutputsStep } from "../actions/base.ts";
import { CacheRestoreAction, CacheSaveAction } from "../actions/cache.ts";
import { MACHINERY_DIR } from "../actions/machinery-checkout.ts";
import { EXPORTED_MACHINERY, scriptCommandWithArgs } from "../actions/script-call.ts";
import { TOOL_CACHE, TOOL_CACHE_INPUT } from "./paths.ts";
import { rerankerModelStep } from "./prepare.ts";

// npm's download cache, which the global installs of the MCP server packages fill.
const npm = {
  path: "~/.npm",
  key: `mcp-npm-\${{ hashFiles('${MACHINERY_DIR}/${TOOL_PACKAGES_FILE}', '${MACHINERY_DIR}/${CONFIG_FILE_PATH}') }}`,
};

export const restoreNpmCache = new CacheRestoreAction({
  name: "Restore MCP server package downloads",
  id: "npm-cache",
  with: { ...npm, "restore-keys": "mcp-npm-" },
});

export const saveNpmCache = new CacheSaveAction({
  name: "Save MCP server package downloads",
  if: Condition.isNot(restoreNpmCache.rawOutputs["cache-hit"], "true"),
  with: npm,
});

// A model that changed still starts from the last one's directory rather than an empty
// one: transformers.js keys its files by model name, so the old weights are inert.
const reranker = { path: `${TOOL_CACHE_INPUT}/${MODEL_CACHE_DIR}`, key: rerankerModelStep.outputs.cache_key };

export const restoreRerankerCache = new CacheRestoreAction({
  name: "Restore the reranker model",
  id: "reranker-cache",
  with: { ...reranker, "restore-keys": "atomaton-reranker-" },
});

// A download that fails costs the run nothing: the search server downloads it again.
export const fetchRerankerStep = new TypedOutputsStep({
  name: "Download the reranker model",
  id: "reranker-fetch",
  if: Condition.isNot(restoreRerankerCache.rawOutputs["cache-hit"], "true"),
  "timeout-minutes": 5,
  "continue-on-error": true,
  shell: "bash",
  run: `${scriptCommandWithArgs(EXPORTED_MACHINERY, fetchRerankerRef, { dir: `${TOOL_CACHE}/${MODEL_CACHE_DIR}` })}\n`,
});

export const saveRerankerCache = new CacheSaveAction({
  name: "Save the reranker model",
  if: Condition.isNot(restoreRerankerCache.rawOutputs["cache-hit"], "true").and(
    Condition.is(fetchRerankerStep.rawOutcome, "success"),
  ),
  with: reranker,
});
