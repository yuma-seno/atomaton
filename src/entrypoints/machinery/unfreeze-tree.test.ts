/**
 * unfreeze-tree.test.ts — `!unfreeze` records the commands typed during the freeze as not
 * accepted, writes its mark, and only then starts again what the freeze stopped.
 */
import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import { ENDED_TAG, UNFREEZE_TAG } from "../../adapters/github/tags.ts";
import { commentWrites, makeConfigDir, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
import { bot, person, treeRules, type FakeTree } from "./testing/work-tree-rules.ts";

const freezeMark = bot(7000, "<!-- atomaton:freeze=requested -->", "2026-01-02T00:00:00Z");
const running = [
  bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"),
  bot(556, "<!-- atomaton:took=555 run=1 -->"),
];
const stoppedByFreeze = [
  ...running,
  bot(7001, "<!-- atomaton:freeze-stop=7000 agent=engineer -->", "2026-01-02T00:00:01Z"),
  bot(7002, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=stopped answers=555 run=1 -->", "2026-01-02T00:00:02Z"),
];
const waiting = [
  ...running,
  bot(557, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=waiting answers=555 run=1 to=subtree -->"),
];

function unfreeze(tree: FakeTree, extra: FakeGhRule[] = []) {
  const dir = makeConfigDir({});
  try {
    const r = runWithFakeGh(scriptPath("unfreeze-tree.ts"), ["--number", "900", "--comment-id", "8000"], {
      cwd: dir,
      env: { GITHUB_REPOSITORY: "o/r", GITHUB_RUN_ID: "42" },
      rules: [...extra, ...treeRules(tree)],
    });
    const dispatched = r.ghCalls
      .filter((call) => call[0] === "workflow" && call[1] === "run")
      .map((call) => Number(call.find((arg) => arg.startsWith("number="))?.slice("number=".length)));
    return { ...r, written: commentWrites(r.ghCalls), dispatched };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("unfreeze-tree.ts", () => {
  test("starts only the leaf the freeze stopped", () => {
    const r = unfreeze({ threads: { 900: [...waiting, freezeMark], 901: stoppedByFreeze }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([901]);
    expect(r.written.some((write) => Number(write.number) === 900 && UNFREEZE_TAG.hasProse(write.body))).toBe(true);
  });

  test("records a person's command typed during the freeze before lifting it", () => {
    const command = person(7500, "/engineer", "2026-01-02T01:00:00Z");
    const r = unfreeze({ threads: { 900: [freezeMark, command] }, children: {} });

    const order = r.written.map((write) =>
      UNFREEZE_TAG.hasProse(write.body) ? "unfreeze" : ENDED_TAG.readProse(write.body)?.answers === 7500 ? "not accepted" : "other",
    );
    expect(order.slice(0, 2)).toEqual(["not accepted", "unfreeze"]);
    expect(r.dispatched).toEqual([]);
  });

  test("typed again after failing partway, starts what is left and nothing twice", () => {
    const lifted = [...waiting, freezeMark, bot(7600, "<!-- atomaton:unfreeze=requested -->", "2026-01-02T02:00:00Z")];
    const startedAgain = [...stoppedByFreeze, bot(7700, "<!-- atomaton:dispatch=engineer -->", "2026-01-02T03:00:00Z")];
    const r = unfreeze({ threads: { 900: lifted, 901: startedAgain, 902: stoppedByFreeze }, children: { 900: [901, 902] } });

    expect(r.dispatched).toEqual([902]);
  });

  test("a node stopped with `!stop` before the freeze stays stopped", () => {
    const stop = bot(600, "<!-- atomaton:stop=requested -->", "2026-01-01T12:00:00Z");
    const r = unfreeze({ threads: { 900: [stop, freezeMark], 901: stoppedByFreeze }, children: { 900: [901] } });

    // The mark is written; nothing under a stopped node starts.
    expect(r.written.some((write) => UNFREEZE_TAG.hasProse(write.body))).toBe(true);
    expect(r.dispatched).toEqual([]);
  });

  test("an inner freeze stays when the outer one is lifted", () => {
    const inner = bot(6000, "<!-- atomaton:freeze=requested -->", "2026-01-01T12:00:00Z");
    const stoppedByInner = [...running, bot(6001, "<!-- atomaton:freeze-stop=6000 agent=engineer -->")];
    const r = unfreeze({
      threads: { 900: [freezeMark], 901: [inner, ...stoppedByInner], 902: stoppedByFreeze },
      children: { 900: [901, 902] },
    });

    expect(r.dispatched).toEqual([902]);
  });

  test("a sub-issue a person closed during the freeze wakes its parent", () => {
    const launched = [bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"), bot(556, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=done answers=555 run=1 -->")];
    const tree = { threads: { 900: [...waiting, freezeMark], 901: launched }, children: { 900: [901] } };

    expect(unfreeze({ ...tree, closed: { 901: "2026-01-02T01:00:00Z" } }).dispatched).toEqual([900]);
    // Closed before the freeze: whatever it started has started already.
    expect(unfreeze({ ...tree, closed: { 901: "2026-01-01T01:00:00Z" } }).dispatched).toEqual([]);
  });

  test("a pull request a person merged during the freeze is judged by the agent that opened it", () => {
    const body = "<!-- atomaton:parent-issue=900 -->\n<!-- atomaton:origin-agent=engineer -->";
    const merged = { state: "closed", closed_at: "2026-01-02T01:00:00Z", body, labels: [], pull_request: { merged_at: "2026-01-02T01:00:00Z" } };
    const r = unfreeze({ threads: { 900: [...waiting, freezeMark] }, children: {} }, [
      { match: ["pr", "view", "905"], stdout: JSON.stringify({ body }) },
      { match: ["pr", "list"], stdout: JSON.stringify([{ number: 905, body, state: "MERGED", title: "#905" }]) },
      { match: ["api", "repos/o/r/issues/905/comments"], stdout: "[]" },
      { match: ["api", "repos/o/r/issues/905"], stdout: JSON.stringify(merged) },
    ]);

    expect(r.dispatched).toEqual([900]);
  });

  // The pr-closed jobs did not run under the freeze, so the branch is still there.
  test.each([
    ["before the merge is judged", []],
    ["even when the parent has been started since", [{ ...bot(559, "<!-- atomaton:dispatch=engineer -->"), created_at: "2026-01-03T00:00:00Z" }]],
  ])("the branch of a pull request a person merged during the freeze is deleted %s", (_name, since) => {
    const body = "<!-- atomaton:parent-issue=900 -->\n<!-- atomaton:origin-agent=engineer -->";
    const merged = { state: "closed", closed_at: "2026-01-02T01:00:00Z", body, labels: [], pull_request: { merged_at: "2026-01-02T01:00:00Z" } };
    const head = { ref: "atomaton/issue-900", sha: "merged-sha", repo: { full_name: "o/r" } };
    const r = unfreeze({ threads: { 900: [...waiting, freezeMark, ...since] }, children: {} }, [
      { match: ["pr", "view", "905"], stdout: JSON.stringify({ body }) },
      { match: ["pr", "list"], stdout: JSON.stringify([{ number: 905, body, state: "MERGED", title: "#905" }]) },
      { match: ["api", "repos/o/r/issues/905/comments"], stdout: "[]" },
      { match: ["api", "repos/o/r/issues/905"], stdout: JSON.stringify(merged) },
      { match: ["api", "repos/o/r/pulls/905"], stdout: JSON.stringify({ merged_at: merged.closed_at, head }) },
      { match: ["matching-refs"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-900", object: { sha: "merged-sha" } }]) },
      { match: ["pulls?state=open&base="], stdout: "[]" },
      { match: ["DELETE", "git/refs/heads/atomaton/issue-900"] },
    ]);

    const deleted = r.ghCalls.findIndex((call) => call.includes("DELETE") && call.join(" ").includes("git/refs/heads/atomaton/issue-900"));
    expect(deleted).toBeGreaterThanOrEqual(0);
    const started = r.ghCalls.findIndex((call) => call[0] === "workflow" && call[1] === "run");
    if (since.length === 0) expect(started).toBeGreaterThan(deleted);
  });

  test("a command typed during the freeze on a pull request waiting for CI does not hide the wait", () => {
    const body = "<!-- atomaton:parent-issue=900 -->";
    const held = bot(558, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=handoff answers=555 run=1 to=agent when=checks@abc1234 -->\n<!-- atomaton:next=reviewer -->");
    const command = person(7500, "/engineer", "2026-01-02T01:00:00Z");
    const r = unfreeze({ threads: { 900: [...waiting, freezeMark] }, children: {} }, [
      { match: ["pr", "view", "905"], stdout: JSON.stringify({ body, headRefName: "atomaton/issue-900", baseRefName: "main" }) },
      { match: ["pr", "list"], stdout: JSON.stringify([{ number: 905, body, state: "OPEN", title: "#905" }]) },
      { match: ["collaborators/someone/permission"], stdout: "write" },
      { match: ["api", "issues/905/comments", "POST"], stdout: "7800" },
      { match: ["api", "repos/o/r/issues/905/comments"], stdout: JSON.stringify([...running, held, command]), appendPosted: 905 },
      { match: ["api", "repos/o/r/issues/905"], stdout: JSON.stringify({ state: "open", body, labels: [] }) },
    ]);

    expect(r.ghCalls.filter((call) => call[0] === "workflow" && call.join(" ").includes("905")).map((call) => call.join(" "))).toEqual([
      expect.stringContaining("validate"),
    ]);
  });

  test("says on the frozen issue what it could not start, and to type it again", () => {
    // The stopped run has not ended: the fake `gh` cannot answer for it.
    const stillRunning = [...running, bot(7001, "<!-- atomaton:freeze-stop=7000 agent=engineer -->")];
    const r = unfreeze({ threads: { 900: [...waiting, freezeMark], 901: stillRunning }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([]);
    const report = r.written.find((write) => write.body.includes("again to finish"));
    expect([Number(report?.number), report?.body.includes("#901"), report?.body.includes("`!unfreeze` on #900")]).toEqual([900, true, true]);
  });
});
