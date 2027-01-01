#!/usr/bin/env bun
/**
 * manage-dispatch-loop.ts — decide whether the agent chain is getting anywhere.
 *
 * The I/O half. The decision is `domain/work/progress.ts`'s: a chain stops when an agent
 * keeps calling itself, or two keep calling each other, without a commit.
 *
 * Usage:
 *   manage-dispatch-loop.ts --number 123 [--repo owner/name]
 *
 * Writes `loop_limit_reached=true|false` and `stop_reason=<sentence>` to $GITHUB_OUTPUT,
 * which the workflow's guard and `decide-turn-ending` read.
 *
 * No longer takes `--session`. Nothing is written back: the count is derived, so
 * there is nothing to persist and nothing for a stale session to contradict. Old
 * sessions still carry `metadata.github_context.auto_dispatch_count`; it is dead
 * and nothing reads it.
 */
import { parseArgs } from "node:util";
import { stopReason, trailingHandoffs, type ChainComment, type Handoff } from "../../domain/work/progress.ts";
import { listComments, shapeComment } from "../../adapters/github/thread.ts";
import { AGENT_TAG, CHANGED_TAG, DISPATCHED_BY_TAG, DISPATCH_TAG, LLM_CONTEXT_TAG, NEXT_ON_RED_TAG, NEXT_TAG, TOOK_TAG, isResultComment } from "../../adapters/github/tags.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface ManageDispatchLoopArgs {
  number: string | number;
  repo?: string;
}

export const ref = defineScript<ManageDispatchLoopArgs>(import.meta.url);

/**
 * The hand-off a comment records, if it is a result comment naming a successor that did
 * not push. `isResultComment` sorts out a quotation, a fenced sample and a park on child
 * work, all of which look like one from the outside.
 *
 * Where the comment names a second agent for red checks, which of the two ran is read from
 * `newer`, the hand-off that followed. With none yet, a sender naming itself for red counts
 * as calling itself, or a run that hands on and changes nothing would never reach a limit.
 */
function handoffOf(body: string, newer?: Handoff): Handoff | undefined {
  if (!isResultComment(body) || CHANGED_TAG.readProse(body) === "yes") return undefined;
  const from = AGENT_TAG.readProse(body);
  const green = NEXT_TAG.readProse(body);
  const red = NEXT_ON_RED_TAG.readProse(body);
  const ranRed = red !== undefined && red === (newer === undefined ? from : newer.from);
  const to = ranRed ? red : green;
  return from !== undefined && to !== undefined ? { from, to } : undefined;
}

/**
 * The target's comments, oldest first, reduced to what the decision reads.
 *
 * `--paginate` (inside the shared `listComments`) because a long-running issue passes
 * 100 comments, and the count is read from the END of the list: a truncated read would
 * silently drop the recent runs, which are the only ones that matter.
 *
 * A failed read returns an empty list, which counts no hand-offs and
 * lets the chain continue. That is the wrong direction for a safety limit, and it is
 * deliberate: this bounds a loop that wastes model runs, and refusing to hand off
 * because GitHub was briefly unreachable would stop work that is going fine. The
 * caller logs it so a run that could not check says so.
 */
function readComments(repo: string, number: string): { comments: ChainComment[]; read: boolean; error?: string } {
  try {
    return {
      // The shaped body, not the posted one (#1192). The reader below asks a tag
      // question of every body it walks -- `isResultComment` and the rest -- and a
      // person's prose is prose: a tag they typed while explaining the format is not a
      // run's record, and the shaping is the one place that drops it (`withoutTags`).
      comments: listComments(repo, number).map((comment) => ({ body: shapeComment(comment).body })),
      read: true,
    };
  } catch (error) {
    return { comments: [], read: false, error: error instanceof Error ? error.message : String(error) };
  }
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      repo: { type: "string" },
    },
  });

  const number = values.number ?? "";
  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  if (!number || !repo) {
    console.error("usage: manage-dispatch-loop.ts --number N [--repo owner/name]");
    process.exit(2);
  }

  const { comments, read, error } = readComments(repo, number);
  if (!read) {
    console.error(
      `::warning::could not read comments on ${repo}#${number}: ${error}. ` +
        "The count of hand-offs started again from zero, so the chain's limits were not checked against the earlier runs.",
    );
  }

  // The records of a run being started sit between any two results, so ending on them
  // would hold every count at 1. A marker another agent wrote (`dispatched-by`) is not
  // one of those records, and ends the walk.
  const handoffs = trailingHandoffs(
    comments,
    handoffOf,
    (body) =>
      LLM_CONTEXT_TAG.readProse(body) === "exclude" &&
      (TOOK_TAG.hasProse(body) || DISPATCH_TAG.hasProse(body)) &&
      !DISPATCHED_BY_TAG.hasProse(body),
  );
  const decision = stopReason(handoffs);

  writeStepOutput({
    loop_limit_reached: decision.stop,
    stop_reason: decision.reason ?? "",
  });
  console.error(`Trailing hand-offs without a commit: ${handoffs.length} (stop=${decision.stop})`);
}

if (import.meta.main) main();
