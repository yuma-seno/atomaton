#!/usr/bin/env bun
/**
 * sync-ancestor-branches.ts — bring the branches above the run's issue up to the base
 * before anything checks one out, and hold the run when one of them will not take it.
 *
 * Writes `held=true|false` to $GITHUB_OUTPUT. `true` means the claim and "Run agent" are
 * skipped: the run was recorded on the thread as waiting for an ancestor branch (see
 * `lib/base-sync-gate.ts`). It never fails the run — an ancestor that could not be read
 * or merged for any other reason is `held=false`, and the run goes on as it did before.
 *
 * Usage:
 *   sync-ancestor-branches.ts --repo owner/name --issue 12 --agent engineer
 *     [--type issue|pr] [--dispatched-by atomaton] [--ask 345] [--run-id 678]
 */
import { parseArgs } from "node:util";
import { syncAncestorBranches } from "../../adapters/github/ancestor-sync.ts";
import { commentOn, commentOnWithId } from "../../adapters/github/comments.ts";
import { ghRead } from "../../adapters/github/gh.ts";
import { issueOfPullRequest } from "../../adapters/github/workspace-scope.ts";
import { resolveNotify } from "../../adapters/github/notify.ts";
import { listComments } from "../../adapters/github/thread.ts";
import { DISPATCH_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { dispatchRunner } from "../../adapters/actions/dispatch.ts";
import { dispatchPrValidation } from "../../adapters/actions/dispatch-targets.ts";
import { gateRun, inFlightFrom, RESOLVER_AGENT, type GateEffects } from "./lib/base-sync-gate.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { threadStandingOn } from "./lib/thread-standing.ts";

export interface SyncAncestorBranchesArgs {
  repo: string;
  /** The run's number: an issue's, or a pull request's when `type` is `pr`. */
  issue: string;
  type?: string;
  agent: string;
  "dispatched-by"?: string;
  ask?: string;
  "run-id"?: string;
}

export const ref = defineScript<SyncAncestorBranchesArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[atomaton-ancestor-sync] ${message}`);
}

function effects(repo: string, issue: number): GateEffects {
  return {
    sync: () => syncAncestorBranches(repo, issue),
    threadOf: (number) => {
      try {
        return listComments(repo, number).map((comment) => comment.body ?? "");
      } catch (e) {
        log(`WARN ${e}`);
        return undefined;
      }
    },
    comment: (number, body) => commentOn(repo, number, body),
    inFlight: (number) => inFlightFrom(threadStandingOn({ repo, number, runLiveness: true })),
    requestResolution: (ancestor, child) => {
      // The request is a comment of its own, used as the dispatch's marker: the agent reads
      // the thread, and a marker alone only says it is starting. A refused dispatch takes
      // the comment back down.
      const request = withLLMContext(
        "include",
        [
          DISPATCH_TAG.write(RESOLVER_AGENT),
          `Atomaton: #${child} cannot start because the base branch conflicts with this issue's branch.`,
          "Call `merge_base_into_branch` to bring the base into the branch, resolve the conflicts and push.",
          "Do not open a pull request, and end without calling anyone.",
        ].join("\n"),
      );
      const id = commentOnWithId(repo, ancestor, request);
      if (id === null) {
        log(`WARN could not post the resolution request on #${ancestor}`);
        return;
      }
      const outcome = dispatchRunner({
        context: `resolving the base conflict on #${ancestor} for #${child}`,
        agent: RESOLVER_AGENT,
        type: "issue",
        number: ancestor,
        repo,
        markerCommentId: id,
      });
      log(`resolution request to ${RESOLVER_AGENT} on #${ancestor}: ${outcome}`);
    },
    validateOpenPullRequests: (branches) => {
      for (const branch of branches) {
        const open = ghRead("pr", "list", "--repo", repo, "--head", branch, "--state", "open", "--json", "number,isCrossRepository");
        if (open.code) {
          log(`WARN could not list pull requests from ${branch}: ${open.stderr}`);
          continue;
        }
        // A fork's same-named branch lists here too; only a pull request whose head is
        // this repository's is the one the merge moved.
        const listed = JSON.parse(open.stdout || "[]") as { number: number; isCrossRepository?: boolean }[];
        const pr = listed.find((candidate) => candidate.isCrossRepository === false);
        // A push made with GITHUB_TOKEN raises no event, so nothing else validates it.
        if (pr) dispatchPrValidation(repo, pr.number, branch);
      }
    },
    mentionFor: (ancestor) => {
      const login = resolveNotify(repo, ancestor);
      return login ? `@${login}` : "";
    },
    log,
  };
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      issue: { type: "string" },
      type: { type: "string" },
      agent: { type: "string" },
      "dispatched-by": { type: "string" },
      ask: { type: "string" },
      "run-id": { type: "string" },
    },
  });
  const repo = (values.repo ?? "").trim();
  const number = Number(values.issue);
  const isPr = (values.type ?? "").trim() === "pr";
  // A pull request run syncs and records its hold for the issue the pull request delivers
  // (its `atomaton:parent-issue` tag), since a pull request has no sub-issue link of its own.
  const issue = isPr && Number.isInteger(number) && number > 0 && repo ? (issueOfPullRequest(repo, number) ?? 0) : number;
  let held = false;
  if (repo && Number.isInteger(issue) && issue > 0) {
    try {
      held = gateRun(effects(repo, issue), {
        issue,
        agent: (values.agent ?? "").trim(),
        dispatchedBy: (values["dispatched-by"] ?? "").trim(),
        ask: Number(values.ask) || 0,
        runId: Number(values["run-id"]) || 0,
        ...(isPr ? { pr: number } : {}),
      }).held;
    } catch (e) {
      // Best-effort, like every ancestor read: the run starts as it did before this step.
      log(`WARN ${e}`);
    }
  }
  writeStepOutput({ held });
}

if (import.meta.main) main();
