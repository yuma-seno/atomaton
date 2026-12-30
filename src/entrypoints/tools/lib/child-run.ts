/**
 * child-run.ts — whether an agent run is already working on a child, asked before one is
 * launched onto it.
 *
 * The one judgement of it for both launch paths (`launch_sub_agent` and the launch gate),
 * through `dispatchSubAgent`. Not inside `dispatchRunner`: a run that dispatches its own
 * successor is still live while it does, and would be refused.
 */
import { readNodeSnapshot } from "../../../adapters/github/node-snapshot.ts";
import { readers, shapeComment } from "../../../adapters/github/thread.ts";
import { DISPATCH_TAG, isQuotation } from "../../../adapters/github/tags.ts";
import { standNode } from "../../../domain/work/node-standing.ts";
import { isRequest } from "../../../domain/work/thread.ts";

export type ChildRun =
  /** `launched`: what the thread has waiting or running was asked for by a launch's marker. */
  | { readonly read: true; readonly running: boolean; readonly launched: boolean }
  | { readonly read: false; readonly why: string };

export function readChildRun(repo: string, issue: number): ChildRun {
  const read = readNodeSnapshot(repo, issue);
  if (!read.read) return { read: false, why: read.why };
  const standing = standNode(read, Date.now());
  if (standing.kind === "unreadable") return { read: false, why: standing.why };
  const { turn } = standing;
  const newestAsk = read.found.thread
    .map((comment) => shapeComment(comment))
    .findLast((entry) => !isQuotation(entry.body) && isRequest(entry.body, readers));
  // A turn handed back to a person means no launch is behind what is running, even
  // though an older marker is still on the thread.
  const launched =
    turn.holder !== "person" && newestAsk !== undefined && !newestAsk.isHuman && DISPATCH_TAG.hasProse(newestAsk.body);
  // Waiting on CI or the merge queue alone has no agent run to collide with.
  return { read: true, running: turn.holder === "machine" && turn.on !== "checks", launched };
}
