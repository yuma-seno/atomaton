/**
 * unfreeze.ts — which node gets an agent again once a freeze is lifted, read from its thread.
 *
 * Pure.
 */
import { requestOf, type RequestEntry } from "./request.ts";

export interface ThawEntry extends RequestEntry {
  /** The freeze told a run here to stop (`FREEZE_STOP_TAG`). */
  readonly freezeStop?: { readonly freeze: number; readonly agent: string };
}

/**
 * The agent to start on a node after the freeze `freeze` is lifted: the one that freeze
 * stopped, or the one a hand-off refused during it names. `entries` are oldest first.
 */
export function agentAfterUnfreeze(entries: readonly ThawEntry[], freeze: number): string | undefined {
  // A command does not count: one typed during the freeze is not accepted.
  const request = requestOf(entries.filter((entry) => entry.command === undefined));
  if (request?.to === "agent" && request.state === "waiting") {
    // A run that took the node since has superseded the hand-off, and one that waits on
    // checks is the validation's to advance.
    const since = entries.slice(entries.findIndex((entry) => entry.id === request.ask) + 1);
    if (!since.some(tookTheNode)) return request.when.kind === "none" ? request.addressee : undefined;
  }
  const at = entries.findLastIndex((entry) => entry.freezeStop?.freeze === freeze);
  if (at < 0) return undefined;
  const after = entries.slice(at + 1);
  // `refused` is what `!unfreeze` itself writes under a command, so it says nothing of the run.
  if (after.some((entry) => tookTheNode(entry) || !["stopped", "refused", undefined].includes(entry.ended?.verb))) return undefined;
  return entries[at]!.freezeStop!.agent;
}

function tookTheNode(entry: ThawEntry): boolean {
  return entry.dispatches === true || entry.tookAsk !== undefined;
}
