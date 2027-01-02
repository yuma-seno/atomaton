/**
 * freeze-tree.test.ts — `!freeze` writes its mark first, then tells what is running under
 * the node to stop, leaving a record `!unfreeze` can start it again from.
 */
import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import { FREEZE_STOP_TAG, FREEZE_TAG, STOP_TAG } from "../../adapters/github/tags.ts";
import { commentWrites, makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { bot, treeRules, type FakeTree } from "./testing/work-tree-rules.ts";

const running = [
  bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"),
  bot(556, "<!-- atomaton:took=555 run=1 -->"),
];
const finished = [...running, bot(557, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=done answers=555 run=1 -->")];

function freeze(tree: FakeTree) {
  const dir = makeConfigDir({});
  try {
    const r = runWithFakeGh(scriptPath("freeze-tree.ts"), ["--number", "900", "--comment-id", "7000"], {
      cwd: dir,
      env: { GITHUB_REPOSITORY: "o/r", GITHUB_RUN_ID: "42" },
      rules: treeRules(tree),
    });
    return { ...r, written: commentWrites(r.ghCalls) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("freeze-tree.ts", () => {
  test("marks the node, then tells only the runs under it to stop", () => {
    const r = freeze({ threads: { 900: finished, 901: running, 902: finished }, children: { 900: [901, 902] } });

    expect(r.written.map((write) => [Number(write.number), FREEZE_TAG.hasProse(write.body), FREEZE_STOP_TAG.readProse(write.body)])).toEqual([
      [900, true, undefined],
      [901, false, { freeze: 555, agent: "engineer" }],
    ]);
    // A stop mark would end the freeze it came from.
    expect(r.written.some((write) => STOP_TAG.hasProse(write.body))).toBe(false);
  });
});
