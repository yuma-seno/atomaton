/**
 * unfreeze.ts — which node gets an agent again once a freeze is lifted, read from its thread.
 *
 * Pure.
 */
import type { RequestEntry } from "./request.ts";

export interface ThawEntry extends RequestEntry {
  /** The freeze told a run here to stop (`FREEZE_STOP_TAG`). */
  readonly freezeStop?: { readonly freeze: number; readonly agent: string };
}

/**
 * The agent to start on a node after the freeze `freeze` is lifted: the one that freeze
 * stopped, or the one a hand-off refused during it names. `entries` are oldest first.
 */
export function agentAfterUnfreeze(_entries: readonly ThawEntry[], _freeze: number): string | undefined {
  return undefined;
}
