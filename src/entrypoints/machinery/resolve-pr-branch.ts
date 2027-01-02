#!/usr/bin/env bun
/**
 * resolve-pr-branch.ts — the head branch of the pull request a `pr` run is on.
 *
 * A `pr` run checks the pull request out through `refs/pull/N/head`, and that is
 * not a branch: `actions/checkout` fetches it to `refs/remotes/pull/N/head` and
 * checks *that* out, so git leaves the run detached and
 * `git rev-parse --abbrev-ref HEAD` answers `HEAD`. There was therefore nothing
 * for `commit_and_push` to push to, and it built a refspec out of git's own
 * description of the state --
 *
 *     fatal: invalid refspec '(HEAD detached at pull/802/head)'
 *
 * -- so the one agent whose job is to push a fix onto a red pull request was the
 * one that could not. Observed twice: #247, and the run that filed #803.
 *
 * This is the counterpart of `resolve-issue-branch.ts`. It answers *which* branch
 * the pull request is already from; the workflow step beside it materialises that
 * branch at the commit the run already has. A script rather than inline bash
 * because the decision is the part that can be wrong, and this way it is decided
 * where it can be tested without a runner.
 *
 * It no longer holds the decision itself. The three gates a head branch has to pass
 * -- not a fork's, a name git accepts, a branch `origin` has -- are in
 * `lib/pr-head-branch.ts`, because a `pr` run is no longer the only entrance that
 * resolves a head branch: `dispatch-pr-validation.ts` resolves one for a person's
 * comment on a pull request, which used to read the name inline and pass it on
 * unchecked (#344).
 *
 * Without a branch the run cannot push, so this step fails and the agent never starts:
 * every agent, a reviewer too, has to read the pull request's current head (#301). The
 * two exceptions are where there is no branch to have, and the run goes on detached: a
 * fork's pull request, and a closed one whose branch is gone (merged between the dispatch
 * and this step, or a run re-run from the Actions page).
 *
 * Usage:
 *   resolve-pr-branch.ts --repo owner/name --number 12
 *
 * Writes `branch=<name-or-empty>` to $GITHUB_OUTPUT.
 */
import { parseArgs } from "node:util";
import { describePrHeadRefusal } from "../../domain/work/pr-head-branch.ts";
import { resolvePrHeadBranch } from "./lib/pr-head-branch.ts";
import { defineScript } from "./lib/script-ref.ts";
import { recordSetupFailure } from "./lib/setup-failure.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface ResolvePrBranchArgs {
  repo: string;
  number: string;
}

export const ref = defineScript<ResolvePrBranchArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[atomaton-pr-branch] ${message}`);
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, number: { type: "string" } },
  });

  const repo = (values.repo ?? "").trim();
  const number = Number((values.number ?? "").trim());

  let branch = "";
  if (!repo || !Number.isInteger(number) || number <= 0) {
    recordSetupFailure("missing --repo or --number; there is no pull request to read");
    process.exitCode = 1;
  } else {
    const { branch: resolved, refusal } = resolvePrHeadBranch(repo, number);
    branch = resolved;
    if (refusal) {
      const reason = describePrHeadRefusal(number, refusal);
      if (refusal.kind === "fork" || (refusal.kind === "not-on-origin" && refusal.closed)) {
        log(`${reason}; staying on the detached checkout`);
      } else {
        recordSetupFailure(reason);
        process.exitCode = 1;
      }
    }
  }

  if (branch) log(`the pull request's head branch is ${branch}`);
  writeStepOutput({ branch });
}

if (import.meta.main) main();
