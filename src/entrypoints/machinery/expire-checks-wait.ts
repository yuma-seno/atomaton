#!/usr/bin/env bun
/**
 * expire-checks-wait.ts — hand a node back to a person when the wait a turn armed for
 * its required checks did not conclude (#937).
 *
 * ## What this ends
 *
 * A reviewer told by `check_merge_readiness` that a required check had not landed
 * reports that and ends `awaiting-checks`: the guard is held, the node is not a
 * person's, and one Validate PR was dispatched for the pull request. That run is where
 * the waiting happens — and it can end without ever handing the node back:
 *
 *   - `not-armed` — the dispatch itself failed (`dispatch-pr-validation.ts` exits 1),
 *     so no run is coming and nothing will ever conclude the wait.
 *   - `no-conclusion` — the validation ran and CI produced no conclusion for the head
 *     (a run queued when the wait's own ceiling arrived, one still running, or none found
 *     at all — the notice says which, see below). `decideValidationOutcome` dispatches
 *     nobody for it, by design: there is no defect for an agent to fix.
 *
 * Either way the state left behind is the same one the ending exists to prevent: a node
 * held by `atomaton/in-progress`, written `waiting` on the thread, with nothing running
 * and nobody named. #937's decision says a wait that cannot conclude expires and the
 * turn is a person's, and this is that expiry.
 *
 * ## What it re-reads before it says so (#961, shared with every handover path as #998)
 *
 * The expiry fires when a wait's ceiling arrives, and a wait can go stale before that:
 * a newer dispatch, a newer claim, a newer turn that also ended `awaiting-checks`, a
 * wait whose required checks have since concluded, or a wait expiring behind an expiry
 * notice the person has already read. Handing the node to a person with "nothing is
 * running now and nothing is queued to start" over any of those is the false hand-back
 * the whole turn model exists to prevent — observed three times on one pull request,
 * the last of them with the required checks already green, and five times on another,
 * two of them 28 seconds apart, each one the reason a person's `/reviewer` command was
 * taken down. So before it writes anything, the expiry re-reads the node through the
 * shared handover judgment (`domain/work/handback.ts`, #998) and stands down when the
 * wait is no longer the thread's outstanding business. What it maps into the judgment:
 *
 *   - the anchor is the wait's own ending: `--ask` is the comment id that must still
 *     be the thread's newest turn event, and the ask/run pair is read off that
 *     comment's ending tag — the turn this wait ends is the run that wrote the park;
 *   - the checks are scoped `passing` on the `no-conclusion` path only (`not-armed`
 *     scopes `none`): that verdict writes one failing mirror per required context, so
 *     passing mirrors were written by a later verdict's flow, which owns the hand-off.
 *     A `not-armed` expiry belongs to a wait no validation ever ran for, so nothing
 *     machinery-side stands behind a passing check — CI concluded on its own in the
 *     window between the readiness read and the expiry, which is the rest of that run,
 *     not a seconds-wide race — and the hand-back is the state #937 exists to produce,
 *     not a state to strand. The notice it posts is true there: nothing is running,
 *     and the checks the person is told to look at have their answer;
 *   - a `not-armed` expiry reaches here with no `--ask` only when the result comment was
 *     never posted: the runner's arm step exits 1 on an empty `ASK`, and that failure is
 *     what runs this expiry (`src/workflows/runner/loop.ts`). So no id names this wait's
 *     own word anywhere — not late, absent. The arm names the thread's newest turn event
 *     as its anchor, and that is a WAIVER, not a judgment: with no id of its own, the
 *     newest-event rule compares the read's answer with itself, and the in-place and
 *     supersede claim readings have no ask to look at — only a separate claim written
 *     after that event can stand it down. It used to be waived by the caller's word
 *     (`justWritten`); it is now waived by the thread's own newest event, which at least
 *     lets a separate claim stand it down (#1066). #937's hand-back is kept rather than
 *     withdrawn while there is no identity to judge it on. A `no-conclusion` expiry
 *     without an ask is a different corner: the validation it belongs to carried none,
 *     and nothing on the node says that wait is the outstanding one, so it names nothing
 *     and stands down;
 *   - a closed node stands the expiry down through the judgment (#352), and the strip
 *     of the turn labels is the expiry's write;
 *   - the newer-claim readings the judgment makes over the ask/run pair stand down
 *     where the pre-#998 local rules could not: a run that claimed the parked ask
 *     again after the wait's ending, or took it over, is a turn in flight, not one
 *     nothing is running for.
 *
 * ## The two facts the notice's own sentence is made of (#1270)
 *
 * The judgment reads the thread, and the thread carries no answer to "is a run queued or
 * going, and did CI conclude after all" — `liveRunForNode` (#1144) and the run read below
 * do. Both are asked before this expiry writes, because both make its closing claim false:
 *
 *   - a run for this node that has not finished. A dispatch posts no claim until the run
 *     starts its first step, so a run started seconds before an expiry is invisible to
 *     the thread — hisho PR #197's expiry told a person "no agent run is going or queued
 *     to start" 4s after the validation that had just dispatched one, and its claim
 *     landed 41s later. The thread could not see it; the run infrastructure could.
 *
 *     A VALIDATION run is one of those runs, and it has to be (#1318). The wait this
 *     expiry hands back is armed by the run that started the validation, so the run in
 *     flight is the very thing the wait is for — and #1316's expiry said "the validation
 *     that would have waited on them could not be started" while that validation was
 *     running. `liveRunForNode` reads the validation workflow now, and the workflow
 *     writes `#N` as its run title so the read can tell which node it is on.
 *   - the run the wait was on, concluded by the time this writes. The verdict gave up on
 *     an empty conclusion and CI recorded one afterwards; that conclusion IS the wait's
 *     answer, and a notice whose own paragraph says "the wait ended without it — so
 *     nothing read that answer" is a hand-back over a decided question. hisho PR #197 is
 *     the same write: the run concluded `failure` 13s before the notice reported it while
 *     sending the person to ask for the checks again.
 *
 * Neither check is a rule of the shared judgment: the judgment decides whether this
 * handover's WORD is still the thread's newest, and these decide whether the STATE it
 * hands over is the one the sentence claims. An unreadable run infrastructure is not
 * "no run coming" — it is an unanswered question, and the expiry stands down on it as it
 * does on an unreadable thread.
 *
 * ## What the notice says about CI (#1158)
 *
 * A `no-conclusion` notice is written seconds after the verdict that gave up waiting, and
 * those are not the same moment: in the gap the run can start, finish, or stay stuck in
 * the queue. So the notice reads that run itself, once, as it writes — `--ci-run` is the
 * id the validation reported — and says what that read answered: still queued and never
 * started, still going, finished since with a conclusion, or unreadable. A read that did
 * not answer is called that, not an absent run.
 *
 * The sentence this replaces asserted two states at once ("a run that was still going when
 * the wait ran out, or one that never reported"), so it was wrong about whichever had
 * happened, and on a queued run it said "still going" and then "nothing is queued to
 * start". The notice also says what closed the check, because the machinery's verdict —
 * not CI — is what wrote the failure standing on the head. Only the notice's facts change:
 * the hand-back decision below is untouched.
 *
 * ## Why the hand-off check is skipped
 *
 * `applyTurnLabels("with-person")` runs `ensureMergeableAtHandoff` (#632), which
 * dispatches a validation for a head whose required check is not passing. On the
 * `no-conclusion` path this validation has JUST written that check as failing (a verdict
 * that is not `passed` writes one failing run per required context), so the check would
 * dispatch a validation of the same wait, whose verdict would hand back again — a loop
 * with no stop in it. `handoffCheck: false` says so explicitly rather than inferring it;
 * see `lib/turn-labels.ts`.
 *
 * ## What it writes
 *
 * One of two records, both closing the turn the same way on the thread, both moving the
 * labels together (`in-progress` off, `waiting-for-person` on), both carrying `ended=done`
 * and no `atomaton:agent` tag — the shape `reconcile-run-ending.ts`'s settlement uses for
 * the same reason: the machinery closing a turn nobody is going to report, not an
 * agent's result.
 *
 * ## The claim the park left open (#1265)
 *
 * A turn that ended `awaiting-checks` wrote `ended=waiting answers=<ask> run=<run>`, and
 * that ending does not close the claim it answers (#208): a park keeps it open, so the
 * thread reads the ball as an agent's until something answers that ask. An expiry that
 * wrote `done answers=0` answered nothing, and the two readers then disagreed — the
 * notice told a person the turn was theirs while the thread still said the machinery held
 * it, and the guard took down the very comment the notice had invited (palm PR #110). So
 * the expiry's ending ANSWERS the parked claim whenever it can name it: the ask and run
 * come off the wait's own ending, and only when the thread still holds that exact pair is
 * the claim closed. `run=0` is the honest zero for the run field — no run wrote this
 * notice — and it is what keeps the ending from reading as the parked run's own report.
 *
 * Where the wait cannot name its claim (the ask-less `not-armed` arm, whose result comment
 * was never posted, so no id ties this wait to any ask), nothing is fabricated: the ending
 * keeps `answers=0`, and both the notice and the label follow the thread's standing instead
 * of handing the turn over.
 *
 * The first expiry for a head posts the notice, addressed to a person and tagged out of
 * the model's context like every other notice a person reads. Every later expiry for
 * the SAME head posts the return record: the tags and one sentence, none of the notice's
 * prose repeated. The person was told by the first one; what a repeat exists for is the
 * hand-back itself — the thread's newest word must stop being a `waiting` ending nothing
 * will answer, or the guard reads the node as the machinery's and takes a person's next
 * comment down while nothing runs.
 *
 * Usage:
 *   expire-checks-wait.ts --repo OWNER/REPO --number N --why not-armed|no-conclusion
 *     [--ask COMMENT_ID]
 */
import { parseArgs } from "node:util";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { takeDownDuringPark, type UnaddressedTakeDown } from "../../adapters/github/removed-comment.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { handbackStands, type HandoverAnchor } from "../../domain/work/handback.ts";
import { standingComments, type OpenClaim, type ThreadStanding } from "../../domain/work/thread-standing.ts";
import { EXPIRY_HEAD_TAG, ENDED_TAG } from "../../adapters/github/tags.ts";
import { readRunState, runFinished, type RunStateRead } from "../../adapters/github/run-status.ts";
import { runNeverStarted } from "../../domain/work/pr-validation.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { projectTurnLabels } from "../../domain/work/turn-labels.ts";
import { defineScript } from "./lib/script-ref.ts";
import { threadStandingOn } from "./lib/thread-standing.ts";

/** What the wait was for, and why it will never finish. */
export type ExpiryReason = "not-armed" | "no-conclusion";

export interface ExpireChecksWaitArgs {
  repo: string;
  number: string | number;
  why: ExpiryReason;
  /**
   * The comment this wait's `waiting` ending was written on — the ask the validation
   * this wait armed claims. It is what makes the wait identifiable on the thread, and
   * what the staleness rule (#961) is judged against.
   */
  ask?: string;
  /**
   * The run the validation was waiting on, as `validate-pull-request.ts` reported it.
   *
   * Read by this script at the moment it writes, not carried from the verdict: what the
   * notice may say about CI depends on what that run is doing NOW, and the verdict's own
   * read is already seconds old. Absent when the validation named no run.
   */
  "ci-run"?: string;
}

export const ref = defineScript<ExpireChecksWaitArgs>(import.meta.url);

const WHY: Record<ExpiryReason, string> = {
  "not-armed":
    "the validation that would have waited on them could not be started. The run's own log says why it failed",
  // Deliberately no "a run that was still going, or one that never reported": the two are
  // different events, and the notice below says which one happened from a read of that run
  // taken as the notice is written. See `noConclusionLines`.
  "no-conclusion": "the validation that waited on them came back without a conclusion from CI",
};

/**
 * What the run the validation was waiting on was doing when this notice was written.
 *
 * The expiry is posted seconds after the verdict that armed it, and that verdict's read
 * is already old by then: in the gap the run can start, finish, or sit in the queue. So
 * the expiry reads the run once, itself, and says what it read — a notice describing what
 * waits usually do was wrong about the hisho PR #116 shape, where it called a queued run
 * "still going" and denied that anything was queued in the same breath (#1158).
 *
 * `read` false is not "no run": GitHub's answer did not arrive, and `why` says what came
 * back instead. `id` empty is the arm where the validation named no run at all.
 */
export interface CiRunState extends RunStateRead {
  /** The run's id, as the validation that armed the wait named it. */
  id: string;
}

/**
 * What the thread's claim is to the notice this expiry writes (#1265).
 *
 * The expiry is the one handover whose word can ANSWER the claim a park left open, and
 * whether it does decides what the notice may say: "the turn is yours" is true only once
 * nothing holds the turn, and an ending that names no ask leaves the claim standing — the
 * guard then takes down the comment the notice just invited (palm PR #110).
 *
 * Three states, because the identity decides and never a guess:
 *
 *   - `answered` — the parked claim's own ask: the wait's ending names it and the thread
 *     still holds that exact claim, so this ending closes it;
 *   - `open` — a claim the thread holds that this wait cannot name (the ask-less
 *     `not-armed` arm): nothing is fabricated for it, and the notice says what stands;
 *   - `none` — nothing is claimed, so the person's next comment starts the next turn.
 */
export type WaitClaim =
  | { readonly state: "answered"; readonly ask: number }
  | { readonly state: "open" }
  | { readonly state: "none" };

/**
 * The notice a person reads — the first expiry for a head. Pure, so the wording is
 * testable apart from the writes.
 *
 * Addressed to whoever the node belongs to when that is known, and written without a
 * mention when it is not: a body with no `@` still says the turn is theirs, and inventing
 * a login to address would notify somebody who never asked.
 */
export function checksWaitExpiredNotice(input: {
  notify: string;
  why: ExpiryReason;
  number: string | number;
  /** The repository, for the one URL a `no-conclusion` notice carries. */
  repo: string;
  head?: string;
  takenDown?: UnaddressedTakeDown;
  /** The run the validation waited on, as read at the moment of this notice. */
  ciRun?: CiRunState;
  /**
   * What this notice does about the thread's claim (#1265) — required, because omitting it
   * is the bug: an ending written as if nothing were claimed is what told a person the turn
   * was theirs over a thread the guard still read as an agent's.
   */
  claim: WaitClaim;
}): string {
  const { notify, why, number, repo, head = "", takenDown, ciRun, claim } = input;
  const who = notify === "" ? "" : `@${notify} — `;
  const lines = [
    // The one identity the notice carries (#961): the head it was posted for, so a
    // later expiry of a different wait on the same head can see the person was
    // already told and hand back with the return record instead of this prose.
    ...(head ? [EXPIRY_HEAD_TAG.write(head)] : []),
    // `answers=<ask>` when the parked claim can be named, so the walk that folds the
    // thread sees this ending close it; `run=0` because no run wrote this (#1265).
    ...turnHeader({ ended: "done", audience: "person", ...(claim.state === "answered" ? { answers: claim.ask } : {}) }),
    `${who}a turn on #${number} ended waiting for a required check before it could decide the merge, and that wait did not finish: ${WHY[why]}.`,
    "",
    ...(why === "no-conclusion" ? noConclusionLines(repo, ciRun) : []),
    ...handoverLines(why, claim),
    ...nextStepLines(why, claim),
    ...(takenDown === undefined ? [] : ["", takenDownDuringParkLine(notify, takenDown)]),
  ];
  return lines.join("\n");
}

/**
 * What the notice says about the turn itself: handed back, or still claimed.
 *
 * Derived from the claim and not from the expiry's own verdict (#1265). The wait is over
 * either way, but where the thread still holds a claim this write could not answer, "the
 * turn is yours" is the sentence the guard contradicts by removing the comment that
 * answer invites — so the notice says what stands, and names the guard's own notice as
 * the word on when to come back, the way the take-down sentence does.
 */
function handoverLines(why: ExpiryReason, claim: WaitClaim): string[] {
  if (claim.state === "open") {
    // No "nothing is running" here: an open claim may name a run that is, and what this
    // expiry knows is that its own WAIT is over — not what the claim's run is doing.
    return [
      "The wait is over, but a claim on this node is still open: a run took this turn and no ending has answered it, and this notice is written for a wait that cannot name that ask.",
      "The guard reads the thread rather than the label, so a comment written now is taken down while that claim stands; if that happens, the guard's own notice says when to comment again.",
    ];
  }
  // Scoped to the runs a person is waiting on: a CI run can still be sitting in Actions'
  // queue while this is written, and "nothing is queued to start" over one is the
  // contradiction #1158 is about. What is true on every arm is that no agent run is
  // going or queued, which is now the run infrastructure's own answer (#1270): this
  // notice is only written after `liveRunForNode` found no unfinished run for the node —
  // a validation in flight among them (#1318).
  const nothingRunning =
    why === "no-conclusion"
      ? "Nothing here is waiting on CI any more, and no agent run is going or queued to start"
      : "Nothing is running now and nothing is queued to start";
  return [`${nothingRunning}, so the turn is yours.`];
}

/**
 * What a person does next, in the terms of the wait that just failed.
 *
 * A `no-conclusion` wait leaves a check on the head that will not lift itself: the run
 * that never concluded is read by nobody now, and the way to have the check written again
 * is a new validation. Saying that is the point of the arm — "the turn is yours" alone
 * told a person the ball was theirs while the one action that clears the failure went
 * unnamed.
 */
function nextStepLines(why: ExpiryReason, claim: WaitClaim): string[] {
  // A notice that could not close the claim must not invite a command the guard will take
  // down: the instruction waits for the claim to be answered (#1265).
  if (claim.state === "open")
    return [
      "The head commit's required checks are what to look at; `/<agent>` is what asks for",
      "the next run, once the claim above is answered.",
    ];
  return why === "no-conclusion"
    ? [
        "The head commit's required checks are what to look at, and `/<agent>` is how to have",
        "them written again: a new validation runs CI and records its result. A conclusion that",
        "lands after this notice is not one this hand-back can act on.",
      ]
    : [
        "The head commit's required checks are what to look at; `/<agent>` asks for the next",
        "run once you have decided what it should be.",
      ];
}

/**
 * What a `no-conclusion` notice says happened, and what it read about the run.
 *
 * Three facts, in the order a person needs them: the machinery closed the check (not CI,
 * which never spoke), the run's state as of this write, and — in the closing sentence of
 * the notice — what to do about it. The check sentence is the one the old text left out
 * entirely, so a reader was told "no conclusion" with a failure already standing on the
 * head and nothing saying who wrote it.
 */
function noConclusionLines(repo: string, ciRun: CiRunState | undefined): string[] {
  const closing =
    "The wait's own verdict wrote a failing check on the head commit, and nothing lifts that but a verdict that passes.";
  return [closing, "", runStateLine(repo, ciRun), ""];
}

/**
 * The run's state, in the words of the read taken as the notice was written.
 *
 * Every arm names what was READ, and none of them generalises past it: a queued run is
 * called queued, a read that failed is called a failed read rather than an absent run,
 * and a run that finished in the gap is reported with its conclusion.
 */
function runStateLine(repo: string, ciRun: CiRunState | undefined): string {
  if (ciRun === undefined || ciRun.id === "") {
    return "The validation named no CI run for this commit, so what became of the check cannot be said from here.";
  }
  const url = `https://github.com/${repo}/actions/runs/${ciRun.id}`;
  if (!ciRun.read) {
    return `The CI run the validation waited on could not be read when this notice was written, so its state is not known here — the read said: ${ciRun.why}. It is at ${url}`;
  }
  const status = ciRun.status;
  if (runFinished(status)) {
    // What the read says, not when the run got there: "it finished since the wait ended" is
    // unbacked for a run that had already finished when the validation gave up — a run that
    // ended with no conclusion is exactly that case, and it is the one this arm is for now
    // that the verdict carries the run's own `completed` (#1158). What IS backed is that the
    // wait ended without this answer.
    const answer =
      ciRun.conclusion === ""
        ? "GitHub now reports that run as finished, with no conclusion recorded"
        : `GitHub now reports that run as finished, with \`${ciRun.conclusion}\``;
    return `${answer}, and the wait ended without it — so nothing read that answer. Read it at ${url}`;
  }
  if (runNeverStarted(status)) {
    return `GitHub still had the run as \`${status}\` when this notice was written: it never started, which is a stall in the queue rather than anything about the commit. Read it at ${url}`;
  }
  return `The run the validation waited on was still ${status === "in_progress" ? "going" : `\`${status}\``} when this notice was written. Read it at ${url}`;
}

/**
 * The record every LATER expiry for the same head posts instead of the notice.
 *
 * The person was told by the first notice; what a repeat exists for is the hand-back
 * itself, not the prose — a turn left parked on a `waiting` ending nothing will answer
 * is the state #937 exists to remove, and the guard reads that park for as long as it
 * is the thread's newest word. So the record carries the same tags the notice does —
 * the head, so a third expiry finds it and repeats none of this either; the `ended=done`
 * that lifts the park, answering the parked claim's ask when this wait can name it
 * (#1265) — and one sentence saying why it says nothing else.
 *
 * A take-down the park between two expiries produced rides on the record when there was
 * one: the first notice's prose was about the earlier wait, so this is not a repetition
 * but the one word about a command this park took down (#967) — and the same head's
 * successive waits are where hisho PR #52 posted the take-downs this feature answers.
 */
export function checksWaitReturnRecord(head: string, claim: WaitClaim, takenDown?: UnaddressedTakeDown): string {
  const lines = [
    EXPIRY_HEAD_TAG.write(head),
    ...turnHeader({ ended: "done", audience: "person", ...(claim.state === "answered" ? { answers: claim.ask } : {}) }),
    claim.state === "open"
      ? "An expiry notice for this commit is already on the thread above, and this wait expired the same way: a claim on this node is still open and this record cannot name the ask it holds, so the guard still reads the turn as an agent's."
      : "An expiry notice for this commit is already on the thread above; this wait expired the same way, and the turn stays with a person.",
    "This record repeats none of that notice — it ends this newer wait, which is what a repeat is for.",
    ...(takenDown === undefined ? [] : ["", takenDownDuringParkLine("", takenDown)]),
  ];
  return lines.join("\n");
}

/** Everything the expiry decision (#961) reads. */
export interface ChecksWaitState {
  /**
   * What the thread says now, read at the moment of this decision through the canonical
   * read (#1066) — the thread, the node's closure and, on the `no-conclusion` path, the
   * head's required checks and the node's run liveness.
   */
  standing: ThreadStanding;
  /** The ask the wait was armed for, or nothing when the caller had none. */
  ask: number | undefined;
  /**
   * The head commit the wait's checks were read on, or nothing when the pull request
   * could not be read. The dedupe rule (#961) is judged against it.
   */
  head: string | undefined;
  why: ExpiryReason;
  /**
   * The run the validation was waiting on, as this script read it at the write (#1270).
   *
   * Absent when the validation named no run, and when a caller asks this decision without
   * reading one — a field left out skips its check rather than guessing, the same rule the
   * anchor's fields follow.
   */
  ciRun?: CiRunState;
}

/**
 * What the expiry writes for this wait (#961).
 *
 * `none` is the silent stand-down: the wait is no longer the node's outstanding
 * business, and something newer owns it. `notice` is the full hand-back. `return-record`
 * is the hand-back without the prose — the head has already had its notice, and what a
 * repeat exists for is closing the turn, not telling the person again.
 */
export type ChecksWaitWrite =
  | { write: "none"; why: string }
  | { write: "notice"; claim: WaitClaim }
  | { write: "return-record"; claim: WaitClaim };

/**
 * What this expiry should write (#961).
 *
 * The stand-down rules are the shared handover judgment's (`domain/work/handback.ts`,
 * #998): this is the expiry's mapping into it, plus the one thing that is the expiry's
 * own — the dedupe, which shapes the WRITE (`notice` or `return-record`) rather than
 * deciding whether the handover proceeds. The rules, as they land here:
 *
 *   - `why` decides the two facts the judgment takes as the caller's: a `no-conclusion`
 *     expiry reads its checks and scopes them `passing` (its own verdict wrote the
 *     head's failing mirror, so only a green one owns the hand-off), and it does not
 *     vouch its ending was just written; a `not-armed` expiry reads none and does.
 *   - the anchor is the wait's ending: `--ask` is the comment id that must still be
 *     the thread's newest turn event, and the ask/run pair is read off that comment's
 *     own ending tag — the turn this wait ends is the run that wrote the park.
 *   - what the write does about the thread's claim is `claimAftermath`'s (#1265): the
 *     parked claim is answered when this wait can name it, and left alone when it
 *     cannot.
 *   - a hand-back that survives the judgment is deduped against the head: the thread
 *     already carrying an expiry notice for this head is the return record, the
 *     hand-back without the prose; one that does not is the full notice. The SHA is
 *     what the rule compares, so a push that changed the head makes the next expiry a
 *     question the person has not been asked about, and a notice for an older head
 *     never stands a newer one down.
 */
export function checksWaitWrite(state: ChecksWaitState): ChecksWaitWrite {
  const anchor = waitAnchor(state.standing, state.ask, state.why);
  const verdict = handbackStands({
    standing: state.standing,
    checksScope: state.why === "no-conclusion" ? "passing" : "none",
    anchor,
  });
  if (!verdict.stands) return { write: "none", why: verdict.why };
  const answered = waitAnswered(state);
  if (answered !== undefined) return { write: "none", why: answered };
  const claim = claimAftermath(state.standing, anchor);
  const head = (state.head ?? "").trim();
  return head && standingComments(state.standing).some((comment) => EXPIRY_HEAD_TAG.readProse(comment.body) === head)
    ? { write: "return-record", claim }
    : { write: "notice", claim };
}

/**
 * Whether the wait already has its answer, in the two facts the notice's closing words
 * claim (#1270) — or why that could not be judged.
 *
 * The judgment above decides whether this handover's WORD is still the thread's newest.
 * It cannot decide this: the thread carries no record of a run that was dispatched but has
 * not claimed yet (the claim is written when the run starts its first step), and none of a
 * conclusion GitHub recorded after the verdict gave up. Both are the run infrastructure's
 * to answer, and both are read at this write — `standing.runLiveness` and `state.ciRun`.
 *
 * A conclusion wins over a live run as the reason: the conclusion is the answer the wait
 * was for, so a person handed back over it would be told to ask a question that has one.
 * A live run is the next reason: something is on its way, so nothing here is a person's to
 * take. Either way no notice is posted and no label moves — "post nothing, move no labels"
 * is what the stand-down means everywhere else.
 *
 * An unreadable run infrastructure is NOT "no run is coming". It is the question being
 * unanswerable, and this write is exactly the kind that must not claim it answered — the
 * same asymmetry `handbackStands` keeps for an unreadable thread.
 */
function waitAnswered(state: ChecksWaitState): string | undefined {
  const run = state.ciRun;
  if (
    state.why === "no-conclusion" &&
    run !== undefined &&
    run.read &&
    runFinished(run.status) &&
    run.conclusion !== ""
  ) {
    return (
      `the CI run this wait was on has concluded \`${run.conclusion}\`, which is the answer the wait was for — ` +
      "a notice here would hand the node to a person over a conclusion that exists"
    );
  }
  const node = state.standing.readable ? state.standing.runLiveness?.node : undefined;
  if (node === undefined) return undefined;
  if (!node.read) {
    return `the run infrastructure could not be read, so whether a run is going or queued for this node could not be judged: ${node.why}`;
  }
  return node.live ? "a run for this node has not finished, so nothing here is a person's turn to take" : undefined;
}

/**
 * What this expiry's ending does about the thread's open claim (#1265).
 *
 * The claim it may answer is the one THIS wait left, and both halves are required: the
 * ask/run pair off the wait's own `waiting` ending, which makes the claim this wait's
 * business, and the standing's `openClaim`, which says the thread still holds exactly
 * that pair. A claim another run took over (the same ask under a newer run, an ask of its
 * own) is never answered by a notice written for this wait, and neither is a claim the
 * wait cannot name at all: the ask-less `not-armed` arm has no id tying it to any ask, so
 * an ending written there would close a claim on a comment this expiry was never given.
 *
 * The pair identifies the claim; the ending carries its ASK and `run=0`, because that
 * field names the run that wrote the ending and no run wrote this one — the same honest
 * zero `request-stop.ts` gives the ending that ends a park. Writing the parked run's id
 * there would make the expiry read as that run's own report (#1265): `askUnanswered` and
 * `endingLeftBy` are both read by run id, and a run re-claiming the ask would then be told
 * the work was already done.
 */
function claimAftermath(standing: ThreadStanding, anchor: HandoverAnchor): WaitClaim {
  const open: OpenClaim | undefined = standing.readable ? standing.openClaim : undefined;
  if (open === undefined) return { state: "none" };
  return anchor.ask === open.ask && anchor.run === open.run
    ? { state: "answered", ask: open.ask }
    : { state: "open" };
}

/**
 * The wait's anchor, from the standing the decision read.
 *
 * `--ask` is the comment id that must still be the thread's newest turn event, and the
 * ask/run pair is read off that comment's ending tag, where the run that wrote the park
 * named the ask it was answering. An ending that is not in the listing yet, or that
 * names no ask (answers=0), leaves the pair out — those checks are skipped, not guessed.
 *
 * ## The arm with no ask
 *
 * A `not-armed` expiry with no `--ask` is the one handover here that cannot name its own
 * word, and it cannot because that word does not exist: the runner's arm step exits 1 on
 * an empty `ASK` (`src/workflows/runner/loop.ts`), which is what makes this expiry run,
 * and `ASK` is the result comment's id — empty exactly when that comment was never
 * posted. Nothing on the thread is this wait's own word, so nothing can be checked
 * against the thread.
 *
 * Naming the newest turn event is therefore a WAIVER, not a judgment. Rule 6 compares
 * that id with the field it came from, so it cannot fire on this arm; `anchor.ask` is
 * unset, so the in-place and supersede claim readings are skipped too. What the anchor
 * still buys is rule 5 (read lag) and the separate-claim scan: a claim comment written
 * after the newest turn event stands the arm down. A takeover on this run's marker, a
 * newer dispatch, or a newer ending cannot, because none of them is identifiable as
 * this wait's business without an id — and the hand-back #937 exists for is kept rather
 * than withdrawn while there is no identity to judge it on.
 *
 * Making this arm judged needs an identity from outside the thread read: the runner
 * knows `github.run_id`, the thread carries `atomaton:took=<ask> run=<run>`, and the
 * standing's `openClaim` is that pair — so the claim naming THIS run would be the word
 * to anchor on. That is the runner's step and its arguments, not this read's.
 *
 * A `no-conclusion` expiry without an ask is the other corner: the validation it belongs
 * to carried none, and nothing on the node says that wait is the outstanding one, so it
 * names nothing and the judgment stands it down.
 *
 * The pair read off that ending is also what decides whether the notice can ANSWER the
 * claim the park left open (#1265). This arm reads no pair, so it answers no claim and
 * says what the thread still holds instead — see `claimAftermath`.
 */
function waitAnchor(standing: ThreadStanding, ask: number | undefined, why: ExpiryReason): HandoverAnchor {
  if (ask === undefined) {
    // The waiver: the newest TURN EVENT, not this wait's word (there is none). See the
    // doc above for exactly what that leaves the judgment unable to check.
    return why === "not-armed" && standing.readable && standing.newestTurnEvent !== undefined
      ? { newest: standing.newestTurnEvent.id }
      : {};
  }
  const ending = standingComments(standing).find((entry) => entry.id === ask);
  const identity = ending === undefined ? undefined : ENDED_TAG.readProse(ending.body);
  return {
    newest: ask,
    ...(identity !== undefined && identity.answers > 0 ? { ask: identity.answers } : {}),
    ...(identity !== undefined && identity.run > 0 ? { run: identity.run } : {}),
  };
}

/**
 * The sentence that says what became of a command written during the wait (#967).
 *
 * The guard took it down while the node was parked, its author was told then, and the
 * re-post is the way to still get the run. The hand-back this sentence rides on closes
 * the parked claim when the wait can name it (#1265), so the re-post lands — and the
 * sentence says what to do if it does not, because one arm cannot name the claim: the
 * ask-less `not-armed` expiry has no id of its own, its ending therefore answers nothing,
 * and the guard refuses a re-post there the way it refused the first. Its refusal notice
 * is still what names the moment to come back, which is why the sentence does not
 * promise one. Addressed to the removed command's author when the take-down notice named
 * one and it is not the person the node was handed back to, and left to the opening
 * mention when it is the same person or the notice named nobody.
 */
function takenDownDuringParkLine(notify: string, takenDown: UnaddressedTakeDown): string {
  const author = takenDown.author.trim();
  if (author !== "" && author !== notify) {
    return `@${author} — the comment you wrote during the wait was taken down; the take-down notice on the thread preserves what it said. Comment again if you still want that run — and if the guard removes that comment too, the machinery is still holding the node, and its notice says when to comment again.`;
  }
  return "Your comment written during the wait was taken down; the take-down notice on the thread preserves what it said. Comment again if you still want that run — and if the guard removes that comment too, the machinery is still holding the node, and its notice says when to comment again.";
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      number: { type: "string" },
      why: { type: "string" },
      ask: { type: "string" },
      "ci-run": { type: "string" },
    },
  });

  const repo = values.repo ?? "";
  const number = values.number ?? "";
  const why = values.why as ExpiryReason | undefined;
  if (!repo || !number || !why || !(why in WHY)) {
    console.error(
      `usage: expire-checks-wait.ts --repo OWNER/REPO --number N --why ${Object.keys(WHY).join("|")} ` +
        "[--ask COMMENT_ID] [--ci-run RUN_ID]",
    );
    process.exit(2);
  }
  const num = Number(number);

  // The head this notice is about: the dedupe compares it against the notices already on
  // the thread, and a push that moved it makes the next expiry a question the person has
  // not been asked. The judgment's own reads are the canonical one's (#1066) and are made
  // at the decision below — this read is the notice's, not the judgment's.
  let head = "";
  try {
    const pr = readPullRequest<{ headRefOid?: string }>(repo, num, ["headRefOid"]);
    if (pr.known) head = (pr.value.headRefOid ?? "").trim();
  } catch (e) {
    console.error(`::warning::could not read #${num}'s head: ${(e as Error).message}`);
  }

  // The decision's reads, made now (#961, #1066): the thread, the node's closure — so a
  // node closed while the wait ran stands the hand-back down and the labels come off
  // below (#352) — the head's required checks, on the `no-conclusion` path only (#961's
  // rule 3: a `not-armed` expiry belongs to a wait no validation ever ran for, so nothing
  // machinery-side stands behind whatever CI wrote) — and the node's run liveness, which
  // the thread cannot carry (#1270).
  const standing = threadStandingOn({ repo, number, checks: why === "no-conclusion", runLiveness: true });

  // The run the validation was waiting on, read HERE rather than carried from the verdict:
  // the verdict's read is seconds old by now, and this write is the one that says what the
  // run is doing as a person reads it (#1158). One read, before the decision — because what
  // it answers now decides whether there is a notice at all (#1270), not only what the
  // notice says.
  const namedRun = Number((values["ci-run"] ?? "").trim());
  const ciRun: CiRunState | undefined =
    Number.isInteger(namedRun) && namedRun > 0
      ? { id: String(namedRun), ...readRunState(repo, namedRun) }
      : undefined;

  // #967: a person's command taken down while the node was parked is gone from the
  // thread, and a hand-back is the moment to say so — the person reading "the turn is
  // yours" otherwise reads the removed command as queued and waiting. From the SAME
  // listing the judgment reads, not a second listing; an unreadable thread stands the
  // whole expiry down (#964's rule 1), so the sentence adds nothing there. Computed
  // before the decision, because both writes that can follow carry it: the full notice,
  // and the return record a later expiry for the same head posts instead of the prose.
  const takenDown = takeDownDuringPark(standingComments(standing));

  const askValue = (values.ask ?? "").trim();
  const decision = checksWaitWrite({
    standing,
    ask: askValue ? Number(askValue) : undefined,
    head,
    why,
    ciRun,
  });
  if (decision.write === "none") {
    console.error(`::warning::the expiry on #${num} stands down: ${decision.why}`);
    if (standing.nodeClosed) {
      applyTurnLabels(projectTurnLabels(standing, "giving-back").phase, repo, number, { handoffCheck: false });
      console.error(`#${num} is closed; the labels came off and the expiry wrote no notice`);
    }
    return;
  }

  if (decision.write === "return-record") {
    // The head already has its notice: the person was told, and repeating the prose is
    // the repetition hisho PR #52 posted five of. What must still happen is the
    // hand-back itself — the turn cannot stay parked on a `waiting` ending nothing
    // will answer, or the guard reads the node as the machinery's and takes a person's
    // next comment down while nothing runs. So the record answers the parked claim when
    // this wait can name it and the labels follow, without a word of the notice repeated
    // — unless the park between the two expiries took a person's command down, which is
    // new information the notice never carried (#967).
    const recorded = commentOnDetailed(repo, num, checksWaitReturnRecord(head, decision.claim, takenDown));
    if (!recorded.ok) console.error(`::warning::could not post the hand-back record: ${recorded.stderr || recorded.stdout}`);
    handbackLabels(repo, number, standing, decision.claim);
    console.error(`the head of #${num} already has its expiry notice; recorded the hand-back without repeating it`);
    return;
  }

  // In this order: the notice is what a person needs, so it goes first and a label
  // failure cannot take it with it — the labels are verified and fail this run after
  // the notice has landed (#1125).
  let notify = "";
  try {
    notify = resolveNotify(repo, num);
  } catch (error) {
    console.error(`::warning::could not resolve who to notify: ${(error as Error).message}`);
  }
  // The run the validation was waiting on, read above at the write and used here for the
  // notice's own words (#1158, #1270).
  const posted = commentOnDetailed(
    repo,
    num,
    checksWaitExpiredNotice({ notify, why, number, repo, head, takenDown, ciRun, claim: decision.claim }),
  );
  if (!posted.ok) console.error(`::warning::could not post the expiry notice: ${posted.stderr || posted.stdout}`);

  handbackLabels(repo, number, standing, decision.claim);
  console.error(
    decision.claim.state === "open"
      ? `expired an awaiting-checks wait on #${num} (${why}); the thread's claim stays open`
      : `expired an awaiting-checks wait on #${num} (${why}); the turn is a person's`,
  );
}

/**
 * The label move the expiry makes, from the same claim fact its notice was written with
 * (#1265, #1122).
 *
 * A hand-back whose ending answered the park's claim leaves the thread saying the turn is
 * a person's, so the label follows the caller's own act (`giving-back`). One that could
 * not answer it leaves a thread still reading as an agent's, and stamping
 * `waiting-for-person` over that is the same contradiction the notice is being fixed for:
 * that arm asks the thread instead (`reconciling`), which stands the move down where the
 * run's life is the deciding fact this read does not carry — a label named from nothing is
 * the drift #1122 exists to remove.
 */
function handbackLabels(repo: string, number: string, standing: ThreadStanding, claim: WaitClaim): void {
  const move = projectTurnLabels(standing, claim.state === "open" ? "reconciling" : "giving-back");
  if (!move.write) {
    console.error(`the labels on #${number} stay as they are: ${move.why}`);
    return;
  }
  applyTurnLabels(move.phase, repo, number, { handoffCheck: false });
}

if (import.meta.main) main();
