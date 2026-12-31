#!/usr/bin/env bun
/**
 * resume-waiting-issue.ts — an environment issue closed, so the issues that waited for it
 * are started again, or handed to a person.
 *
 * `create_root_issue` takes `waiting_issue` and writes `WAITING_ISSUE_TAG` into the new
 * issue's body — or, when the report was added to an issue that already existed, onto the
 * first line of that comment, so one issue can have several waiters. `wait_for_issue` writes
 * the same comment for an issue already filed. When that issue
 * closes, this reads the tags back. Nothing else records the edge: it is not a parent
 * link, so no aggregation sees it.
 *
 * Closed as `completed`, each open waiter is resumed once per wait (`RESUMED_BY_TAG`; a
 * reopen and a second close would otherwise resume it twice).
 *
 * Closed any other way, the environment was NOT fixed, and resuming would send the waiter
 * into the same wall: a waiter still parked on it is handed to a person, whatever else it
 * waits for, and `UNFIXED_TAG` keeps the machinery from waking it afterwards.
 *
 * On `completed`, a waiter that still waits on another environment issue is left alone:
 * that one's close wakes it. One whose sub-issues are still working is refused by the
 * dispatch, and the close is noted on its thread.
 *
 * Not gated on who closed it: agents close environment issues about as often as people do.
 * A person's close starts the workflow that runs this; an agent's does not, so the closing
 * tools call `resumeWaiters` themselves.
 *
 * Usage: resume-waiting-issue.ts --number N
 */
import { parseArgs } from "node:util";
import { dispatchAgentOnResumedIssue } from "../../adapters/actions/dispatch-targets.ts";
import { heldFromAutoWake, parkedAwaiting } from "../../adapters/github/awaited-issues.ts";
import { leftFrozen } from "../../adapters/github/freeze-gate.ts";
import { commentOn } from "../../adapters/github/ops/comment.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { busyDescendants } from "../../adapters/github/busy-descendants.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { workingChildren } from "../../adapters/github/sibling-check.ts";
import { AWAITS_TAG, RESUMED_BY_TAG, UNFIXED_TAG, WAITING_ISSUE_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { listComments, openClaimOn } from "../../adapters/github/thread.ts";
import { readTargetState } from "../../adapters/github/target-state.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { unfinishedNeeds } from "../../adapters/github/unfinished.ts";
import { getAgentIssueLauncher } from "../../adapters/runner/config.ts";
import { defineScript } from "./lib/script-ref.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";

export interface ResumeWaitingIssueArgs {
  number: string | number;
}

export const ref = defineScript<ResumeWaitingIssueArgs>(import.meta.url);

/** What settling one waiter came to. `nothing`: there was nothing to do; `failed`: it could not be done. */
export type Settled = "resumed" | "handed-over" | "nothing" | "failed";

/**
 * Resume one waiter of the closed issue, or hand it to a person.
 *
 * `fromPatrol`: the caller comes back, so a waiter the dispatch would refuse as busy is left
 * without asking. The refusal writes a notice that drops `RESUMED_BY_TAG`, so every pass
 * would add another. Working sub-issues still go to the dispatch: they end in a tagged note.
 */
export function settleWaiter(
  repo: string,
  closed: number,
  reason: string,
  waiting: number,
  { fromPatrol = false } = {},
): Settled {
  const state = readTargetState(waiting, repo);
  if (!state.known) {
    console.error(`::error::Could not read waiting issue #${waiting}: ${state.why}`);
    return "failed";
  }
  if (state.state !== "open") {
    console.error(`Waiting issue #${waiting} is not open (${state.state}). Nothing to do.`);
    return "nothing";
  }
  // Before the other work is looked at: a child or another environment issue finishing
  // later would otherwise wake the waiter into the same wall, and nobody would be told.
  if (reason !== "completed") {
    if (!parkedAwaiting(repo, waiting, closed)) {
      console.error(`#${waiting} is no longer waiting on #${closed}. Nothing to do.`);
      return "nothing";
    }
    // Returned unfinished, not given up: the waiter goes on waiting for it.
    if (unfinishedNeeds(repo, closed) !== undefined) {
      console.error(`#${closed} is unfinished. #${waiting} goes on waiting.`);
      return "nothing";
    }
    // The workflow asked about the closed issue only. The patrol takes this up after the freeze.
    if (leftFrozen(repo, waiting, "handing over")) return "nothing";
    const notify = resolveNotify(repo, waiting);
    const text =
      `${notify === "" ? "" : `@${notify} `}Atomaton: #${closed}, which this issue was waiting for, was closed ` +
      `as ${reason}, not completed. Nothing will resume this issue: it is yours to decide what happens next.`;
    const answers = openClaimOn(repo, waiting)?.ask ?? 0;
    // Not through `turnCommentBody`, which strips every tag from the body it is given.
    const header = turnHeader({ ended: "done", audience: "person", answers });
    if (!commentOn(repo, waiting, [...header, UNFIXED_TAG.write(closed), text].join("\n"))) return "failed";
    applyTurnLabels("with-person", repo, String(waiting));
    console.error(`#${waiting} was handed to a person: #${closed} was closed as ${reason}.`);
    return "handed-over";
  }

  // `heldFromAutoWake` covers the other environment issues, open or closed unfixed.
  if (heldFromAutoWake(repo, waiting)) {
    console.error(`#${waiting} is held by another environment issue or by a person. Left alone.`);
    return "nothing";
  }

  // Only since the latest park on it: a reopened issue can be waited for, and closed, again.
  const thread = listComments(repo, waiting);
  const parked = thread.findLastIndex(
    (c) => actorOfUserType(c.user?.type) !== "person" && AWAITS_TAG.readProse(c.body ?? "") === closed,
  );
  if (thread.slice(parked + 1).some((c) => RESUMED_BY_TAG.read(c.body ?? "") === closed)) {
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
  const outcome = dispatchAgentOnResumedIssue(repo, waiting, agent, closed);
  console.error(`Resumed #${waiting} for #${closed}: ${outcome}`);
  // The directive is taken down with the refusal (#2073), and the close would then be on
  // no thread the waiting issue's next agent reads.
  if (outcome === "refused-working-children") {
    const noted = commentOn(
      repo,
      waiting,
      withLLMContext(
        "include",
        `${RESUMED_BY_TAG.write(closed)}\nAtomaton: #${closed}, which this issue was waiting for, was closed as completed. No agent was started, because sub-issues here are still working.`,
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
  const issue = JSON.parse(read.stdout) as { body?: string | null; state_reason?: string | null };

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
      if (settleWaiter(repo, closed, issue.state_reason ?? "no reason", waiting) === "failed") failed = true;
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
