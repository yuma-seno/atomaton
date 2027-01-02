#!/usr/bin/env bun
/**
 * prune-rescue-branches.ts — delete the rescue branches of issues and pull requests
 * that are closed.
 *
 * A rescue branch is deleted by the run that next completes on its node. A node closed
 * without another run has none, so the patrol sweeps: an agent's own close raises no
 * event, and a run stopped by a close saves after it. A sweep over every rescue branch
 * rather than over the nodes just closed, so a missed one is caught on the next pass.
 *
 * A node whose state cannot be read keeps its branch. Never fails the job.
 *
 * Env: GH_TOKEN, GITHUB_REPOSITORY
 */
import { unfinishedNeeds } from "../../adapters/github/unfinished.ts";
import { leftFrozen } from "../../adapters/github/freeze-gate.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { restandWear, type NodeWear } from "../../adapters/github/node-snapshot.ts";
import type { Fresh } from "../../adapters/github/fresh.ts";
import { deleteBranchFromView } from "../../adapters/github/node-writes.ts";
import { RESCUE_PREFIX, rescueNodeOf } from "../../domain/work/rescue.ts";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript(import.meta.url);

/** Closed by a stop or returned unfinished: the branch is picked up from. A failed read keeps it. */
function mayGoOn(repo: string, number: number): boolean {
  try {
    return unfinishedNeeds(repo, number) !== undefined;
  } catch (e) {
    console.log(`::warning::could not tell whether #${number} is unfinished, so its rescue branch stays: ${(e as Error).message}`);
    return true;
  }
}

function main(): void {
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const listed = ghRead("api", "--paginate", `repos/${repo}/git/matching-refs/heads/${RESCUE_PREFIX}`, "--jq", ".[].ref");
  if (listed.code !== 0) {
    console.log(`::warning::could not list the rescue branches: ${(listed.stderr || listed.stdout).trim()}`);
    return;
  }
  const nodes = new Map<number, Fresh<NodeWear>>();
  for (const line of listed.stdout.split("\n")) {
    const branch = line.trim().replace(/^refs\/heads\//, "");
    const number = rescueNodeOf(branch);
    if (number === undefined) continue;
    const node = nodes.get(number) ?? restandWear(repo, number);
    nodes.set(number, node);
    if (!node.state.known || node.state.state === "open") continue;
    if (leftFrozen(repo, number, "deleting the rescue branch of")) continue;
    if (mayGoOn(repo, number)) continue;
    const deleted = deleteBranchFromView(node, branch);
    if (deleted.code !== 0) console.log(`::warning::could not delete ${branch}: ${(deleted.stderr || deleted.stdout).trim()}`);
    else console.error(`prune-rescue-branches: deleted ${branch} (#${number} is closed)`);
  }
}

if (import.meta.main) main();
