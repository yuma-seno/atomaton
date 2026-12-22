#!/usr/bin/env bun
/**
 * resolve-issue-branch.ts — says which branch a run should check out, if any, and
 * which branch it starts from when there is none to resume.
 *
 * Branches are created when work is committed, not when a run starts. Most runs
 * never commit: a run that reports a CI failure, confirms a merge, or closes an
 * issue produces no code. Creating a branch for those left one behind per run,
 * and the repository had accumulated 72 of them.
 *
 * Deciding by what a run does rather than by which agent it is matters. Agents
 * are the adopter's to edit, rename and add to, so nothing here may key off an
 * agent's name — a branch appears when something is committed, whoever committed
 * it.
 *
 * Usage:
 *   resolve-issue-branch.ts --repo owner/name --issue 12
 *
 * Writes `branch=<name-or-empty>`, `stack=<name-or-empty>` and `base=<base-branch-or-empty>`
 * to $GITHUB_OUTPUT. An empty `branch` means there is nothing to resume. Then `stack` is
 * the ancestor branch a sub-issue's run starts on, detached — the branch its own first
 * commit will be cut from — and with that empty too, `base` is what the run checks out,
 * read here through `getBaseBranch` so the checkout step holds no config path of its own.
 *
 * `stack` is read-only (`startOf(cutPlanOf(..))`): a missing parent branch is not created
 * here, because most runs never commit and would leave it behind.
 */
import { parseArgs } from "node:util";
import { cutPlanOf, startOf } from "../../adapters/github/branch-placement.ts";
import { collectIssueBranches, resumableBranch } from "../../adapters/github/issue-branches.ts";
import { ghRead, sharedReads } from "../../adapters/github/gh.ts";
import { readIssueObject } from "../../adapters/github/issue-object.ts";
import { getBaseBranch } from "../../adapters/runner/config.ts";
import { followUpBranchOf } from "../../domain/machinery/update-follow-up.ts";

import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface ResolveIssueBranchArgs {
  repo: string;
  issue: string;
}

export const ref = defineScript<ResolveIssueBranchArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[atomaton-issue-branch] ${message}`);
}

/**
 * The update branch an OPEN follow-up issue names, when origin has it; "" otherwise.
 *
 * The restoring commits belong on the update pull request's branch, so that is where the
 * run starts. Every failure answers "" — the run starts on the base like any other and
 * `commit_and_push` refuses nothing it did not refuse before. The branch name comes from
 * an issue body anybody may write, which `followUpBranchOf` restricts to update branches.
 */
function followUpBranch(repo: string, issue: number): string {
  const read = readIssueObject(repo, issue);
  if (read.code !== 0) return "";
  let parsed: { body?: unknown; state?: unknown };
  try {
    parsed = JSON.parse(read.stdout || "{}");
  } catch {
    return "";
  }
  if (typeof parsed.body !== "string" || (parsed.state !== undefined && parsed.state !== "open")) return "";
  const branch = followUpBranchOf(parsed.body);
  if (!branch) return "";

  const refs = ghRead("api", `repos/${repo}/git/matching-refs/heads/${branch}`);
  if (refs.code !== 0) {
    log(`could not read ${branch} on origin; ignoring the follow-up marker`);
    return "";
  }
  try {
    const listed = JSON.parse(refs.stdout || "[]") as { ref?: unknown }[];
    if (listed.some((entry) => entry.ref === `refs/heads/${branch}`)) return branch;
  } catch {
    // An unreadable answer is the same as no branch.
  }
  log(`${branch} is not on origin; ignoring the follow-up marker`);
  return "";
}

/**
 * The existing branch a sub-issue's first commit would be cut from; "" for a root issue,
 * for work already delivered to the base, and when it could not be read (the run then
 * starts on the base, as before).
 */
function stackBranch(repo: string, issue: number): string {
  const start = startOf(cutPlanOf(repo, issue));
  if (start.kind === "unknown") log(`${start.why}; starting from the base branch`);
  return start.kind === "branch" ? start.name : "";
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, issue: { type: "string" } },
  });

  const repo = (values.repo ?? "").trim();
  const issue = Number(values.issue);

  // Never fails the run. A run that cannot resolve its branch should start on the
  // base and let `commit_and_push` sort it out, not stop before the agent has
  // said anything.
  let branch = "";
  let stack = "";
  if (repo && Number.isInteger(issue) && issue > 0) {
    // An unread list is safely "start from the base branch" HERE, and only here:
    // resuming nothing costs a run its previous work tree, while creating a branch
    // blind risks an existing one. `collectIssueBranches` says which answer it is
    // giving so the two callers can differ.
    branch = followUpBranch(repo, issue);
    if (!branch) {
      const listed = collectIssueBranches(repo, issue);
      if (listed.known) branch = resumableBranch(listed.branches);
      else log(`${listed.why}; staying on the base branch`);
      if (listed.known && !branch) stack = stackBranch(repo, issue);
    }
  } else {
    log("missing --repo or --issue; staying on the base branch");
  }

  log(
    branch
      ? `resuming ${branch}`
      : stack
        ? `no branch to resume; starting detached on ${stack}`
        : "no branch to resume; starting from the base branch",
  );
  writeStepOutput({ branch, stack, base: branch === "" && stack === "" ? getBaseBranch() : "" });
}

// Reads and, at most, writes; nothing waits for somebody else to change a node.
if (import.meta.main) sharedReads(main);
