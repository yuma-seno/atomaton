import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, removeTemp, scriptPath } from "./testing/harness.ts";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "atomaton-install-fonts-"));
  mkdirSync(join(dir, "bin"));
  mkdirSync(join(dir, "from"));
  writeFileSync(join(dir, "session.json"), JSON.stringify({ messages: [] }));
  stub("sudo", `echo "$@" >> "${join(dir, "sudo.log")}"`);
});
afterEach(() => removeTemp(dir));

function stub(name: string, body: string): void {
  const path = join(dir, "bin", name);
  writeFileSync(path, `#!/bin/sh\n${body}\n`);
  chmodSync(path, 0o755);
}

/** Runs the script; returns what was added to the session. */
function install(): string[] {
  const result = spawnSync(
    "bun",
    ["run", scriptPath("install-fonts.ts"), "--from", join(dir, "from"), "--session", join(dir, "session.json")],
    { encoding: "utf8", env: { ...hermeticEnv(), PATH: `${join(dir, "bin")}:${process.env.PATH}` } },
  );
  expect(result.status, result.stderr).toBe(0);
  const session = JSON.parse(readFileSync(join(dir, "session.json"), "utf8")) as { messages: { content: string }[] };
  return session.messages.map((message) => message.content);
}

describe("install-fonts.ts", () => {
  test("a run that cannot draw a script is told which, and not to deliver such images", () => {
    stub("fc-list", `case "$1" in :lang=ja|:lang=th) ;; *) echo font ;; esac`);
    const messages = install();
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain("Japanese");
    expect(messages[0]).toContain("Thai");
    expect(messages[0]).not.toContain("Korean");
    expect(messages[0]).toContain("Do not deliver an image");
  });

  test("an unverified file is not installed, and the run is still told", () => {
    writeFileSync(join(dir, "from", "NotoSansCJK-Regular.ttc"), "half a download");
    stub("fc-list", "exit 0");
    expect(install()).toHaveLength(1);
    const log = join(dir, "sudo.log");
    expect(existsSync(log) ? readFileSync(log, "utf8") : "").not.toContain("NotoSansCJK");
  });

  test("a runner without fc-list is told nothing can be confirmed", () => {
    stub("fc-list", "exit 127");
    expect(install().join()).toContain("Japanese");
  });
});
