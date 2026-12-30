#!/usr/bin/env bun
/**
 * unfreeze-tree.ts — apply `!unfreeze`: lift the freeze and start again what it stopped.
 *
 * Usage:
 *   unfreeze-tree.ts --number N --comment-id ID
 */
import { defineScript } from "./lib/script-ref.ts";

export interface UnfreezeTreeArgs {
  number: string | number;
  /** The command comment. */
  "comment-id": string | number;
}

export const ref = defineScript<UnfreezeTreeArgs>(import.meta.url);

function main(): void {}

if (import.meta.main) main();
