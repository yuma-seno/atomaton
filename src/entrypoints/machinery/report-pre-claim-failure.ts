#!/usr/bin/env bun
/**
 * report-pre-claim-failure.ts — the record a run leaves when it stops before it claims
 * the turn.
 *
 * ## Why this writer exists
 *
 * Every other report a run makes is written by a step gated on the claim: "Post result
 * comment" names the ask the claim took, "Close the claim of a run that left no ending" closes it, and the
 * run watch's notice matches a claim by run id. A run that dies in setup — the checkout,
 * the CLI install, the environment, or the job being cancelled — claims nothing, so all
 * of them skip, and the thread says nothing at all.
 *
 * The label then lies in the one direction nobody checks. A predecessor's hand-off left
 * `atomaton/in-progress` on the node ("a successor is coming"), no successor ever takes
 * it off, and a person reading the label sees work in flight on a node where nothing is
 * running. That is the seven hours this script is for.
 *
 * ## What it writes, and why it is not an ending
 *
 * The fact is a HANDOVER that did not complete: the machinery put an ask down, no run
 * claimed it, and the ball goes back to a person (`domain/work/handover.ts`). That is
 * not a turn ending — no turn was taken — so it is not written in the turn's vocabulary.
 * It used to be (`ended=done`, answering no ask), which claimed a turn had ended under a
 * run that took none and made this script and the run watch two spellings of one fact.
 *
 * So it writes `atomaton:handover=wrapped-up ask=<ask> run=<run>` through
 * `handoverRecordBody`, the same composition the next writer of this record uses.
 *
 * ## The read before the write
 *
 * The record says "no run took this ask", so the thread has to agree before it is
 * posted. `wrapUpHandover` asks it, and its refusals are this script's silences:
 *
 *   - a claim on the ask — the handover COMPLETED, and the ball is that run's. This is
 *     the race the claim path backs off in, and the shape a claim step that wrote its
 *     line and then failed leaves behind. The label step beside this one is not decided
 *     from here: it shares this script's gate rather than its reading, because a comment
 *     that fails to post must not keep the labels saying a run is working. On this shape
 *     the label is the claim holder's to move, at its own ending.
 *   - a handover record naming this ask or this run — one settlement, one post. A re-run
 *     of a failed run keeps its `github.run_id`, so this is what keeps "re-run failed
 *     jobs" from saying it twice.
 *   - an ending answering the ask — the run took it and reported after all.
 *   - an unreadable thread — not an answer. The label step beside this one still hands
 *     the node back, and a record written on a guess could declare a live handover dead.
 *
 * Read at the moment of the write, through the canonical read (#1066), and two more of
 * the thread's own facts are asked of that same reading (#1048): a NODE THAT CLOSED has
 * nobody to resume, and a word AFTER the ask — a newer request (the successor run's
 * dispatch), a claim on another ask, an ending, a take-down notice recording a newer
 * claim (#827) — means the runner's turn moved on and a run is on its way. Neither is
 * visible in this writer's own ask and run, which is why the record used to say "no
 * further run is coming" over the successor that was starting.
 *
 * ## Why it does not re-dispatch itself: the patrol counts and does it
 *
 * A run that stopped before the claim has done nothing yet, so starting its request again
 * is safe whatever stopped it, transient or not. The patrol does it, counting each restart
 * from the thread's own records (`restartDecision`) and re-dispatching up to
 * `PATROL_ATTEMPT_LIMIT` times before a person is told. The record this script writes does
 * not stop that: a `wrapped-up` settlement followed by a failed run with nothing live
 * reads as stale (`askFreshness`). So when the decision is `restart`, this script writes
 * NOTHING; the label step beside it asks the same decision and says `waiting-for-retry`.
 *
 * Everything the patrol would not restart keeps the record: the budget spent, a person's
 * stop or comment after the ask, and a job GitHub cancelled (`--cancelled`, which the run
 * listing cannot show from inside the job). Those, and `ask = 0` (a new issue's body,
 * which the patrol cannot find), keep the mention: nothing will re-dispatch them.
 *
 * ## What it does not say
 *
 * Not which step failed: a step cannot read the name of the step before it that
 * exited non-zero, and a guessed one would be a fact the reader acts on. The run's
 * log, which the notice links, names it. A step that records its own reason
 * (`lib/setup-failure.ts`) is quoted.
 *
 * Usage:
 *   report-pre-claim-failure.ts --number N --agent AGENT --run-id ID
 *     [--ask ID] [--run-url URL] [--notify LOGIN] [--cancelled true]
 *
 * `--ask` is the ask this run was dispatched for, and empty for a run started by a new
 * issue's body — which mints an ask only at claim (#636), a step that never ran. The
 * record then carries `ask=0`, which names no comment rather than inventing one.
 *
 * Requires GITHUB_REPOSITORY (owner/repo) in the environment.
 */
import { parseArgs } from "node:util";
import { commentFromView } from "../../adapters/github/ops/comment.ts";
import { handoverRecordBody } from "../../adapters/github/handover-record.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { parkedParentOf } from "../../adapters/github/parked-parent.ts";
import { endingWalkReaders } from "../../adapters/github/thread.ts";
import { handoverFailureNotice, wrapUpHandover } from "../../domain/work/handover.ts";
import { restartDecision } from "../../domain/work/patrol-restart.ts";
import { askStanding } from "../../domain/work/thread.ts";
import { standingComments } from "../../domain/work/thread-standing.ts";
import { restartFactsForAsk } from "./lib/stranded-retry.ts";
import { restandRecordStanding } from "./lib/thread-standing.ts";
import { defineScript } from "./lib/script-ref.ts";
import { SETUP_FAILURE_VAR } from "./lib/setup-failure.ts";

export interface ReportPreClaimFailureArgs {
  number: string | number;
  agent: string;
  /** This run, so the record names which run failed rather than only what. */
  "run-id"?: string;
  /** The ask this run was dispatched for; empty on a run started by a node's body. */
  ask?: string;
  "run-url"?: string;
  /** Who to mention; resolved from the thread when the run died before that step. */
  notify?: string;
  /** `"true"` when GitHub cancelled the job: a stop the patrol leaves alone. */
  cancelled?: string;
}

export const ref = defineScript<ReportPreClaimFailureArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      agent: { type: "string" },
      "run-id": { type: "string" },
      ask: { type: "string" },
      "run-url": { type: "string" },
      notify: { type: "string" },
      cancelled: { type: "string" },
    },
  });

  if (!values.number || !values.agent) {
    console.error(
      "usage: report-pre-claim-failure.ts --number N --agent AGENT --run-id ID [--ask ID] [--run-url URL] [--notify LOGIN] [--cancelled true]",
    );
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(values.number);
  const agent = values.agent;

  // The thread decides whether there is a settlement to write, so the thread must be
  // readable — read once, now, by the canonical read (#1066), and the gates below and the
  // record's own judgment answer from that one reading. A failed read is the one thing this
  // script refuses to guess past: "no run took this ask" drawn from an unreadable thread
  // would post a settlement beside a run that may be holding it.
  const view = restandRecordStanding({ repo, number });
  const { standing } = view;
  if (!standing.readable) {
    console.error(
      `::error::could not read #${number}'s thread, so its handover was not settled and nothing was posted. Re-running this step retries the read.`,
    );
    process.exitCode = 1;
    return;
  }

  const ask = Number(values.ask ?? 0) || 0;

  // Two facts the record's own judgment cannot see, and both of them make "no further run
  // is coming for it" false (#1048):
  //
  //   - a node that closed. Nobody can resume it, and the record's two ways forward would
  //     address a person about work that is over.
  //   - a word after the ask: a newer request (the successor run's dispatch — the run that
  //     is coming), a claim on another ask, an ending, or the machinery's take-down notice
  //     recording a newer claim (#827). Each says the runner's turn moved on. The record
  //     would fold the holder onto a person while that run is starting, and the claim/answer
  //     cases this leaves to `wrapUpHandover` below are the same fact read by its own rule.
  if (standing.nodeClosed) {
    console.log(
      `info: #${number} is closed, so the handover for run ${Number(values["run-id"] ?? 0) || 0}, which never took its turn, is not handed to a person`,
    );
    return;
  }
  if (ask > 0) {
    const standingOfAsk = askStanding(standing.comments, standing.readers, ask);
    if (standingOfAsk === "newer-ask" || standingOfAsk === "moved-past" || standingOfAsk === "superseded") {
      console.log(
        `info: ask ${ask} on #${number} reads ${standingOfAsk} on the thread; ` +
          `a later word owns the turn, so no handover is posted`,
      );
      return;
    }
  }

  const decision = wrapUpHandover({
    bodies: standingComments(standing).map((comment) => comment.body),
    readers: endingWalkReaders,
    ask,
    run: Number(values["run-id"] ?? 0) || 0,
    // This step runs only when the claim step did not succeed, so this run will never
    // take the ball: the taker is over. Nothing here reads the run's own status — it is
    // the caller that knows how, and from inside the dying job that knowledge IS the
    // gate. `domain/work/handover.ts` says why the fact arrives rather than being read.
    taker: { read: true, finished: true },
  });
  if (!decision.write) {
    console.log(`info: no handover to post on #${number}: ${decision.why}`);
    return;
  }

  // A failure the patrol restarts is left for it, unmarked and unmentioned (see the header).
  // A cancelled job is a stop, which the patrol leaves alone, so it is never this case.
  const facts = restartFactsForAsk(repo, number, standing, ask, values.cancelled === "true");
  if (facts !== undefined && restartDecision(facts).action === "restart") {
    console.log(`info: run ${Number(values["run-id"] ?? 0) || 0} stopped before claiming ask ${ask} on #${number}; the patrol restarts it, so no record and no mention`);
    return;
  }

  // The run may have died before the step that resolves who to tell, so an empty
  // value is resolved here, through the same function that step uses — a failure
  // nobody is told about is the state this script exists to end. Best effort: a
  // thread that cannot be read costs the mention, never the comment.
  let notify = (values.notify ?? "").trim();
  if (!notify) {
    try {
      notify = resolveNotify(repo, number);
    } catch (error) {
      console.error(`::warning::could not resolve who to notify (${(error as Error).message}); posting the handover without a mention`);
    }
  }

  const reason = process.env[SETUP_FAILURE_VAR];
  const body = handoverRecordBody(
    decision.record,
    // The parent, when it is parked on this node: the run that died is the one that
    // would have carried this issue to the close the park waits for, and no other
    // thread says the parent is waiting (`parked-parent.ts`).
    // Mentions the person even when `ask > 0`: this record is reached only when the patrol
    // will NOT restart (budget spent, a person's word after the ask, a cancelled job), so
    // saying it re-dispatches would be false.
    handoverFailureNotice(agent, values["run-url"] ?? "", notify, parkedParentOf(repo, number))
      .concat(reason ? ["", `The step that stopped it reported: \`${reason}\``] : [])
      .join("\n"),
  );
  const posted = commentFromView(view, body);
  if (!posted.ok) {
    // The thread is the only record this step owns, and it now has none. Red, so the
    // run's own log says why, since the node will not.
    console.error(
      `::error::could not post the failed run's handover record on #${number}: ${posted.stderr || posted.stdout}`,
    );
    process.exitCode = 1;
  }
}

if (import.meta.main) main();
