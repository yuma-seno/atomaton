#!/usr/bin/env bun
/**
 * rescue-work-tree.ts — the three moments of keeping a run's uncommitted work:
 *
 *   restore  before the agent: put an earlier run's snapshot back and tell the agent;
 *   watch    beside the agent: snapshot periodically, because a lost runner runs no later step;
 *   finish   after the agent: discard the snapshot of a run that completed, and save
 *            the last one of a run that did not.
 *
 * Only `restore` opens the rescue. A run that never reached it (setup failed, no turn
 * taken) finds no state here and leaves an earlier run's branch alone.
 *
 * Never fails the job after `restore`: losing the safety net is a warning, not the run.
 *
 * Env: GH_TOKEN (watch, finish)
 * Usage:
 *   rescue-work-tree.ts --mode restore --dir D --worktree W --number N --agent A --run-id ID --session FILE
 *   rescue-work-tree.ts --mode watch   --dir D [--interval-seconds N]
 *   rescue-work-tree.ts --mode finish  --dir D [--ended-because WORD]
 */
import { appendFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { endedNormally, rescueBranch } from "../../domain/work/rescue.ts";
import {
  discardRescue,
  notePath,
  rescueState,
  restoreNote,
  restoreNotice,
  restoreRescue,
  saveNote,
  syncRescue,
} from "./lib/rescue.ts";
import { defineScript } from "./lib/script-ref.ts";
import { appendSessionMessage } from "./lib/session-append.ts";

export interface RescueWorkTreeArgs {
  mode: "restore" | "watch" | "finish";
  dir: string;
  worktree?: string;
  number?: string | number;
  agent?: string;
  "run-id"?: string;
  session?: string;
  "interval-seconds"?: string | number;
  "ended-because"?: string;
}

export const ref = defineScript<RescueWorkTreeArgs>(import.meta.url);

const DEFAULT_INTERVAL_SECONDS = 60;

function note(dir: string, line: string): void {
  if (line !== "") appendFileSync(notePath(dir), `${line}\n`);
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      mode: { type: "string" },
      dir: { type: "string" },
      worktree: { type: "string" },
      number: { type: "string" },
      agent: { type: "string" },
      "run-id": { type: "string" },
      session: { type: "string" },
      "interval-seconds": { type: "string" },
      "ended-because": { type: "string" },
    },
  });
  const dir = values.dir ?? "";
  const mode = values.mode;

  if (mode === "restore" && dir && values.worktree && values.number && values.agent && values.session) {
    const branch = rescueBranch(values.number, values.agent);
    const result = restoreRescue({ dir, worktree: values.worktree, branch, runId: values["run-id"] ?? "" });
    note(dir, restoreNote(result, branch));
    const notice = restoreNotice(result, branch);
    if (notice !== undefined) {
      appendSessionMessage("rescue-work-tree", values.session, () => ({ content: notice, done: `told the agent about ${branch}` }));
    }
    if (result.outcome === "failed") console.log(`::warning::could not restore ${branch}: ${result.why}`);
    else console.error(`rescue-work-tree: ${result.outcome} (${branch})`);
    return;
  }

  if (mode === "watch" && dir) {
    const interval = Number(values["interval-seconds"] ?? DEFAULT_INTERVAL_SECONDS) * 1000;
    for (;;) {
      await Bun.sleep(interval);
      const result = syncRescue(dir);
      if (result.outcome === "off") return;
      if (result.outcome === "failed") console.error(`rescue-work-tree: ${result.why}`);
    }
  }

  if (mode === "finish" && dir) {
    const state = rescueState(dir);
    if (state === undefined) return;
    const normal = endedNormally(values["ended-because"]);
    const result = normal ? discardRescue(dir) : syncRescue(dir);
    if (result.outcome === "failed") console.log(`::warning::rescue of the work tree: ${result.why}`);
    // A completed run whose leftover branch could not be deleted has nothing to tell its reader.
    if (!normal) note(dir, saveNote(result, state.branch));
    return;
  }

  console.error("usage: rescue-work-tree.ts --mode restore|watch|finish --dir DIR [...]");
  process.exit(2);
}

if (import.meta.main) await main();
