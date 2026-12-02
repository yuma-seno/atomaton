/**
 * harden.test.ts — the two failures of the startup hardening, and the direction
 * each one falls.
 *
 * They used to fall the same way, and the PATH one was the odd case: "every entry
 * looked writable" is a broken measurement that used to leave PATH exactly as it
 * found it and keep serving, which meant a world-writable directory stayed on the
 * PATH of a process holding a credential. It refuses now, and these are the three
 * states that has to be told apart — narrowed and serving, could not become
 * unreadable and serving, and nothing safe to narrow to and refusing.
 *
 * `bun:ffi` is replaced for this file so the unreadable branch's failure is a real
 * one: the catch is the code under test, and on Linux it would otherwise succeed and
 * never be exercised.
 */
import { afterEach, beforeEach, describe, expect, mock, test } from "bun:test";
import { chmodSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hardeningRefusal, hardeningState, resetHardening } from "../../../adapters/mcp/hardening.ts";
import { heldReports, resetReportChannel } from "../../../adapters/mcp/mcp-report.ts";

mock.module("bun:ffi", () => ({
  FFIType: { i32: 5, u64: 6 },
  dlopen: () => {
    throw new Error("Could not open library libc.so.6");
  },
}));

const { hardenCredentialHolder } = await import("./harden.ts");

const ORIGINAL_PATH = process.env.PATH;
const created: string[] = [];

/** A directory this process can stat, with the mode handed here. */
function directory(mode: number): string {
  const path = mkdtempSync(join(tmpdir(), "atomaton-harden-test-"));
  created.push(path);
  chmodSync(path, mode);
  return path;
}

/** The `log` a server passes in, recorded rather than printed. */
function recorder(): { lines: string[]; log: (message: string) => void } {
  const lines: string[] = [];
  return { lines, log: (message) => lines.push(message) };
}

beforeEach(() => {
  resetHardening();
  resetReportChannel();
});

afterEach(() => {
  resetHardening();
  resetReportChannel();
  process.env.PATH = ORIGINAL_PATH;
  for (const path of created.splice(0)) rmSync(path, { recursive: true, force: true });
});

describe("what a failure of the startup hardening does", () => {
  /**
   * The branch this decision was made for. It is reported, because nothing else will
   * ever say the environment did not give the process the property it was supposed to
   * have -- and the server still serves, because what that leaves open is this uid's
   * own peers.
   */
  test("a process that cannot become unreadable is reported and still serves", () => {
    process.env.PATH = directory(0o700);
    const { lines, log } = recorder();

    hardenCredentialHolder(log);

    const reported = heldReports().map((one) => one.message);
    expect(reported.length, "the failure is reported, not swallowed").toBe(1);
    expect(reported[0]).toContain("could not become unreadable");
    expect(reported[0]).toContain("libc.so.6");
    expect(hardeningRefusal(), "and the server is not refused over it").toBeUndefined();
    expect(lines, "a report is not also a log line").toEqual([]);
  });

  /**
   * The one that changed. Nothing on PATH could be trusted, so nothing could be
   * narrowed to, and the process would resolve `gh`/`git` out of a directory a peer
   * writes while holding a credential. It says so once on stderr, reports it, and
   * every call from here is refused.
   */
  test("nothing safe to narrow to refuses the server instead of serving", () => {
    const worldWritable = directory(0o777);
    process.env.PATH = worldWritable;
    const { lines, log } = recorder();

    hardenCredentialHolder(log);

    expect(hardeningState().kind).toBe("refused");
    expect(lines, "one line, and it is the reason").toHaveLength(1);
    expect(lines[0]).toContain("every PATH entry looked world-writable");
    expect(heldReports().map((one) => one.message), "and reported as well as logged").toContain(lines[0]!);
    const refusal = hardeningRefusal();
    expect(refusal).toContain("every PATH entry looked world-writable");
    expect(refusal, "and the agent is told no call will be answered").toContain("No tool call is answered");
    expect(process.env.PATH, "PATH is not emptied: this is a refusal, not a stat").toBe(worldWritable);
  });

  test("a PATH with something safe left is narrowed and serves", () => {
    const worldWritable = directory(0o777);
    const safe = directory(0o700);
    process.env.PATH = `${worldWritable}:${safe}`;
    const { lines, log } = recorder();

    hardenCredentialHolder(log);

    expect(process.env.PATH).toBe(safe);
    expect(hardeningState().kind).toBe("ran");
    expect(hardeningRefusal()).toBeUndefined();
    expect(lines.join("\n")).toContain("removed WRITABLE directories from PATH");
  });
});
