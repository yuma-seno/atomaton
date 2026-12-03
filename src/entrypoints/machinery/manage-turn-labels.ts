#!/usr/bin/env bun
/**
 * manage-turn-labels.ts — move a node's turn labels to the phase the run reached.
 *
 * Two labels say whose ball the node's turn is, and they are complements:
 *
 *   - `running` — a run took the turn: `atomaton/in-progress` on,
 *     `atomaton/waiting-for-person` off.
 *   - `with-person` — the turn came back to a person: `in-progress` off,
 *     `waiting-for-person` on.
 *   - `closed` — the node closed (#352): both come off, neither goes on. The state
 *     read the other two phases make gates this one too: a node the read says is
 *     open gets no write at all — the runner's end-of-run strip fires on every
 *     ending, open nodes included, and must not strip the labels a live turn is
 *     wearing — while a node the read says is closed (or one the read could not
 *     answer) is stripped of what it wears.
 *
 * One script, because the labels are moved at the same moments by the same
 * callers (the runner's start and release steps, a refused hand-off, a stop that
 * ends a park, the strips that follow a close) and a caller that moved one without
 * the other would leave a node wearing both or neither. The names come from
 * `chain.labels` in config.yaml, with defaults in `adapters/runner/config.ts`; see
 * `lib/turn-labels.ts` for the rule.
 *
 * Best-effort: never fails the calling step, only logs a warning (matching the
 * previous `2>/dev/null || true` bash behavior).
 *
 * `--skip-handoff-check` is for one caller only: the hand-back that a validation owes
 * when the wait it was dispatched for could not conclude (#937). That validation wrote
 * the head's failing mirror itself, and the check would dispatch a validation for the
 * check it just failed — see `applyTurnLabels`.
 *
 * Usage:
 *   manage-turn-labels.ts --phase running|with-person|closed --number N
 *     [--repo OWNER/REPO] [--skip-handoff-check]
 */
import { parseArgs } from "node:util";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { isTrue } from "./lib/flags.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ManageTurnLabelsArgs {
  phase: "running" | "with-person" | "closed";
  number: string | number;
  repo?: string;
  "skip-handoff-check"?: string;
}

export const ref = defineScript<ManageTurnLabelsArgs>(import.meta.url);

const PHASES = ["running", "with-person", "closed"] as const;

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      phase: { type: "string" },
      number: { type: "string" },
      repo: { type: "string" },
      "skip-handoff-check": { type: "string" },
    },
  });

  if (!PHASES.includes(values.phase as (typeof PHASES)[number])) {
    console.error(`usage: manage-turn-labels.ts --phase ${PHASES.join("|")} --number N [--repo OWNER/REPO]`);
    process.exit(2);
  }
  if (!values.number) {
    console.error(`usage: manage-turn-labels.ts --phase ${PHASES.join("|")} --number N [--repo OWNER/REPO]`);
    process.exit(2);
  }

  applyTurnLabels(values.phase as (typeof PHASES)[number], values.repo ?? "", String(values.number), {
    handoffCheck: !isTrue(values["skip-handoff-check"]),
  });
}

if (import.meta.main) main();
