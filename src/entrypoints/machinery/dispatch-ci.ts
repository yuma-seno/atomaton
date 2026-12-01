#!/usr/bin/env bun
/**
 * dispatch-ci.ts — start the repository's check workflow for a pull request head.
 *
 * A pull request opened with `GITHUB_TOKEN` fires no `pull_request` event, so no
 * run of the check workflow exists for it. This is the same hole
 * `adapters/actions/dispatch-targets.ts` states once — GitHub starts no workflow
 * run for an event its own token triggered — and the bridge there (`dispatchCi`)
 * is what closes it. This script is the thin shell between a workflow's step and
 * that bridge, the way `dispatch-update.ts` is for `!upgrade`: the arguments come
 * from the caller, the decision is the bridge's.
 *
 * ## What it does not do
 *
 * Register a required status check. A check run derived from a `workflow_dispatch`
 * run is reported on the commit but does not count toward a required status check;
 * only one written through the Checks API does (see `validate-pull-request.ts`).
 * So a pull request whose required context has to appear goes through
 * `dispatch-pr-validation.ts`, which starts CI and writes that check run. Reaching
 * for this one left the release pull request waiting for a context nothing would
 * register.
 *
 * Usage:
 *   dispatch-ci.ts --repo OWNER/REPO --pr-head SHA --branch BRANCH
 *
 * The head commit is what the checks are started for; the branch is only the fallback
 * a default branch older than the `pr_head` input needs. See `ciDispatchArgs`.
 */
import { parseArgs } from "node:util";
import { dispatchCi } from "../../adapters/actions/dispatch-targets.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface DispatchCiArgs {
  /** `owner/name` of the repository — this one. */
  repo: string;
  /** The pull request's head commit, which is the tree the checks run against. */
  "pr-head": string;
  /**
   * The branch that commit is the head of. Used only where the default branch's
   * workflow predates `pr_head` and has to be dispatched at the branch instead.
   */
  branch: string;
}

export const ref = defineScript<DispatchCiArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      "pr-head": { type: "string" },
      branch: { type: "string" },
    },
  });

  const repo = (values.repo ?? process.env.GITHUB_REPOSITORY ?? "").trim();
  const prHead = (values["pr-head"] ?? "").trim();
  const branch = (values.branch ?? "").trim();
  if (!repo || !prHead || !branch) {
    console.error(
      "usage: dispatch-ci.ts --repo OWNER/REPO --pr-head SHA --branch BRANCH  (or set GITHUB_REPOSITORY)",
    );
    process.exit(2);
  }

  const sent = dispatchCi(repo, prHead, branch);
  if (!sent) {
    console.error(
      `::error::could not dispatch the check workflow for ${prHead}. Nothing was started — ` +
        "check the workflow name, then re-run this step.",
    );
    process.exit(1);
  }
  console.error(`[dispatch-ci] the check workflow was started for ${prHead}`);
}

if (import.meta.main) main();
