import { expect, test } from "bun:test";
import type { Fresh, NodeWear } from "../../../adapters/github/node-snapshot.ts";
import type { TargetState } from "../../../domain/work/closed-target.ts";
import type { Standing } from "../../../domain/work/node-standing.ts";
import { applyTurnLabels } from "./turn-labels.ts";

// Checked by `bun run typecheck`, never run: each directive fails the typecheck if the line
// under it starts to compile.
function onlyAFreshNodeIsWritten(state: TargetState, wear: NodeWear, turn: Fresh<Standing>, fresh: Fresh<NodeWear>): void {
  applyTurnLabels("running", fresh);
  // @ts-expect-error a node put together from an earlier read
  applyTurnLabels("running", wear);
  // @ts-expect-error a state read earlier
  applyTurnLabels("running", state);
  // @ts-expect-error a fresh view of something else
  applyTurnLabels("running", turn);
}

test("a label write takes only a freshly read node", () => {
  expect(onlyAFreshNodeIsWritten).toBeInstanceOf(Function);
});
