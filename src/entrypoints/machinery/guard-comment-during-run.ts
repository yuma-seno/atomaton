#!/usr/bin/env bun
/**
 * guard-comment-during-run.ts — While the ball is with an agent on this node, a new
 * human comment would otherwise sit unseen until the current run finishes (or worse,
 * race a slash-command dispatch against the in-flight run). Instead: delete the
 * comment immediately and notify its author via mention so they know to wait and
 * re-comment once the run concludes. The comment's text is read back BEFORE the
 * delete and folded into the notice inside a `<details>` block, so what somebody
 * spent time writing survives on the page instead of vanishing with the comment --
 * tagged `atomaton:quotes`, so the machinery reads the notice as a quotation rather
 * than as its own speech. No-ops quietly (leaves the comment alone) when the ball is
 * with a person.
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
 * second command: it is not one the machinery would act on either.
 *
 * Two gates keep the rule from answering comments the machinery would not have read:
 * `--parsed` (the parse step ran -- it does not for somebody who is not a repository
 * member) and `--state` (a closed node's commands belong to the closed guard, which
 * keeps the comment because nothing is running). A caller that passes neither gets no
 * commands rule: the comment stays, which is the side that loses nothing.
 *
 * A comment whose FIRST command is `/stop` is not read here at all -- the workflow
 * skips this step for it (`control != 'stop'`), because a stop has to reach a running
 * agent. That comment's other commands are the stop path's to report: `request-stop.ts`
 * names them in its receipt and says they were not acted on (#297).
 *
 * ## Why the thread rather than the label
 *
 * This used to read the `atomaton/in-progress` label, which the runner sets — and
 * before that, the thread's last event, where an unclaimed command read as the
 * agent's. What it reads now is the turn, in both of the shapes it takes: a run that
 * has claimed it (`atomaton:took`), and — since #965 — a request the machinery has put
 * down that no run has claimed yet (a dispatch on its way, a validation's own hold). Both
 * are a turn a person's comment would race, and #965 is the second window being read as
 * one: before it, that window read as a person's, so a comment posted during validation
 * stayed up with no run to reach (measured on PR #964). See `domain/work/thread.ts`'s
 * `ShapedThread.holder` and `commentWouldBeRemoved`, which is the one rule this and every
 * other reader of the shaping share.
 *
 * The notice below names WHO holds the turn — a run that claimed it, the machinery's own
 * hold on a request nobody has taken up yet, or a park on the subtree — and never "the
 * label is active" (#965). Naming the label told a person to remove it and re-comment,
 * which does nothing: the decision never read the label, and `commentWouldBeRemoved` still
 * finds the last turn event "asked" and deletes the comment anyway. Observed on #17.
 * Naming whose turn it is has the same duty in each of its three shapes: say which wait
 * the person is in.
 *
 * ## The claim is not the whole question (#462)
 *
 * A claim outlives its run when the run dies without reporting, and the claim alone then
 * says "an agent is working" on a node where nothing is running and nothing is coming —
 * so this guard deleted every comment a person wrote, on a node nobody could reach. The
 * run the claim names is asked about directly, and a `stale` lock keeps the comment:
 * `domain/work/stale-lock.ts` is that judgement, shared with the claim path and the
 * dispatch hold so none of them can disagree about who is working. An unreadable run
 * status is not stale — the delete stays the conservative answer when nobody can tell.
 *
 * Usage:
 *   guard-comment-during-run.ts --number N --comment-id ID --commenter LOGIN
 * Writes `blocked=true|false` to $GITHUB_OUTPUT.
 */
import { parseArgs } from "node:util";
import { gh, ghRead } from "../../adapters/github/gh.ts";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly } from "../../adapters/github/tags.ts";
import { commentWouldBeRemoved, type ThreadLock } from "../../adapters/github/thread.ts";
import type { ThreadHolder } from "../../domain/work/thread.ts";
import { lockAbandoned, runLivenessOn } from "../../adapters/github/node-lock.ts";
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
}

export const ref = defineScript<GuardCommentDuringRunArgs>(import.meta.url);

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
 * The reason names whose the turn is, because the waits differ (#965): a park resumes
 * when the children finish, an agent hands back when its run ends, the machinery hands
 * back when the run it asked for takes the turn, and a validation hands back when its
 * checks conclude. One sentence for all of them would tell somebody to wait for something
 * that is not what they are waiting for.
 */
function noticeBody(opts: {
  mention: string;
  /** Why the comment was taken away; when both hold, the commands are the actionable one. */
  several: boolean;
  /** Whether the thread rule would also have removed it, so the notice can say to wait too. */
  removed: boolean;
  /** Whether the hold is a PARK — a `waiting` ending, a subtree in flight (#208). */
  parked: boolean;
  /** Whether the hold is a validation waiting on its checks (#937, #965). */
  awaitingChecks: boolean;
  /** Who holds the turn, for the reason when it is neither (#965). */
  holder: ThreadHolder;
  /** The commands the comment carried, as they were written, when `several`. */
  commands: string[];
  deleted: boolean;
  couldNotRead: boolean;
  original: string;
  commentId: string | number;
}): string {
  const quote = opts.deleted && !opts.couldNotRead && opts.original !== "";
  const what = opts.deleted
    ? "Your comment was removed because"
    : "Your comment could not be removed, and will not be acted on, because";
  const reason = opts.several
    ? `it carries more than one command (${opts.commands.join(", ")}). Atomaton acts on one command per ` +
      "comment: it acts on the first and drops the rest, and which one won is not visible on the page. " +
      "Comment each command on its own, with what you want done on the lines under it."
    : opts.parked
      ? "this node's agent parked the turn on the agents working under it, and the ball comes back when " +
        "they finish and the parent resumes. Nothing here reaches anyone before then, so please comment " +
        "again once the parent has picked the work back up."
      : opts.awaitingChecks
        ? "the machinery is holding the turn on this issue/PR for the checks a validation is waiting on, " +
          "and what happens next is their verdict. Please comment again once the turn is back with a person."
        : opts.holder === "machine"
          ? "the machinery holds the turn on this issue/PR: a run has been asked for here and has not taken " +
            "it up yet. Please wait until the turn is back with a person, then comment again."
          : "the ball is with an agent on this issue/PR: a run has claimed the turn and has not handed it back yet. " +
            "Please wait for that to finish, then comment again.";
  const lines = [
    LLM_CONTEXT_TAG.write("exclude"),
    ...(quote ? [QUOTES_TAG.write(Number(opts.commentId))] : []),
    `${opts.mention}${what} ${reason}`,
  ];
  if (opts.several && opts.removed) {
    lines.push(
      "",
      "A run also holds the turn on this issue/PR right now, so a comment would not reach anyone until it comes back.",
    );
  }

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
    },
  });

  if (!values.number || !values["comment-id"]) {
    console.error("usage: guard-comment-during-run.ts --number N --comment-id ID --commenter LOGIN [--parsed true] [--state open]");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";

  // The body decides both rules, and decides the commands rule before the thread rule
  // is even asked. Read once, up front: the comment still exists here, and after the
  // DELETE its text is gone. A failed read leaves the commands unknown; the notice says
  // so if it is removed for the other reason (below), and the thread rule still decides.
  const readBack = ghRead("api", `repos/${repo}/issues/comments/${values["comment-id"]}`, "--jq", ".body");
  const couldNotRead = readBack.code !== 0;
  const original = couldNotRead ? "" : readBack.stdout ?? "";
  // Counted as prose (#311), the same way the entry parses and the thread reads: a
  // command inside a fenced sample would be acted on by nothing, so refusing the
  // comment for it would punish a quotation. The rule refuses what would be dropped;
  // a fenced line is not dropped, because it was never picked up.
  const commands = commandsIn(proseOnly(original)).map(commandLabel);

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
  const several = parsed && !closed && commands.length > 1;

  // The second rule is `shapedThread`'s, applied to the whole thread in order: a person's
  // comment is removed when the turn was NOT a person's WHEN IT ARRIVED — a claim open,
  // or an event rule naming a run working or coming, the machinery's own hold included
  // (#965). The comment is judged at its own position in that walk, not by removing it
  // and asking whose turn the rest leaves — judged by exclusion, a `/agent` command
  // posted seconds AFTER the comment being judged moved the turn first, and an ordinary
  // comment written on a person's turn was deleted for racing a run that started
  // after it was written (#206). See `commentWouldBeRemoved`.
  //
  // Comments alone, not the body: a pull request body naming a reviewer is a request
  // the validation dispatch is already handling, and deleting a person's comment on
  // the strength of it would tell them to wait for a run their comment was not racing.
  //
  // Asked even when the commands rule already decides, because a person about to split
  // the comment in two needs to know the ball is with an agent as well — otherwise they
  // post the first half, it is refused by this same guard, and they are told the other
  // reason a comment later.
  let hold: { removed: boolean; parked: boolean; awaitingChecks: boolean; holder: ThreadHolder; lock?: ThreadLock } = {
    removed: false,
    parked: false,
    awaitingChecks: false,
    holder: "person",
  };
  try {
    hold = commentWouldBeRemoved(repo, values.number, values["comment-id"]);
  } catch (e) {
    // A failed read is not "the ball is with a person" when this is the only rule in
    // play. This script exists to keep a comment out of a race with a running agent, so
    // the answer it could not determine must not be the one that lets the comment
    // through. When the commands rule already removes it, the turn does not have to be
    // known to answer, so the comment is not left alone over a failed read.
    if (!several) {
      console.error(`Could not read the thread on #${values.number}, so this cannot tell whose turn it is: ${e}`);
      process.exit(1);
    }
    console.error(`Could not read the thread on #${values.number} (${e}); removing the comment for its commands`);
  }
  // ## The third question is the GATE, and it is not the decision (#462, #1146)
  //
  // What this guard DOES — whether the comment goes, and what the notice says — was decided
  // above, out of the thread alone (`commentWouldBeRemoved`: the shaping's holder). What
  // follows is a different question: may the machinery act on that answer at all. It is the
  // gate, and the only thing that answers it is the run infrastructure's word, through the
  // canonical fact (`runLivenessOn` — the same shape the canonical read carries as
  // `runLiveness`, #1144). No timer and no second thread read stands in for either half:
  // the decision rode one read of the thread, and the gate rides the fact made from it.
  //
  // ## Is the run that claimed the turn still there? (#462)
  //
  // The claim alone says an agent TOOK the turn, and every reader here has treated it as
  // "an agent is working" until an ending answers the same ask. A run that dies without
  // reporting leaves the claim standing, and then this guard removes every comment a
  // person writes — on a node where nothing is running and nothing is coming. The run the
  // claim names is asked about directly (`actions/runs/{id}`), and a finished one keeps
  // the comment AND lets the dispatch go: the node has no live turn, so the comment is an
  // ordinary turn starter rather than an interruption.
  //
  // ## The same question with no claim at all (#986)
  //
  // The other way a node holds a turn nobody is coming for is a REQUEST — the hand-off's
  // result comment, a dispatch marker, a person's command — that no run took up, because
  // the dispatch that would have started one never fired (#984). `lockAbandoned` asks
  // `#985`'s standing-ask judgement for that shape too, with this run excluded from the
  // run listing that answers it, so the comment is kept there as well: the person's next
  // command is the very thing the guard was removing, and it is the only way the node gets
  // unstuck.
  //
  // Deliberately only the ANSWERED `release` counts. A run status that could not be read is
  // not "finished" — removing a live run's comments is the harm this guard exists to
  // prevent — and a park whose collection may still be coming, or with work still open
  // under it, is not released either: the aggregation resumes a live park and reads what
  // was written during the wait. A request whose run listing could not be answered, or
  // that is younger than the grace, keeps the current answer too: `unknown` is not `dead`.
  // `domain/work/stale-lock.ts` is the one judgement, shared with the dispatch hold
  // (`latestRequestOn`) and the claim path.
  let abandoned = false;
  if (hold.removed && hold.lock !== undefined) {
    try {
      // The fact is the canonical one, so this guard asks the same run question every
      // other reader does, through the same reads: the claim's own run for a lock a claim
      // or a park holds, and the node's presence for a request no run took up. The run this
      // guard is a step of is excluded from that listing by `askingRunId` — counting it
      // would answer "a run is coming" with the read that is asking (#985's review finding).
      abandoned = lockAbandoned(
        repo,
        values.number,
        hold.lock,
        runLivenessOn(repo, Number(values.number), hold.lock.claim),
        Date.now(),
      );
    } catch (e) {
      // `lockAbandoned` answers false for a failed run read; this catches anything
      // unexpected, and it keeps the comment: the conservative side is the one that does
      // not delete.
      console.error(`Could not check whether the run holding #${values.number} is still going; keeping the comment: ${e}`);
    }
  }
  const removed = hold.removed && !abandoned;
  // Said only when the comment is really kept. A comment carrying more than one command is
  // deleted for that reason whatever the lock is doing — a separate refusal, and a line
  // claiming "this comment is kept" beside a deletion would be wrong.
  if (hold.removed && abandoned && !several) {
    const stale =
      hold.holder === "machine"
        ? "the request standing on the node has no run behind it"
        : "the run that claimed the node's turn has finished with its claim still standing";
    console.error(
      `#${values.number}'s lock is stale — ${stale} — so the lock is abandoned and this ` +
        "comment is kept; the next dispatch heals the thread on read",
    );
  }
  // A parked hold reads differently from a running one, and the person who wrote
  // during a park needs the resume moment named rather than a run they would wait
  // for in vain (#208).
  const parked = hold.parked;

  if (!removed && !several) {
    writeStepOutput({ blocked: false });
    return;
  }

  const { code: delCode, stdout: delOut, stderr: delErr } = gh(
    "api", "--method", "DELETE", `repos/${repo}/issues/comments/${values["comment-id"]}`,
  );
  const deleted = delCode === 0;
  if (!deleted) {
    console.error(`Warning: failed to delete comment #${values["comment-id"]} on #${values.number}: ${delErr || delOut}`);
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
  const notice = commentOnDetailed(
    repo,
    values.number,
    noticeBody({
      mention,
      several,
      commands,
      removed,
      parked,
      awaitingChecks: hold.awaitingChecks,
      holder: hold.holder,
      deleted,
      couldNotRead,
      original,
      commentId: values["comment-id"],
    }),
  );

  // Written either way: `blocked=true` is what keeps the deleted command from being
  // dispatched, and the comment is gone whether or not the notice landed.
  writeStepOutput({ blocked: true });
  if (!notice.ok) {
    console.error(
      `::error::comment #${values["comment-id"]} on #${values.number} was removed ` +
        `(${several ? "more than one command" : "in-progress guard"}), but the notice telling ` +
        `${values.commenter || "(unknown)"} could not be posted: ${notice.stderr || notice.stdout}`,
    );
    process.exit(1);
  }
  console.error(
    `Deleted comment #${values["comment-id"]} on #${values.number} ` +
      `(${several ? "more than one command" : "in-progress guard"}) and notified ${values.commenter || "(unknown)"}.`,
  );
}

if (import.meta.main) main();
