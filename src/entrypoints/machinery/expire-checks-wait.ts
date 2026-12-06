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
 *     (a run still counting down when the wait's own ceiling arrived, a run that never
 *     reported). `decideValidationOutcome` dispatches nobody for it, by design: there
 *     is no defect for an agent to fix.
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
 *   - a `not-armed` expiry vouches its ending was written moments ago (`justWritten`),
 *     because it fires seconds after that ending was written; a `no-conclusion` expiry
 *     ran for a while first and does not;
 *   - a closed node stands the expiry down through the judgment (#352), and the strip
 *     of the turn labels is the expiry's write;
 *   - the newer-claim readings the judgment makes over the ask/run pair stand down
 *     where the pre-#998 local rules could not: a run that claimed the parked ask
 *     again after the wait's ending, or took it over, is a turn in flight, not one
 *     nothing is running for.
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
import { readRunWatchThread, readers } from "../../adapters/github/thread.ts";
import { takeDownDuringPark, type UnaddressedTakeDown } from "../../adapters/github/removed-comment.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { shapedThread } from "../../domain/work/thread.ts";
import type { WatchComment } from "../../domain/work/run-report.ts";
import { handbackStands, type CheckStanding, type HandoverAnchor } from "../../domain/work/handback.ts";
import { EXPIRY_HEAD_TAG, ENDED_TAG } from "../../adapters/github/tags.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { checksOnHead } from "./lib/handoff-validation.ts";
import { defineScript } from "./lib/script-ref.ts";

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
}

export const ref = defineScript<ExpireChecksWaitArgs>(import.meta.url);

const WHY: Record<ExpiryReason, string> = {
  "not-armed":
    "the validation that would have waited on them could not be started. The run's own log says why it failed",
  "no-conclusion":
    "the validation that waited on them came back without a conclusion from CI — a run that was still going when the wait ran out, or one that never reported",
};

/**
 * The notice a person reads — the first expiry for a head. Pure, so the wording is
 * testable apart from the writes.
 *
 * Addressed to whoever the node belongs to when that is known, and written without a
 * mention when it is not: a body with no `@` still says the turn is theirs, and inventing
 * a login to address would notify somebody who never asked.
 */
export function checksWaitExpiredNotice(notify: string, why: ExpiryReason, number: string | number, head = "", takenDown?: UnaddressedTakeDown): string {
  const who = notify === "" ? "" : `@${notify} — `;
  const lines = [
    // The one identity the notice carries (#961): the head it was posted for, so a
    // later expiry of a different wait on the same head can see the person was
    // already told and hand back with the return record instead of this prose.
    ...(head ? [EXPIRY_HEAD_TAG.write(head)] : []),
    ...turnHeader({ ended: "done", audience: "person" }),
    `${who}a turn on #${number} ended waiting for a required check before it could decide the merge, and that wait did not finish: ${WHY[why]}.`,
    "",
    "Nothing is running now and nothing is queued to start, so the turn is yours.",
    "The head commit's required checks are what to look at; `/<agent>` asks for the next",
    "run once you have decided what it should be.",
    ...(takenDown === undefined ? [] : ["", takenDownDuringParkLine(notify, takenDown)]),
  ];
  return lines.join("\n");
}

/**
 * The record every LATER expiry for the same head posts instead of the notice.
 *
 * The person was told by the first notice; what a repeat exists for is the hand-back
 * itself, not the prose — a turn left parked on a `waiting` ending nothing will answer
 * is the state #937 exists to remove, and the guard reads that park for as long as it
 * is the thread's newest word. So the record carries the same tags the notice does —
 * the head, so a third expiry finds it and repeats none of this either; the `ended=done`
 * that lifts the park — and one sentence saying why it says nothing else.
 *
 * A take-down the park between two expiries produced rides on the record when there was
 * one: the first notice's prose was about the earlier wait, so this is not a repetition
 * but the one word about a command this park took down (#967) — and the same head's
 * successive waits are where hisho PR #52 posted the take-downs this feature answers.
 */
export function checksWaitReturnRecord(head: string, takenDown?: UnaddressedTakeDown): string {
  const lines = [
    EXPIRY_HEAD_TAG.write(head),
    ...turnHeader({ ended: "done", audience: "person" }),
    "An expiry notice for this commit is already on the thread above; this wait expired the same way, and the turn stays with a person.",
    "This record repeats none of that notice — it closes this newer wait so nothing is left parked on it.",
    ...(takenDown === undefined ? [] : ["", takenDownDuringParkLine("", takenDown)]),
  ];
  return lines.join("\n");
}

/** Everything the expiry decision (#961) reads, gathered by the caller. */
export interface ChecksWaitState {
  /**
   * The node's comments, oldest first, shaped — or `undefined` when the read failed.
   * A thread nobody can read is not a thread whose newest word is this wait.
   */
  thread: readonly WatchComment[] | undefined;
  /** The ask the wait was armed for, or nothing when the caller had none. */
  ask: number | undefined;
  /**
   * The head commit the wait's checks were read on, or nothing when the pull request
   * could not be read. The dedupe rule (#961) is judged against it.
   */
  head: string | undefined;
  /**
   * The head's required checks, one verdict per context the base branch requires (the
   * mirror context when none are) — or `undefined` when they could not be read.
   */
  checks: readonly CheckStanding[] | undefined;
  why: ExpiryReason;
  /**
   * Whether the node closed while the wait ran — the caller's read of the pull
   * request's state, `false` when it is open or the read failed (#352).
   */
  nodeClosed?: boolean;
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
  | { write: "notice" }
  | { write: "return-record" };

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
 *   - a hand-back that survives the judgment is deduped against the head: the thread
 *     already carrying an expiry notice for this head is the return record, the
 *     hand-back without the prose; one that does not is the full notice. The SHA is
 *     what the rule compares, so a push that changed the head makes the next expiry a
 *     question the person has not been asked about, and a notice for an older head
 *     never stands a newer one down.
 */
export function checksWaitWrite(state: ChecksWaitState): ChecksWaitWrite {
  const verdict = handbackStands({
    thread: state.thread,
    readers,
    checks: state.checks,
    checksScope: state.why === "no-conclusion" ? "passing" : "none",
    nodeClosed: state.nodeClosed ?? false,
    anchor: waitAnchor(state.thread, state.ask),
    justWritten: state.why === "not-armed",
  });
  if (!verdict.stands) return { write: "none", why: verdict.why };
  const head = (state.head ?? "").trim();
  const shaped = shapedThread(state.thread!, readers);
  return head && shaped.comments.some((comment) => EXPIRY_HEAD_TAG.readProse(comment.body) === head)
    ? { write: "return-record" }
    : { write: "notice" };
}

/**
 * The wait's anchor, from the listing the decision's reads came from: `--ask` is the
 * comment id that must still be the thread's newest turn event, and the ask/run pair
 * is read off that comment's ending tag, where the run that wrote the park named the
 * ask it was answering. An ending that is not in the listing yet, or that names no
 * ask (answers=0), leaves the pair out — those checks are skipped, not guessed.
 */
function waitAnchor(thread: readonly WatchComment[] | undefined, ask: number | undefined): HandoverAnchor {
  if (thread === undefined || ask === undefined) return { newest: ask };
  const ending = thread.find((entry) => entry.id === ask);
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
 * re-post is the way to still get the run. The sentence does not promise a moment for
 * it: the expiry's hand-back does not close the parked claim (#208's own question), so
 * inside the hold window the guard refuses a re-post the same way it refused the
 * first — and its refusal notice is what names the moment to come back. Addressed to
 * the removed command's author when the take-down notice named one and it is not the
 * person the node was handed back to, and left to the opening mention when it is the
 * same person or the notice named nobody.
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
    },
  });

  const repo = values.repo ?? "";
  const number = values.number ?? "";
  const why = values.why as ExpiryReason | undefined;
  if (!repo || !number || !why || !(why in WHY)) {
    console.error(`usage: expire-checks-wait.ts --repo OWNER/REPO --number N --why ${Object.keys(WHY).join("|")} [--ask COMMENT_ID]`);
    process.exit(2);
  }
  const num = Number(number);

  // The state the decision re-reads (#961), gathered before anything is written. Every
  // read here is best-effort: an answer it cannot get arrives as `undefined` and the
  // decision falls through to the old behavior on that side.
  let thread: WatchComment[] | undefined;
  try {
    thread = readRunWatchThread(repo, num).entries;
  } catch (e) {
    console.error(`::warning::could not read the thread on #${num}: ${(e as Error).message}`);
  }

  // #967: a person's command taken down while the node was parked is gone from the
  // thread, and a hand-back is the moment to say so — the person reading "the turn is
  // yours" otherwise reads the removed command as queued and waiting. From the SAME
  // read the stand-down judged, not a second listing; an unreadable thread stands the
  // whole expiry down (#964's rule 1), so the sentence adds nothing there and the
  // narrowing below is for the reader's type, not a fallback. Computed before the
  // decision, because both writes that can follow carry it: the full notice, and the
  // return record a later expiry for the same head posts instead of the prose.
  const takenDown = thread === undefined ? undefined : takeDownDuringPark(thread);

  let checks: CheckStanding[] | undefined;
  let head = "";
  let nodeClosed = false;
  try {
    const pr = readPullRequest<{ state?: string; headRefOid?: string; baseRefName?: string }>(repo, num, [
      "state",
      "headRefOid",
      "baseRefName",
    ]);
    if (pr.known) {
      head = (pr.value.headRefOid ?? "").trim();
      if ((pr.value.state ?? "").toUpperCase() !== "OPEN") {
        // The node closed while the wait ran: the turn is nobody's to hand to a
        // person, so nothing is posted and the labels come off (#352) — the phase
        // this call brings bends to `closed` on the read. The state goes into the
        // shared handover judgment (`domain/work/handback.ts`), which stands every
        // handover down over it; the strip is the expiry's write, below.
        nodeClosed = true;
      }
      // The checks are a `no-conclusion` fact only (#961's rule 3): a `not-armed`
      // expiry belongs to a wait no validation ever ran for, so nothing machinery-side
      // stands behind whatever CI wrote, and reading the head's checks would be reads
      // the decision cannot use.
      else if (why === "no-conclusion") checks = checksOnHead(repo, pr.value);
    }
  } catch (e) {
    console.error(`::warning::could not read #${num}'s state and checks: ${(e as Error).message}`);
  }

  const askValue = (values.ask ?? "").trim();
  const decision = checksWaitWrite({
    thread,
    ask: askValue ? Number(askValue) : undefined,
    head,
    checks,
    why,
    nodeClosed,
  });
  if (decision.write === "none") {
    console.error(`the expiry on #${num} stands down: ${decision.why}`);
    if (nodeClosed) {
      applyTurnLabels("with-person", repo, number, { handoffCheck: false });
      console.error(`#${num} is closed; the labels came off and the expiry wrote no notice`);
    }
    return;
  }

  if (decision.write === "return-record") {
    // The head already has its notice: the person was told, and repeating the prose is
    // the repetition hisho PR #52 posted five of. What must still happen is the
    // hand-back itself — the turn cannot stay parked on a `waiting` ending nothing
    // will answer, or the guard reads the node as the machinery's and takes a person's
    // next comment down while nothing runs. So the record closes the turn as returned
    // and the labels move, without a word of the notice repeated — unless the park
    // between the two expiries took a person's command down, which is new information
    // the notice never carried (#967).
    const recorded = commentOnDetailed(repo, num, checksWaitReturnRecord(head, takenDown));
    if (!recorded.ok) console.error(`::warning::could not post the hand-back record: ${recorded.stderr || recorded.stdout}`);
    applyTurnLabels("with-person", repo, number, { handoffCheck: false });
    console.error(`the head of #${num} already has its expiry notice; recorded the hand-back without repeating it`);
    return;
  }

  // Best-effort, and in this order: the notice is what a person needs, and a label
  // failure must not take it with it.
  let notify = "";
  try {
    notify = resolveNotify(repo, num);
  } catch (error) {
    console.error(`::warning::could not resolve who to notify: ${(error as Error).message}`);
  }
  const posted = commentOnDetailed(repo, num, checksWaitExpiredNotice(notify, why, number, head, takenDown));
  if (!posted.ok) console.error(`::warning::could not post the expiry notice: ${posted.stderr || posted.stdout}`);

  applyTurnLabels("with-person", repo, number, { handoffCheck: false });
  console.error(`expired an awaiting-checks wait on #${num} (${why}); the turn is a person's`);
}

if (import.meta.main) main();
