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
 */
import { parseArgs } from "node:util";
import { commentOnDetailed } from "../../adapters/github/comments.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { withLLMContext } from "../../adapters/github/tags.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { defineScript } from "./lib/script-ref.ts";

/** What the wait was for, and why it will never finish. */
export type ExpiryReason = "not-armed" | "no-conclusion";

export interface ExpireChecksWaitArgs {
  repo: string;
  number: string | number;
  why: ExpiryReason;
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
export function checksWaitExpiredNotice(notify: string, why: ExpiryReason, number: string | number): string {
  const who = notify === "" ? "" : `@${notify} — `;
  const lines = [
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

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      number: { type: "string" },
      why: { type: "string" },
    },
  });

  const repo = values.repo ?? "";
  const number = values.number ?? "";
  const why = values.why as ExpiryReason | undefined;
  if (!repo || !number || !why || !(why in WHY)) {
    console.error(`usage: expire-checks-wait.ts --repo OWNER/REPO --number N --why ${Object.keys(WHY).join("|")}`);
    process.exit(2);
  }

  // Best-effort, and in this order: the notice is what a person needs, and a label
  // failure must not take it with it.
  let notify = "";
  try {
    notify = resolveNotify(repo, Number(number));
  } catch (error) {
    console.error(`::warning::could not resolve who to notify: ${(error as Error).message}`);
  }
  const posted = commentOnDetailed(repo, Number(number), checksWaitExpiredNotice(notify, why, number));
  if (!posted.ok) console.error(`::warning::could not post the expiry notice: ${posted.stderr || posted.stdout}`);

  applyTurnLabels("with-person", repo, number, { handoffCheck: false });
  console.error(`expired an awaiting-checks wait on #${number} (${why}); the turn is a person's`);
}

if (import.meta.main) main();
