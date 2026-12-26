import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DISPATCH_TAG, DISPATCHES_TAG, PENDING_TAG } from "../../adapters/github/tags.ts";
import { commentWrites, runWithFakeGh, scriptPath, unlinkedIssue } from "./testing/harness.ts";
import { bot, claim, done, handoff, nodeRules, person } from "./testing/node-fixture.ts";

const MARKER_ID = 555;
const probe = bot(MARKER_ID, "Atomaton: probe.");

/** The runner dispatches and posted markers from one run of `deliver-pending.ts` on #9. */
function deliver(comments: object[], options: { liveRun?: boolean; hasMarker?: boolean } = {}) {
  const listing = options.hasMarker === true ? comments : [probe, ...comments];
  const r = runWithFakeGh(scriptPath("deliver-pending.ts"), ["--number", "9", "--type", "issue"], {
    env: { GITHUB_REPOSITORY: "owner/repo" },
    rules: [
      { match: ["api", "issues/9/comments", "POST"], stdout: String(MARKER_ID) },
      ...nodeRules(9, listing, options),
      { match: ["workflow", "run"] },
    ],
  });
  expect(r.status).toBe(0);
  return {
    started: r.ghCalls.filter((call) => call[0] === "workflow").map((call) => call.join(" ")),
    markers: commentWrites(r.ghCalls).map((write) => write.body),
  };
}

describe("deliver-pending.ts", () => {
  test("starts the addressed agent for a command written during a run that has ended", () => {
    const { started, markers } = deliver([person(100, "/engineer"), claim(101, 100), person(102, "/reviewer"), done(103, 100)]);
    expect(started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(started[0]).toContain(`ask=${MARKER_ID}`);
    expect(markers).toEqual([expect.stringContaining(DISPATCHES_TAG.write({ kind: "comment", id: 102 }))]);
    expect(markers[0]).toContain(DISPATCH_TAG.write("reviewer"));
  });

  test("hands several writes over in one dispatch, asked by the latest", () => {
    const { started, markers } = deliver([
      person(100, "/engineer"),
      claim(101, 100),
      person(102, "/engineer"),
      person(103, "/reviewer"),
      done(104, 100),
    ]);
    expect(started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(started[0]).toContain(`ask=${MARKER_ID}`);
    expect(markers).toEqual([expect.stringContaining(DISPATCHES_TAG.write({ kind: "comment", id: 103 }))]);
  });

  test("delivers when the run died without reporting", () => {
    const { started, markers } = deliver([person(100, "/engineer"), claim(101, 100), person(102, "/reviewer")]);
    expect(started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(started[0]).toContain(`ask=${MARKER_ID}`);
    expect(markers).toEqual([expect.stringContaining(DISPATCHES_TAG.write({ kind: "comment", id: 102 }))]);
  });

  // Finding 1 (#2359): after an agent handoff, a command written before the successor claims
  // must still be delivered if the successor exits without claiming.
  test("delivers a command written after an agent handoff whose successor died before claiming", () => {
    const { started, markers } = deliver([
      person(100, "/atomaton"),
      claim(101, 100),
      handoff(102, 100, "engineer"),
      person(103, "/atomaton"),
    ]);
    expect(started).toEqual([expect.stringContaining("agent=atomaton")]);
    expect(started[0]).toContain(`ask=${MARKER_ID}`);
    expect(markers).toEqual([expect.stringContaining(DISPATCHES_TAG.write({ kind: "comment", id: 103 }))]);
  });

  // Finding 2 (#2359): the marker posted by the first delivery is what stops the second,
  // even before the dispatched run appears in `run list`.
  test("starts nothing once the first delivery posted its marker", () => {
    const ended = [person(100, "/engineer"), claim(101, 100), person(102, "/reviewer"), done(103, 100)];
    const first = deliver(ended);
    expect(first.started).toHaveLength(1);
    expect(first.markers).toHaveLength(1);
    const second = deliver([...ended, bot(MARKER_ID, first.markers[0]!)], { hasMarker: true });
    expect({ started: second.started.length, markers: second.markers.length }).toEqual({ started: 0, markers: 0 });
  });

  // Finding 3 (#2359): a command kept by guard during a body-started first run carries
  // `atomaton:pending`, so it is delivered once even if that run dies before writing `took`.
  test("delivers a command marked pending during a body-started run that died before claiming", () => {
    const thread = [person(100, "/reviewer"), bot(101, `${PENDING_TAG.write(100)}\nkept`)];
    const first = deliver(thread);
    expect(first.started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(first.started[0]).toContain(`ask=${MARKER_ID}`);
    expect(first.markers).toEqual([expect.stringContaining(DISPATCHES_TAG.write({ kind: "comment", id: 100 }))]);
    const second = deliver([...thread, bot(MARKER_ID, first.markers[0]!)], { hasMarker: true });
    expect({ started: second.started.length, markers: second.markers.length }).toEqual({ started: 0, markers: 0 });
  });

  test("starts nothing while the run is alive", () => {
    const thread = [person(100, "/engineer"), claim(101, 100), person(102, "/reviewer")];
    expect({ dead: deliver(thread).started.length, alive: deliver(thread, { liveRun: true }).started.length }).toEqual({
      dead: 1,
      alive: 0,
    });
  });
});

// Delivery is only the start of a run: what the person wrote has to be in what that run reads.
describe("fetch-events.ts after a delivery", () => {
  const written = "/reviewer\nX の扱いを確認してください";
  const remark = "Y も見てください";
  const refused = "/engineer\n/reviewer";
  const thread = [
    person(100, "/engineer"),
    claim(101, 100),
    person(102, written),
    person(103, remark),
    // The guard is deleting this one (#217), and the delete may not have landed yet.
    person(104, refused),
    done(105, 100),
    bot(MARKER_ID, `${DISPATCH_TAG.write("reviewer")}\n${DISPATCHES_TAG.write({ kind: "comment", id: 102 })}`),
  ];

  test.each(["issue", "pr"])("the %s session holds what was kept, and not what the guard refuses", (type) => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-test-"));
    try {
      const out = join(dir, "events.json");
      const pull = {
        number: 9,
        title: "t",
        body: "",
        labels: [],
        user: { login: "octocat", type: "User" },
        head: { sha: "0123456789" },
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      };
      const r = runWithFakeGh(scriptPath("fetch-events.ts"), ["--type", type, "--number", "9", "--out", out], {
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          { match: ["pulls/9", "application/vnd.github.v3.diff"], stdout: "" },
          { match: ["pulls/9/reviews"], stdout: "[]" },
          { match: ["pulls/9/comments"], stdout: "[]" },
          { match: ["issues/9/comments"], stdout: JSON.stringify(thread) },
          { match: ["api", "pulls/9"], stdout: JSON.stringify(pull) },
          { match: ["api", "issues/9"], stdout: JSON.stringify(pull) },
          ...unlinkedIssue(9),
        ],
      });
      expect(r.status).toBe(0);
      const contents = (JSON.parse(readFileSync(out, "utf8")) as { content: string }[]).map((event) => event.content);
      expect(contents).toContain(written);
      expect(contents).toContain(remark);
      expect(contents).not.toContain(refused);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
