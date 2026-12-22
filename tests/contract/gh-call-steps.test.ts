/**
 * gh-call-steps.test.ts — every job leaves one `GhCallRecord` behind, or says why not.
 *
 * A job that ends without the closing pair is not an error to GitHub: its `gh` calls
 * are spent all the same and nothing records them. So the generated workflows are
 * read job by job, and a job with neither the steps nor a line in `EXCLUDED` fails here.
 */
import { describe, expect, test } from "bun:test";
import { chmodSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { GH_CALLS_FILE_ENV } from "../../src/domain/delivery/api-usage.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

interface Step {
  name?: string;
  uses?: string;
  if?: string;
  run?: string;
  with?: { name?: string };
}
interface Job {
  uses?: string;
  steps?: Step[];
  env?: Record<string, string>;
}

const WORKFLOWS = "dist/.github/workflows";

const jobs = readdirSync(WORKFLOWS)
  .filter((file) => file.endsWith(".yml"))
  .sort()
  .flatMap((file) => {
    const workflow = Bun.YAML.parse(readFileSync(`${WORKFLOWS}/${file}`, "utf8")) as { jobs?: Record<string, Job> };
    return Object.entries(workflow.jobs ?? {}).map(([name, job]) => ({ key: `${file}:${name}`, job }));
  });

/**
 * Jobs that cannot carry the steps. A job that calls a reusable workflow has no
 * `steps:` to add to, and the job it calls -- the runner's `run` -- records the calls.
 */
const EXCLUDED: Record<string, string> = {
  "atomaton-entry.yml:run": "calls atomaton-runner.yml; the runner's own `run` job records",
  "atomaton-manual-comment.yml:run": "calls atomaton-runner.yml; the runner's own `run` job records",
};

function hasClosingPair(job: Job): boolean {
  const steps = job.steps ?? [];
  const total = steps.findIndex((step) => step.run?.includes("record-gh-calls.ts") && step.if === "always()");
  const keep = steps.findIndex(
    (step) =>
      step.uses?.startsWith("actions/upload-artifact@") &&
      step.if === "always()" &&
      String(step.with?.name).startsWith("gh-calls-"),
  );
  return total >= 0 && keep > total;
}

describe("the closing gh-call steps", () => {
  test("every job has them, or is excluded with a reason", () => {
    expect(jobs.length).toBeGreaterThan(0);
    const missing = jobs
      .filter(({ key, job }) => !(key in EXCLUDED) && !hasClosingPair(job))
      .map(({ key }) => key);
    expect(missing, "jobs that end without recording their gh calls").toEqual([]);
  });

  test("an exclusion is a job that exists and really cannot carry steps", () => {
    for (const key of Object.keys(EXCLUDED)) {
      const found = jobs.find((entry) => entry.key === key);
      expect(found, `${key} is excluded but no such job is generated`).toBeDefined();
      expect(found?.job.uses, `${key} has steps and so needs no exclusion`).toBeDefined();
    }
  });

  test("every job with steps names the file its processes append to", () => {
    const without = jobs
      .filter(({ job }) => job.steps !== undefined && !job.steps.some((step) => step.run?.includes(`${GH_CALLS_FILE_ENV}=`)))
      .map(({ key }) => key);
    expect(without).toEqual([]);
  });
});

describe("a tool server's gh calls", () => {
  test("go through the shared wrapper, so they reach the parent job's file", () => {
    const direct: string[] = [];
    for (const file of new Bun.Glob("src/entrypoints/tools/**/*.ts").scanSync(".")) {
      if (file.endsWith(".test.ts")) continue;
      // A `gh` spawned here would bypass the counter in `adapters/github/gh.ts`.
      if (/(spawn|spawnSync|exec|execFile)\w*\(\s*(\[\s*)?["']gh["']/.test(readFileSync(file, "utf8"))) direct.push(file);
    }
    expect(direct).toEqual([]);
  });

  test("a child process that inherits the env appends to the same file", () => {
    const dir = mkdtempSync(join(tmpdir(), "gh-calls-"));
    const bin = join(dir, "bin");
    mkdirSync(bin);
    writeFileSync(join(bin, "gh"), "#!/bin/sh\necho '{}'\n");
    chmodSync(join(bin, "gh"), 0o755);
    const file = join(dir, "calls.jsonl");
    const script = join(dir, "child.ts");
    writeFileSync(
      script,
      `import { gh } from ${JSON.stringify(join(process.cwd(), "src/adapters/github/gh.ts"))};\ngh("api", "rate_limit");\n`,
    );
    const env = { ...hermeticEnv(), PATH: `${bin}:${process.env.PATH}`, [GH_CALLS_FILE_ENV]: file };
    const child = Bun.spawnSync({ cmd: ["bun", "run", script], env, stderr: "pipe" });
    expect(child.exitCode, child.stderr.toString()).toBe(0);
    expect(readFileSync(file, "utf8").trim().split("\n").length).toBe(1);
  });
});
