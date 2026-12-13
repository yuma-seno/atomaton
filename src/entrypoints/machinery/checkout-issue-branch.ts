#!/usr/bin/env bun
/**
 * checkout-issue-branch.ts — put the working tree on the branch this run works on.
 *
 * `resolve-issue-branch.ts` answered WHICH branch: the one being resumed, or the base to
 * start from when there is nothing to resume. This is the second half of that one
 * decision, and it is a program because it makes it: of two values handed in, which one
 * wins, and whether `BRANCH` is published at all.
 *
 * ## Resuming publishes `BRANCH`; starting from the base does not
 *
 * `BRANCH` is what `create_pr` reads as the head branch, and naming the base there would
 * open a pull request from the base onto itself. With it unset, the branch
 * `commit_and_push` creates is read back from HEAD — which is the state a run wants when
 * it has not written anything yet.
 *
 * ## A run with neither stays where it is
 *
 * That is a repository whose base branch could not be read. Failing here would stop the
 * run before the agent has said anything; staying on the checkout lets it report, and the
 * tools that need a branch refuse with a message naming what is missing.
 *
 * The two values arrive in `env:` and never as command-line text, which is the shape the
 * step had before this file: a branch name is data, and nothing here is a shell.
 */
import { gitRun } from "../../adapters/github/gh.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeGitHubEnv } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

function main(): number {
  const resumed = (process.env.BRANCH_NAME ?? "").trim();
  const base = (process.env.BASE_BRANCH ?? "").trim();
  if (resumed !== "") writeGitHubEnv({ BRANCH: resumed });

  const branch = resumed !== "" ? resumed : base;
  if (branch === "") {
    console.log("no branch to start from; this run stays on the checkout it has");
    return 0;
  }

  const fetched = gitRun("fetch", "origin", `refs/heads/${branch}:refs/remotes/origin/${branch}`);
  if (fetched.code !== 0) {
    console.error(`::error::could not fetch ${branch} from origin: ${fetched.stderr || fetched.stdout}`);
    return 1;
  }
  const checkedOut = gitRun("checkout", "-B", branch, `refs/remotes/origin/${branch}`);
  if (checkedOut.code !== 0) {
    console.error(`::error::could not check out ${branch}: ${checkedOut.stderr || checkedOut.stdout}`);
    return 1;
  }
  console.log(`on the branch this run starts from: ${branch}`);
  return 0;
}

if (import.meta.main) process.exit(main());
