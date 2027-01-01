#!/usr/bin/env bun
/**
 * checkout-pr-branch.ts — name the branch a `pr` run is already on, and re-label the
 * commit this run is on with it.
 *
 * A pull request run checks `refs/pull/N/head` out, and that is not a branch: git leaves
 * the run detached, so there was nothing for `commit_and_push` to push to and it built a
 * refspec out of git's own description of that state —
 *
 *     fatal: invalid refspec '(HEAD detached at pull/802/head)'
 *
 * This is the path `atomaton-validate-pr.yml` dispatches when CI fails, so the one agent
 * whose job is to push a fix onto a red pull request was the one that could not. Twice:
 * #247, and the run that filed #803.
 *
 * ## The tip fetched HERE is the re-label target (#301)
 *
 * `HEAD`, and deliberately not `$GITHUB_SHA`, used to be the target. `actions/checkout`
 * snapshots `refs/pull/N/head` at job start, so a push landing between that moment and
 * this step left the checkout re-labelling the STALE pull head while the freshly fetched
 * remote ref sat one commit ahead. `fetch-events` builds the diff from the API's current
 * head a few steps later, and the reviewer's two halves of one evidence base — the
 * worktree and the diff — then disagreed inside a single run. Re-labelling the tip
 * fetched here is what makes the two agree by construction. `$GITHUB_SHA` stays avoided
 * for the same reason: it names the job-start snapshot too.
 *
 * ## A branch that cannot be checked out fails the run
 *
 * Detached, the agent would do all its work and only then find `commit_and_push` refused.
 * So a fetch or a checkout that fails exits non-zero, before the agent starts. No branch
 * name is not a failure here: `resolve-pr-branch.ts` passes one on empty only where there
 * is no branch to have, and fails its own step otherwise.
 *
 * The name comes from `resolve-pr-branch.ts`, which has already put it through
 * `git check-ref-format --branch` and the `origin` read. Here it is an argv element and
 * never shell text, so a name that got past that is still only a string to git.
 */
import { gitRun } from "../../adapters/github/gh.ts";
import { gitFetch } from "../../adapters/github/git-network.ts";
import { defineScript } from "./lib/script-ref.ts";
import { recordSetupFailure } from "./lib/setup-failure.ts";
import { writeGitHubEnv } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

function main(): number {
  const branch = (process.env.BRANCH_NAME ?? "").trim();
  if (branch === "") {
    console.log("no pull request head branch to check out; this run stays on the detached checkout");
    return 0;
  }

  // The remote-tracking ref as well, so a later `sync_branch` compares against something
  // current rather than against nothing.
  const fetched = gitFetch(`refs/heads/${branch}:refs/remotes/origin/${branch}`);
  if (fetched.code !== 0) {
    recordSetupFailure(`could not fetch ${branch} from origin: ${fetched.stderr || fetched.stdout}`);
    return 1;
  }
  const labelled = gitRun("checkout", "-B", branch, `refs/remotes/origin/${branch}`);
  if (labelled.code !== 0) {
    recordSetupFailure(`could not check out ${branch}: ${labelled.stderr || labelled.stdout}`);
    return 1;
  }
  writeGitHubEnv({ BRANCH: branch });
  console.log(`on the pull request's head branch: ${branch}`);
  return 0;
}

if (import.meta.main) process.exit(main());
