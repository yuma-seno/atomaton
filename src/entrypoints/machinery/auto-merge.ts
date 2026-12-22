#!/usr/bin/env bun
/**
 * auto-merge.ts — merge a pull request the machinery marked for its own merge, or hand
 * it to a person and say why.
 *
 * Run by the `auto-merge` job of `atomaton-validate-pr`, after a green verdict, from the
 * default branch's machinery. Nothing here decides who may be merged: that is
 * `executeMerge`'s (`machineryMayMerge` → `autoMergeEligibility`). This script chooses
 * the credential the marker's kind names, asks, and reports the answer on the pull
 * request.
 *
 * The marker is a claim, so reading the kind from the body to pick a token gives it no
 * power: a kind the table does not know picks the workflow token and is refused by the
 * eligibility, and a known kind whose token does not match the merge is refused too.
 *
 * A refusal is not a failed job. The pull request carries it — `waiting-for-person` and a
 * comment with the condition — and the job ends green, so what a person reads is the pull
 * request rather than a red run. Only a pull request that could not be judged at all
 * (`throwOnFailure`) fails the job, after saying so on the pull request the same way.
 *
 * Usage:
 *   auto-merge.ts --repo OWNER/REPO --number N
 */
import { parseArgs } from "node:util";
import { commentOn } from "../../adapters/github/comments.ts";
import { executeMerge } from "../../adapters/github/merge-execution.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { updateTokenFromEnv, type UpdateToken } from "../../adapters/github/update-token.ts";
import { loadConfig } from "../../adapters/runner/config.ts";
import { AUTO_MERGE_KINDS, autoMergeMarkerKind } from "../../domain/delivery/auto-merge.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface AutoMergeArgs {
  /** `owner/name` of the repository — this one. */
  repo: string;
  /** The pull request to merge. A string: a workflow step passes it as text. */
  number: string;
}

export const ref = defineScript<AutoMergeArgs>(import.meta.url);

/**
 * Leave the pull request with a person, and the reason where they read it.
 *
 * `handoffCheck: false`: the verdict that got here was green, so the hand-off check would
 * only re-read what it just wrote, and a refusal must not start a run of its own.
 */
function handBack(repo: string, number: number, detail: string): void {
  console.error(`[auto-merge] #${number} is left to a person: ${detail}`);
  applyTurnLabels("with-person", repo, String(number), { handoffCheck: false });
  commentOn(repo, number, `Not merged automatically: ${detail}\n\nThis pull request is left for a person to merge.`);
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, number: { type: "string" } },
  });
  const repo = (values.repo ?? process.env.GITHUB_REPOSITORY ?? "").trim();
  const number = Number((values.number ?? "").trim());
  if (!repo || !Number.isInteger(number) || number <= 0) {
    console.error("usage: auto-merge.ts --repo OWNER/REPO --number N  (or set GITHUB_REPOSITORY)");
    process.exit(2);
  }

  const read = readPullRequest<{ body?: string }>(repo, number, "body");
  if (!read.known) {
    handBack(repo, number, `the pull request could not be read (${read.why})`);
    process.exit(1);
  }
  const kindName = autoMergeMarkerKind(read.value.body ?? "");
  const kind = kindName !== undefined && Object.hasOwn(AUTO_MERGE_KINDS, kindName) ? AUTO_MERGE_KINDS[kindName] : undefined;

  // The workflow's own token (undefined) or the update's. A kind that wants the update's
  // and has none set cannot be merged as it, and must not fall back to the other.
  let token: UpdateToken | undefined;
  if (kind?.token === "update") {
    token = updateTokenFromEnv() ?? undefined;
    if (token === undefined) {
      handBack(repo, number, "an update merges with `ATOMATON_UPDATE_TOKEN`, and this repository has not set it");
      return;
    }
  }

  const execution = executeMerge({
    repo,
    number,
    actor: "machinery",
    ...(token === undefined ? {} : { token }),
    // An update's verdict (`updateMergeVerdict`) is the update workflow's to give, from
    // the plan this job cannot see; it gives it by writing the provenance status only on
    // a verdict that merges, and eligibility checks that status's author.
    autoMerge: {
      releasePaths: loadConfig().release?.bump?.paths ?? [],
      ...(kindName === "update" ? { update: { merge: true, why: "" } } : {}),
    },
    throwOnFailure: (message) => {
      handBack(repo, number, `it could not be judged: ${message}`);
      process.exit(1);
    },
  });

  if (execution.stage === "merged") {
    console.error(`[auto-merge] merged #${number} into ${execution.refs.baseRefName}`);
    return;
  }
  handBack(repo, number, execution.detail);
}

if (import.meta.main) main();
