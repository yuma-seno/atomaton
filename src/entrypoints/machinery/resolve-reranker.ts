#!/usr/bin/env bun
/**
 * resolve-reranker.ts — which cross encoder this run will load, as the cache key
 * that keeps its weights between runs.
 *
 * The search server starts loading its reranker the moment it starts, and the
 * weights are hundreds of megabytes, so the runner caches them. A cache entry is never
 * rewritten, so the key has to name everything that decides the files -- model, revision
 * and dtype -- and nothing else: an unrelated setting must not throw the weights away.
 *
 * Usage:
 *   resolve-reranker.ts
 *
 * Writes `cache_key=<key>` to $GITHUB_OUTPUT.
 */
import { getReranker } from "../../adapters/runner/config.ts";
import { RERANKER_DTYPE, type RerankerRef } from "../../adapters/runner/reranker-weights.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

/**
 * The cache key for a reranker. `/` and `:` in a model name or a revision fold to `-`.
 *
 * The workflow restores with no `restore-keys`: an entry saved under a shorter key may
 * hold half a model, and would be saved again under this one.
 */
function rerankerCacheKey({ model, revision }: RerankerRef): string {
  return `atomaton-reranker-${`${model}-${revision}`.replace(/[/:]/g, "-")}-${RERANKER_DTYPE}`;
}

function main(): void {
  const reranker = getReranker();
  console.error(`[atomaton-reranker] ${reranker ? `${reranker.model}@${reranker.revision}` : "none"}`);
  // No model downloads nothing, so the key names that rather than a weights file.
  writeStepOutput({ cache_key: reranker ? rerankerCacheKey(reranker) : "atomaton-reranker-none" });
}

if (import.meta.main) main();
