#!/usr/bin/env bun
/**
 * fetch-reranker.ts — download the reranker's weights before the runner saves their cache.
 *
 * The search server loads the model while the agent runs, and nothing saves a cache after
 * that (#2503), so the download happens here.
 *
 * Usage: fetch-reranker.ts --dir DIR
 *
 * Fails when the model cannot be loaded or a file it needs is not whole, which is what
 * keeps a partial download from being saved: a key is never rewritten.
 */
import { parseArgs } from "node:util";
import { getReranker } from "../../adapters/runner/config.ts";
import { loadRerankerWeights, verifyRerankerWeights } from "../../adapters/runner/reranker-weights.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface FetchRerankerArgs {
  dir: string;
}

export const ref = defineScript<FetchRerankerArgs>(import.meta.url);

async function main(): Promise<void> {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { dir: { type: "string" } } });
  if (!values.dir) {
    console.error("usage: fetch-reranker.ts --dir DIR");
    process.exit(2);
  }
  const reranker = getReranker();
  if (reranker === undefined) return console.log("fetch-reranker: no reranker is configured");
  await loadRerankerWeights(reranker, values.dir);
  await verifyRerankerWeights(reranker, values.dir);
  console.log(`fetch-reranker: ${reranker.model}@${reranker.revision} is in ${values.dir}`);
}

if (import.meta.main) await main();
