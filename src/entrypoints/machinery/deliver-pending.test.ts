import { describe, expect, test } from "bun:test";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { claim, delivered, done, nodeRules, person } from "./testing/node-fixture.ts";

/** The runner dispatches the script made on #9. */
function deliver(comments: object[], options: { liveRun?: boolean } = {}): string[] {
  const r = runWithFakeGh(scriptPath("deliver-pending.ts"), ["--number", "9", "--type", "issue"], {
    env: { GITHUB_REPOSITORY: "owner/repo" },
    rules: [...nodeRules(9, comments, options), { match: ["workflow", "run"] }],
  });
  expect(r.status).toBe(0);
  return r.ghCalls.filter((call) => call[0] === "workflow").map((call) => call.join(" "));
}

describe("deliver-pending.ts", () => {
  test("starts the addressed agent for a command written during a run that has ended", () => {
    const started = deliver([person(100, "/engineer"), claim(101, 100), person(102, "/reviewer"), done(103, 100)]);
    expect(started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(started[0]).toContain("ask=102");
  });

  test("hands several writes over in one dispatch, asked by the latest", () => {
    const started = deliver([
      person(100, "/engineer"),
      claim(101, 100),
      person(102, "/engineer"),
      person(103, "/reviewer"),
      done(104, 100),
    ]);
    expect(started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(started[0]).toContain("ask=103");
  });

  test("delivers when the run died without reporting", () => {
    const started = deliver([person(100, "/engineer"), claim(101, 100), person(102, "/reviewer")]);
    expect(started).toEqual([expect.stringContaining("agent=reviewer")]);
    expect(started[0]).toContain("ask=102");
  });

  // Three callers reach this script (the run's last step, Run Watch, the patrol).
  test("starts nothing once the write has been handed over", () => {
    const ended = [person(100, "/engineer"), claim(101, 100), person(102, "/reviewer"), done(103, 100)];
    expect({ waiting: deliver(ended).length, handedOver: deliver([...ended, delivered(104, "reviewer", 102)]).length }).toEqual({
      waiting: 1,
      handedOver: 0,
    });
  });

  test("starts nothing while the run is alive", () => {
    const thread = [person(100, "/engineer"), claim(101, 100), person(102, "/reviewer")];
    expect({ dead: deliver(thread).length, alive: deliver(thread, { liveRun: true }).length }).toEqual({ dead: 1, alive: 0 });
  });
});
