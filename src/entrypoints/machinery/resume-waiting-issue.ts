#!/usr/bin/env bun
/**
 * resume-waiting-issue.ts — an environment issue closed, so the issues that waited for it
 * are started again.
 *
 * `create_root_issue` takes `waiting_issue` and writes `WAITING_ISSUE_TAG` into the new
 * issue's body — or, when the report was added to an issue that already existed, onto the
 * first line of that comment, so one issue can have several waiters. `wait_for_issue` writes
 * the same comment for an issue already filed. When that issue
 * closes, this reads the tags back. Nothing else records the edge: it is not a parent
 * link, so no aggregation sees it.
 *
 * Each open waiter is resumed once per wait (`RESUMED_BY_TAG`; a reopen and a second close
 * would otherwise resume it twice), however the awaited issue closed. The directive names
 * the ones not completed, and the resumed agent decides whether to go on without them.
 * One exception: an unfinished sub-issue is closed but will be reopened, so it is still
 * awaited.
 *
 * A close that was not completed resumes only a waiter still parked on it: one a person or
 * a run has taken since is not waiting any more.
 *
 * A waiter that still waits on another environment issue is left alone: that one's close
 * wakes it. One whose sub-issues are still working is refused by the dispatch, and the close
 * is noted on its thread.
 *
 * Not gated on who closed it: agents close environment issues about as often as people do.
 * A person's close starts the workflow that runs this; an agent's does not, so the closing
 * tools call `resumeWaiters` themselves.
 *
 * Usage: resume-waiting-issue.ts --number N
 */
import { parseArgs } from "node:util";
import { dispatchAgentOnResumedIssue } from "../../adapters/actions/dispatch-targets.ts";
import { heldFromAutoWake, parkedAwaiting, unreportedAwaitedOn } from "../../adapters/github/awaited-issues.ts";
import { commentOn } from "../../adapters/github/ops/comment.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { busyDescendants } from "../../adapters/github/busy-descendants.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { workingChildren } from "../../adapters/github/sibling-check.ts";
import { AWAITS_TAG, RESUMED_BY_TAG, WAITING_ISSUE_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { listComments, openClaimOn } from "../../adapters/github/thread.ts";
import { readTargetState } from "../../adapters/github/target-state.ts";
import { standingUnfinishedMarker } from "../../adapters/github/unfinished.ts";
import { getAgentIssueLauncher } from "../../adapters/runner/config.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ResumeWaitingIssueArgs {
  number: string | number;
}

export const ref = defineScript<ResumeWaitingIssueArgs>(import.meta.url);

/** What settling one waiter came to. `nothing`: there was nothing to do; `failed`: it could not be done. */
export type Settled = "resumed" | "nothing" | "failed";

/** What the resumed agent is told about the issues it waited for. */
function describeClosed(completed: readonly number[], dropped: readonly number[]): string {
  const list = (issues: readonly number[]) => issues.map((n) => `#${n}`).join(", ");
  if (dropped.length === 0) {
    return (
      `This issue was waiting for ${list(completed)}, which has been closed as completed. ` +
      "Check that the change it made is in place, then continue the work that was held."
    );
  }
  return (
    `This issue was waiting for ${list([...dropped, ...completed])}. ` +
    `Closed as \`not planned\` or \`duplicate\`, not completed: ${list(dropped)}. ` +
    (completed.length === 0 ? "" : `Closed as completed: ${list(completed)}. `) +
    "Do not assume that what was not completed is in place: read why it was closed, then either continue the held " +
    "work without it or change the plan. Where that choice is a person's, ask them."
  );
}

/**
 * Resume one waiter of the closed issue.
 *
 * `fromPatrol`: the caller comes back, so a waiter the dispatch would refuse as busy is left
 * without asking. The refusal writes a notice that drops `RESUMED_BY_TAG`, so every pass
 * would add another. Working sub-issues still go to the dispatch: they end in a tagged note.
 */
export function settleWaiter(repo: string, closed: number, waiting: number, { fromPatrol = false } = {}): Settled {
  const state = readTargetState(waiting, repo);
  if (!state.known) {
    console.error(`::error::Could not read waiting issue #${waiting}: ${state.why}`);
    return "failed";
  }
  if (state.state !== "open") {
    console.error(`Waiting issue #${waiting} is not open (${state.state}). Nothing to do.`);
    return "nothing";
  }
  if (heldFromAutoWake(repo, waiting)) {
    console.error(`#${waiting} is still waiting for another environment issue. Left alone.`);
    return "nothing";
  }

  const completed: number[] = [];
  const dropped: number[] = [];
  for (const awaited of new Set([...unreportedAwaitedOn(repo, waiting), closed])) {
    const outcome = readTargetState(awaited, repo);
    if (!outcome.known) {
      console.error(`::error::Could not read #${awaited}, which #${waiting} waits for: ${outcome.why}`);
      return "failed";
    }
    if (outcome.state === "open") {
      console.error(`#${awaited} is open again. #${waiting} goes on waiting.`);
      return "nothing";
    }
    if (outcome.state !== "abandoned") {
      completed.push(awaited);
      continue;
    }
    // Returned unfinished, not given up: the waiter goes on waiting for it.
    if (standingUnfinishedMarker(repo, awaited) !== undefined) {
      console.error(`#${awaited} is unfinished. #${waiting} goes on waiting.`);
      return "nothing";
    }
    dropped.push(awaited);
  }
  if (dropped.includes(closed) && !parkedAwaiting(repo, waiting, closed)) {
    console.error(`#${waiting} is no longer waiting on #${closed}. Nothing to do.`);
    return "nothing";
  }

  // Only since the latest park: a reopened issue can be waited for, and closed, again.
  const thread = listComments(repo, waiting);
  const parked = thread.findLastIndex(
    (c) => actorOfUserType(c.user?.type) !== "person" && AWAITS_TAG.readProse(c.body ?? "") !== undefined,
  );
  // Any resume after the latest park covers every issue awaited there: it starts only once
  // all of them are closed. With no park on record, only this issue's own resume counts.
  const resumed = thread.slice(parked + 1).some((c) => {
    const by = RESUMED_BY_TAG.read(c.body ?? "");
    return by !== undefined && (parked >= 0 || by === closed);
  });
  if (resumed) {
    console.error(`#${waiting} was already resumed for #${closed}. Nothing to do.`);
    return "nothing";
  }

  const { agent } = getAgentIssueLauncher();
  if (agent === "") {
    console.error(`agents.on_agent_issue names no agent, so #${waiting} was not resumed.`);
    return "nothing";
  }
  if (fromPatrol && workingChildren(repo, waiting).length === 0 && busyDescendants(repo, waiting).kind !== "idle") {
    console.error(`Work under #${waiting} is running. Left for a later pass.`);
    return "nothing";
  }
  const what = describeClosed(completed, dropped);
  const outcome = dispatchAgentOnResumedIssue(repo, waiting, agent, closed, what);
  console.error(`Resumed #${waiting} for #${closed}: ${outcome}`);
  // The directive is taken down with the refusal (#2073), and the close would then be on
  // no thread the waiting issue's next agent reads.
  if (outcome === "refused-working-children") {
    const noted = commentOn(
      repo,
      waiting,
      withLLMContext(
        "include",
        `${RESUMED_BY_TAG.write(closed)}\nAtomaton: ${what}\n\nNo agent was started, because sub-issues here are still working.`,
      ),
    );
    return noted ? "nothing" : "failed";
  }
  if (outcome === "failed" || outcome === "unconfirmed") return "failed";
  return outcome === "dispatched" ? "resumed" : "nothing";
}

/**
 * Settle everyone waiting for `closed`. `false` when one of them could not be.
 *
 * Also called by the tools that close an issue: a `GITHUB_TOKEN` close raises no
 * `issues: closed`, so the workflow running this never starts for them. Dispatching that
 * workflow instead would run its other jobs too, one of which stops the run on the issue.
 */
export function resumeWaiters(repo: string, closed: number): boolean {
  // Read from the API rather than the event payload, so a re-run decides on what the
  // issue is now.
  const read = ghRead("api", `repos/${repo}/issues/${closed}`);
  if (read.code !== 0) {
    console.error(`::error::Could not read #${closed}: ${(read.stderr || read.stdout).trim()}`);
    return false;
  }
  const issue = JSON.parse(read.stdout) as { body?: string | null };

  // A comment counts only from the machinery and only on its first line: a person's
  // comment, or one that quotes the wire form, must not start an agent.
  let fromComments;
  try {
    fromComments = listComments(repo, closed)
      .filter((c) => actorOfUserType(c.user?.type) !== "person")
      .map((c) => WAITING_ISSUE_TAG.readProse((c.body ?? "").split("\n")[0]!));
  } catch (error) {
    // Not thrown: a tool calling this has already closed the issue and has its own work left.
    console.error(`::error::Could not read who waits for #${closed}: ${(error as Error).message}`);
    return false;
  }
  const waiters = new Set(
    [WAITING_ISSUE_TAG.readProse(issue.body ?? ""), ...fromComments].filter((n) => n !== undefined),
  );
  if (waiters.size === 0) {
    console.error(`#${closed} names no waiting issue. Nothing to do.`);
    return true;
  }
  let failed = false;
  for (const waiting of waiters) {
    // One waiter's failed read must not strand the rest.
    try {
      if (settleWaiter(repo, closed, waiting) === "failed") failed = true;
    } catch (error) {
      console.error(`::error::Could not settle waiting issue #${waiting}: ${(error as Error).message}`);
      failed = true;
    }
  }
  return !failed;
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { number: { type: "string" } } });
  if (!values.number) {
    console.error("usage: resume-waiting-issue.ts --number N");
    process.exit(2);
  }
  if (!resumeWaiters(process.env.GITHUB_REPOSITORY ?? "", Number(values.number))) process.exit(1);
}

if (import.meta.main) main();
