import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, removeTemp, scriptPath } from "./testing/harness.ts";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "atomaton-install-fonts-"));
  mkdirSync(join(dir, "bin"));
  mkdirSync(join(dir, "from"));
  writeFileSync(join(dir, "session.json"), JSON.stringify({ messages: [] }));
  // Runs what it is given, with the system font directory moved under `dir`, so a test
  // reads what actually landed there whatever command put it.
  stub(
    "sudo",
    [
      `[ "$1" = -n ] && shift`,
      `n=$#`,
      `while [ "$n" -gt 0 ]; do`,
      `  a=$1; shift; n=$((n - 1))`,
      `  case "$a" in /usr/local/share/fonts*) a="${join(dir, "root")}$a" ;; esac`,
      `  set -- "$@" "$a"`,
      `done`,
      `exec "$@"`,
    ].join("\n"),
  );
  stub("fc-cache", "exit 0");
});
afterEach(() => removeTemp(dir));

function stub(name: string, body: string): void {
  const path = join(dir, "bin", name);
  writeFileSync(path, `#!/bin/sh\n${body}\n`);
  chmodSync(path, 0o755);
}

/** Runs the script; returns what was added to the session. */
function install(): string[] {
  return run(["run", scriptPath("install-fonts.ts"), "--from", join(dir, "from"), "--session", join(dir, "session.json")]);
}

/**
 * The same with a list of one small file that passes verification: no file a test can
 * write has the sha256 of a shipped font.
 */
function installVerified(): string[] {
  writeFileSync(join(dir, "from", "a.ttf"), "A");
  const fonts = [{ name: "a.ttf", url: "", sha256: createHash("sha256").update("A").digest("hex") }];
  const source = join(import.meta.dir, "install-fonts.ts");
  const args = [fonts, join(dir, "from"), join(dir, "session.json")].map((arg) => JSON.stringify(arg)).join(", ");
  return run(["-e", `(await import(${JSON.stringify(source)})).installFonts(${args});`]);
}

function run(argv: string[]): string[] {
  const result = spawnSync("bun", argv, {
    encoding: "utf8",
    env: { ...hermeticEnv(), PATH: `${join(dir, "bin")}:${process.env.PATH}` },
  });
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
    const installed = join(dir, "root");
    const files = existsSync(installed) ? readdirSync(installed, { recursive: true }).map(String) : [];
    expect(files.filter((file) => file.includes("NotoSansCJK"))).toEqual([]);
  });

  test("a run that can draw every script is told nothing", () => {
    stub("fc-list", "echo font");
    expect(install()).toEqual([]);
  });

  test("a verified file lands in the system font directory", () => {
    stub("fc-list", "echo font");
    expect(installVerified()).toEqual([]);
    expect(readFileSync(join(dir, "root/usr/local/share/fonts/atomaton/a.ttf"), "utf8")).toBe("A");
  });

  test("a failing install does not stop the run from being told", () => {
    stub("sudo", `echo "$@" >> "${join(dir, "sudo.log")}"; exit 1`);
    stub("fc-list", "exit 0");
    expect(installVerified()).toHaveLength(1);
    expect(readFileSync(join(dir, "sudo.log"), "utf8")).toContain("a.ttf");
  });

  test("the notice says it holds for this run only", () => {
    stub("fc-list", "exit 0");
    expect(install().join()).toContain("only the run that begins with it");
    expect(install().join()).toContain("a later run that still lacks a font is told again");
  });

  test("a runner without fc-list is told nothing can be confirmed", () => {
    stub("fc-list", "exit 127");
    expect(install().join()).toContain("Japanese");
  });
});
