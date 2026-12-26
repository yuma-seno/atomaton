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
import { requestFieldsOf } from "../../../adapters/github/request-fields.ts";
import type { LiveRunListing } from "../../../adapters/github/run-status.ts";
import { isQuotation, PENDING_TAG, proseOnly } from "../../../adapters/github/tags.ts";
import { parseCommentCommand } from "../../../domain/work/comment-command.ts";
import { pendingOf, standNode, type NodeComment } from "../../../domain/work/node-standing.ts";

/**
 * Sound pre-filter over comments already fetched: delegates to `standNode`'s `pendingOf`
 * (using `requestFieldsOf` for non-human comments and permission-free command parsing for
 * human ones) so no snapshot or run listing is read when nothing is pending.
 */
export function mightHavePendingCommand(
  comments: readonly { id?: number; body?: string; isHuman: boolean }[],
): boolean {
  const decoded: NodeComment[] = comments.map((comment, index) => {
    const body = comment.body ?? "";
    const id = comment.id ?? index + 1;
    if (comment.isHuman) {
      const agent = parseCommentCommand(proseOnly(body)).agent;
      return { id, isHuman: true, ...(agent === "" ? {} : { command: agent }) };
    }
    if (isQuotation(body)) return { id, isHuman: false };
    const pendingComment = PENDING_TAG.readProse(body);
    return {
      id,
      isHuman: false,
      ...requestFieldsOf(body, { isHuman: false }),
      ...(pendingComment === undefined ? {} : { pendingComment }),
    };
  });
  return pendingOf(decoded).some((write) => write.agent !== undefined);
}

/**
 * Re-reads the node with `standNode` and dispatches the agent when `due` is `deliver`.
 * Passes `fulfils: request.comment` so the dispatch marker records `atomaton:dispatches`
 * and clears `pending` immediately, preventing a second caller from dispatching the same
 * command before the new run appears in `run list`.
 *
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
    fulfils: request.comment,
  });
  console.error(`${args.context}: pending comment #${request.comment} -> ${request.agent} (${outcome})`);
  return outcome;
}
