#!/usr/bin/env bun
/**
 * close-with-remove-branch.ts — `!close_with_remove_branch`: throw an issue's unmerged work
 * away on purpose, and close the issue over it.
 *
 * A branch still on the remote means its work was not merged, so an issue cannot close
 * over one (`close-readiness.ts`, `reopen-if-branch-remains.ts`). This is the explicit way
 * out, and it does four things in order:
 *
 *   1. delete the branches of the issue and of everything under it;
 *   2. say which, on the thread;
 *   3. close the issue as not planned;
 *   4. start what a close sets going (`atomaton-sub-issue-closed.yml`).
 *
 * The fourth is a dispatch because this close is made with `GITHUB_TOKEN`, which raises
 * no `issues: closed` event. That workflow stops the runs under the issue, closes the
 * sub-issues, strips the turn labels, prunes and rewrites the dashboard, so there is one
 * place that knows what closing means. Its branch guard does not run for the dispatch:
 * the branches are gone, and a person asked for this close.
 *
 * Deleting comes first and is all-or-nothing about the close: an issue that could not be
 * cleared is left open, because closing it over a branch that is still there is what the
 * guard would undo. The order also makes a retry safe — a second command finds what is
 * left.
 *
 * Refused, with a comment saying why and nothing touched: on a pull request, over a tree
 * with a freeze in it, and while any node in the tree is on the machine's turn or cannot
 * be read (`standNode`): a branch deleted under a running agent comes back with its next
 * push. A closed node counts only while the run holding its claim has not finished
 * (`closedNodeRun`). Who may type the command is the parse step's: it reads nothing from
 * a person who cannot write to the repository.
 *
 * Env: GITHUB_REPOSITORY, GH_TOKEN
 * Usage: close-with-remove-branch.ts --number N --commenter LOGIN --type issue|pr
 */
import { standingUnfinishedMarker } from "../../adapters/github/unfinished.ts";
import { parseArgs } from "node:util";
import { dispatchIssueClosed } from "../../adapters/actions/dispatch-targets.ts";
import { commentOn } from "../../adapters/github/ops/comment.ts";
import { listedIssueBranches } from "../../adapters/github/issue-branches.ts";
import { closedNodeRun } from "../../adapters/github/node-lock.ts";
import { closeNotPlannedFromView, deleteBranchFromView } from "../../adapters/github/node-writes.ts";
import { LLM_CONTEXT_TAG, UNFINISHED_LIFTED_TAG } from "../../adapters/github/tags.ts";
import { restandWorkTree } from "../../adapters/github/work-tree.ts";
import { branchesRemovedNotice, closeWithRemoveBranchRefusal } from "../../domain/work/close-readiness.ts";
import { freezeOnThread } from "../../adapters/github/freeze-gate.ts";
import { subtree } from "../../domain/work/work-tree.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface CloseWithRemoveBranchArgs {
  number: string | number;
  commenter: string;
  type: string;
}

export const ref = defineScript<CloseWithRemoveBranchArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { number: { type: "string" }, commenter: { type: "string" }, type: { type: "string" } },
  });
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(values.number);
  const commenter = (values.commenter ?? "").trim();
  if (!repo || !Number.isInteger(number) || number <= 0 || !commenter) {
    console.error("usage: GITHUB_REPOSITORY=owner/repo close-with-remove-branch.ts --number N --commenter LOGIN --type issue|pr");
    process.exit(2);
  }

  const say = (body: string): void => {
    if (!commentOn(repo, number, `${LLM_CONTEXT_TAG.write("exclude")}\n${body}`)) {
      console.error(`::warning::could not post the notice on #${number}`);
    }
  };
  const refuse = (why: Parameters<typeof closeWithRemoveBranchRefusal>[1], fatal: boolean): never => {
    say(closeWithRemoveBranchRefusal(number, why));
    process.exit(fatal ? 1 : 0);
  };

  if (values.type === "pr") refuse({ kind: "pull-request" }, false);

  // The whole tree, or nothing: a branch under a child this could not read would be left
  // behind, and the close would then stand over it.
  const view = restandWorkTree(repo, number);
  const { nodes, problems } = view;
  if (nodes.length === 0 || problems.length > 0) {
    refuse({ kind: "unreadable", detail: `could not read the work under #${number} (${problems.join("; ")})` }, true);
  }
  const tree = subtree(nodes, number);

  // The workflow asked about this issue and what is above it. Ahead of the running check,
  // whose way out is a `!stop`, and a newer stop lifts a freeze.
  const frozen: number[] = [];
  for (const node of tree) {
    const freeze = freezeOnThread(repo, node.number);
    if (freeze.kind === "unknown") refuse({ kind: "unreadable", detail: freeze.why }, true);
    else if (freeze.kind === "frozen") frozen.push(node.number);
  }
  if (frozen.length > 0) refuse({ kind: "frozen", nodes: frozen }, false);

  const running: number[] = [];
  for (const node of tree.filter((candidate) => candidate.running)) {
    if (node.state !== "open") {
      const run = closedNodeRun(repo, node.number);
      if (run.kind === "unreadable") refuse({ kind: "unreadable", detail: run.why }, true);
      if (run.kind === "idle") continue;
    }
    running.push(node.number);
  }
  if (running.length > 0) refuse({ kind: "running", nodes: running }, false);

  const branches: string[] = [];
  for (const node of tree.filter((candidate) => candidate.kind === "issue")) {
    const listed = listedIssueBranches(repo, node.number);
    if (!listed.known) refuse({ kind: "unreadable", detail: listed.why }, true);
    else branches.push(...listed.branches.map((branch) => branch.name));
  }

  const deleted: string[] = [];
  const kept: string[] = [];
  for (const name of branches) {
    // `-X DELETE` on the ref, as the merge's own cleanup does (`merge-execution.ts`).
    (deleteBranchFromView(view, name).code === 0 ? deleted : kept).push(name);
  }
  if (kept.length > 0) refuse({ kind: "not-deleted", branches: kept, deleted }, true);

  say(branchesRemovedNotice(number, deleted));

  // With the branches gone nothing under it can be picked up, so nothing stays unfinished.
  for (const node of tree.filter((candidate) => candidate.kind === "issue")) {
    try {
      if (node.number !== number && standingUnfinishedMarker(repo, node.number) === undefined) continue;
      if (!commentOn(repo, node.number, `${LLM_CONTEXT_TAG.write("exclude")}\n${UNFINISHED_LIFTED_TAG.write("withdrawn")}`)) {
        console.error(`::warning::could not withdraw #${node.number}`);
      }
    } catch (e) {
      console.error(`::warning::could not withdraw #${node.number}: ${(e as Error).message}`);
    }
  }

  const close = closeNotPlannedFromView(view);
  if (close.code !== 0) {
    console.error(`::error::Could not close #${number}: ${(close.stderr || close.stdout).trim()}`);
    process.exit(1);
  }
  if (!dispatchIssueClosed(repo, number, commenter)) {
    console.error(`::error::#${number} is closed, but the workflow that acts on a close could not be started.`);
    process.exit(1);
  }
  console.error(`#${number} closed as not planned by ${commenter}; deleted: ${deleted.join(", ") || "none"}`);
}

if (import.meta.main) main();
