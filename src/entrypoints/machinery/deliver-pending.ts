#!/usr/bin/env bun
/**
 * deliver-pending.ts — hand a person's write that waited out a run to its agent
 * (`due: deliver` of `standNode`, #1974 chapter 5).
 */
import { defineScript } from "./lib/script-ref.ts";

export interface DeliverPendingArgs {
  number: string | number;
  type: string;
}

export const ref = defineScript<DeliverPendingArgs>(import.meta.url);

function main(): void {}

if (import.meta.main) main();
