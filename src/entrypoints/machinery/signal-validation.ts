#!/usr/bin/env bun
/**
 * signal-validation.ts — the last thing the shipped CI does: start the validation that
 * stopped to wait for it (`ci-wait.ts`).
 *
 * Exits 0 whatever happens. It runs inside the CI run whose conclusion is the pull request's
 * verdict, so a failure here would turn a green commit red; a signal that is lost leaves the
 * record standing, and `patrol-turns.ts` starts the validation from it.
 */
import { parseArgs } from "node:util";
import { readCiWaitOn } from "../../adapters/github/ci-wait-read.ts";
import { dispatchPrValidation } from "../../adapters/actions/dispatch-targets.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface SignalValidationArgs {
  repo: string;
  head: string;
  "run-id": string;
}

export const ref = defineScript<SignalValidationArgs>(import.meta.url);

const log = (message: string) => console.error(`[signal-validation] ${message}`);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, head: { type: "string" }, "run-id": { type: "string" } },
  });
  const repo = values.repo ?? "";
  const head = values.head ?? "";
  const runId = Number(values["run-id"] ?? "");

  const read = readCiWaitOn(repo, head);
  if (!read.known) return log(`could not read the checks on ${head}: ${read.why}`);
  const wait = read.record;
  if (!wait) return log(`no validation is waiting on ${head}`);

  // A head that moved has its own validation; this one would cancel it.
  const pr = readPullRequest<{ headRefOid?: string }>(repo, wait.pr, "headRefOid");
  if (pr.known && pr.value.headRefOid !== head) return log(`#${wait.pr} has moved past ${head}`);

  // No `head`: the validation that left the record may not have ended yet, and the
  // de-duplication would take it for the one being asked for.
  const started = dispatchPrValidation(repo, wait.pr, wait.branch, {
    ask: wait.ask,
    askedByPerson: wait.askedByPerson,
    ciRun: runId,
  });
  log(started ? `started the validation of #${wait.pr}` : `the validation of #${wait.pr} was not started`);
}

if (import.meta.main) {
  try {
    main();
  } catch (error) {
    log((error as Error).message);
  }
}
