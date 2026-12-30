#!/usr/bin/env bun
/**
 * reopen-if-branch-remains.ts — an issue closed while its own branch is still on the
 * remote is reopened, and the person it belongs to is told why.
 *
 * A merged branch is deleted, so one that is still there holds work nobody has taken in
 * (`adapters/github/remaining-branches.ts`). The close tools refuse at the close; this
 * is the net under them for the closes they never see — a person's, and `not planned`
 * ones. It cannot be the only check: an agent's close goes through `GITHUB_TOKEN`, which
 * raises no `issues: closed` event, so this workflow never hears of it.
 *
 * A branch list that cannot be read counts as "remains": reopening on a guess costs one
 * more close, closing on a guess loses work.
 *
 * Env: GITHUB_REPOSITORY, GH_TOKEN, NUMBER
 * Writes to $GITHUB_OUTPUT: reopened (true when the issue was reopened). Exits 1 when it
 * had to reopen and could not, so no job that needs this one runs over a close nobody
 * checked.
 */
import { commentOn } from "../../adapters/github/comments.ts";
import { gh } from "../../adapters/github/gh.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { remainingIssueBranches } from "../../adapters/github/remaining-branches.ts";
import { LLM_CONTEXT_TAG } from "../../adapters/github/tags.ts";
import { reopenedNotice } from "../../domain/work/close-readiness.ts";
import { unfinishedNeeds } from "../../adapters/github/unfinished.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export const ref = defineScript(import.meta.url);

function main(): void {
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(process.env.NUMBER ?? "");
  if (!repo || !Number.isInteger(number) || number <= 0) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo NUMBER=N reopen-if-branch-remains.ts");
    process.exit(2);
  }

  const left = remainingIssueBranches(repo, number);
  if (!left.remains) {
    console.error(`#${number} has no branch left on the remote. Nothing to reopen.`);
    writeStepOutput({ reopened: false });
    return;
  }

  // An unfinished sub-issue keeps its branch on purpose.
  if (unfinishedNeeds(repo, number) !== undefined) {
    console.error(`#${number} is unfinished. Not reopened.`);
    writeStepOutput({ reopened: false });
    return;
  }

  const reopen = gh("api", "--method", "PATCH", `repos/${repo}/issues/${number}`, "-f", "state=open");
  if (reopen.code !== 0) {
    console.error(`::error::Could not reopen #${number}: ${(reopen.stderr || reopen.stdout).trim()}`);
    process.exit(1);
  }

  const notice = reopenedNotice(resolveNotify(repo, number), number, left.branches, left.unreadable);
  if (!commentOn(repo, number, `${LLM_CONTEXT_TAG.write("exclude")}\n${notice}`)) {
    console.error(`::warning::#${number} was reopened but the comment saying why could not be posted.`);
  }
  console.error(`#${number} reopened: ${left.branches.join(", ") || left.unreadable}`);
  writeStepOutput({ reopened: true });
}

if (import.meta.main) main();
