#!/usr/bin/env bun
/**
 * report_pre_claim_failure.ts — the trace a run leaves when it dies before it claims
 * the turn.
 *
 * ## Why this writer exists
 *
 * Every other report a run makes is written by a step gated on the claim: "Post
 * result comment" names the ask the claim took, "Report a cancelled run" closes it,
 * and the run watch's notice matches a claim by run id. A run that dies in setup —
 * the checkout, the CLI install, the environment — claims nothing, so all of them
 * skip, and the thread says nothing at all.
 *
 * The label then lies in the one direction nobody checks. A predecessor's hand-off
 * left `atomaton/in-progress` on the node ("a successor is coming"), no successor
 * ever takes it off, and a person reading the label sees work in flight on a node
 * where nothing is running. That is the seven hours this script is for.
 *
 * So the ending the run owed is posted from inside, before the job comes down: a turn
 * comment addressed to a person, naming this run and answering no ask — the truthful
 * record of a turn that claimed none, which is what `turnCommentBody` writes for a
 * zero `answers`. The label goes back to the person in the step beside this one, in
 * `manage_turn_labels.ts`, which is the only writer of both labels.
 *
 * ## Why it does not re-dispatch
 *
 * The failure that filed this was transient: a non-standard HTTP 618 from a release
 * download, four minutes after the same URL answered. A retry would probably have
 * carried the run straight past it. It is still not retried here, deliberately — a
 * retry needs a loop guard that outlives the run: a count of consecutive setup
 * failures per node read off the thread, and a rule for the setup that is broken
 * rather than the network. Against that, the handback this posts is the one every
 * failed run already gets, and the mention reaches a person in seconds.
 *
 * ## What it does not say
 *
 * Not which step failed: a step cannot read the name of the step before it that
 * exited non-zero, and a guessed one would be a fact the reader acts on. The run's
 * log, which the notice links, names it.
 *
 * Usage:
 *   report_pre_claim_failure.ts --number N --agent AGENT --run-id ID [--run-url URL] [--notify LOGIN]
 *
 * Requires GITHUB_REPOSITORY (owner/repo) in the environment.
 */
import { parseArgs } from "node:util";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { turnCommentBody } from "../../adapters/github/turn-comment.ts";
import { recoveryLines } from "../../domain/work/comment-command.ts";
import { mentionPrefix } from "../../domain/work/mention.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ReportPreClaimFailureArgs {
  number: string | number;
  agent: string;
  /** This run, so the ending names which run failed rather than only what. */
  "run-id"?: string;
  "run-url"?: string;
  /** Who to mention; resolved from the thread when the run died before that step. */
  notify?: string;
}

export const ref = defineScript<ReportPreClaimFailureArgs>(import.meta.url);

/**
 * The notice's words, apart from the tags `turnCommentBody` puts above them.
 *
 * It says what the run did NOT do, because everything a reader might assume — that a
 * commit landed, that a report is coming, that "in progress" on the label means
 * something — is answered by that one fact. The recovery lines are the two ways a
 * person resumes, the same two every failed run offers.
 */
export function preClaimFailureNotice(agent: string, runUrl: string, notify = ""): string[] {
  return [
    `${mentionPrefix(notify)}this run failed before it took the turn — no further run is coming for it.`,
    "",
    "No agent ran for it, so it decided nothing and nothing of its own was committed or",
    "merged. The step that failed is the one named in its log:",
    runUrl,
    "",
    ...recoveryLines(agent),
  ];
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      agent: { type: "string" },
      "run-id": { type: "string" },
      "run-url": { type: "string" },
      notify: { type: "string" },
    },
  });

  if (!values.number || !values.agent) {
    console.error(
      "usage: report_pre_claim_failure.ts --number N --agent AGENT --run-id ID [--run-url URL] [--notify LOGIN]",
    );
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";

  // The run may have died before the step that resolves who to tell, so an empty
  // value is resolved here, through the same function that step uses — a failure
  // nobody is told about is the state this script exists to end. Best effort: a
  // thread that cannot be read costs the mention, never the comment.
  let notify = (values.notify ?? "").trim();
  if (!notify) {
    try {
      notify = resolveNotify(repo, Number(values.number));
    } catch (error) {
      console.error(`::warning::could not resolve who to notify: ${(error as Error).message}`);
    }
  }

  const body = turnCommentBody({
    ended: "done",
    audience: "person",
    agent: values.agent,
    // No `answers`: the run claimed no ask, and the tag's zero is its answer to
    // nothing. Deriving one from `inputs.ask` would answer a turn this run never took.
    run: Number(values["run-id"] ?? 0) || 0,
    body: preClaimFailureNotice(values.agent, values["run-url"] ?? "", notify).join("\n"),
  });

  const posted = commentOnDetailed(repo, Number(values.number), body);
  if (!posted.ok) {
    // The thread is the only record this step owns, and it now has none. Red, so the
    // run's own log says why, since the node will not.
    console.error(
      `::error::could not post the failed run's ending on #${values.number}: ${posted.stderr || posted.stdout}`,
    );
    process.exitCode = 1;
  }
}

if (import.meta.main) main();
