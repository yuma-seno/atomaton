/**
 * deliver-pending.ts — hand a person's write that waited out a run to its agent
 * (`due: deliver` of `standNode`, #1974 chapter 5).
 *
 * Shared by the ending run's last step (`../deliver-pending.ts`), Run Watch
 * (`../reconcile-run-ending.ts`), and the patrol (`../patrol-turns.ts`).
 */
import { dispatchRunner, type DispatchOutcome } from "../../../adapters/actions/dispatch.ts";
import { readNodeSnapshot } from "../../../adapters/github/node-snapshot.ts";
import type { Comment } from "../../../adapters/github/comment-list.ts";
import type { LiveRunListing } from "../../../adapters/github/run-status.ts";
import {
  DISPATCH_TAG,
  DISPATCHES_TAG,
  ENDED_TAG,
  HANDOVER_TAG,
  TOOK_TAG,
  isQuotation,
  proseOnly,
} from "../../../adapters/github/tags.ts";
import { commandsIn } from "../../../domain/work/comment-command.ts";
import { standNode } from "../../../domain/work/node-standing.ts";

/**
 * Sound pre-filter over comments already fetched: mirrors `standNode`'s `pendingOf`
 * closely enough to skip reading the full snapshot (and run listings) when no human
 * command is waiting after a busy period.
 */
export function mightHavePendingCommand(
  comments: readonly { id?: number; body?: string; isHuman: boolean }[],
): boolean {
  let busy = false;
  let pending: (number | undefined)[] = [];
  for (const comment of comments) {
    const body = comment.body ?? "";
    if (comment.isHuman) {
      const hasCommand = commandsIn(proseOnly(body)).length > 0;
      if (busy && hasCommand) pending.push(comment.id);
      if (hasCommand) busy = true;
      continue;
    }
    if (isQuotation(body)) continue;
    const dispatched = DISPATCHES_TAG.readProse(body);
    if (dispatched?.kind === "comment") {
      pending = pending.filter((id) => id === undefined || id > dispatched.id);
    }
    if (TOOK_TAG.readProse(body) !== undefined) {
      pending = [];
      busy = true;
    } else if (ENDED_TAG.readProse(body)?.verb === "stopped") {
      pending = [];
      busy = false;
    } else if (DISPATCH_TAG.hasProse(body)) {
      busy = true;
    } else if (ENDED_TAG.readProse(body) !== undefined || HANDOVER_TAG.readProse(body) !== undefined) {
      busy = false;
    }
  }
  return pending.length > 0;
}

/**
 * Re-reads the node with `standNode` and dispatches the agent when `due` is `deliver`.
 * Returns `"none"` when nothing is due, `"unreadable"` when the snapshot failed, or the
 * `dispatchRunner` outcome otherwise.
 */
export function deliverPending(args: {
  repo: string;
  number: number;
  type?: "issue" | "pr";
  listing?: LiveRunListing;
  comments?: Comment[];
  context: string;
  notify?: string;
}): DispatchOutcome | "none" | "unreadable" {
  const snapshot = readNodeSnapshot(args.repo, args.number, args.listing, args.comments);
  const standing = standNode(snapshot, Date.now());
  if (standing.kind === "unreadable") {
    console.error(`::warning::${args.context}: could not read #${args.number} to deliver pending writes: ${standing.why}`);
    return "unreadable";
  }
  if (standing.kind !== "settled" || standing.due.kind !== "deliver") return "none";
  const { request } = standing.due;
  if (request.agent === undefined) return "none";

  // `due: deliver` is only emitted for an open node, where `readNodeSnapshot` always
  // populates `pullRequest` for pull requests and omits it for issues.
  const type: "issue" | "pr" =
    args.type ?? (snapshot.read && snapshot.node.pullRequest !== undefined ? "pr" : "issue");

  const outcome = dispatchRunner({
    repo: args.repo,
    number: args.number,
    type,
    agent: request.agent,
    context: `${args.context}: delivering pending comment #${request.comment} on #${args.number}`,
    ...(args.notify === undefined ? {} : { notify: args.notify }),
    claim: { kind: "comment", id: request.comment },
  });
  console.error(`${args.context}: pending comment #${request.comment} -> ${request.agent} (${outcome})`);
  return outcome;
}
