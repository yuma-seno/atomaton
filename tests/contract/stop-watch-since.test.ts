/**
 * A stop typed while the job is still preparing belongs to this run. The claim is
 * taken minutes before the watcher starts, so a cutoff stamped by the watcher's own
 * step dropped it.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { STOP_TAG } from "../../src/adapters/github/tags.ts";
import { stopRequested } from "../../src/entrypoints/machinery/watch-for-stop.ts";
import { deadlineStep } from "../../src/workflows/runner/prepare.ts";
import { startStopWatcherStep } from "../../src/workflows/runner/run-agent.ts";

describe("the stop watcher's cutoff", () => {
  test("is the job's start, so a stop posted before the watcher began is found", async () => {
    const output = join(mkdtempSync(join(tmpdir(), "stop-since-")), "out");
    writeFileSync(output, "");
    const ran = spawnSync("bash", ["-c", deadlineStep.step.run!], { env: { ...process.env, GITHUB_OUTPUT: output } });
    expect(ran.status).toBe(0);
    const started = new Date(/^started=(.+)$/m.exec(readFileSync(output, "utf8"))![1]!);

    // Comment timestamps have whole seconds, and so does the cutoff.
    await Bun.sleep(1_100);
    const posted = new Date().toISOString();

    expect(startStopWatcherStep.step.run).toContain('SINCE="${{ steps.deadline.outputs.started }}"');
    expect(stopRequested([{ body: STOP_TAG.write("requested"), created_at: posted }], started)).toBe(true);
  });
});
