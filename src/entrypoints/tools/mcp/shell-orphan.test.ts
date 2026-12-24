/**
 * shell-orphan.test.ts — a running command does not outlive the atoma that asked for it.
 *
 * On a runner the server and its commands belong to another user than the ones the
 * launch signals as, so no stop reaches them. A test cannot switch users; it gives the
 * server a process group of its own instead, which puts it out of the group signal's
 * reach the same way. What is left to tell it is its stdin closing.
 */
import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runBounded, stopProcess, TIMED_OUT } from "../../machinery/lib/atoma-launch.ts";

async function until(condition: () => boolean, what: string): Promise<void> {
  const deadline = Date.now() + 10_000;
  while (!condition()) {
    if (Date.now() > deadline) throw new Error(`gave up waiting for ${what}`);
    await Bun.sleep(20);
  }
}

function running(pid: number): boolean {
  try {
    // A zombie has ended and only waits to be reaped.
    return !/\) Z /.test(readFileSync(`/proc/${pid}/stat`, "utf8"));
  } catch {
    return false;
  }
}

/**
 * A stand-in for atoma: it starts the shell server, asks it for a command that runs
 * for a minute, and waits. The command records its own pid and that of a child which
 * left its process group.
 */
function standIn(): { script: string; pids: () => number[] } {
  const dir = mkdtempSync(join(tmpdir(), "shell-orphan-"));
  const pidFile = join(dir, "pids");
  const script = join(dir, "stand-in.ts");
  const command = `setsid sleep 60 & echo "$$ $!" > '${pidFile}.tmp' && mv '${pidFile}.tmp' '${pidFile}'; sleep 60`;
  const requests = [
    { id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "stand-in", version: "1" } } },
    { id: 2, method: "tools/call", params: { name: "bash", arguments: { command } } },
  ].map((request) => `${JSON.stringify({ jsonrpc: "2.0", ...request })}\n`);
  writeFileSync(
    script,
    [
      `import { spawn } from "node:child_process";`,
      `const server = spawn(process.execPath, [${JSON.stringify(join(import.meta.dir, "shell.ts"))}],`,
      `  { detached: true, stdio: ["pipe", "ignore", "ignore"] });`,
      `server.stdin.write(${JSON.stringify(requests.join(""))});`,
      `setInterval(() => {}, 1000);`,
    ].join("\n"),
  );
  return { script, pids: () => readFileSync(pidFile, "utf8").trim().split(" ").map(Number) };
}

async function expectGone(pids: number[]): Promise<void> {
  try {
    await until(() => !pids.some(running), `processes ${pids.join(", ")} to end`);
  } finally {
    for (const pid of pids.filter(running)) process.kill(pid, "SIGKILL");
  }
}

describe.skipIf(!existsSync("/proc/self/stat"))("a command still running when atoma is stopped", () => {
  test("ends when a stop kills atoma", async () => {
    const { script, pids } = standIn();
    const atoma = spawn(process.execPath, [script], { detached: true, stdio: "ignore" });
    let started: number[] = [];
    await until(() => {
      try {
        started = pids();
        return true;
      } catch {
        return false;
      }
    }, "the command to start");
    expect(started.filter(running)).toHaveLength(2);

    stopProcess(atoma, "SIGTERM");

    await expectGone(started);
  }, 30_000);

  test("ends when the launch ceiling stops atoma", async () => {
    const { script, pids } = standIn();
    const logsFile = `${script}.log`;

    const status = await runBounded([process.execPath, script], {
      ceilingSecs: 8,
      killGraceSecs: 1,
      logsFile,
      appendLogs: false,
      mirror: () => {},
      stop: stopProcess,
    });

    expect(status).toBe(TIMED_OUT);
    await expectGone(pids());
  }, 30_000);
});
