#!/usr/bin/env bun
/**
 * parse-comment-command.ts — Parse a GitHub comment and extract either a
 * slash-command agent name and optional session mode, or a control command, from
 * any line.
 *
 * Human commands must occupy their own line: `/engineer` or
 * `/engineer recover`. Instructions belong on following lines. Internal
 * dispatch comments remain accepted for automation.
 *
 * The syntax itself is `domain/work/comment-command.ts`, shared with the thread reader
 * and with the refusal that keeps an agent from writing a command into a body.
 *
 * Env: ATOMATON_COMMENT_ID (the comment the payload points at), GITHUB_REPOSITORY, GH_TOKEN
 * Writes `parsed`, `matched`, `agent`, `control`, `session_mode`, `error`, and `commands`
 * (how many command lines the prose holds, which the guard's commands rule counts) to
 * $GITHUB_OUTPUT. `parsed` is `true` whenever this script ran -- a step that does not
 * run leaves every output empty, and a comment with no command in it writes
 * `matched=false`, so the guard cannot tell those apart without it.
 *
 * ## Who may start a run
 *
 * A person's comment is parsed only when its author can write to the repository
 * (`domain/work/author-membership.ts`); the workflow's `if:` cannot ask an API, and the
 * event's `author_association` is not trusted. For anyone else's command the step writes nothing,
 * which is exactly what a step that did not run looks like -- `parsed` stays empty, so the
 * guard's commands rule (#217) does not refuse them for what the machinery never read. A
 * machinery comment (a Bot with the dispatch marker, which the workflow's `if:` already
 * required) is not asked about.
 *
 * A comment with no command line in it is not asked about either: the permission only
 * decides whether a command is acted on, and there is none. Every comment on the
 * repository reaches this step, and most of them are remarks, so asking for each one spent
 * a call on an answer nothing reads. Such a comment writes `parsed=true` with nothing
 * matched whoever wrote it; the only rule that reads `parsed` without a command is the
 * guard's commands rule, and it needs two commands to speak.
 *
 * ## Why the comment is read back instead of taken from the payload
 *
 * `ATOMATON_COMMENT_BODY` used to carry `event.comment.body` straight in, which is the
 * comment as it was when the event fired. A comment edited in between is a command the
 * thread no longer holds -- `recover` turned into something else, an agent name corrected,
 * the command deleted -- and the entry would act on the version nobody can see. The payload
 * is trusted for the POINTER only (which comment); the words come from the thread, where
 * every other reader gets them (`adapters/github/node-body.ts`).
 *
 * A read that fails stops the step. Answering "no command" would start nothing and say
 * nothing, which is exactly what a body nobody could read must not look like
 * (`restore-agent-session.ts` refuses the same way over a session it could not read).
 */
import { proseOnly } from "../../adapters/github/tags.ts";
import { readComment } from "../../adapters/github/node-body.ts";
import { authorCanWrite } from "../../adapters/github/author-can-write.ts";
import { commandsIn, parseCommentCommand } from "../../domain/work/comment-command.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

function main(): void {
  const commentId = (process.env.ATOMATON_COMMENT_ID ?? "").trim();
  if (!commentId) {
    console.error("parse-comment-command: ATOMATON_COMMENT_ID is not set; there is no comment to read");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const read = readComment(commentId, repo);
  if (!read.known) {
    throw new Error(`could not read comment ${commentId} to find a command in it: ${read.why}`);
  }

  // Read as prose (#311): a `/engineer` inside a fenced code block is somebody
  // quoting the command format, and the thread readers do not take it for a request
  // either. The entry and the thread must answer "is this a command" the same way,
  // or a run starts on an ask the thread cannot see.
  const body = proseOnly(read.body);
  const commands = commandsIn(body).length;
  if (commands > 0 && read.type !== "Bot" && !authorCanWrite(repo, read.login)) {
    console.error(`parse-comment-command: ${read.login} cannot write to ${repo}, so the comment is not read`);
    return;
  }
  const { agent, control, sessionMode, error } = parseCommentCommand(body);
  const matched = agent ? "true" : "false";

  // `parsed` says this step RAN, which `matched` cannot: a step that does not run
  // leaves every output empty, and so does a comment with no command in it. The
  // guard's commands rule turns on the difference -- a comment from somebody who is
  // not a repository member is never read here, so it must not be refused for what it
  // would have asked for (#217).
  writeStepOutput({ parsed: true, matched, agent, control, session_mode: sessionMode, error, commands });
}

if (import.meta.main) main();
