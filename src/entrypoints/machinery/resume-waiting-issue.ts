#!/usr/bin/env bun
/**
 * resume-waiting-issue.ts — an environment issue was completed, so the issue that
 * waited for it is started again.
 *
 * `create_root_issue` takes `waiting_issue` and writes `WAITING_ISSUE_TAG` into the new
 * issue's body. When that issue closes, this reads the tag back. Nothing else records
 * the edge: it is not a parent link, so no aggregation sees it.
 *
 * Does nothing, and exits 0, when:
 *   - the issue closed as anything but `completed` -- not planned means the environment
 *     was NOT fixed, and resuming would send the waiter into the same wall;
 *   - the body carries no tag;
 *   - the waiting issue is no longer open;
 *   - the waiter's thread already carries `RESUMED_BY_TAG` for this issue. A reopen and
 *     a second close would otherwise resume it twice.
 *
 * Not gated on who closed it: an environment issue is closed by an agent's merged pull
 * request about as often as by a person.
 *
 * Usage: resume-waiting-issue.ts --number N
 */
import { parseArgs } from "node:util";
import { dispatchAgentOnResumedIssue } from "../../adapters/actions/dispatch-targets.ts";
import { commentOn } from "../../adapters/github/comments.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { RESUMED_BY_TAG, WAITING_ISSUE_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { listComments } from "../../adapters/github/thread.ts";
import { readTargetState } from "../../adapters/github/target-state.ts";
import { getAgentIssueLauncher } from "../../adapters/runner/config.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ResumeWaitingIssueArgs {
  number: string | number;
}

export const ref = defineScript<ResumeWaitingIssueArgs>(import.meta.url);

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

  if (issue.state_reason !== "completed") {
    console.log(`#${closed} was not closed as completed (${issue.state_reason ?? "no reason"}). Nothing to resume.`);
    return;
  }
  const waiting = WAITING_ISSUE_TAG.readProse(issue.body ?? "");
  if (waiting === undefined) {
    console.log(`#${closed} names no waiting issue. Nothing to resume.`);
    return;
  }

  const state = readTargetState(waiting, repo);
  if (!state.known) {
    console.error(`::error::Could not read waiting issue #${waiting}: ${state.why}`);
    process.exit(1);
  }
  if (state.state !== "open") {
    console.log(`Waiting issue #${waiting} is not open (${state.state}). Nothing to resume.`);
    return;
  }

  if (listComments(repo, waiting).some((c) => RESUMED_BY_TAG.read(c.body ?? "") === closed)) {
    console.log(`#${waiting} was already resumed for #${closed}. Nothing to do.`);
    return;
  }

  const { agent } = getAgentIssueLauncher();
  if (agent === "") {
    console.log(`agents.on_agent_issue names no agent, so #${waiting} was not resumed.`);
    return;
  }
  const outcome = dispatchAgentOnResumedIssue(repo, waiting, agent, closed);
  console.log(`Resumed #${waiting} for #${closed}: ${outcome}`);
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
    if (!noted) process.exit(1);
  }
  if (outcome === "failed" || outcome === "unconfirmed") process.exit(1);
}

if (import.meta.main) main();
