#!/usr/bin/env bun
/**
 * resume-waiting-issue.ts — an environment issue was completed, so the issue that
 * waited for it is started again.
 *
 * `create_root_issue` takes `waiting_issue` and writes `WAITING_ISSUE_TAG` into the new
 * issue's body — or, when the report was added to an issue that already existed, onto the
 * first line of that comment, so one issue can have several waiters. When that issue
 * closes, this reads the tags back. Nothing else records the edge: it is not a parent
 * link, so no aggregation sees it.
 *
 * Does nothing, and exits 0, when:
 *   - the issue closed as anything but `completed` -- not planned means the environment
 *     was NOT fixed, and resuming would send the waiter into the same wall;
 *   - neither the body nor a comment of the machinery's carries the tag;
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
import { actorOfUserType } from "../../adapters/github/actor.ts";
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
  // A comment counts only from the machinery and only on its first line: a person's
  // comment, or one that quotes the wire form, must not start an agent.
  const fromComments = listComments(repo, closed)
    .filter((c) => actorOfUserType(c.user?.type) !== "person")
    .map((c) => WAITING_ISSUE_TAG.readProse((c.body ?? "").split("\n")[0]!));
  const waiters = new Set(
    [WAITING_ISSUE_TAG.readProse(issue.body ?? ""), ...fromComments].filter((n) => n !== undefined),
  );
  if (waiters.size === 0) {
    console.log(`#${closed} names no waiting issue. Nothing to resume.`);
    return;
  }

  let failed = false;
  for (const waiting of waiters) failed = !resume(repo, waiting, closed) || failed;
  if (failed) process.exit(1);
}

/** Start the agent on one waiting issue. False when it should have started and may not have. */
function resume(repo: string, waiting: number, closed: number): boolean {
  const state = readTargetState(waiting, repo);
  if (!state.known) {
    console.error(`::error::Could not read waiting issue #${waiting}: ${state.why}`);
    return false;
  }
  if (state.state !== "open") {
    console.log(`Waiting issue #${waiting} is not open (${state.state}). Nothing to resume.`);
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
    if (!noted) return false;
  }
  return outcome !== "failed" && outcome !== "unconfirmed";
}

if (import.meta.main) main();
