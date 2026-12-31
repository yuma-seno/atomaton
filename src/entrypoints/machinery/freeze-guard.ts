#!/usr/bin/env bun
/**
 * freeze-guard.ts — whether the node an event came from is frozen, asked by the workflows
 * a close or a comment starts, ahead of every step that writes.
 *
 * A chain that could not be read is not "frozen": the event is handled as it would be.
 *
 * Usage: freeze-guard.ts --number N [--control NAME]
 * Env: GITHUB_REPOSITORY, GH_TOKEN
 * Writes to $GITHUB_OUTPUT: frozen
 */
import { parseArgs } from "node:util";
import { freezeOn, freezeOnThread } from "../../adapters/github/freeze-gate.ts";
import { readStartChain } from "../../adapters/github/start-chain.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface FreezeGuardArgs {
  number: string | number;
  /** The `!` command a comment carried. `unfreeze` on the frozen node itself passes. */
  control?: string;
}

export const ref = defineScript<FreezeGuardArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { number: { type: "string" }, control: { type: "string" } },
  });
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(values.number ?? "");
  if (!repo || !Number.isInteger(number) || number <= 0) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo freeze-guard.ts --number N");
    process.exit(2);
  }
  const state = freezeOn(repo, number);
  let holder = state.kind === "frozen" ? state.node : undefined;
  if (values.control === "unfreeze" && holder === number) {
    // Its own freeze does not stop it from being lifted; one further up does.
    holder = readStartChain(repo, number)
      .slice(1)
      .find((node) => node.read && freezeOnThread(repo, node.number).kind === "frozen")?.number;
  }
  const frozen = holder !== undefined;
  if (frozen) console.error(`[freeze] #${holder} is frozen, so nothing is done about #${number}`);
  writeStepOutput({ frozen });
}

if (import.meta.main) main();
