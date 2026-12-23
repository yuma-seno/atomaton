import { expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LAUNCH_GATE_DONE_TAG, LAUNCH_GATE_TAG } from "../../adapters/github/tags.ts";
import { launchIsWaiting } from "./launch-gate-waiting.ts";
import { hermeticEnv } from "./testing/harness.ts";

const bot = (id: number, body: string) => ({ id, body, created_at: "2026-01-01T00:00:00Z", user: { type: "Bot" } });
const record = { id: "r1", sha: "abc1234", by: "atomaton", reds: 0, tasks: [{ issue: 11, agent: "engineer" }] };

test("a launch is waiting only while the newest record is unsettled", () => {
  expect(launchIsWaiting([])).toBe(false);
  const held = bot(1, LAUNCH_GATE_TAG.write(record));
  expect(launchIsWaiting([held])).toBe(true);
  expect(launchIsWaiting([held, bot(2, LAUNCH_GATE_DONE_TAG.write({ id: "r1", outcome: "launched", reds: 0 }))])).toBe(false);
});

test("a record a person wrote does not make a launch wait", () => {
  expect(launchIsWaiting([{ id: 1, body: LAUNCH_GATE_TAG.write(record), created_at: "2026-01-01T00:00:00Z", user: { type: "User" } }])).toBe(false);
});

test("an unreadable thread warns on the run instead of passing as no launch", () => {
  const dir = mkdtempSync(join(tmpdir(), "launch-waiting-"));
  try {
    const fake = join(dir, "gh.ts");
    writeFileSync(fake, 'console.error("gh: Resource not accessible by integration (HTTP 403)");\nprocess.exit(1);\n');
    const result = Bun.spawnSync(
      [process.execPath, join(import.meta.dir, "launch-gate-waiting.ts"), "--repo", "o/r", "--parent", "10"],
      { env: { ...hermeticEnv(), ATOMATON_FAKE_GH: fake } },
    );
    expect(result.exitCode).toBe(1);
    expect(result.stderr.toString()).toMatch(/^::warning::launch-gate was not opened.*#10.*HTTP 403/m);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
