#!/usr/bin/env bun
/**
 * check-verdict.ts — the required check's own job, deciding what the jobs before it said.
 *
 * `atomaton-check`'s `needs` graph is data by the time this runs: a job result and a
 * plan output per wave and kind, all handed in as environment. The decision has three
 * parts, and none of them is expressible in an Actions expression:
 *
 *   - `plan-checks` and `atomaton-tools` must have reported `success` or `skipped`, or
 *     the list of checks could not be read at all;
 *   - a wave job is only a pass when it either ran its entries to `success` or had no
 *     entries to run. `skipped` is BOTH of those — an empty wave is skipped, and so is
 *     a wave the chain stopped behind a failure — so the plan output that says whether
 *     the wave had entries is read beside the result;
 *   - a job that skipped because a script was not on the machinery root publishes
 *     `degraded`, and the two counts below are how many did. Zero on an ordinary run,
 *     which is what makes "none of this ran" a state that can be read afterwards.
 *
 * ## Why this is a program and not twenty lines of a `run:` block
 *
 * The step it replaced was a `for` over `${!name}` indirection, a `case` per branch and
 * a shell counter, in the one job whose verdict a ruleset reads. Every branch of it was
 * reachable only by running a whole workflow: the waves it judges are jobs, and the
 * env it reads can only be produced by them. As a script it is a function of its
 * environment, so `tests/contract/generated-workflows.test.ts` can say what each state
 * means — ordinary, degraded, planned-and-skipped, and empty.
 *
 * Nothing is written to `$GITHUB_OUTPUT`: the answer is this process's exit status,
 * which is how a step reports failure. The two directions are exact — 0 for a pass, 1
 * for anything else — because a required check that exits on an unexpected state must
 * not be the same code as one that passes.
 */
import { WAVE_SLOTS } from "../../domain/delivery/wave-plan.ts";
import { defineScript } from "./lib/script-ref.ts";

/** The results that mean "nothing failed", for the two jobs that plan and probe. */
const FINE = new Set(["success", "skipped"]);

export const ref = defineScript(import.meta.url);

/**
 * The wave kinds, by the name the workflow's env variables use for them.
 */
const KINDS = ["PLAIN", "SECRET"] as const;

/**
 * The verdict, as the lines it printed and the status it exits with.
 *
 * Exported because the messages ARE the answer a person reads on a red check: a caller
 * that only inspected a boolean would leave them untested.
 */
export function verdict(env: Readonly<Record<string, string | undefined>>): {
  readonly status: number;
  readonly lines: { readonly stream: "out" | "err"; readonly text: string }[];
} {
  const lines: { stream: "out" | "err"; text: string }[] = [];
  const out = (text: string): void => void lines.push({ stream: "out", text });
  const err = (text: string): void => void lines.push({ stream: "err", text });
  const read = (name: string): string => env[name] ?? "";

  const planResult = read("PLAN_RESULT");
  const toolsResult = read("TOOLS_RESULT");
  // Empty unless that job skipped for a measured reason, so the counts are one on
  // exactly the runs that degraded.
  const planDegraded = read("PLAN_DEGRADED");
  const toolsDegraded = read("TOOLS_DEGRADED");

  out(`reading the list of checks:      ${planResult}`);
  out(`Atomaton's own tool check:        ${toolsResult}`);
  out(`degraded plans:       ${planDegraded === "" ? "0" : `1 (${planDegraded})`}`);
  out(`degraded tool checks: ${toolsDegraded === "" ? "0" : `1 (${toolsDegraded})`}`);

  let failed = false;
  for (const result of [planResult, toolsResult]) {
    if (FINE.has(result)) continue;
    err(`::error::a check job reported '${result}'`);
    failed = true;
  }

  for (const slot of WAVE_SLOTS) {
    for (const kind of KINDS) {
      const planned = read(`W${slot}_${kind}_PLANNED`);
      const result = read(`W${slot}_${kind}_RESULT`);
      out(`wave ${slot} (${kind}): planned: ${planned}, reported: ${result}`);
      if (planned !== "true") {
        // Nothing was selected for this wave. A job that did not run is a pass; one
        // that ran and reported anything else is not, because it should not have run.
        if (FINE.has(result)) continue;
        err(`::error::wave ${slot} (${kind}) had nothing to run and reported '${result}'`);
        failed = true;
        continue;
      }
      if (result !== "success") {
        err(`::error::wave ${slot} (${kind}) had checks to run and reported '${result}'`);
        failed = true;
      }
    }
  }

  return { status: failed ? 1 : 0, lines };
}

if (import.meta.main) {
  const { status, lines } = verdict(process.env);
  for (const line of lines) {
    if (line.stream === "out") console.log(line.text);
    else console.error(line.text);
  }
  process.exit(status);
}
