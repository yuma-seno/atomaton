#!/usr/bin/env bun
/**
 * guard-comment-during-run.ts — While the machinery holds the turn on this node, a new
 * human comment would sit unseen until the run finishes (or race a slash-command dispatch
 * against it). Instead: delete the comment immediately and notify its author via mention so
 * they know to wait and re-comment. The comment's text is read back BEFORE the delete and
 * folded into the notice inside a `<details>` block, so what somebody spent time writing
 * survives on the page -- tagged `atomaton:quotes`, so the machinery reads the notice as a
 * quotation rather than as its own speech.
 *
 * The notice is the only account of a comment that is already gone, so a post that fails
 * fails the step (#1126). It used to be a fire-and-forget write whose result was dropped:
 * the comment was deleted, the person was told nothing, and the step went green over it.
 * The delete cannot be undone by then, so the red step is the signal that sends somebody
 * to the log line naming the comment that went.
 *
 * ## The second rule: one command per comment (#217)
 *
 * A comment carrying two commands is refused the same way, whoever's turn it is. The
 * machinery acts on the FIRST one (`parseCommentCommand`) and reads the rest as prose,
 * so a `/engineer` followed by a `/reviewer` silently starts one agent and loses the
 * other -- and the person cannot see which of two requests won. Refused, the comment
 * is deleted and the notice says which commands it carried and that each belongs in its
 * own comment. A malformed first line counts too: the parser stops there, so the valid
 * command under it is lost exactly as silently and the person is only ever told about
 * the first line's error. The commands are counted with the same line reader the
 * dispatch uses, so a directive quoted inside somebody's prose (`> /engineer`) is not a
 * second command: it is not one the machinery would act on either. The parse step has
 * just read the comment and counts them (`--commands`), so the count is not read again
 * here; the body is read only for a comment about to be removed, whose words the notice
 * keeps and whose commands it names.
 *
 * Two gates keep the rule from answering comments the machinery would not have read:
 * `--parsed` (the parse step answered -- it leaves `parsed` empty for a command from
 * somebody who cannot write to the repository; a comment with no command is parsed for
 * anyone, and has no commands for the rule to count) and `--state` (a closed node's commands belong to the closed guard, which
 * keeps the comment because nothing is running). A caller that passes neither gets no
 * commands rule: the comment stays, which is the side that loses nothing.
 *
 * A comment whose FIRST command is `/stop` is not read here at all -- the workflow
 * skips this step for it (`control != 'stop'`), because a stop has to reach a running
 * agent. That comment's other commands are the stop path's to report: `request-stop.ts`
 * names them in its receipt and says they were not acted on (#297).
 *
 * ## The turn
 *
 * `standNode` answers whose turn it is (`domain/work/node-standing.ts`), judged on the
 * comments written before this one, so a command posted after it cannot take it down
 * (#206). The comment is removed when the turn is the machinery's and it is waiting for
 * something other than checks: a command given while only CI is awaited is taken up.
 * Labels are not read. A turn that cannot be read removes nothing and fails the step.
 *
 * Usage:
 *   guard-comment-during-run.ts --number N --comment-id ID --commenter LOGIN
 * Writes `blocked=true|false` to $GITHUB_OUTPUT.
 */
import { parseArgs } from "node:util";
import { freezeOn } from "../../adapters/github/freeze-gate.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { commentFromView, commentOnDetailed, deleteComment, deleteCommentFromView } from "../../adapters/github/ops/comment.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly } from "../../adapters/github/tags.ts";
import { restand, type SnapshotOptions } from "../../adapters/github/node-snapshot.ts";
import type { Turn } from "../../domain/work/node-standing.ts";
import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
import { mentionPrefix } from "../../domain/work/mention.ts";
import { preservedCommentBlock } from "../../adapters/github/removed-comment.ts";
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

function turnOn(repo: string, number: string | number, options: SnapshotOptions): Fresh<NodeRef & { readonly turn: Turn }> {
  const standing = restand(repo, Number(number), options);
  if (standing.kind === "unreadable") throw new Error(standing.why);
  return { repo, number: String(number), turn: standing.turn, fresh: standing.fresh };
}

/** The one rule: whether a person's comment arriving on this turn is taken down. */
function removes(turn: Turn): boolean {
  return turn.holder === "machine" && turn.on !== "checks";
}

/** The turn as it reads when the notice is written, or why that read failed. */
type AtPosting = { readonly known: true; readonly turn: Turn } | { readonly known: false; readonly why: string };

function heldNow(now: AtPosting): boolean {
  return now.known && removes(now.turn);
}

/**
 * The notice's first sentence: why this comment was taken away (or kept), in the present
 * tense of the read taken as the notice was written.
 *
 * Three shapes, each saying what actually happened (#1050):
 *
 *   - the turn is held now: the reason is the wait it actually is. This is the only shape that speaks of a run in the present tense, and the read
 *     behind it is the one taken moments ago.
 *   - the turn is nobody's now: the admission is that it WAS held when the comment arrived,
 *     and the read says so. A run that finished during the DELETE handed the turn back, and
 *     a notice still saying "has not handed it back yet" would be false in the one sentence
 *     the person reads about their own comment.
 *   - the read failed: said, because neither of the other two is what a failed read found.
 *     Answering "still held" keeps a deleted comment's owner waiting for nothing; answering
 *     "handed back" says a run ended that nobody saw end. This guard's standing rule is that
 *     a read which did not come back is not the convenient answer, and that holds here too.
 */
function opening(opts: {
  mention: string;
  deleted: boolean;
  several: boolean;
  commands: string[];
  now: AtPosting;
}): string {
  const what = opts.deleted
    ? "Your comment was removed because"
    : "Your comment could not be removed, and will not be acted on, because";
  if (opts.several)
    return (
      `${opts.mention}${what} it carries more than one command${opts.commands.length > 0 ? ` (${opts.commands.join(", ")})` : ""}. Atomaton acts on one command per ` +
      "comment: it acts on the first and drops the rest, and which one won is not visible on the page. " +
      "Comment each command on its own, with what you want done on the lines under it."
    );
  if (!opts.now.known)
    return (
      `${opts.mention}${what} a run was still working here when it arrived. The thread could not be read again before this ` +
      `notice was written, so it is not known whether that run is still going (${opts.now.why}).`
    );
  if (!heldNow(opts.now))
    return `${opts.mention}${what} a run was still working here when it arrived. That run has ended and the turn is free, so please comment again.`;
  return `${opts.mention}${what} ${holdWait(opts.now.turn)} ${STOP_HINT}`;
}

/** The one way out a person has; `!stop` ends a run that is going or has been asked for. */
const STOP_HINT = "To take the turn back yourself, comment `!stop`.";

function holdWait(turn: Turn): string {
  return turn.holder === "machine" && turn.on === "start"
    ? "a run has been requested here and has not started yet. Please wait until it has finished, " +
        "then comment again."
    : "an agent is running here. Please wait for it to finish, then comment again.";
}

/**
 * The second reason a comment can be taken away — the turn, for a comment refused for its
 * commands — in the same present tense, from the same read (#965, #1050).
 */
function turnLine(now: AtPosting): string {
  if (!now.known)
    return "The thread could not be read again before this notice was written, so this cannot say whether a run also holds the turn now.";
  return heldNow(now)
    ? "A run also holds the turn on this issue/PR right now, so a comment would not reach anyone until it comes back."
    : "Nothing holds the turn on this issue/PR now, so a comment posted now would reach someone.";
}

/**
 * The notice's body, tags first, with the removed comment's text where it was preserved.
 *
 * The text goes in inside `<details>`, so a person can open what took them time to
 * write and copy it back once the run ends -- instead of the notice saying only that
 * the words were taken away. It is not model context: the notice stays
 * `llm-context=exclude`, so the guard keeps doing its one job (nothing joins a run
 * mid-turn) while the person gets their text back.
 *
 * Three cases, each saying what actually happened:
 *
 *   - Comment deleted and body read back: the `<details>` block, and the
 *     `atomaton:quotes` tag naming the comment the quotation came from. The tag is
 *     what makes the fold read the notice as a QUOTATION rather than as the machinery
 *     speaking -- see `domain/work/thread.ts`'s `quoted`.
 *   - Comment deleted but the body could not be read: one line saying so. Presenting
 *     the notice as complete when the text is gone would be the loss this exists to
 *     prevent, wearing a message that claims otherwise.
 *   - Delete failed: no quotation. The comment is still on the page; quoting it here
 *     would be showing it twice.
 *
 * `now` is the turn as it reads at THIS moment, not as it read when the comment arrived
 * (#1050): the notice is written after the DELETE, and the sentence a person reads about
 * their own comment has to be about the thread as it is when they read it.
 */
function noticeBody(opts: {
  mention: string;
  /** Why the comment was taken away; when both hold, the commands are the actionable one. */
  several: boolean;
  /** Whether the thread rule would also have removed it, so the notice can say to wait too. */
  heldAtArrival: boolean;
  /** Whose turn it is, read as this notice was written (#1050). */
  now: AtPosting;
  /** The commands the comment carried, as they were written, when `several`. */
  commands: string[];
  deleted: boolean;
  couldNotRead: boolean;
  original: string;
  commentId: string | number;
}): string {
  const quote = opts.deleted && !opts.couldNotRead && opts.original !== "";
  const lines = [
    LLM_CONTEXT_TAG.write("exclude"),
    ...(quote ? [QUOTES_TAG.write(Number(opts.commentId))] : []),
    opening({ mention: opts.mention, deleted: opts.deleted, several: opts.several, commands: opts.commands, now: opts.now }),
  ];
  if (opts.several && opts.heldAtArrival) lines.push("", turnLine(opts.now));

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
      // `true` when the parse step ran for this comment -- it does not run for a person
      // who is not a repository member -- so the commands rule only speaks where the
      // command would have been read.
      parsed: { type: "string" },
      // The node's state; a closed node's commands are the closed guard's to answer.
      state: { type: "string" },
      // The parse step's count of the command lines in the comment, from the read it made.
      commands: { type: "string" },
    },
  });

  if (!values.number || !values["comment-id"]) {
    console.error("usage: guard-comment-during-run.ts --number N --comment-id ID --commenter LOGIN [--parsed true] [--state open]");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";

  // The rules only reach a comment the machinery would have read. A command from
  // somebody who is not a repository member is refused by the parse step (which does not
  // run), and a command on a closed node is the closed guard's to answer -- it keeps the
  // comment, on the grounds that nothing is running, and deleting it here would take
  // that answer away with a reason that does not hold. `parsed` is the parse step's own
  // word that it ran (see `parse-comment-command.ts`); a caller that passes nothing gets
  // no commands rule, which is the side that keeps the comment.
  const parsed = values.parsed === "true";
  const closed = values.state === "closed";

  // The first rule: a comment carrying two commands starts one and loses the rest.
  // Refused whoever's turn it is — nothing about the turn makes the second request
  // reachable — as long as it would have been read at all.
  //
  // The count is the parse step's, from the comment it read a moment ago, counted as prose
  // (#311) the way the entry parses and the thread reads: a command inside a fenced sample
  // would be acted on by nothing, so refusing the comment for it would punish a quotation.
  // No count — a parse step that did not run, or a caller that passes none — is none.
  const several = parsed && !closed && Number(values.commands ?? "0") > 1;

  // The second rule is the turn's, judged on the thread before this comment. Asked even
  // when the commands rule already decides, because a person about to split the comment in
  // two needs to know a run holds the turn as well.
  let arrived: Fresh<NodeRef & { readonly turn: Turn }> | undefined;
  try {
    arrived = turnOn(repo, values.number, { before: Number(values["comment-id"]) });
  } catch (e) {
    // "Could not tell" is not "nothing is running": the step fails, so the comment stays
    // and no agent is started. When the commands rule already removes the comment, the turn
    // does not have to be known.
    if (!several) {
      console.error(`Could not tell whose turn #${values.number} is: ${(e as Error).message}`);
      process.exit(1);
    }
    console.error(`Could not tell whose turn #${values.number} is (${(e as Error).message}); removing the comment for its commands`);
  }
  const removed = arrived !== undefined && removes(arrived.turn);

  if (!removed && !several) {
    writeStepOutput({ blocked: false });
    return;
  }

  // Asked only here, where something is about to be written. A frozen tree keeps the
  // comment and hears nothing; a chain that could not be read keeps it too.
  const freeze = freezeOn(repo, Number(values.number));
  if (freeze.kind === "frozen") {
    console.error(`[freeze] #${freeze.node} is frozen, so comment #${values["comment-id"]} on #${values.number} was left alone`);
    writeStepOutput({ blocked: true });
    return;
  }

  // The words, read back now that the comment is going: the comment still exists here,
  // and after the DELETE its text is gone. A comment that stays is not read again — its
  // words are on the page. A failed read is said in the notice rather than guessed past.
  const readBack = ghRead("api", `repos/${repo}/issues/comments/${values["comment-id"]}`, "--jq", ".body");
  const couldNotRead = readBack.code !== 0;
  const original = couldNotRead ? "" : readBack.stdout ?? "";
  const commands = commandsIn(proseOnly(original)).map(commandLabel);

  // With no turn read, the command count alone decided the removal, so there is no view.
  const { code: delCode, stdout: delOut, stderr: delErr } =
    freeze.kind === "unknown"
      ? { code: 1, stdout: "", stderr: `whether a freeze holds it could not be read: ${freeze.why}` }
      : arrived
        ? deleteCommentFromView(arrived, values["comment-id"])
        : deleteComment(repo, values["comment-id"]);
  const deleted = delCode === 0;
  if (!deleted) {
    console.error(`Warning: could not delete comment #${values["comment-id"]} on #${values.number} (${delErr || delOut || "no output"}). The comment stays and its notifications continue.`);
  }

  // ## The turn, read again (#1050)
  //
  // Everything above judged the thread as it stood when the comment ARRIVED. A run can
  // finish while the comment is being deleted, so the notice's present tense is read here,
  // over the whole thread but for the comment itself. A failed read is said as one.
  let now: AtPosting;
  let view: Fresh<NodeRef> | undefined;
  try {
    const read = turnOn(repo, values.number, { without: Number(values["comment-id"]) });
    view = read;
    now = { known: true, turn: read.turn };
  } catch (e) {
    console.error(`Could not read the thread on #${values.number} again before writing the notice: ${e}`);
    now = { known: false, why: (e as Error).message };
  }

  // Says which of the two actually happened. Telling someone their comment was
  // removed when it is still on the page — and will not be parsed as a command
  // either, since `blocked=true` suppresses that — leaves them waiting for a run
  // that is not coming, with the evidence in front of them saying otherwise.
  const mention = mentionPrefix(values.commenter);
  // Tagged out of the model's context, like every other notice addressed to a
  // person. This one is posted DURING a run, on the issue that run is working on,
  // so an untagged copy is read by that very agent as something it was told --
  // when what it actually says is that somebody else was asked to wait.
  //
  // The post is checked, and a failure fails the step. This notice is the ONLY account
  // of a comment that is already gone: a person whose words were taken away and who is
  // told nothing reads the empty page as a malfunction, and a step that went green over
  // it is the machinery saying there is nothing to look at. The comment is not restored
  // here -- it cannot be -- so the red step is the whole signal, and it is what brings
  // somebody to the log that says which comment went.
  const body = noticeBody({
      mention,
      several,
      commands,
      heldAtArrival: removed,
      now,
      deleted,
      couldNotRead,
      original,
      commentId: values["comment-id"],
  });
  // A notice that says the thread could not be read is decided from no view.
  const notice = view ? commentFromView(view, body) : commentOnDetailed(repo, values.number, body);

  // Written either way: `blocked=true` is what keeps the deleted command from being
  // dispatched, and the comment is gone whether or not the notice landed.
  writeStepOutput({ blocked: true });
  if (!notice.ok) {
    console.error(
      `::error::comment #${values["comment-id"]} on #${values.number} was removed ` +
        `(${several ? "more than one command" : "in-progress guard"}), but the notice telling ` +
        `${values.commenter || "(unknown)"} could not be posted: ${notice.stderr || notice.stdout || "no output"}. ` +
        "The comment is gone and the author has not been told, so let them know by hand.",
    );
    process.exit(1);
  }
  console.error(
    `Deleted comment #${values["comment-id"]} on #${values.number} ` +
      `(${several ? "more than one command" : "in-progress guard"}) and notified ${values.commenter || "(unknown)"}.`,
  );
}

if (import.meta.main) main();
