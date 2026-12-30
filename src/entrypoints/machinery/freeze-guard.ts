#!/usr/bin/env bun
/** The shape of the workflows' freeze question: it has no answer yet. */
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface FreezeGuardArgs {
  number: string | number;
  control?: string;
}

export const ref = defineScript<FreezeGuardArgs>(import.meta.url);

function main(): void {
  writeStepOutput({ frozen: "unanswered" });
}

if (import.meta.main) main();
