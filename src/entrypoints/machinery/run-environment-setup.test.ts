import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { userInfo } from "node:os";
import { join } from "node:path";
import { hermeticEnv, makeConfigDir, scriptPath } from "./testing/harness.ts";

/**
 * Run the script against the fixture `config.yaml` in `dir`, in a child that has
 * inherited none of the variables that exist only inside an Atomaton run.
 *
 * `env: hermeticEnv()` is load bearing here and not decoration. `loadConfig()`
 * resolves the file through `machineryPath(CONFIG_FILE)`, and the runner sets
 * `ATOMATON_MACHINERY_ROOT`, so a child that inherits it reads the DEPLOYED config
 * instead of the fixture below: `bun install --frozen-lockfile` then runs in a temp
 * directory with no `package.json` and exits 1, and these three tests are red inside
 * an agent's run while CI -- where the variable is unset -- stays green. The agent
 * cannot tell that failure from one its own change caused, which is the whole
 * damage; see `hermeticEnv` for the run that lost itself to it.
 */
function run(dir: string, stage: "system" | "project", env: Record<string, string> = {}) {
  return spawnSync("bun", ["run", scriptPath("run-environment-setup.ts"), "--stage", stage], {
    encoding: "utf8",
    cwd: dir,
    env: { ...hermeticEnv(), ...env },
  });
}

const extrasEnv = (names: string[]) => ({ ATOMATON_EXTRAS: JSON.stringify(names) });

const WITH_EXTRAS = {
  environment: {
    system_commands: ["echo base"],
    setup_commands: ["echo project"],
    extras: { android: { commands: ["echo android-sdk"] }, ios: { commands: ["echo ios-sdk"] } },
  },
};

describe("run-environment-setup.ts", () => {
  test("runs configured setup commands in order", () => {
    const dir = makeConfigDir({ environment: { setup_commands: ["echo one", "echo two"] } });
    try {
      const r = run(dir, "project");
      expect(r.status).toBe(0);
      expect(r.stdout).toContain("one");
      expect(r.stdout).toContain("two");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("aborts with the failing command's exit code", () => {
    const dir = makeConfigDir({ environment: { setup_commands: ["exit 3"] } });
    try {
      const r = run(dir, "project");
      expect(r.status).toBe(3);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("no-ops quietly when no setup_commands are configured", () => {
    const dir = makeConfigDir({});
    try {
      for (const stage of ["system", "project"] as const) {
        const r = run(dir, stage);
        expect(r.status).toBe(0);
        expect(r.stdout).toContain("skipping");
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("runs no extra when none is declared", () => {
    const dir = makeConfigDir(WITH_EXTRAS);
    try {
      const r = run(dir, "system");
      expect(r.status).toBe(0);
      expect(r.stdout).toContain("base");
      expect(r.stdout).not.toContain("android-sdk");
      expect(r.stdout).not.toContain("ios-sdk");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("the system stage runs system_commands, then only the named extra", () => {
    const dir = makeConfigDir(WITH_EXTRAS);
    try {
      const r = run(dir, "system", extrasEnv(["android"]));
      expect(r.status).toBe(0);
      expect(r.stdout.indexOf("base")).toBeLessThan(r.stdout.indexOf("android-sdk"));
      expect(r.stdout).not.toContain("ios-sdk");
      expect(r.stdout).not.toContain("project");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("fails loudly on an extra nobody declared", () => {
    const dir = makeConfigDir(WITH_EXTRAS);
    try {
      const r = run(dir, "system", extrasEnv(["windows"]));
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("windows");
      expect(r.stdout).not.toContain("base");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  /**
   * `sudo` is stood in for by a script that records who it was asked to become: what is
   * measured is that the project stage goes through it and hands over none of the
   * runner's files. That the real user has no sudo is the runner's sudoers, not this.
   */
  test("the project stage drops to the named user and hands over no runner file", () => {
    const dir = makeConfigDir({ environment: { setup_commands: ['echo "env=${GITHUB_ENV:-unset}"'] } });
    const log = join(dir, "sudo.log");
    writeFileSync(
      join(dir, "sudo"),
      `#!/usr/bin/env bash\nprintf '%s\\n' "$*" >> '${log}'\n[ "$4" = test ] && exit 0\nshift 4\nexec "$@"\n`,
      { mode: 0o755 },
    );
    try {
      const user = userInfo().username;
      const r = run(dir, "project", {
        ATOMATON_UNTRUSTED_USER: user,
        GITHUB_ENV: join(dir, "github-env"),
        PATH: `${dir}:${process.env.PATH}`,
      });
      expect(r.stdout).toContain("env=unset");
      expect(readFileSync(log, "utf8")).toContain(`-n -u ${user} -- env `);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
