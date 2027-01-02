import { expect, test } from "bun:test";
import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";
import { closeNotPlannedWithCommentFromView, editIssueBodyFromView, editPullBodyFromView } from "../../../adapters/github/node-writes.ts";
import type { LaunchGateRecordFields } from "../../../domain/work/launch-gate.ts";
import type { HoldDeps } from "./hold-launch.ts";

// Checked by `bun run typecheck`, never run: each directive fails the typecheck if the line
// under it starts to compile. The writers the tools share with the machinery are pinned in
// `machinery/lib/fresh-writes.test.ts`.
function onlyAFreshViewIsWritten(node: NodeRef, seen: Fresh<NodeRef>, hold: HoldDeps, record: LaunchGateRecordFields): void {
  closeNotPlannedWithCommentFromView(seen, "why");
  editIssueBodyFromView(seen, "body");
  editPullBodyFromView(seen, "body");
  hold.writeRecord(seen, record);
  // @ts-expect-error a node named from an earlier read
  closeNotPlannedWithCommentFromView(node, "why");
  // @ts-expect-error
  editIssueBodyFromView(node, "body");
  // @ts-expect-error
  editPullBodyFromView(node, "body");
  // @ts-expect-error
  hold.writeRecord(node, record);
}

test("a tool's write decided from a node takes only a freshly read view", () => {
  expect(onlyAFreshViewIsWritten).toBeInstanceOf(Function);
});
