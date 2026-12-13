#!/usr/bin/env bun
/**
 * restore-workspace.ts — put back the working files this issue's agents left last
 * run.
 *
 * Runs before the agent. A first run for an issue restores nothing, which is the
 * ordinary case and not a failure: the directory is created either way, so the
 * agent finds an empty one rather than a missing one. Those are different things to
 * a model reading a tool result, and only one of them invites a retry.
 *
 * Usage:
 *   restore-workspace.ts --type issue|pr --number N --dest /tmp/atomaton-workspace
 *     [--repo owner/name]
 *
 * Writes `root_issue`, `restored` and `restored_tree` to $GITHUB_OUTPUT. The tree id
 * is what the save step at the end of the run passes back to `saveWorkspace`: when the
 * workspace prefix's tree has changed since this restore, a concurrent sibling's save
 * happened while this run worked, and the save merges that sibling's files instead of
 * replacing the prefix whole -- which would drop work this run never saw. See
 * `saveWorkspace`. Empty when nothing was stored, which the save reads as "unknown".
 */
import { mkdirSync } from "node:fs";
import { parseArgs } from "node:util";
import { restoreWorkspace, workspaceTargetPrefix } from "./lib/atomaton-data.ts";
import { resolveWorkspaceScope } from "../../adapters/github/workspace-scope.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface RestoreWorkspaceArgs {
  type: string;
  number: string | number;
  dest: string;
  repo?: string;
}

export const ref = defineScript<RestoreWorkspaceArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      type: { type: "string" },
      number: { type: "string" },
      dest: { type: "string" },
      repo: { type: "string" },
    },
  });

  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  if (!values.type || !values.number || !values.dest || !repo) {
    console.error("usage: restore-workspace.ts --type issue|pr --number N --dest PATH [--repo owner/name]");
    process.exit(2);
  }

  const scope = resolveWorkspaceScope(repo, values.type, values.number);
  const prefix = workspaceTargetPrefix(scope.rootIssue);

  // Created before the restore attempt, and kept even when there is nothing to
  // restore. The agent is told this path exists; a missing directory would make
  // that sentence false on every first run.
  mkdirSync(values.dest, { recursive: true });
  const { restored, tree } = restoreWorkspace(prefix, values.dest);

  writeStepOutput({ root_issue: scope.rootIssue, restored, restored_tree: tree ?? "" });
  console.error(
    restored
      ? `[atomaton-workspace] restored ${prefix} into ${values.dest}`
      : `[atomaton-workspace] nothing stored at ${prefix} yet; ${values.dest} starts empty`,
  );
}

if (import.meta.main) main();
