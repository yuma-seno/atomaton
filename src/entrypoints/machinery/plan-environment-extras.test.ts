import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { hermeticEnv, makeConfigDir, scriptPath } from "./testing/harness.ts";

const CONFIG = {
  environment: {
    extras: {
      android: { commands: ["sdkmanager"], cache: ["~/android-sdk"] },
      ios: { commands: ["xcodes"] },
    },
  },
};

function plan(dir: string, env: Record<string, string>) {
  return spawnSync("bun", ["run", scriptPath("plan-environment-extras.ts")], {
    encoding: "utf8",
    cwd: dir,
    // GITHUB_OUTPUT is set on CI, where the script would write there instead of stdout.
    env: { ...hermeticEnv(), GITHUB_OUTPUT: "", ...env },
  });
}

function sha(text: string): string {
  return new Bun.CryptoHasher("sha256").update(text).digest("hex");
}

describe("plan-environment-extras.ts", () => {
  test("a job that declares no extras selects none and publishes no cache key", () => {
    const dir = makeConfigDir(CONFIG);
    try {
      const r = plan(dir, {});
      expect(r.status).toBe(0);
      expect(r.stdout).toContain("names=[]");
      expect(r.stdout).toContain("cache-key=\n");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("the cache key is the hash of the extra's commands", () => {
    const dir = makeConfigDir(CONFIG);
    try {
      const r = plan(dir, { ATOMATON_EXTRAS: '["android"]' });
      expect(r.status).toBe(0);
      expect(r.stdout).toContain('names=["android"]');
      expect(r.stdout).toContain("~/android-sdk");
      expect(r.stdout).toContain(`cache-key=extras-${sha('["sdkmanager"]\n')}`);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("an agent's definition selects its extras, and only those", () => {
    const dir = makeConfigDir(CONFIG);
    try {
      mkdirSync(`${dir}/.github/atomaton/agent-definitions`, { recursive: true });
      writeFileSync(`${dir}/.github/atomaton/agent-definitions/tester.md`, "---\nname: tester\nextras:\n  - ios\n---\nbody\n");
      writeFileSync(`${dir}/.github/atomaton/agent-definitions/plain.md`, "---\nname: plain\n---\nbody\n");
      expect(plan(dir, { ATOMATON_EXTRAS_AGENT: "tester" }).stdout).toContain('names=["ios"]');
      expect(plan(dir, { ATOMATON_EXTRAS_AGENT: "plain" }).stdout).toContain("names=[]");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("an undeclared extra fails the step", () => {
    const dir = makeConfigDir(CONFIG);
    try {
      const r = plan(dir, { ATOMATON_EXTRAS: '["windows"]' });
      expect(r.status).toBe(1);
      expect(r.stderr).toContain("windows");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
