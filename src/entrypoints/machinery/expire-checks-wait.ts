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
 * ## What it re-reads before it says so (#961)
 *
 * The expiry fires when a wait's ceiling arrives, and a wait can go stale before that:
 * a newer dispatch, a newer claim, a newer turn that also ended `awaiting-checks`, a
 * wait whose required checks have since concluded, or a wait expiring behind an expiry
 * notice the person has already read. Handing the node to a person with "nothing is
 * running now and nothing is queued to start" over any of those is the false hand-back
 * the whole turn model exists to prevent — observed three times on one pull request,
 * the last of them with the required checks already green, and five times on another,
 * two of them 28 seconds apart, each one the reason a person's `/reviewer` command was
 * taken down. So before it writes anything, the script re-reads the node and stands
 * down when the wait is no longer the thread's outstanding business:
 *
 *   - the node closed (an issue closed, a pull request merged or dropped) — the turn
 *     labels come off (#352) and no notice is posted, because a closed node is nobody's
 *     turn to take;
 *   - the thread already carries an expiry notice for this head — the person was told,
 *     and a second notice for the same commit is the repetition hisho PR #52 posted
 *     five of: successive waits each saw only their own ask, because the notice carried
 *     no identity to be found by. The notice now carries the head (`expiry-head`), and
 *     the SHA is what the rule compares, so a push that changed the head makes the next
 *     expiry a question the person has not been asked about. What the repeat skips is
 *     the PROSE only: the hand-back itself still happens, as a record without a word of
 *     the notice repeated — a turn left parked on a `waiting` ending nothing will
 *     answer is the state #937 exists to remove, notice or no notice;
 *   - the head's required checks all read `passing`, on the `no-conclusion` path only —
 *     that verdict writes one failing mirror per required context, so passing mirrors
 *     were written by a later verdict's flow, which owns the hand-off. The scoping is
 *     the whole rule: a `not-armed` expiry belongs to a wait no validation ever ran
 *     for, so nothing machinery-side stands behind a passing check — CI concluded on
 *     its own in the window between the readiness read and the expiry, which is the
 *     rest of that run, not a seconds-wide race — and the hand-back is the state #937
 *     exists to produce, not a state to strand. The notice it posts is true there:
 *     nothing is running, and the checks the person is told to look at have their
 *     answer;
 *   - the thread's newest turn event is newer than this wait's own ending — a newer
 *     ask, dispatch, claim's hand-off, or a newer turn's own `waiting` ending. The
 *     wait answers to its ask: the comment id carried in `--ask`, which is the result
 *     comment that wrote the `waiting` ending this wait was armed for, and the newest
 *     event must still be that comment for the hand-back to be true.
 *
 * A wait that survives all of them is the genuinely abandoned one, and it hands back as
 * before. The reads are best-effort in the direction the old behavior went: a thread
 * that cannot be read, an ask that is not visible in the listing yet (the `not-armed`
 * expiry runs seconds after that ending was written, so absence there is read lag, not
 * movement), a head or a check list that cannot be read — each leaves the hand-back
 * standing rather than standing it down, except where the ask-less `no-conclusion`
 * corner is concerned: a wait whose ending was never carried cannot be identified as
 * the thread's newest word, and it stands down rather than guessing. A held node a
 * later event can still reach costs less than a node handed to a person over a state
 * nobody could read.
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
import { readBranchRules } from "../../adapters/github/branch-rules.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { standingVerdict, type StandingVerdict } from "../../domain/delivery/standing-verdict.ts";
import { newestEventEntry, shapedThread } from "../../domain/work/thread.ts";
import type { WatchComment } from "../../domain/work/run-report.ts";
import { EXPIRY_HEAD_TAG } from "../../adapters/github/tags.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { readChecks } from "./lib/handoff-validation.ts";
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
  checks: readonly StandingVerdict[] | undefined;
  why: ExpiryReason;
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
 * Pure: the reads are the caller's, so a read that failed is a fact the caller passes
 * rather than an exception this folds on. The rules, in the order they are asked:
 *
 *   1. An unreadable thread writes nothing — the conservative answer when nobody can
 *      tell, the same rule `threadHold`'s `unreadable` arm holds.
 *   2. Required checks that all read `passing` write nothing, on the `no-conclusion`
 *      path only. That verdict writes one failing mirror per required context, so
 *      passing mirrors were written by a later verdict's flow, which owns the hand-off.
 *      The rule is scoped to this reason deliberately: a `not-armed` expiry belongs to
 *      a wait no validation ever ran for, so nothing machinery-side stands behind a
 *      passing check — CI concluded on its own between the readiness read and the
 *      expiry, and the hand-back is the state #937 exists to produce, not a state to
 *      strand. A verdict that is not passing, a context nothing has run, and a list
 *      that could not be read all leave the hand-back standing either way — the failing
 *      mirror a `no-conclusion` verdict writes is exactly what the expiry follows up on.
 *   3. A wait with no ask cannot be identified as the thread's newest word. A
 *      `not-armed` expiry runs seconds after its own ending was written, so the
 *      unidentifiable one there is the read lag and the hand-back stands; a
 *      `no-conclusion` expiry belongs to a wait whose ending was never carried, and
 *      nothing on the node says it is the outstanding one, so it writes nothing.
 *   4. A wait whose ending is not in the listing hands back — the same read lag.
 *   5. The newest turn event being anything other than this wait's own ending writes
 *      nothing: a newer ask, dispatch, hand-off, return, or a newer turn's own
 *      `waiting` ending. A claim alone is not an event — a run that claimed arrived
 *      through an ask that is, so the ask is what this rule sees.
 *
 * Every hand-back then asks the dedupe question once: does the thread already carry an
 * expiry notice for this head? It does — `return-record`, the hand-back without the
 * prose. It does not — `notice`. The SHA is what the rule compares, so a push that
 * changed the head makes the next expiry a question the person has not been asked
 * about, and a notice for an older head never stands a newer one down.
 */
export function checksWaitWrite(state: ChecksWaitState): ChecksWaitWrite {
  if (state.thread === undefined) {
    return { write: "none", why: "the thread could not be read, so whether this wait is still the newest word could not be judged" };
  }
  const shaped = shapedThread(state.thread, readers);
  if (state.why === "no-conclusion" && state.checks !== undefined && state.checks.length > 0 && state.checks.every((verdict) => verdict.standing === "passing")) {
    return { write: "none", why: "the head's required checks have concluded passing, so the verdict that wrote them owns the hand-off" };
  }
  const handBack = (): ChecksWaitWrite => {
    const head = (state.head ?? "").trim();
    return head && shaped.comments.some((comment) => EXPIRY_HEAD_TAG.readProse(comment.body) === head)
      ? { write: "return-record" }
      : { write: "notice" };
  };
  const ask = state.ask ?? 0;
  if (ask <= 0) {
    return state.why === "no-conclusion"
      ? { write: "none", why: "the wait carries no ask, so it cannot be identified as the thread's newest word" }
      : handBack();
  }
  if (!shaped.comments.some((comment) => comment.id === ask)) {
    // The wait's ending is not in the listing yet — the read is behind a write made
    // seconds ago, not the thread having moved.
    return handBack();
  }
  const newest = newestEventEntry(shaped.comments, readers);
  if (newest === undefined || newest.id !== ask) {
    return { write: "none", why: "the thread's newest turn event is newer than this wait's own ending" };
  }
  return handBack();
}

/**
 * The head's required checks, one verdict each — the facts rule 2 of
 * `checksWaitWrite` reads. `undefined` when any read that feeds it failed, which the
 * rule treats as "not concluded" and leaves the hand-back standing.
 *
 * The contexts are the base branch's rules, the same read `ensureMergeableAtHandoff`
 * repairs against and `merge-readiness.ts` refuses on. A base that requires nothing
 * still carries the mirror this machinery writes, so that one context is the list.
 */
function checksOnHead(repo: string, pr: { headRefOid?: string; baseRefName?: string }): StandingVerdict[] | undefined {
  const sha = (pr.headRefOid ?? "").trim();
  const base = (pr.baseRefName ?? "").trim();
  if (!sha || !base) return undefined;
  const rules = readBranchRules(repo, base);
  if (!rules.known) return undefined;
  const contexts = rules.contexts.length > 0 ? rules.contexts : [CHECK_JOB_NAME];
  const checks = readChecks(repo, sha);
  return contexts.map((context) => standingVerdict(checks, context));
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

  let checks: StandingVerdict[] | undefined;
  let head = "";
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
        // person, so the notice is not posted and the labels come off (#352) — the
        // phase this call brings bends to `closed` on the read.
        applyTurnLabels("with-person", repo, number, { handoffCheck: false });
        console.error(`#${num} is ${pr.value.state}; the expiry wrote no notice`);
        return;
      }
      // The checks are a `no-conclusion` fact only (#961's rule 3): a `not-armed`
      // expiry belongs to a wait no validation ever ran for, so nothing machinery-side
      // stands behind whatever CI wrote, and reading the head's checks would be reads
      // the decision cannot use.
      if (why === "no-conclusion") checks = checksOnHead(repo, pr.value);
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
  });
  if (decision.write === "none") {
    console.error(`the expiry on #${num} stands down: ${decision.why}`);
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
