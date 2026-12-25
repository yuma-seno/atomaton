#!/usr/bin/env bun
/**
 * guard-comment-during-run.ts — While a live run or an unstarted request holds a node,
 * a person's new comment must not dispatch immediately, and is no longer deleted
 * (#1974 chapter 5, #2352). Instead it stays on the thread, `blocked=true` stops the
 * immediate dispatch, and a comment carrying a command gets one reply line saying it
 * will be handed on when the current run ends.
 *
 * The decision reads `standNode` (`readNodeSnapshot`), the same picture `!stop` reads.
 * A plain comment (no command) gets no reply because `standNode` never delivers one.
 *
 * ## The second rule: one command per comment (#217)
 *
 * A comment carrying more than one command is still refused by deleting it and quoting
 * its words under `atomaton:quotes`, provided the parse step ran (`--parsed true`) and
 * the node is open (`--state open`). A notice post that fails fails the step (#1126).
 *
 * Usage:
 *   guard-comment-during-run.ts --number N --comment-id ID --commenter LOGIN
 * Writes `blocked=true|false` to $GITHUB_OUTPUT.
 */
import { parseArgs } from "node:util";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { gh, ghRead } from "../../adapters/github/gh.ts";
import { readNodeSnapshot } from "../../adapters/github/node-snapshot.ts";
import { preservedCommentBlock } from "../../adapters/github/removed-comment.ts";
import { LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly } from "../../adapters/github/tags.ts";
import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
import { mentionPrefix } from "../../domain/work/mention.ts";
import { standNode, type SnapshotRead, type Standing } from "../../domain/work/node-standing.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface GuardCommentDuringRunArgs {
  number: string | number;
  "comment-id": string | number;
  commenter: string;
  /** `"true"` when the parse step ran for this comment; see the rule in the header. */
  parsed?: string;
  /** The node's `open`/`closed` state; see the rule in the header. */
  state?: string;
  /** How many command lines the parse step found in the comment's prose; see the header. */
  commands?: string;
}

export const ref = defineScript<GuardCommentDuringRunArgs>(import.meta.url);

const RECEIVED_REPLY = "受け取りました。今の run が終わったら渡します";

interface Reading {
  readonly snapshot: SnapshotRead;
  readonly standing: Standing;
}

function readStanding(repo: string, number: number): Reading {
  const snapshot = readNodeSnapshot(repo, number);
  return { snapshot, standing: standNode(snapshot, Date.now()) };
}

/**
 * Whether `commentId` arrived while the node was held by a live run or an unstarted
 * request. A comment the node is already waiting on as its own `ask` (on an idle node
 * or one waiting on its open children) is not blocked.
 */
function isHeldForComment(reading: Reading, commentId: number): boolean {
  const { snapshot, standing } = reading;
  if (standing.kind === "unreadable") return false;
  if (standing.kind === "contradiction") {
    return standing.findings.some((finding) => finding.kind === "two-runs");
  }
  if (standing.turn.holder === "agent") return true;
  if (snapshot.read && snapshot.node.runs.some((run) => run.live)) return true;
  if (standing.pending.some((write) => write.comment === commentId)) return true;
  if (standing.turn.holder === "machine" && standing.turn.ask !== undefined && standing.turn.ask !== commentId) {
    return true;
  }
  return false;
}

function turnLine(now: Reading | undefined, commentId: number): string {
  if (now === undefined || now.standing.kind === "unreadable") {
    return "The thread could not be read again before this notice was written, so this cannot say whether a run also holds the turn now.";
  }
  return isHeldForComment(now, commentId)
    ? "A run also holds the turn on this issue/PR right now, so a comment would not reach anyone until it comes back."
    : "Nothing holds the turn on this issue/PR now, so a comment posted now would reach someone.";
}

function severalNoticeBody(opts: {
  mention: string;
  heldAtArrival: boolean;
  now: Reading | undefined;
  commands: string[];
  deleted: boolean;
  couldNotRead: boolean;
  original: string;
  commentId: number;
}): string {
  const what = opts.deleted
    ? "Your comment was removed because"
    : "Your comment could not be removed, and will not be acted on, because";
  const quote = opts.deleted && !opts.couldNotRead && opts.original !== "";
  const lines = [
    LLM_CONTEXT_TAG.write("exclude"),
    ...(quote ? [QUOTES_TAG.write(opts.commentId)] : []),
    `${opts.mention}${what} it carries more than one command${opts.commands.length > 0 ? ` (${opts.commands.join(", ")})` : ""}. Atomaton acts on one command per ` +
      "comment: it acts on the first and drops the rest, and which one won is not visible on the page. " +
      "Comment each command on its own, with what you want done on the lines under it.",
  ];
  if (opts.heldAtArrival) lines.push("", turnLine(opts.now, opts.commentId));
  if (quote) {
    lines.push("", ...preservedCommentBlock(opts.original));
  } else if (opts.deleted && opts.couldNotRead) {
    lines.push("The text of that comment could not be read back before it was removed, so it is not preserved here.");
  }
  return lines.join("\n");
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      "comment-id": { type: "string" },
      commenter: { type: "string" },
      parsed: { type: "string" },
      state: { type: "string" },
      commands: { type: "string" },
    },
  });

  if (!values.number || !values["comment-id"]) {
    console.error("usage: guard-comment-during-run.ts --number N --comment-id ID --commenter LOGIN [--parsed true] [--state open]");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(values.number);
  const commentId = Number(values["comment-id"]);
  const parsed = values.parsed === "true";
  const closed = values.state === "closed";
  const commandCount = Number(values.commands ?? "0");
  const several = parsed && !closed && commandCount > 1;

  // Closed nodes belong to `closed-guard`: `standNode` never delivers on a closed node,
  // and refusing two commands there is left to that guard as well.
  if (closed) {
    writeStepOutput({ blocked: false });
    return;
  }

  const arrived = readStanding(repo, number);
  if (arrived.standing.kind === "unreadable" && !several) {
    console.error(`Could not read #${values.number}, so this cannot tell whose turn it is: ${arrived.standing.why}`);
    process.exit(1);
  }
  const held = arrived.standing.kind !== "unreadable" && isHeldForComment(arrived, commentId);

  if (!several) {
    if (!held) {
      writeStepOutput({ blocked: false });
      return;
    }
    writeStepOutput({ blocked: true });
    if (commandCount >= 1) {
      const reply = [LLM_CONTEXT_TAG.write("exclude"), RECEIVED_REPLY].join("\n");
      const posted = commentOnDetailed(repo, values.number, reply);
      if (!posted.ok) {
        console.error(
          `::warning::comment #${values["comment-id"]} on #${values.number} was kept, but the receipt reply failed: ${posted.stderr || posted.stdout || "no output"}`,
        );
      }
    }
    console.error(`Kept comment #${values["comment-id"]} on #${values.number} while a run or request holds the node.`);
    return;
  }

  // #217: more than one command in one comment.
  const readBack = ghRead("api", `repos/${repo}/issues/comments/${values["comment-id"]}`, "--jq", ".body");
  const couldNotRead = readBack.code !== 0;
  const original = couldNotRead ? "" : readBack.stdout ?? "";
  const commands = commandsIn(proseOnly(original)).map(commandLabel);

  const { code: delCode, stdout: delOut, stderr: delErr } = gh(
    "api", "--method", "DELETE", `repos/${repo}/issues/comments/${values["comment-id"]}`,
  );
  const deleted = delCode === 0;
  if (!deleted) {
    console.error(`Warning: could not delete comment #${values["comment-id"]} on #${values.number} (${delErr || delOut || "no output"}). The comment stays and its notifications continue.`);
  }

  const now = held ? readStanding(repo, number) : arrived;
  const notice = commentOnDetailed(
    repo,
    values.number,
    severalNoticeBody({
      mention: mentionPrefix(values.commenter),
      heldAtArrival: held,
      now,
      commands,
      deleted,
      couldNotRead,
      original,
      commentId,
    }),
  );

  writeStepOutput({ blocked: true });
  if (!notice.ok) {
    console.error(
      `::error::comment #${values["comment-id"]} on #${values.number} was removed ` +
        `(more than one command), but the notice telling ` +
        `${values.commenter || "(unknown)"} could not be posted: ${notice.stderr || notice.stdout || "no output"}. ` +
        "The comment is gone and the author has not been told, so let them know by hand.",
    );
    process.exit(1);
  }
  console.error(
    `Deleted comment #${values["comment-id"]} on #${values.number} ` +
      `(more than one command) and notified ${values.commenter || "(unknown)"}.`,
  );
}

if (import.meta.main) main();
