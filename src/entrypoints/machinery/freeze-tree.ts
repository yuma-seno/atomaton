#!/usr/bin/env bun
/**
 * freeze-tree.ts — apply `!freeze`: write the mark, then stop every run under the node.
 *
 * Usage:
 *   freeze-tree.ts --number N --comment-id ID
 */
import { parseArgs } from "node:util";
import { mostRecentAgentOn } from "../../adapters/github/agent-on-issue.ts";
import { commentOn, commentOnWithIdDetailed } from "../../adapters/github/ops/comment.ts";
import { freezeStopBody } from "../../adapters/github/freeze-gate.ts";
import { FREEZE_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { openClaimOn } from "../../adapters/github/thread.ts";
import { readWorkTree } from "../../adapters/github/work-tree.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface FreezeTreeArgs {
  number: string | number;
  /** The command comment. */
  "comment-id": string | number;
}

export const ref = defineScript<FreezeTreeArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { number: { type: "string" }, "comment-id": { type: "string" } },
  });
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const root = Number(values.number ?? "");
  if (!repo || !Number.isInteger(root) || root <= 0) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo freeze-tree.ts --number N --comment-id ID");
    process.exit(2);
  }

  // The mark goes first: from here nothing new starts, so the tree read next is complete
  // but for runs already on their way, and those stop at their claim.
  const mark = commentOnWithIdDetailed(
    repo,
    root,
    withLLMContext(
      "exclude",
      [
        FREEZE_TAG.write("requested"),
        `Atomaton: #${root} and the work under it is frozen. Nothing is started there, and commands typed there are not accepted, until \`!unfreeze\` is commented on #${root}.`,
      ].join("\n"),
    ),
  );
  if (mark.id === null) {
    console.error(`::error::could not freeze #${root}: ${mark.stderr || mark.stdout}`);
    process.exit(1);
  }

  const { nodes, problems } = readWorkTree(repo, root);
  for (const problem of problems) console.error(`::warning::${problem}`);
  for (const node of nodes) {
    try {
      // A parked node only waits; starting it at `!unfreeze` would be wrong.
      const open = openClaimOn(repo, node.number);
      if (open === undefined || open.parked) continue;
      const agent = mostRecentAgentOn(repo, node.number);
      if (agent === "" || !commentOn(repo, node.number, freezeStopBody(Number(mark.id), agent, root))) {
        console.error(`::warning::could not tell the run on #${node.number} to stop.`);
      }
    } catch (error) {
      console.error(`::warning::could not read #${node.number}: ${(error as Error).message}`);
    }
  }
}

if (import.meta.main) main();
