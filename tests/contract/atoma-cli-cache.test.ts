import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

/**
 * A runner on a slow link cannot finish downloading the Atoma CLI inside the step's
 * limit (#2375), so a pinned version is downloaded once and restored from `actions/cache`
 * afterwards. Read out of the generated workflows, and the scripts run as written.
 */

type Step = {
  id?: string;
  name?: string;
  uses?: string;
  run?: string;
  if?: string;
  env?: Record<string, string>;
  with?: Record<string, unknown>;
  "timeout-minutes"?: number;
  "continue-on-error"?: boolean;
};
type Workflow = { jobs?: Record<string, { steps?: Step[] }> };

const WORKFLOWS = "dist/.github/workflows";
const INSTALL = "Install Atoma CLI";
const DEST = "/usr/local/bin/atoma";
const VERSION_INPUT = "${{ inputs.atoma_version }}";

const installing = readdirSync(WORKFLOWS)
  .filter((file) => file.startsWith("atomaton-") && file.endsWith(".yml"))
  .flatMap((file) => {
    const workflow = Bun.YAML.parse(readFileSync(join(WORKFLOWS, file), "utf8")) as Workflow;
    return Object.entries(workflow.jobs ?? {})
      .filter(([, job]) => job.steps?.some((step) => step.name === INSTALL))
      .map(([job, { steps = [] }]) => ({ file, job, steps }));
  });

/** The jobs that run a pull request's code, whose files must not reach a later run. */
const RESTORE_ONLY = ["atomaton-check.yml atomaton-tools"];

/** The install step of a job, with the cache steps that belong to it. */
function cacheSteps(steps: readonly Step[]) {
  const at = steps.findIndex((step) => step.name === INSTALL);
  const install = steps[at] as Step;
  const restoreAt = steps.findIndex(
    (step) => step.uses === "actions/cache/restore@v4" && String(step.with?.key).includes("atoma"),
  );
  const restore = steps[restoreAt];
  expect(restore, "a restore of the Atoma CLI").toBeDefined();
  expect(restoreAt, "before the install").toBeLessThan(at);
  const keyId = /steps\.([\w-]+)\.outputs\.key/.exec(String(restore?.with?.key))?.[1];
  const key = steps.find((step) => step.id === keyId);
  expect(key, "the step that keys the cache").toBeDefined();
  const saves = steps.filter(
    (step) => step.uses === "actions/cache/save@v4" && step.with?.path === restore?.with?.path,
  );
  return { at, install, restoreAt, restore: restore as Step, key: key as Step, saves };
}

describe("every generated job that installs the Atoma CLI", () => {
  test("is one of the three workflows' jobs", () => {
    expect(installing.map(({ file, job }) => `${file} ${job}`).sort()).toEqual([
      "atomaton-check.yml atomaton-tools",
      "atomaton-runner.yml run",
      "atomaton-validate-pr.yml definitions",
      "atomaton-validate-pr.yml validate",
    ]);
  });

  for (const { file, job, steps } of installing) {
    const name = `${file} ${job}`;

    test(`${name}: restores first, bounded, and discards what a failed restore left`, () => {
      const { restore, restoreAt, key } = cacheSteps(steps);
      expect(restore.if, "no key, no restore").toBe(`steps.${key.id}.outputs.key != ''`);
      expect(restore["timeout-minutes"]).toBe(1);
      expect(restore["continue-on-error"]).toBe(true);
      const discard = steps[restoreAt + 1];
      expect(discard?.if).toBe(`steps.${restore.id}.outcome != 'success'`);
      expect(discard?.run).toBe(`rm -f ${restore.with?.path}\n`);
    });

    if (RESTORE_ONLY.includes(name)) {
      test(`${name}: runs a pull request's code, so saves nothing`, () => {
        expect(cacheSteps(steps).saves).toEqual([]);
      });
    } else {
      test(`${name}: saves straight after the install, only on a miss`, () => {
        const { at, restore, saves } = cacheSteps(steps);
        expect(saves).toHaveLength(1);
        const save = saves[0] as Step;
        expect(steps[at + 1], "before any later step can change the file").toBe(save);
        expect(save.with).toEqual(restore.with);
        expect(save.if).toBe(
          `(steps.${restore.id}.outcome == 'success') && (steps.${restore.id}.outputs.cache-hit != 'true')`,
        );
        expect(save["timeout-minutes"]).toBe(1);
        expect(save["continue-on-error"]).toBe(true);
      });
    }
  }
});

/** The runner's steps: the one place the version is an input, so every case can be asked of it. */
function runnerSteps(): readonly Step[] {
  return installing.find(({ file }) => file === "atomaton-runner.yml")?.steps ?? [];
}

function withVersion(text: string, version: string): string {
  return text.replaceAll(VERSION_INPUT, version);
}

function envFor(step: Step, version: string): Record<string, string> {
  return Object.fromEntries(Object.entries(step.env ?? {}).map(([name, value]) => [name, withVersion(value, version)]));
}

/** Runs the key step and returns the key it wrote. */
function keyFor(version: string, env: Record<string, string> = {}): string {
  const { key } = cacheSteps(runnerSteps());
  const root = mkdtempSync(join(tmpdir(), "atoma-key-"));
  try {
    const output = join(root, "output");
    const result = spawnSync("bash", ["-eo", "pipefail", "-c", withVersion(key.run ?? "", version)], {
      encoding: "utf8",
      env: {
        PATH: process.env.PATH ?? "",
        HOME: "/home/runner",
        GITHUB_WORKSPACE: "/home/runner/work/app/app",
        RUNNER_OS: "Linux",
        RUNNER_ARCH: "X64",
        ...envFor(key, version),
        ...env,
        GITHUB_OUTPUT: output,
      },
    });
    expect(result.status, result.stderr).toBe(0);
    return /^key=(.*)$/m.exec(readFileSync(output, "utf8"))?.[1] ?? "";
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

/**
 * Runs the install step in a sandbox. `restored` is the file the restore left at the
 * cache path, and `cacheHit` what it answered.
 */
function install(version: string, { cacheHit = "", restored }: { cacheHit?: string; restored?: string } = {}) {
  const { install: step, restore } = cacheSteps(runnerSteps());
  const root = mkdtempSync(join(tmpdir(), "atoma-install-"));
  try {
    const bin = join(root, "bin");
    const downloads = join(root, "downloads.log");
    const installed = join(root, "atoma");
    const cached = String(restore.with?.path).replace(/^~/, root);
    mkdirSync(bin);
    writeFileSync(downloads, "");
    if (restored !== undefined) {
      mkdirSync(dirname(cached), { recursive: true });
      writeFileSync(cached, restored);
    }
    const stub = (name: string, body: string) => {
      writeFileSync(join(bin, name), `#!/usr/bin/env bash\n${body}\n`);
      chmodSync(join(bin, name), 0o755);
    };
    stub(
      "curl",
      [
        `echo "$*" >> ${JSON.stringify(downloads)}`,
        'while [ "$#" -gt 0 ]; do case "$1" in -o) printf downloaded > "$2"; shift 2 ;; *) shift ;; esac; done',
        "printf 200",
      ].join("\n"),
    );
    stub("sudo", 'exec "$@"');
    stub("atoma", "exit 0");

    const env = envFor(step, version);
    for (const [name, value] of Object.entries(env)) {
      if (value === `\${{ steps.${restore.id}.outputs.cache-hit }}`) env[name] = cacheHit;
    }
    const script = withVersion(step.run ?? "", version).replaceAll(DEST, installed);
    const result = spawnSync("bash", ["-eo", "pipefail", "-c", script], {
      encoding: "utf8",
      env: { ...env, HOME: root, PATH: `${bin}:${process.env.PATH ?? ""}` },
    });
    expect(result.status, `${result.stdout}${result.stderr}`).toBe(0);
    const read = (path: string) => (existsSync(path) ? readFileSync(path, "utf8") : undefined);
    return {
      downloads: readFileSync(downloads, "utf8").split("\n").filter(Boolean).length,
      installed: read(installed),
      cached: read(cached),
    };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

describe("the Atoma CLI cache", () => {
  test("a hit installs the restored binary without downloading", () => {
    const outcome = install("v0.7.0", { cacheHit: "true", restored: "cached" });
    expect(outcome.downloads).toBe(0);
    expect(outcome.installed).toBe("cached");
  });

  test("a miss downloads, and leaves the binary where the save reads it", () => {
    const outcome = install("v0.7.0");
    expect(outcome.downloads).toBe(1);
    expect(outcome.installed).toBe("downloaded");
    expect(outcome.cached).toBe("downloaded");
  });

  test("a hit that restored no file downloads", () => {
    const outcome = install("v0.7.0", { cacheHit: "true" });
    expect(outcome.downloads).toBe(1);
    expect(outcome.installed).toBe("downloaded");
  });

  test("a file the restore did not answer for is not installed", () => {
    const outcome = install("v0.7.0", { restored: "planted" });
    expect(outcome.downloads).toBe(1);
    expect(outcome.installed).toBe("downloaded");
  });

  test("`latest` has no key, is downloaded and is not kept", () => {
    expect(keyFor("latest")).toBe("");
    const outcome = install("latest");
    expect(outcome.downloads).toBe(1);
    expect(outcome.cached).toBeUndefined();
  });

  test("`source` has no key", () => {
    expect(keyFor("source")).toBe("");
  });

  test("the key follows the version", () => {
    expect(keyFor("v0.7.0")).toContain("v0.7.0");
    expect(keyFor("v0.7.0")).not.toBe(keyFor("v0.7.1"));
  });

  // `actions/cache` stores the file relative to the workspace, so an entry from a runner
  // laid out differently restores somewhere else (see `setup-bun.ts`).
  test("runners laid out differently do not share an entry", () => {
    expect(keyFor("v0.7.0")).not.toBe(keyFor("v0.7.0", { GITHUB_WORKSPACE: "/actions-runner/_work/app/app" }));
  });
});
