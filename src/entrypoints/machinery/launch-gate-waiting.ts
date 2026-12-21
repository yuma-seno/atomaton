#!/usr/bin/env bun
/**
 * launch-gate-waiting.ts -- exits 0 when a launch is held for CI on the parent's thread,
 * and 1 when none is or the thread cannot be read.
 *
 * `atomaton-check` asks this before it starts the `launch-gate` job, so the job -- and its
 * concurrency group -- is not part of every agent pull request's CI, whose head is the
 * agent's own `atomaton/issue-N`. Unreadable counts as none: the patrol settles a record
 * the job never saw.
 */
import { parseArgs } from "node:util";
import { gateEntries } from "../../adapters/github/launch-gate-thread.ts";
import { listComments } from "../../adapters/github/thread.ts";
import { gateStanding } from "../../domain/work/launch-gate.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface LaunchGateWaitingArgs {
  repo: string;
  parent: string;
}

export const ref = defineScript<LaunchGateWaitingArgs>(import.meta.url);

/** Whether the newest launch record on the thread is still unsettled. */
export function launchIsWaiting(comments: Parameters<typeof gateEntries>[0]): boolean {
  const standing = gateStanding(gateEntries(comments));
  return standing !== undefined && standing.done === undefined;
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { repo: { type: "string" }, parent: { type: "string" } } });
  try {
    process.exit(launchIsWaiting(listComments(values.repo ?? "", values.parent ?? "")) ? 0 : 1);
  } catch (error) {
    console.error(`[launch-gate-waiting] ${(error as Error).message}`);
    process.exit(1);
  }
}

if (import.meta.main) main();
