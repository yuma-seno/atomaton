#!/usr/bin/env bun
/**
 * wake-held-children.ts — at the end of a run, start again the children that were held
 * on this node's branch (see `lib/wake-held-children.ts`).
 *
 * Best-effort, and it never fails the run: whatever cannot be read or dispatched leaves
 * the hold where it was.
 *
 * Usage:
 *   wake-held-children.ts --repo owner/name --issue 12
 */
import { parseArgs } from "node:util";
import { dispatchRunner } from "../../adapters/actions/dispatch.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { readBaseSyncHolds } from "../../adapters/github/base-sync-hold.ts";
import { branchFollowsBase } from "../../adapters/github/branch-follows-base.ts";
import { updateCommentDetailed } from "../../adapters/github/comments.ts";
import { issueLinks } from "../../adapters/github/issue-links.ts";
import { listComments } from "../../adapters/github/thread.ts";
import { defineScript } from "./lib/script-ref.ts";
import { wakeHeldChildren, type WakeEffects } from "./lib/wake-held-children.ts";

export interface WakeHeldChildrenArgs {
  repo: string;
  issue: string;
}

export const ref = defineScript<WakeHeldChildrenArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[atomaton-wake-held] ${message}`);
}

function effects(repo: string): WakeEffects {
  return {
    childrenOf: (node) => {
      const links = issueLinks(repo, node);
      if (links.unavailable) return undefined;
      return links.children.filter((child) => child.state === "open").map((child) => child.number);
    },
    holdCommentsOf: (child) => {
      try {
        // A person's comment that quotes a record is not the gate's: only the machinery's own are woken from.
        return listComments(repo, child)
          .filter((comment) => actorOfUserType(comment.user?.type) !== "person")
          .filter((comment) => readBaseSyncHolds(comment.body ?? "").length > 0)
          .map((comment) => ({ id: comment.id, body: comment.body ?? "" }));
      } catch (e) {
        log(`WARN ${e}`);
        return undefined;
      }
    },
    followsBase: (node) => branchFollowsBase(repo, node),
    rewrite: (commentId, body) => updateCommentDetailed(repo, commentId, body).ok,
    redispatch: (child, agent, dispatchedBy, pr) =>
      dispatchRunner({
        context: `waking #${pr || child}, held on a base conflict, as ${agent}`,
        agent,
        type: pr ? "pr" : "issue",
        number: pr || child,
        repo,
        ...(dispatchedBy ? { dispatchedBy } : {}),
      }) === "dispatched",
    log,
  };
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, issue: { type: "string" } },
  });
  const repo = (values.repo ?? "").trim();
  const issue = Number(values.issue);
  if (!repo || !Number.isInteger(issue) || issue <= 0) return;
  try {
    const woken = wakeHeldChildren(effects(repo), issue);
    if (woken.length > 0) log(`woke ${woken.map((n) => `#${n}`).join(", ")} from #${issue}`);
  } catch (e) {
    log(`WARN ${e}`);
  }
}

if (import.meta.main) main();
