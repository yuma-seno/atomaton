#!/usr/bin/env bun
/**
 * fetch-fonts.ts — complete the set of font files, downloading what the cache did not restore.
 *
 * Usage: fetch-fonts.ts --dir DIR
 *
 * Writes `complete` as a step output. The cache is saved only on `true`: a key is
 * never rewritten, so a partial set saved under it would be downloaded around on
 * every later run.
 */
import { parseArgs } from "node:util";
import { AGENT_FONTS } from "../../domain/machinery/agent-fonts.ts";
import { fetchFonts } from "./lib/font-files.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface FetchFontsArgs {
  dir: string;
}

export const ref = defineScript<FetchFontsArgs>(import.meta.url);

async function download(url: string): Promise<Uint8Array> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

async function main(): Promise<void> {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { dir: { type: "string" } } });
  if (!values.dir) {
    console.error("usage: fetch-fonts.ts --dir DIR");
    process.exit(2);
  }
  const missing = await fetchFonts(AGENT_FONTS, values.dir, download);
  console.log(`fetch-fonts: ${AGENT_FONTS.length - missing.length} of ${AGENT_FONTS.length} files verified`);
  writeStepOutput({ complete: missing.length === 0 });
}

if (import.meta.main) await main();
