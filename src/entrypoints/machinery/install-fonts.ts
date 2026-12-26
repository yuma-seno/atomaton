#!/usr/bin/env bun
/**
 * install-fonts.ts — place the verified fonts and tell the run what it cannot draw.
 *
 * Usage: install-fonts.ts --from DIR --session PATH
 */
import { defineScript } from "./lib/script-ref.ts";

export interface InstallFontsArgs {
  from: string;
  session: string;
}

export const ref = defineScript<InstallFontsArgs>(import.meta.url);

function main(): void {}

if (import.meta.main) main();
