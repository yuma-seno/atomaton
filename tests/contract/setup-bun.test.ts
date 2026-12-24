import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BUN_CACHE_KEY_SCRIPT, BUN_PATH, BUN_VERSION } from "../../src/workflows/actions/setup-bun.ts";

/**
 * The Bun cache must never hand one runner an entry saved by a runner whose
 * directories are laid out differently: `@actions/cache` stores the binary relative to
 * the workspace, so such an entry restores somewhere other than `$HOME/.bun/bin/bun`,
 * and setup-bun fails the step rather than downloading (oven-sh/setup-bun#198). Seen on
 * a repository whose hosted planning job saved the entry and whose self-hosted jobs
 * restored it.
 */

/** Runs the key step's script as the step would, and returns the key it wrote. */
function keyFor(env: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), "bun-key-"));
  const output = join(dir, "output");
  try {
    const result = spawnSync("bash", ["-c", BUN_CACHE_KEY_SCRIPT], {
      env: { PATH: process.env.PATH ?? "", RUNNER_OS: "Linux", RUNNER_ARCH: "X64", ...env, GITHUB_OUTPUT: output },
      encoding: "utf8",
    });
    expect(result.status, result.stderr).toBe(0);
    const line = readFileSync(output, "utf8").trim();
    expect(line.startsWith("key=")).toBe(true);
    return line.slice("key=".length);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const HOSTED = { HOME: "/home/runner", GITHUB_WORKSPACE: "/home/runner/work/app/app" };
const RUNPOOL = { HOME: "/home/runner", GITHUB_WORKSPACE: "/actions-runner/_work/app/app" };

describe("the Bun cache key", () => {
  test("differs between a hosted runner and a self-hosted one with the same home", () => {
    expect(keyFor(HOSTED)).not.toBe(keyFor(RUNPOOL));
  });

  test("differs when only the home differs", () => {
    expect(keyFor(HOSTED)).not.toBe(keyFor({ ...HOSTED, HOME: "/root" }));
  });

  test("is the same for two runners laid out the same, so the cache is still shared", () => {
    expect(keyFor(RUNPOOL)).toBe(keyFor({ ...RUNPOOL }));
  });

  test("names the version, the OS and the architecture", () => {
    const key = keyFor({ ...HOSTED, RUNNER_OS: "macOS", RUNNER_ARCH: "ARM64" });
    expect(key.startsWith(`bun-${BUN_VERSION}-macOS-ARM64-`)).toBe(true);
    expect(key).not.toBe(keyFor({ ...HOSTED, RUNNER_OS: "Linux", RUNNER_ARCH: "ARM64" }));
  });
});

type Step = {
  id?: string; name?: string; uses?: string; run?: string; if?: string;
  with?: Record<string, unknown>; "timeout-minutes"?: number; "continue-on-error"?: boolean };
type Workflow = { jobs?: Record<string, { steps?: Step[] }> };

const WORKFLOWS = "dist/.github/workflows";

describe("every generated job that installs Bun", () => {
  const files = readdirSync(WORKFLOWS).filter((f) => f.startsWith("atomaton-") && f.endsWith(".yml"));

  test("the workflows were synthesised", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  for (const file of files) {
    const workflow = Bun.YAML.parse(readFileSync(join(WORKFLOWS, file), "utf8")) as Workflow;
    for (const [job, { steps = [] }] of Object.entries(workflow.jobs ?? {})) {
      const installs = steps.flatMap((s, i) => (s.uses?.startsWith("oven-sh/setup-bun@") ? [i] : []));
      if (installs.length === 0) continue;

      test(`${file} ${job}: keys, restores, discards a partial file, installs and saves Bun in that order, once`, () => {
        expect(installs.length, "one install per job: the step ids are fixed").toBe(1);
        const at = installs[0] ?? -1;
        const [key, restore, discard, install, save] = steps.slice(at - 3, at + 2);

        expect(key?.id).toBe("bun-cache-key");
        expect(key?.run ?? "").toContain("$GITHUB_WORKSPACE");

        expect(restore?.uses).toBe("actions/cache/restore@v4");
        expect(restore?.with).toEqual({ path: BUN_PATH, key: "${{ steps.bun-cache-key.outputs.key }}" });

        expect(discard?.if).toBe(`steps.${restore?.id}.outcome != 'success'`);
        expect(discard?.run).toBe(`rm -f ${BUN_PATH}\n`);

        // setup-bun's own cache is keyed by the download URL alone -- the hazard itself.
        expect(install?.with?.["no-cache"], "setup-bun's own cache stays off").toBe(true);
        expect(install?.with?.["bun-version"]).toBe(BUN_VERSION);

        // Saved before any later step can change the file, and only on a miss that was not cut off.
        expect(save?.uses).toBe("actions/cache/save@v4");
        expect(save?.with).toEqual(restore?.with);
        expect(save?.if).toBe(
          `(steps.${restore?.id}.outcome == 'success') && (steps.${restore?.id}.outputs.cache-hit != 'true')`,
        );

        // A slow cache service costs a minute and never the job.
        for (const step of [restore, save]) {
          expect(step?.["timeout-minutes"]).toBe(1);
          expect(step?.["continue-on-error"]).toBe(true);
        }
      });
    }
  }

  test("nothing else caches the Bun binary", () => {
    for (const file of files) {
      const text = readFileSync(join(WORKFLOWS, file), "utf8");
      const paths = [...text.matchAll(/path:\s*(.*\.bun.*)$/gm)].map((m) => (m[1] ?? "").trim());
      for (const path of paths) expect(path, file).toBe(BUN_PATH);
    }
  });
});
