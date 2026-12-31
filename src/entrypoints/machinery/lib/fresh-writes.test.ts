import { expect, test } from "bun:test";
import { commentFromView, commentFromViewWithId, deleteCommentFromView, updateCommentFromView } from "../../../adapters/github/comments.ts";
import { postTurnCommentFromView } from "../../../adapters/github/ending-comment.ts";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import type { NodeThread } from "../../../adapters/github/node-snapshot.ts";
import type { GateDeps } from "../launch-gate.ts";

// Checked by `bun run typecheck`, never run: each directive fails the typecheck if the line
// under it starts to compile.
function onlyAFreshViewIsWritten(node: NodeRef, seen: Fresh<NodeRef>, thread: Omit<NodeThread, "comments">, deps: GateDeps): void {
  commentFromView(seen, "body");
  commentFromViewWithId(seen, "body");
  updateCommentFromView(seen, 1, "body");
  deleteCommentFromView(seen, 1);
  postTurnCommentFromView(seen, { body: "body" });
  deps.post(seen, "body");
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
  deps.startAgent(node, "engineer", "text");
}

test("a write decided from a node takes only a freshly read view", () => {
  expect(onlyAFreshViewIsWritten).toBeInstanceOf(Function);
});
