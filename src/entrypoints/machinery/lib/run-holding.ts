/**
 * run-holding.ts — whether a live agent run holds a node, read through `standNode`
 * (#1051, #2352).
 *
 * Uses the same `standNode` snapshot as the comment guard and `!stop`, so a claim whose
 * run is gone reads as `idle` instead of `run`. A failed read is `unknown` rather than
 * `idle`: turning "nobody could tell" into "nothing is there" would tell a person no run
 * was working while one was.
 */
import { readNodeSnapshot } from "../../../adapters/github/node-snapshot.ts";
import type { LiveRunListing } from "../../../adapters/github/run-status.ts";
import { standNode } from "../../../domain/work/node-standing.ts";
import type { RunHolding } from "../../../domain/work/work-tree.ts";

/** Whether a live agent run holds `number` now, read by this call. */
export function runHoldingOn(source: {
  repo: string;
  number: string | number;
  listing?: LiveRunListing;
}): RunHolding {
  const standing = standNode(readNodeSnapshot(source.repo, Number(source.number), source.listing), Date.now());
  if (standing.kind === "unreadable") {
    console.error(`::warning::could not read #${source.number}: ${standing.why}`);
    return "unknown";
  }
  if (standing.kind === "contradiction") {
    return standing.findings.some((finding) => finding.kind === "two-runs") ? "run" : "idle";
  }
  return standing.turn.holder === "agent" ? "run" : "idle";
}
