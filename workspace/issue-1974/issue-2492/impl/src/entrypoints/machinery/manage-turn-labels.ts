#!/usr/bin/env bun
/**
 * manage-turn-labels.ts — move a node's turn labels to what the thread says they are.
 *
 * The rule is `domain/work/turn-labels.ts`'s projection (#1122 group 3), and this is the
 * one entry the workflows call: the caller says which side of the turn it is on (its act,
 * the identity half), this reads the node's standing once at the call, and the phase the
 * labels should show comes back from the projection rather than from anything the caller's
 * steps published about themselves.
 *
 * It used to take the phase straight from the caller, and the runner's release fired on
 * two of its own step outputs. That is how `palm` #4 and `atoma` #25 kept
 * `atomaton/in-progress` on a node whose turn was a person's: the label move was decided
 * by the run's bookkeeping instead of by the node. The step now runs always and this
 * script answers from the thread; a move the thread says is not the caller's stands
 * down here, with the reason in the log.
 *
 * The acts:
 *
 *   - `taking` — a run took the turn. Its claim is the identity that says so (`--ask`),
 *     and a caller naming no ask took no turn: a no-op run moves nothing.
 *   - `giving-back` — the caller is handing the turn to a person (a release, a refused
 *     hand-off, an expiry, a stop). The thread is read for the shared handover judgment
 *     below, which stands the hand-back down when something newer holds the turn (#998).
 *   - `reconciling` — nothing but the thread speaks: the labels should say what it says.
 *     This is the run-end move and the watch's repair of a run that ended without one.
 *   - `closing` — the caller's own event is the node's close (#352). `applyTurnLabels`
 *     reads the node at the write and writes nothing on one that is still open.
 *
 * The application is the same `applyTurnLabels` every writer calls: two labels, one
 * complement, the closed-node bend (#352) and the verified read-back (#1125).
 *
 * ## The judgment before a hand-back (#998)
 *
 * A `giving-back` move passes the shared handover judgment (`domain/work/handback.ts`)
 * before it writes, in the shape the refusal's label move wired (#1000, #1001, #1016).
 * The judgment is asked of the SAME standing the projection was — one read at the call,
 * so no word can land between the two (the issue's #1122 group 3 point) — and the gate is
 * the anchor: a caller that names no `--ask` asks for nothing (the claimless shapes — a
 * strip, a run that never claimed — are not handovers this script can check), so the
 * judgment runs only when the act is `giving-back` and an ask is named. A stand-down moves
 * no labels and logs the why: the newer flow that took the turn left the state it wants,
 * and that state is what stays.
 *
 * `reconciling` does not project: it copies `standNode`'s answer (`labelPhase`), read with
 * the run of `--run-id` counted as over. A stopped request is put to the patrol's own
 * `restartDecision`, and the children are read only where the answer is a person's.
 *
 * The two acts that name a side leave closure to `applyTurnLabels`' bend at the write
 * (#352), and the run holding the turn is the caller's own claim.
 *
 * Usage:
 *   manage-turn-labels.ts --act taking|giving-back|reconciling|closing --number N
 *     [--repo OWNER/REPO] [--ask ID] [--run-id ID] [--ending-comment-id ID] [--cancelled true]
 */
import { parseArgs } from "node:util";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { restandWear } from "../../adapters/github/node-snapshot.ts";
import { recordAndTurnOn, standingBeside, threadStandingOn } from "./lib/thread-standing.ts";
import { patrolRecords } from "./lib/restart-facts.ts";
import { handbackStands } from "../../domain/work/handback.ts";
import { labelPhase, projectTurnLabels, type TurnLabelAct, type TurnLabelMove } from "../../domain/work/turn-labels.ts";
import { defineScript } from "./lib/script-ref.ts";
import { restartFactsForAsk } from "./lib/stranded-retry.ts";

export interface ManageTurnLabelsArgs {
  act: TurnLabelAct;
  number: string | number;
  repo?: string;
  /**
   * The ask this run claimed (#285), the value the claim step published. It is the
   * caller's identity: the `taking` act moves nothing without it, and it is the
   * judgment's anchor for a `giving-back` move. Absent or zero, there is no turn this
   * caller holds, and neither applies.
   */
  ask?: string;
  /** The run id beside the ask, the other half of the claim's identity. */
  "run-id"?: string;
  /**
   * The ending comment THIS run's writer wrote moments ago, when it wrote one: the
   * result step's on the ordinary endings, the cancellation report's on a cancelled
   * run. Present, it is the thread word a hand-back rides behind; absent, the claim
   * is — a claim is not a turn event, but the ask it claims is the word after which
   * nothing may have moved the turn.
   */
  "ending-comment-id"?: string;
  /**
   * `"true"` when GitHub cancelled the caller's job. With `ask` on a `reconciling` move it
   * tells the projection the request stopped for a person's reason, which the run listing
   * cannot show while the caller's own job is still running.
   */
  cancelled?: string;
}

export const ref = defineScript<ManageTurnLabelsArgs>(import.meta.url);

/** The acts a workflow step may name. */
const ACTS = ["taking", "giving-back", "reconciling", "closing"] as const;

/**
 * `standNode`'s answer for the node, as labels. A caller that names the request it was
 * started for (`ask`) may be a run still inside its failing job: the patrol will restart
 * that request unless a person decided otherwise, so it is judged by the same
 * `restartDecision`.
 */
function copiedFromStanding(repo: string, number: number, ask: number, runId: number, cancelled: boolean): TurnLabelMove {
  const { standing, turn } = recordAndTurnOn({ repo, number }, runId);
  if (!standing.readable) return { write: false, why: "the thread could not be read, so nobody can say whose turn this is" };
  const move = labelPhase({
    open: !standing.nodeClosed,
    standing: turn,
    thread: standing,
    escalated: patrolRecords(standing.comments).escalated,
    retry: (_, due) => {
      const stopped = ask > 0 ? ask : due.kind === "redispatch" ? due.ask : 0;
      return restartFactsForAsk(repo, number, standing, stopped, cancelled);
    },
  });
  if (!move.write || move.phase !== "with-person") return move;
  return projectTurnLabels(standingBeside(standing, { repo, number, siblings: true }), "giving-back");
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      act: { type: "string" },
      number: { type: "string" },
      repo: { type: "string" },
      ask: { type: "string" },
      "run-id": { type: "string" },
      "ending-comment-id": { type: "string" },
      cancelled: { type: "string" },
    },
  });

  if (!ACTS.includes(values.act as (typeof ACTS)[number])) {
    console.error(`usage: manage-turn-labels.ts --act ${ACTS.join("|")} --number N [--repo OWNER/REPO]`);
    process.exit(2);
  }
  if (!values.number) {
    console.error(`usage: manage-turn-labels.ts --act ${ACTS.join("|")} --number N [--repo OWNER/REPO]`);
    process.exit(2);
  }
  const act = values.act as (typeof ACTS)[number];
  const number = String(values.number);
  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  const askId = Number(values.ask ?? 0) || 0;

  // A run that names no ask took no turn (#285): the claiming step publishes the ask, and
  // an empty one is a run that never claimed — a no-op run, or one that lost the race.
  // Its labels are not this run's to move.
  if (act === "taking" && askId === 0) {
    console.error(`the label move on #${number} stands down: this run names no claim, so it took no turn`);
    return;
  }

  if (act === "reconciling") {
    const move = copiedFromStanding(repo, Number(number), askId, Number(values["run-id"] ?? 0) || 0, values.cancelled === "true");
    if (move.write) applyTurnLabels(move.phase, restandWear(values.repo ?? "", number));
    else console.error(`the label move on #${number} stands down: ${move.why}`);
    return;
  }

  // The read, once, at the call (#1066): the hand-back's labels and its judgment answer
  // about the same moment.
  const standing =
    act === "giving-back"
      ? threadStandingOn({
          repo,
          number,
          // Closure is `applyTurnLabels`' bend at the write (#352).
          nodeClosed: false,
          // Open work under the node keeps it running (#1850, #2060).
          siblings: true,
        })
      : undefined;
  const move = projectTurnLabels(standing, act);

  if (act === "giving-back" && askId > 0 && standing !== undefined) {
    const runId = Number(values["run-id"] ?? 0) || 0;
    const endingId = Number(values["ending-comment-id"] ?? 0) || 0;
    const verdict = handbackStands({
      standing,
      // Nothing machinery-side stands behind the head's checks for a release ending
      // (#632's hand-off validation is what runs when they have not concluded).
      checksScope: "none",
      anchor: { newest: endingId > 0 ? endingId : askId, ask: askId, ...(runId > 0 ? { run: runId } : {}) },
    });
    if (!verdict.stands) {
      console.error(`the label move on #${number} stands down: ${verdict.why}`);
      console.error("something newer holds the turn, and the state it left stays");
      return;
    }
  }

  // `--repo` and nothing else: an empty one lets `gh` fill in the owner and repository
  // from the checkout, which is what every in-repo caller relies on (and what a caller
  // working across repositories passes explicitly). `GITHUB_REPOSITORY` is the READ's
  // fallback, not the applier's — the two spellings have always differed here.
  applyTurnLabels(move.phase, restandWear(values.repo ?? "", number));
}

if (import.meta.main) main();
