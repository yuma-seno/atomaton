/**
 * release-pr.test.ts — the refusals of the release workflow's phases: no key, a release
 * pull request already open, a change outside `release.bump.paths`, and no change.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { hermeticEnv, makeConfigDir, removeTemp, runWithFakeGh, scriptPath } from "./testing/harness.ts";

const BUMP = (command: string) => ({ release: { bump: { command, paths: ["version.txt"] } } });

function phase(config: Record<string, unknown>, name: string, rules: Parameters<typeof runWithFakeGh>[2] = {}) {
  const dir = makeConfigDir(config);
  try {
    writeFileSync(join(dir, "version.txt"), "1\n");
    for (const args of [["init", "-q"], ["add", "-A"], ["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "seed"]]) {
      spawnSync("git", args, { cwd: dir, env: hermeticEnv() });
    }
    return runWithFakeGh(scriptPath("release-pr.ts"), ["--phase", name, "--repo", "o/r", "--bump", "patch"], {
      cwd: dir,
      ...rules,
    });
  } finally {
    removeTemp(dir);
  }
}

const openPrs = (body: string) => ({
  rules: [{ match: ["pr", "list"], stdout: JSON.stringify([{ number: 7, body }]) }],
});

describe("release-pr guard", () => {
  test("an unset key is refused, naming the key", () => {
    const r = phase({}, "guard");
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("release.bump");
  });

  test("an open marked release pull request refuses another", () => {
    const r = phase(BUMP("true"), "guard", openPrs("<!-- atomaton:auto-merge=release -->"));
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("#7");
  });

  test("an open pull request without the marker does not", () => {
    expect(phase(BUMP("true"), "guard", openPrs("just a change")).status).toBe(0);
  });
});

describe("release-pr bump", () => {
  test("a change inside paths passes", () => {
    const r = phase(BUMP("echo 2 > version.txt #"), "bump");
    expect(r.stderr).toContain("release bump changed: version.txt");
    expect(r.status).toBe(0);
  });

  test("a change outside paths fails, naming the file", () => {
    const r = phase(BUMP("echo 2 > version.txt; echo x > other.txt #"), "bump");
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("other.txt");
  });

  test("no change fails", () => {
    const r = phase(BUMP("true #"), "bump");
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("changed nothing");
  });
});
