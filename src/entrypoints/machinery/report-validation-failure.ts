#!/usr/bin/env bun
/**
 * report-validation-failure.ts — the validation job's last step when one of its steps failed
 * before anything was reported (`lib/validation-failure.ts`).
 *
 * Usage:
 *   report-validation-failure.ts --repo OWNER/REPO --number N [--ask COMMENT_ID]
 */
import { parseArgs } from "node:util";
import { readRunJobs } from "../../adapters/actions/ci-run.ts";
import { ownStopWhy } from "../../domain/delivery/unfetched.ts";
import { defineScript } from "./lib/script-ref.ts";
import { reportValidationFailure } from "./lib/validation-failure.ts";

export interface ReportValidationFailureArgs {
  repo: string;
  number: string;
  ask?: string;
}

export const ref = defineScript<ReportValidationFailureArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, number: { type: "string" }, ask: { type: "string" } },
  });
  if (!values.repo || !values.number) {
    console.error("usage: report-validation-failure.ts --repo OWNER/REPO --number N [--ask COMMENT_ID]");
    process.exit(2);
  }
  const reported = reportValidationFailure({
    repo: values.repo,
    number: values.number,
    ask: values.ask ?? "",
    why:
      ownStopWhy("validate", readRunJobs(values.repo, Number(process.env.GITHUB_RUN_ID ?? ""))) ??
      "a step of the validation run failed",
    cause: "The step did not report its reason; the run's log has it.",
  });
  if (!reported) process.exit(1);
}

if (import.meta.main) main();
