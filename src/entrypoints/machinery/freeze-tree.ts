#!/usr/bin/env bun
/**
 * freeze-tree.ts — apply `!freeze`: write the mark, then stop every run under the node.
 *
 * Usage:
 *   freeze-tree.ts --number N --comment-id ID
 */
import { defineScript } from "./lib/script-ref.ts";

export interface FreezeTreeArgs {
  number: string | number;
  /** The command comment. */
  "comment-id": string | number;
}

export const ref = defineScript<FreezeTreeArgs>(import.meta.url);

function main(): void {}

if (import.meta.main) main();
