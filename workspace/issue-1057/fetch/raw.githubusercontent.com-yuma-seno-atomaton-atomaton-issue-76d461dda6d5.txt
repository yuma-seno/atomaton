#!/usr/bin/env bun
/**
 * reconcile-run-ending.ts — the run watch's reconciliation: notice the run that
 * never wrote its ending, from OUTSIDE the run, and hand the node back.
 *
 * ## Why outside
 *
 * Everything that reports a run's ending is a step INSIDE the run. A run whose
 * runner vanished, that GitHub cancelled or timed out, or that the machinery
 * skipped whole (the `new_event_count == 0` path ends green with every agent step
 * skipped) reaches no step that could write one. The thread's last turn event
 * stays the `asked` that started the run, and the guard — which reads the thread,
 * never the label — keeps deleting what a person writes next, forever, because no
 * run will ever arrive to heal it. Removing the label does not help; the thread is
 * the answer and it still says "an agent holds the turn". That is #252.
 *
 * This script runs in `Atomaton Run Watch`, triggered by `workflow_run: completed`
 * of the three workflows that can take a node's turn: `Atomaton Runner` itself, and
 * the two entry workflows whose runs START a chain. The distinction matters, because
 * GitHub records no run for a CALLED workflow: `Atomaton Entry` and `Atomaton
 * Manual Comment` execute the runner as a reusable workflow, so the first run of
 * every chain — the one a person's command or a new issue starts — exists only as
 * its CALLER's run. Without the callers in the trigger list, a first run that was
 * cancelled or timed out would jam its thread with no watch on it at all — the
 * commonest path a person walks, invisible. The runner's completion, meanwhile,
 * fires only after all of its own steps have finished, so:
 *
 *   - a run that reported (its own result comment, or its failure notice) has the
 *     ending on the thread ALREADY, timestamped at or after the run's start — and
 *     this script reads it and stays silent. That is why the two cannot double-post:
 *     the inside report, when it lands at all, always lands first, and the watch is
 *     the second line of defence for the run whose report never landed — insurance,
 *     not a replacement. The run's colour still belongs to the inside report alone:
 *     it is decided at completion, before any outside step could speak.
 *   - a run that never posted one has the thread stuck at its `asked`, and this
 *     script posts the notice that ends the turn — the same `done` ending the
 *     failure notice uses — and releases the `atomaton/in-progress` label the dead
 *     run left behind.
 *
 * ## The gate
 *
 * One gate for every kind of watched run now (#285): the thread itself says who took
 * the turn and who reported. The watched run's id arrives as `--run-id` — the same
 * value the runner wrote into its claim at start — and the question is the pair:
 *
 *   - a claim with this run's id on it (`atomaton:took`) — this run took a turn;
 *   - an ending with this run's id on it (`atomaton:ended`) — this run reported,
 *     its own result comment or its failure notice, and the thread already holds
 *     the answer. The inside report, when it lands at all, always lands first — the
 *     watch is the second line of defence for the run whose report never landed —
 *     insurance, not a replacement. The run's colour still belongs to the inside
 *     report alone: it is decided at completion, before any outside step could
 *     speak.
 *
 * The notice waits for both halves: claimed and unreported. A run that never
 * claimed took no turn the thread can name — that is the estimate-erasing half of
 * #285: the three-condition guess at "was this MY turn" is gone, because the thread
 * now answers it by comparison. Every run that works a node claims one, including a
 * body-started run, which mints its own ask at claim time (#636) — so the
 * adjudication reads out of an entry run's thread the same way it reads out of a
 * command's.
 *
 * The notice itself closes what it reports: it is an ending carrying
 * `answers=<ask> run=<this watch's id>`, so the ask the dead run claimed reads as
 * answered after it, and no later watch — this run's own re-run, or any other —
 * posts the same notice again. Once per ask, which is the whole of #252's residue.
 *
 * Before the notice and before the label move, the shared handover judgment runs
 * (`domain/work/handback.ts`, #998) — the one gate every person-ward handover
 * passes. Its anchor is the inner writer's: the ending is not on the thread yet,
 * so the claim's ask is its word. A newer ask, a newer dispatch, or a newer claim
 * stands the notice down — the same shape #961/#998 fixed on every other path:
 * the run that will work the new word is coming, and a notice that handed the
 * node to a person over it would say the ball is nobody's when it is not.
 *
 * ## The other death: a handover nobody took (#848)
 *
 * "Claimed nothing" used to be silence whatever happened to the run. It is not one
 * shape. A run that dies BEFORE the claim leaves the ask it was started for at the end
 * of the thread and the label saying a successor is working, and the inside writer
 * (`report-pre-claim-failure.ts`) reaches it only when a step of its own still runs —
 * never for a runner that vanished, and never for an entry run that died before the
 * runner was called. So the watch asks the thread a second question for that shape, and
 * writes the SAME record the inside writer writes (`handoverRecordBody` +
 * `handoverFailureNotice`, `atomaton:handover=wrapped-up ask=<ask> run=<run>`), because
 * one death settled by two vocabularies is what #847 ended.
 *
 * It is not a guess at "was this MY turn" back by another road. Three comparisons
 * decide it, and a run that claimed nothing because it had NOTHING TO DO — the
 * `new_event_count == 0` path that ends green with every agent step skipped — fails
 * the first of them:
 *
 *   - the run died: `failure`, `cancelled`, `timed_out`, `startup_failure`, `stale`.
 *     A green run that claimed nothing did what it was for, and so does a conclusion
 *     this file has not seen.
 *   - the request it was to take was placed before it started, and is a person's
 *     command — not one of the machinery's own markers, whose dispatch started the
 *     runner directly, so the entry run completing here is not its run and one may
 *     still be queued.
 *   - the settlement is not on the thread already: no ending and no record carrying
 *     this run's id, no claim on the ask, no ending answering it.
 *
 * What it still cannot see, and says so in the docs: a run whose ask is minted at
 * claim (#636, a node's body) never names an ask before it claims, and a runner run
 * the machinery dispatched fires no `workflow_run` at all. Both are the inside
 * writer's ground alone.
 *
 * ## What it deliberately does not do
 *
 * It does not ask WHY the run went silent (that is #12/#11's ground), does not
 * re-dispatch anything, does not close the issue, and does not change the guard's
 * rule. It posts one notice and, best-effort, moves the labels.
 *
 * ## The title
 *
 * A `workflow_run` event carries no inputs, so the node is read out of the
 * watched run's display title. Two shapes arrive — the runner's "`agent` on `#N`"
 * and the entry workflows' "`#N`" — and anything else (old-format titles, runs of
 * unrelated workflows) exits 0 and does nothing: silence on what cannot be read is
 * the safe direction here, because a guessed node would post a notice onto a
 * thread whose run may be fine. An entry run's agent, when the notice needs one,
 * is read off the thread (`mostRecentAgentOn` — the person's command, or the
 * dispatch marker), falling back to `atomaton`, whose command is the one path that
 * always resumes a node.
 *
 * Conclusion `skipped` is silent for the same reason by a different route: the
 * calling job's condition never started the runner, so there is no run here to
 * reconcile. Every other conclusion — success included, which is the green run
 * that finished without reporting — goes through the thread check.
 *
 * ## The exit code
 *
 * This run's colour is its own verdict on ITS OWN work, never a re-statement of
 * the watched run's: the watched run already has its colour, and a red beside a
 * notice that landed would only repeat the news in Notifications. So: silent
 * paths exit 0, a notice that posted exits 0, and the only non-zero exits are the
 * reads and writes this reconciliation could not complete — a thread that cannot
 * be read, a comment GitHub refuses. There the red run is the signal, and the
 * re-run is the recovery, the same as for the watched run itself.
 *
 * The label release is best-effort and never fails the step: the thread — which
 * the notice just healed — is what the guard reads, and the label is only its
 * cache.
 *
 * Usage:
 *   reconcile-run-ending.ts --display-title "agent on #N" | "#N"
 *     [--run-id ID] [--run-url URL] [--conclusion WORD] [--started-at ISO]
 *
 * Requires GITHUB_REPOSITORY (owner/repo) in the environment.
 */
import { parseArgs } from "node:util";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { mostRecentAgentOn } from "../../adapters/github/agent-on-issue.ts";
import { handoverRecordBody } from "../../adapters/github/handover-record.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { endingWalkReaders, readRunWatchThread, readers, type RunWatchThread } from "../../adapters/github/thread.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { recoveryLines } from "../../domain/work/comment-command.ts";
import { handoverFailureNotice, wrapUpHandover } from "../../domain/work/handover.ts";
import { handbackStands } from "../../domain/work/handback.ts";
import { requestOutstanding } from "../../domain/work/thread.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import {
  askAwaitingRun,
  askUnanswered,
  endingLeftBy,
  lastEndingComment,
  parseRunTitle,
  releasesLabel,
  runDied,
  turnClaimedBy,
} from "../../domain/work/run-report.ts";
import { defineScript } from "./lib/script-ref.ts";
import { threadStandingOn } from "./lib/thread-standing.ts";

export interface ReconcileRunEndingArgs {
  /** The triggering run's display title — the runner's "`agent` on `#N`", or an entry run's "`#N`". */
  "display-title": string;
  /**
   * The watched run's id — `github.event.workflow_run.id` — the value the runner
   * wrote into its claim and its ending (#285). Both gates are comparisons against
   * it; an absent or unreadable one lands on silence, the direction every
   * unreadable input here takes.
   */
  "run-id"?: string;
  /** The watched run's URL, for the notice. */
  "run-url"?: string;
  /** The watched run's conclusion; `skipped` means no run happened to reconcile. */
  conclusion?: string;
  /**
   * When the watched run started — `github.event.workflow_run.run_started_at`.
   *
   * The second end of "was this ask placed before the run it is settled against": an
   * ask that arrived while the run was dying belongs to a later turn, whose own run is
   * queued. Unreadable lands on silence, like every unreadable input here.
   */
  "started-at"?: string;
}

export const ref = defineScript<ReconcileRunEndingArgs>(import.meta.url);

/**
 * The notice a run that never reported leaves behind, addressed to a person.
 *
 * It says what happened, that nothing was decided, and the two ways forward —
 * and it does NOT say the session was saved, because for the deaths this covers
 * that would be a claim nobody made: the report step that would know is the step
 * that never ran. What the run reached is described only as "whatever reached
 * GitHub", which is true of every way a run can stop short.
 *
 * The header tags are the whole of the turn mechanics here: `ended: done` is what
 * changes the thread's last turn event from the dead run's `asked` to a returned
 * turn, which is the unjamming itself — the guard reads this comment, not this
 * script. No `atomaton:agent` tag: like the failure notice, this is not the
 * agent's result comment, and tagging it as one would file it with the runs that
 * reported.
 */
export function missingEndingNotice(
  agent: string,
  runUrl: string,
  identity: { ask: number; watchRunId: number },
): string {
  const lines = [
    ...turnHeader({ ended: "done", audience: "person", answers: identity.ask, run: identity.watchRunId }),
    // The subject is the ASK, not the run (#285): what the reader needs to know is
    // that this request went unanswered — the run that took it up is the how, and
    // the older wording ("the run ended without posting its result") put the run
    // first and read as blame aimed at whatever completed, which the two false
    // notices this replaced had already shown the cost of.
    `Atomaton: this request was taken up, but no answer was posted for it. The run that claimed it was cancelled, lost its runner, timed out, or finished without writing one.`,
    "",
    "Nothing was decided by that run: whatever it reached — commits, pull requests,",
    "saved history — is whatever reached GitHub before it stopped. Its log:",
    runUrl,
    "",
    ...recoveryLines(agent),
  ];
  return lines.join("\n");
}

/**
 * The settlement of a handover nobody took, written from OUTSIDE the run (#848).
 *
 * `report-pre-claim-failure.ts` settles this same fact from inside — and it is a step,
 * so it speaks only for a job that gets to run it. Three deaths reach nothing there: the
 * job killed before that `always()` step could run (a cancel that takes its runner away
 * first), the job whose runner vanished (no step of it runs at all), and, the shape an
 * ENTRY run is, the run that died before the runner was ever called — in which no inside
 * writer was deployed at all. Every one of them leaves the ask the run was started for
 * at the end of the thread, `atomaton/in-progress` saying a successor is working, and
 * nothing coming to answer either. That is #791's shape, and the watched run's
 * completion is the only signal anything is wrong.
 *
 * What it must NOT settle is a run that claimed nothing because it had nothing to do.
 * The `new_event_count == 0` path ends green with the claim, the agent and the ending
 * all skipped by design — a notice for it would declare a handover dead that nobody
 * had placed. The three comparisons below are what keep it out, and each is a
 * comparison the thread or the event already answers, never an estimate:
 *
 *   - the run DIED (`runDied`): a green run that claimed nothing is the no-op, and it
 *     is the same line the inside writer draws — its gate is a death too.
 *   - the ask was PLACED before this run started, and is a person's (`askAwaitingRun`):
 *     a machinery marker is a dispatch that started the runner directly, so the entry
 *     run the watch is watching is not the run for it and one may still be queued.
 *   - the settlement is not already on the thread (`endingLeftBy`, then
 *     `wrapUpHandover`): a record naming this ask or this run, a claim on the ask, an
 *     ending answering it — all of them mean one death, one post, whichever writer
 *     reached it first.
 *
 * Silence is the answer to every one of those, and it is spoken in the log: a watch
 * that says why it did nothing is the only way the shape it skipped can be read later.
 *
 * One residual is left, and it is not removable from here: the event carries no id of
 * the comment a run was started for, so "the request this run was to take" is the newest
 * request the thread placed before the run began. A node whose per-node concurrency has
 * a request's own run still QUEUED can therefore have that request settled for a
 * different run that died in front of it — one comment that is wrong, and the real run's
 * own ending closes the ask afterwards. Requiring the conclusion to be a death keeps it
 * to runs that stopped; the alternative, settling nothing that cannot name its own ask,
 * is the silence this branch exists to end.
 */
function settleHandoverNeverTaken(args: {
  repo: string;
  number: number;
  watchRunId: number;
  agent: string | undefined;
  runUrl: string;
  conclusion: string | undefined;
  startedAt: string | undefined;
  thread: RunWatchThread;
}): void {
  const { repo, number, watchRunId, runUrl, thread } = args;

  // Has this run already said its piece? An ending carrying its run id, or the record
  // the inside writer posted before the job came down — #847's point is that these are
  // one fact and not two vocabularies for it.
  if (endingLeftBy(thread.dated, watchRunId, endingWalkReaders)) {
    console.error(`reconcile-run-ending: run ${watchRunId} already settled on #${number}; nothing to do`);
    return;
  }

  if (!runDied(args.conclusion)) {
    console.error(
      `reconcile-run-ending: run ${watchRunId} claimed no ask on #${number} and did not die ` +
        `("${args.conclusion ?? ""}"); a run with nothing to do is not a failed handover`,
    );
    return;
  }

  const ask = askAwaitingRun(thread.entries, readers, args.startedAt);
  if (ask === undefined) {
    // Nothing was asked for before this run began: a run started by a node's body, whose
    // ask is minted only at the claim that never happened, or a run of a comment that
    // asked for nothing. Neither can be told from a no-op from outside, and both are the
    // inside writer's ground — the asymmetry `docs/work/how-it-works/how-a-run-ends.md`
    // names.
    console.error(
      `reconcile-run-ending: no request was placed on #${number} before run ${watchRunId} started; nothing to settle`,
    );
    return;
  }
  if (ask.marker) {
    // The machinery placed this one, so the dispatch that posted it started the runner
    // directly — and that run, not the entry run completing here, is the one that owes
    // the claim. It may be queued. Settling it would hand the node to a person while an
    // agent was picking it up, which is the false declaration `wrapUpHandover`'s
    // `taker-still-live` refuses from inside.
    console.error(
      `reconcile-run-ending: the request run ${watchRunId} failed beside on #${number} is the machinery's ` +
        `own marker (${ask.id}); the run dispatched for it owns the claim, so nothing is settled`,
    );
    return;
  }

  // The read before the write, over the same contract the inside writer uses: a claim on
  // the ask is a handover that completed, an ending answering it is a run that reported,
  // a record naming either id is the settlement that exists.
  const decision = wrapUpHandover({
    bodies: thread.dated.map((comment) => comment.body),
    readers: endingWalkReaders,
    ask: ask.id,
    run: watchRunId,
    // This script runs BECAUSE the watched run is over: the completion that fired it is
    // the fact, so the taker is finished and nothing here has to read the run again.
    taker: { read: true, finished: true },
  });
  if (!decision.write) {
    console.error(`reconcile-run-ending: no handover to settle on #${number} (${decision.why}); nothing to do`);
    return;
  }

  // The agent the recovery lines name — the title's when the run was the runner's own,
  // otherwise the thread's (the person's command, or the marker's) — and who to tell,
  // resolved the same way the inside writer resolves it.
  const agent = args.agent ?? (mostRecentAgentOn(repo, number) || "atomaton");
  let notify = "";
  try {
    notify = resolveNotify(repo, number);
  } catch (error) {
    console.error(`::warning::could not resolve who to notify: ${(error as Error).message}`);
  }

  // The inside writer's own two functions: one wording for the one fact, so a person
  // reading the thread cannot tell which side of the run wrote it.
  const body = handoverRecordBody(decision.record, handoverFailureNotice(agent, runUrl, notify).join("\n"));
  const posted = commentOnDetailed(repo, number, body);
  if (!posted.ok) {
    console.error(
      `::error::reconcile-run-ending: could not settle the failed handover on #${number}: ${posted.stderr || posted.stdout}`,
    );
    process.exitCode = 1;
    return;
  }
  console.error(`reconcile-run-ending: settled the handover run ${watchRunId} never took on #${number} (ask ${ask.id})`);

  // Unconditionally, and NOT through `releasesLabel`: that rule holds the label for a
  // run whose claim is still open, and a handover nobody took has no claim to hold it.
  // The predecessor's `handoff` ending is precisely the shape that leaves
  // `atomaton/in-progress` on a node nothing is working, and the record just posted is
  // the thread's own statement that the ball is a person's. A node that closed meanwhile
  // gets neither label, which `applyTurnLabels` reads for itself.
  applyTurnLabels("with-person", repo, String(number));
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      "display-title": { type: "string" },
      "run-id": { type: "string" },
      "run-url": { type: "string" },
      conclusion: { type: "string" },
      "started-at": { type: "string" },
    },
  });

  const repo = process.env.GITHUB_REPOSITORY ?? "";

  // Nothing ran by design — the caller's own condition skipped the runner — so
  // there is no run here whose ending could be missing.
  if ((values.conclusion ?? "") === "skipped") {
    console.error("reconcile-run-ending: the run was skipped before it started; nothing to reconcile");
    return;
  }

  const title = parseRunTitle(values["display-title"]);
  if (title === undefined) {
    // A run this machinery did not title — the runner's own name before `run-name`
    // existed, or anything else. Silence, said in the log, is the whole action.
    console.error(`reconcile-run-ending: title "${values["display-title"] ?? ""}" names no node; nothing to do`);
    return;
  }

  const { agent: titledAgent, number } = title;
  const watchRunId = Number(values["run-id"]);
  if (!Number.isInteger(watchRunId) || watchRunId <= 0) {
    console.error(
      `reconcile-run-ending: the watched run's id is not readable ("${values["run-id"] ?? ""}"), ` +
        "so whether it took a turn cannot be compared against the thread; nothing to do",
    );
    return;
  }

  // The thread decides, so the thread must be readable. A failed read is the one
  // thing this script refuses to guess past — "no ending" drawn from an unreadable
  // thread would post a notice beside a run that may have reported fine.
  let thread: RunWatchThread;
  try {
    thread = readRunWatchThread(repo, number);
  } catch (error) {
    console.error(`::error::reconcile-run-ending: could not read the thread on #${number}: ${(error as Error).message}`);
    process.exitCode = 1;
    return;
  }

  // The gate, one rule for every watched run (#285): the thread says who took the
  // turn and who reported, both by run id. Claimed and unreported is the whole
  // notice; anything else is silence.
  const claimedAsk = turnClaimedBy(thread.dated, watchRunId, endingWalkReaders);
  if (claimedAsk === undefined) {
    // No claim: this run took no turn. That used to be silence whatever happened to
    // it — a run the thread cannot name owes the thread nothing — but a handover the
    // machinery placed and nobody took is exactly what a cancel, a timeout or a lost
    // runner leaves behind when it happens before the claim step (#848). The inside
    // writer cannot speak for that death (`failure()` is false for a cancelled job,
    // and a vanished runner reaches no step at all), so the outside one asks the
    // thread whether it owes a settlement.
    settleHandoverNeverTaken({
      repo,
      number,
      watchRunId,
      agent: titledAgent,
      runUrl: values["run-url"] ?? "",
      conclusion: values.conclusion,
      startedAt: values["started-at"],
      thread,
    });
    return;
  }
  if (endingLeftBy(thread.dated, watchRunId, endingWalkReaders)) {
    console.error(`reconcile-run-ending: run ${watchRunId} left its ending on #${number}; nothing to do`);
    return;
  }
  if (!askUnanswered(thread.dated, claimedAsk, endingWalkReaders)) {
    // The claim is open on this run's side, but the ask has an answer — a watch
    // that fired earlier, a notice that healed it while this one queued. Saying it
    // again would be the second notice #252's residue is about; silence is the
    // whole action.
    console.error(
      `reconcile-run-ending: the ask run ${watchRunId} claimed on #${number} is already answered; nothing to do`,
    );
    return;
  }

  // The shared handover judgment (#998), before the notice and before the labels —
  // the one gate every person-ward handover passes. The inner writer's shape: the
  // ending this notice is ABOUT to write does not exist yet, so its claim's ask is
  // its word — the comment id that must still be the thread's newest turn event,
  // and the ask/run pair the ending would carry (`answers=<claimed ask>
  // run=<this watch>`). `askUnanswered` above already refuses an answered ask,
  // which is one of this judgment's own stand-downs; the judgment is passed
  // through anyway, because one judgment for every handover is the rule (#998),
  // not two gates that happen to agree.
  const verdict = handbackStands({
    // Read at the judgment, not the `thread` above: that listing was taken for the
    // gates that found this run's dead ask, and a handover judged on it would answer
    // about a thread that may have moved while those gates ran (#1066).
    // Neither extra read is this path's question — nothing machinery-side stands behind
    // the head's checks here (#1020's parent decision: the check stand-down belongs to
    // the expiry whose wait stands behind them), and the closed case is the #352 bend
    // below: `applyTurnLabels` takes both labels off a closed node and puts neither
    // on, which is the cleanup a closed node needs, and the notice that closes the dead
    // ask still goes.
    standing: threadStandingOn({ repo, number, nodeClosed: false }),
    checksScope: "none",
    anchor: { newest: claimedAsk, ask: claimedAsk, run: watchRunId },
  });
  if (!verdict.stands) {
    console.error(`reconcile-run-ending: the missing-ending notice on #${number} stands down: ${verdict.why}`);
    return;
  }

  // The agent the notice names for its recovery lines: the title's for a runner
  // run; off the thread for an entry run — the person's command, or the marker the
  // machinery posted — and `atomaton` when the thread names nobody, whose command
  // is the one path that always resumes a node.
  const agent = titledAgent ?? (mostRecentAgentOn(repo, number) || "atomaton");

  // The ending the run owed. The notice IS that ending — it carries
  // `answers=<claimed ask> run=<this watch>` — so posting it both tells a person
  // and closes the ask, which is what keeps the notice a once-per-ask event.
  // Posted before the label work, because the comment — not the label — is what
  // the guard reads.
  const body = missingEndingNotice(agent, values["run-url"] ?? "", { ask: claimedAsk, watchRunId });
  const posted = commentOnDetailed(repo, number, body);
  if (!posted.ok) {
    console.error(`::error::reconcile-run-ending: could not post the notice on #${number}: ${posted.stderr || posted.stdout}`);
    process.exitCode = 1;
    return;
  }
  console.error(`reconcile-run-ending: posted the missing-ending notice on #${number}`);

  // The labels the dead run left, judged by the turn the thread had BEFORE it took
  // the ball — `thread` predates the notice above, so the notice's own ending
  // cannot answer here. The notice gave the node back to a person, so the labels
  // move to `with-person`: the in-progress guard comes off AND the
  // waiting-for-person label goes on (#223) — the crash is the third way a turn
  // reaches a person. Unless the node closed meanwhile, in which case
  // `applyTurnLabels` takes both off and puts neither on (#352): the #223 filter
  // of work stopped here is gone, because a closed node's thread tells that story
  // and the label on it read as a question nobody could answer. The `hasLabel`
  // early return is deliberately gone: a run that fell over before its labels were
  // applied still ends with a person waiting, and the waiting side is what that
  // node is missing. Best-effort: a warning, never a failed step, because the
  // thread is healed and the labels are a cache of an answer the thread now gives.
  if (!releasesLabel(lastEndingComment(thread.dated, endingWalkReaders), endingWalkReaders)) {
    console.error(`reconcile-run-ending: the labels stay on #${number}; the thread's last ending keeps the turn with an agent`);
    return;
  }
  applyTurnLabels("with-person", repo, String(number));
}

if (import.meta.main) main();
