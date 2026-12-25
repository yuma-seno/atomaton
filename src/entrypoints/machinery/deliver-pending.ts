#!/usr/bin/env bun
/**
 * deliver-pending.ts — hand a person's write that waited out a run to its agent
 * (`due: deliver` of `standNode`, #1974 chapter 5).
 *
 * Runs as a step at the end of a runner job so a command kept by the comment guard
 * during that run is handed on once the run finishes. Reads the thread first to skip
 * the full snapshot when no human command arrived during a busy period.
 */
import { parseArgs } from "node:util";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { listComments } from "../../adapters/github/comment-list.ts";
import { isNodeType } from "../../domain/work/node-type.ts";
import { deliverPending, mightHavePendingCommand } from "./lib/deliver-pending.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface DeliverPendingArgs {
  number: string | number;
  type: string;
}

export const ref = defineScript<DeliverPendingArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      type: { type: "string" },
    },
  });

  if (!values.number || !values.type || !isNodeType(values.type)) {
    console.error("usage: deliver-pending.ts --number N --type issue|pr");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(values.number);
  const type = values.type;

  let comments;
  try {
    comments = listComments(repo, number);
  } catch (error) {
    console.error(`::warning::deliver-pending: could not read comments on #${number}: ${(error as Error).message}`);
    return;
  }
  const entries = comments.map((comment) => ({
    id: comment.id,
    body: comment.body ?? "",
    isHuman: actorOfUserType(comment.user?.type) === "person",
  }));
  if (!mightHavePendingCommand(entries)) return;

  deliverPending({ repo, number, type, comments, context: `deliver-pending #${number}` });
}

if (import.meta.main) main();
