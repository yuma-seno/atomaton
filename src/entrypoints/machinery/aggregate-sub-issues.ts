#!/usr/bin/env bun
/**
 * aggregate-sub-issues.ts — Called after a PR merges and its linked
 * sub-issue's atomaton parent is known. If any sibling sub-issues are
 * still open, says so in one line — edited into the child's report when the report
 * is already on the parent's thread, posted as its own comment when it is not (see
 * `mergeProgressIntoReport`). Once all siblings are done, it re-dispatches the
 * atomaton.
 *
 * It carries nothing into the parent's session, and that is the point (#149).
 * It used to read every child's title, state and "linked pull requests" and overwrite
 * the parent's last tool message with them — a summary assembled by a different route
 * than the one the parent reads, and one whose pull request lookup was a body search
 * with no predicate behind it (`#109` matched `#1090`, and a body saying "the bug found
 * in #109" counted as a delivery). What the parent is told about its children is one
 * thing now: the report each child's own closing run posts on the parent's thread (see
 * `adapters/github/sub-issue-report.ts`). This path posts none of its own, because a
 * person merging a pull request is not a run with anything to say.
 *
 * Thin CLI wrapper around adapters/aggregation.ts's shared dispatch gate -- see that
 * module's doc comment for the other two callers of the same gate and for the
 * race between them.
 *
 * Usage:
 *   aggregate-sub-issues.ts --repo OWNER/REPO --parent N --closed-num N
 */
import { parseArgs } from "node:util";
import { defineScript } from "./lib/script-ref.ts";
import { describeGateResult, dispatchOrchestratorIfReady, needsAttention } from "../../adapters/aggregation.ts";

export interface AggregateSubIssuesArgs {
  repo: string;
  parent: string | number;
  "closed-num": string | number;
}

export const ref = defineScript<AggregateSubIssuesArgs>(import.meta.url);

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      parent: { type: "string" },
      "closed-num": { type: "string" },
    },
  });
  const repo = values.repo;
  const parent = values.parent;
  const closedNum = values["closed-num"];
  if (!repo || !parent || !closedNum) {
    console.error("usage: aggregate-sub-issues.ts --repo OWNER/REPO --parent N --closed-num N");
    process.exit(2);
  }

  console.error(`PR merged (sub-issue #${closedNum}, parent #${parent}). Checking siblings...`);

  // Nothing is excluded (#1149). This used to say "we already KNOW this sub-issue's work
  // is done, whatever GitHub's live state says" and drop `closedNum` from the count — a
  // completion the CALLER asserted, which only this route could assert. The count reads
  // the child's own record now: its merged pull request, or its completion report on the
  // parent's thread. Both are true whoever woke this gate and whenever they woke it.
  const result = await dispatchOrchestratorIfReady({
    repo,
    parent: Number(parent),
    closedNum: Number(closedNum),
    progress: true,
  });

  console.error(describeGateResult(result, Number(closedNum), Number(parent)));
  // A run that left work undone must not look green. `needsAttention` is true
  // only for the two outcomes nothing else will retry.
  if (needsAttention(result)) process.exit(1);
}

if (import.meta.main) void main();
