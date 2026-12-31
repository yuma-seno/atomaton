/**
 * reused-runner.test.ts — every generated job stops on a runner that has already run one.
 *
 * A job without the step is not an error to GitHub: it runs on whatever an earlier job
 * left. So the generated workflows are read job by job.
 */
import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

interface Step {
  name?: string;
  uses?: string;
  if?: string;
  run?: string;
  "continue-on-error"?: boolean | string;
}
interface Job {
  uses?: string;
  steps?: Step[];
}

const WORKFLOWS = "dist/.github/workflows";
const STEP = "Refuse a runner that has already run a job";

const jobs = readdirSync(WORKFLOWS)
  .filter((name) => name.endsWith(".yml"))
  .sort()
  .flatMap((file) => {
    const workflow = Bun.YAML.parse(readFileSync(`${WORKFLOWS}/${file}`, "utf8")) as { jobs?: Record<string, Job> };
    return Object.entries(workflow.jobs ?? {}).map(([name, job]) => ({ key: `${file}:${name}`, job }));
  })
  // A job that calls a reusable workflow has no `steps:`; the job it calls is read on its own.
  .filter(({ job }) => job.uses === undefined);

const script = jobs[0]?.job.steps?.[0]?.run ?? "";

function run(home: string): { code: number; out: string } {
  // The flags GitHub starts a `shell: bash` step with.
  const done = Bun.spawnSync(["bash", "--noprofile", "--norc", "-eo", "pipefail", "-c", script], { env: { HOME: home } });
  return { code: done.exitCode, out: done.stdout.toString() };
}

describe("a reused runner", () => {
  test("every job starts with the check, unconditionally and only once", () => {
    expect(jobs.length).toBeGreaterThan(0);
    for (const { key, job } of jobs) {
      const steps = job.steps ?? [];
      expect(steps[0]?.name, `${key}: first step`).toBe(STEP);
      expect(steps[0]?.run, `${key}: same script everywhere`).toBe(script);
      expect(steps[0]?.if, `${key}: unconditional`).toBeUndefined();
      expect(steps[0]?.["continue-on-error"], `${key}: its failure stops the job`).toBeUndefined();
      // A second copy would stop the job on the file its own first copy wrote.
      expect(steps.filter((step) => step.name === STEP).length, `${key}: once`).toBe(1);
    }
  });

  test("a fresh runner is marked and passes; a marked one is refused with the reason and the fix", () => {
    const home = mkdtempSync(join(tmpdir(), "reused-runner-"));
    try {
      expect(run(home).code).toBe(0);
      expect(existsSync(join(home, ".atomaton-runner-used"))).toBe(true);
      const again = run(home);
      expect(again.code).toBe(1);
      expect(again.out).toContain("already run");
      expect(again.out).toContain("discarded after one job");
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
});
