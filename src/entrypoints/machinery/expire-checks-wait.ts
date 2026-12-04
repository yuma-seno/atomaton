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
 *     expiry a question the person has not been asked about;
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
 * The notice, addressed to a person and tagged out of the model's context like every
 * other notice a person reads, and the labels moved together: `in-progress` off,
 * `waiting-for-person` on. The notice carries `ended=done` and no `atomaton:agent` tag —
 * the shape `reconcile-run-ending.ts`'s settlement uses for the same reason: it is the
 * machinery closing a turn nobody is going to report, not an agent's result.
 *
 * Usage:
 *   expire-checks-wait.ts --repo OWNER/REPO --number N --why not-armed|no-conclusion
 *     [--ask COMMENT_ID]
 */
import { parseArgs } from "node:util";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { withLLMContext } from "../../adapters/github/tags.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { readRunWatchThread, readers } from "../../adapters/github/thread.ts";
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
 * The notice a person reads. Pure, so the wording is testable apart from the writes.
 *
 * Addressed to whoever the node belongs to when that is known, and written without a
 * mention when it is not: a body with no `@` still says the turn is theirs, and inventing
 * a login to address would notify somebody who never asked.
 */
export function checksWaitExpiredNotice(notify: string, why: ExpiryReason, number: string | number, head = ""): string {
  const who = notify === "" ? "" : `@${notify} — `;
  const lines = [
    // The one identity the notice carries (#961): the head it was posted for, so a
    // later expiry of a different wait on the same head can see the person was
    // already told and stand down instead of posting again.
    ...(head ? [EXPIRY_HEAD_TAG.write(head)] : []),
    ...turnHeader({ ended: "done", audience: "person" }),
    `${who}a turn on #${number} ended waiting for a required check before it could decide the merge, and that wait did not finish: ${WHY[why]}.`,
    "",
    "Nothing is running now and nothing is queued to start, so the turn is yours.",
    "The head commit's required checks are what to look at; `/<agent>` asks for the next",
    "run once you have decided what it should be.",
  ];
  // `exclude` is the audience that keeps it out of a later run's context: a notice
  // addressed to a person is not something the machinery was told. `missingEndingNotice`
  // and `validationNotDispatchedNotice` are tagged the same way for the same reason.
  return withLLMContext("exclude", lines.join("\n"));
}

/** Everything the stand-down decision (#961) reads, gathered by the caller. */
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

/** Whether the expired wait is still the node's outstanding business. */
export type ChecksWaitVerdict = { stands: true } | { stands: false; why: string };

/**
 * Whether the wait this expiry is about is still the one holding the node (#961).
 *
 * Pure: the reads are the caller's, so a read that failed is a fact the caller passes
 * rather than an exception this folds on. The rules, in the order they are asked:
 *
 *   1. An unreadable thread stands the expiry down — the conservative answer when
 *      nobody can tell, the same rule `threadHold`'s `unreadable` arm holds.
 *   2. A notice for this head already on the thread stands it down: the person was
 *      told, and a second notice for the same commit is the repetition hisho PR #52
 *      posted five of — successive waits each saw only their own ask. A push changes
 *      the head, and a wait on the new head is a question the person has not been
 *      asked about, so the tag carries the SHA and never stands a newer head down.
 *   3. Required checks that all read `passing` stand a `no-conclusion` expiry down.
 *      That verdict writes one failing mirror per required context, so passing mirrors
 *      were written by a later verdict's flow, which owns the hand-off. The rule is
 *      scoped to this reason deliberately: a `not-armed` expiry belongs to a wait no
 *      validation ever ran for, so nothing machinery-side stands behind a passing
 *      check — CI concluded on its own between the readiness read and the expiry, and
 *      the hand-back is the state #937 exists to produce, not a state to strand. A
 *      verdict that is not passing, a context nothing has run, and a list that could
 *      not be read all leave the hand-back standing either way — the failing mirror a
 *      `no-conclusion` verdict writes is exactly what the expiry follows up on.
 *   4. A wait with no ask cannot be identified as the thread's newest word. A
 *      `not-armed` expiry runs seconds after its own ending was written, so the
 *      unidentifiable one there is the read lag and the hand-back stands; a
 *      `no-conclusion` expiry belongs to a wait whose ending was never carried, and
 *      nothing on the node says it is the outstanding one, so it stands down.
 *   5. A wait whose ending is not in the listing stands — the same read lag.
 *   6. The newest turn event being anything other than this wait's own ending stands
 *      it down: a newer ask, dispatch, hand-off, return, or a newer turn's own
 *      `waiting` ending. A claim alone is not an event — a run that claimed arrived
 *      through an ask that is, so the ask is what this rule sees.
 */
export function checksWaitStands(state: ChecksWaitState): ChecksWaitVerdict {
  if (state.thread === undefined) {
    return { stands: false, why: "the thread could not be read, so whether this wait is still the newest word could not be judged" };
  }
  const shaped = shapedThread(state.thread, readers);
  const head = (state.head ?? "").trim();
  if (head && shaped.comments.some((comment) => EXPIRY_HEAD_TAG.readProse(comment.body) === head)) {
    return { stands: false, why: "the thread already carries an expiry notice for this head" };
  }
  if (state.why === "no-conclusion" && state.checks !== undefined && state.checks.length > 0 && state.checks.every((verdict) => verdict.standing === "passing")) {
    return { stands: false, why: "the head's required checks have concluded passing, so the verdict that wrote them owns the hand-off" };
  }
  const ask = state.ask ?? 0;
  if (ask <= 0) {
    return state.why === "no-conclusion"
      ? { stands: false, why: "the wait carries no ask, so it cannot be identified as the thread's newest word" }
      : { stands: true };
  }
  if (!shaped.comments.some((comment) => comment.id === ask)) {
    // The wait's ending is not in the listing yet — the read is behind a write made
    // seconds ago, not the thread having moved.
    return { stands: true };
  }
  const newest = newestEventEntry(shaped.comments, readers);
  if (newest === undefined || newest.id !== ask) {
    return { stands: false, why: "the thread's newest turn event is newer than this wait's own ending" };
  }
  return { stands: true };
}

/**
 * The head's required checks, one verdict each — the facts rule 3 of
 * `checksWaitStands` reads. `undefined` when any read that feeds it failed, which the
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
  const decision = checksWaitStands({
    thread,
    ask: askValue ? Number(askValue) : undefined,
    head,
    checks,
    why,
  });
  if (!decision.stands) {
    console.error(`the expiry on #${num} stands down: ${decision.why}`);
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
  const posted = commentOnDetailed(repo, num, checksWaitExpiredNotice(notify, why, number, head));
  if (!posted.ok) console.error(`::warning::could not post the expiry notice: ${posted.stderr || posted.stdout}`);

  applyTurnLabels("with-person", repo, number, { handoffCheck: false });
  console.error(`expired an awaiting-checks wait on #${num} (${why}); the turn is a person's`);
}

if (import.meta.main) main();
