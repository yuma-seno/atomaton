import { expect, test } from "bun:test";
import { commentFromView, commentFromViewWithId, commentOnVerifiedFromView, deleteCommentFromView, updateCommentFromView } from "../../../adapters/github/ops/comment.ts";
import { postTurnCommentFromView } from "../../../adapters/github/ending-comment.ts";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import type { NodeThread } from "../../../adapters/github/node-snapshot.ts";
import {
  cancelRunFromView,
  closeIssueFromView,
  closeNotPlannedFromView,
  closePullFromView,
  deleteBranchFromView,
  mergeIntoBranchFromView,
  reopenFromView,
} from "../../../adapters/github/node-writes.ts";
import { returnToAuthor, type QueuePorts } from "../merge-queue.ts";
import type { GateDeps } from "../launch-gate.ts";
import { postCommentVerified } from "./posted-comment.ts";

// Checked by `bun run typecheck`, never run: each directive fails the typecheck if the line
// under it starts to compile.
function onlyAFreshViewIsWritten(node: NodeRef, seen: Fresh<NodeRef>, thread: Omit<NodeThread, "comments">, deps: GateDeps): void {
  commentFromView(seen, "body");
  commentFromViewWithId(seen, "body");
  updateCommentFromView(seen, 1, "body");
  deleteCommentFromView(seen, 1);
  postTurnCommentFromView(seen, { body: "body" });
  deps.post(seen, "body");
  void postCommentVerified({ view: seen, body: "body", what: "the comment" });
  deps.startAgent(seen, "engineer", "text");
  // @ts-expect-error a node named from an earlier read
  commentFromView(node, "body");
  // @ts-expect-error
  commentFromViewWithId(node, "body");
  // @ts-expect-error
  updateCommentFromView(thread, 1, "body");
  // @ts-expect-error
  deleteCommentFromView(node, 1);
  // @ts-expect-error
  postTurnCommentFromView(node, { body: "body" });
  // @ts-expect-error
  deps.post(node, "body");
  // @ts-expect-error
  void postCommentVerified({ view: node, body: "body", what: "the comment" });
  // @ts-expect-error
  deps.startAgent(node, "engineer", "text");
}

// The writes that stop, close or merge.
function onlyAFreshViewStopsClosesOrMerges(node: NodeRef, seen: Fresh<NodeRef>, queue: QueuePorts): void {
  closeIssueFromView(seen);
  closePullFromView(seen);
  closeNotPlannedFromView(seen);
  reopenFromView(seen);
  deleteBranchFromView(seen, "branch");
  cancelRunFromView(seen, 1);
  mergeIntoBranchFromView(seen, "branch", "main");
  commentOnVerifiedFromView(seen, "body");
  queue.record(seen, { kind: "left" }, "note");
  queue.handToPerson(seen, "why");
  queue.mergeBase(seen, "branch", "main");
  queue.validate(seen, "head", "branch");
  returnToAuthor(queue, seen, { number: 1, body: "" }, "why");
  // @ts-expect-error
  closeIssueFromView(node);
  // @ts-expect-error
  closePullFromView(node);
  // @ts-expect-error
  closeNotPlannedFromView(node);
  // @ts-expect-error
  reopenFromView(node);
  // @ts-expect-error
  deleteBranchFromView(node, "branch");
  // @ts-expect-error
  cancelRunFromView(node, 1);
  // @ts-expect-error
  mergeIntoBranchFromView(node, "branch", "main");
  // @ts-expect-error
  commentOnVerifiedFromView(node, "body");
  // @ts-expect-error
  queue.record(node, { kind: "left" }, "note");
  // @ts-expect-error
  queue.handToPerson(node, "why");
  // @ts-expect-error
  queue.mergeBase(node, "branch", "main");
  // @ts-expect-error
  queue.validate(node, "head", "branch");
  // @ts-expect-error
  returnToAuthor(queue, node, { number: 1, body: "" }, "why");
}

test("a write decided from a node takes only a freshly read view", () => {
  expect(onlyAFreshViewIsWritten).toBeInstanceOf(Function);
});
