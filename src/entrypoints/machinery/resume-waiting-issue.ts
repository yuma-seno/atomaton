#!/usr/bin/env bun
/**
 * resume-waiting-issue.ts — an environment issue closed, so the issues that waited for it
 * are started again, or handed to a person.
 *
 * `create_root_issue` takes `waiting_issue` and writes `WAITING_ISSUE_TAG` into the new
 * issue's body, or onto its thread when the issue already existed. When that issue closes,
 * this reads the tags back. Nothing else records the edge: it is not a parent link, so no
 * aggregation sees it.
 *
 * Closed as `completed`, each open waiter is resumed once (`RESUMED_BY_TAG`; a reopen and
 * a second close would otherwise resume it twice).
 *
 * Closed any other way, the environment was NOT fixed, and resuming would send the waiter
 * into the same wall: a waiter still parked is handed to a person.
 *
 * A waiter that still waits on another environment issue, or on a child, is left alone:
 * that one's close wakes it, and waking it now would run a parent beside its child.
 *
 * Not gated on who closed it: an environment issue is closed by an agent's merged pull
 * request about as often as by a person.
 *
 * Usage: resume-waiting-issue.ts --number N
 */
import { parseArgs } from "node:util";
import { dispatchAgentOnResumedIssue } from "../../adapters/actions/dispatch-targets.ts";
import { awaitedOpenOn } from "../../adapters/github/awaited-issues.ts";
import { commentOn } from "../../adapters/github/comments.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { countOpenSiblings } from "../../adapters/github/sibling-check.ts";
import { RESUMED_BY_TAG, WAITING_ISSUE_TAG } from "../../adapters/github/tags.ts";
import { listComments, openClaimOn, parkedOn, readAskState } from "../../adapters/github/thread.ts";
import { readTargetState } from "../../adapters/github/target-state.ts";
import { turnCommentBody } from "../../adapters/github/turn-comment.ts";
import { getAgentIssueLauncher } from "../../adapters/runner/config.ts";
import { defineScript } from "./lib/script-ref.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";

export interface ResumeWaitingIssueArgs {
  number: string | number;
}

export const ref = defineScript<ResumeWaitingIssueArgs>(import.meta.url);

/** Every issue recorded as waiting for `closed`: the filing's own, and later duplicates'. */
function waitersOf(repo: string, closed: number, body: string): number[] {
  // A thread's shaped read drops a person's tags, so only the machinery adds a waiter.
  const bodies = [body, ...readAskState(repo, closed).comments.filter((c) => !c.quoted).map((c) => c.body)];
  const named = bodies.map((text) => WAITING_ISSUE_TAG.readProse(text)).filter((n) => n !== undefined);
  return [...new Set(named)];
}

/** Resume one waiter, or hand it to a person. `false` when it could not be done. */
function settle(repo: string, closed: number, reason: string, waiting: number): boolean {
  const state = readTargetState(waiting, repo);
  if (!state.known) {
    console.error(`::error::Could not read waiting issue #${waiting}: ${state.why}`);
    return false;
  }
  if (state.state !== "open") {
    console.log(`Waiting issue #${waiting} is not open (${state.state}). Nothing to do.`);
    return true;
  }
  const others = awaitedOpenOn(repo, waiting).filter((n) => n !== closed);
  if (others.length > 0 || countOpenSiblings({ repo, parent: waiting }) > 0) {
    console.log(`#${waiting} still waits on other work, whose close wakes it. Left alone.`);
    return true;
  }

  if (reason !== "completed") {
    if (!parkedOn(repo, waiting)) {
      console.log(`#${waiting} is no longer parked, so its turn is already somebody's. Nothing to do.`);
      return true;
    }
    const notify = resolveNotify(repo, waiting);
    const text =
      `${notify === "" ? "" : `@${notify} `}Atomaton: #${closed}, which this issue was waiting for, was closed ` +
      `as ${reason}, not completed. Nothing will resume this issue: it is yours to decide what happens next.`;
    const answers = openClaimOn(repo, waiting)?.ask ?? 0;
    if (!commentOn(repo, waiting, turnCommentBody({ ended: "done", audience: "person", answers, body: text }))) return false;
    applyTurnLabels("with-person", repo, String(waiting));
    console.log(`#${waiting} was handed to a person: #${closed} was closed as ${reason}.`);
    return true;
  }

  if (listComments(repo, waiting).some((c) => RESUMED_BY_TAG.read(c.body ?? "") === closed)) {
    console.log(`#${waiting} was already resumed for #${closed}. Nothing to do.`);
    return true;
  }
  const { agent } = getAgentIssueLauncher();
  if (agent === "") {
    console.log(`agents.on_agent_issue names no agent, so #${waiting} was not resumed.`);
    return true;
  }
  const outcome = dispatchAgentOnResumedIssue(repo, waiting, agent, closed);
  console.log(`Resumed #${waiting} for #${closed}: ${outcome}`);
  return outcome !== "failed" && outcome !== "unconfirmed";
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { number: { type: "string" } } });
  if (!values.number) {
    console.error("usage: resume-waiting-issue.ts --number N");
    process.exit(2);
  }
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const closed = Number(values.number);

  // Read from the API rather than the event payload, so a re-run decides on what the
  // issue is now.
  const read = ghRead("api", `repos/${repo}/issues/${closed}`);
  if (read.code !== 0) {
    console.error(`::error::Could not read #${closed}: ${(read.stderr || read.stdout).trim()}`);
    process.exit(1);
  }
  const issue = JSON.parse(read.stdout) as { body?: string | null; state_reason?: string | null };

  const waiters = waitersOf(repo, closed, issue.body ?? "");
  if (waiters.length === 0) {
    console.log(`#${closed} names no waiting issue. Nothing to do.`);
    return;
  }
  let failed = false;
  for (const waiting of waiters) {
    // One waiter's failed read must not strand the rest.
    try {
      if (!settle(repo, closed, issue.state_reason ?? "no reason", waiting)) failed = true;
    } catch (error) {
      console.error(`::error::Could not settle waiting issue #${waiting}: ${(error as Error).message}`);
      failed = true;
    }
  }
  if (failed) process.exit(1);
}

if (import.meta.main) main();
