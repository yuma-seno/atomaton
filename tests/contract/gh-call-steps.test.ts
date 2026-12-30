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
import { GH_CALLS_FILE_ENV } from "../../src/domain/record/gh-calls.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

interface Step {
  name?: string;
  uses?: string;
  if?: string;
  run?: string;
  env?: Record<string, string>;
  "timeout-minutes"?: number;
  with?: { name?: string; path?: string; "persist-credentials"?: boolean | string };
}
type Permissions = string | Record<string, string> | undefined;
interface Job {
  uses?: string;
  steps?: Step[];
  env?: Record<string, string>;
  permissions?: Permissions;
  strategy?: unknown;
}

const WORKFLOWS = "dist/.github/workflows";

/** What a job may do to the repository's contents, from its own permissions or else the workflow's. */
function contentsPermission(permissions: Permissions): string {
  if (permissions === undefined) return "none";
  if (typeof permissions === "string") return permissions === "write-all" ? "write" : permissions === "read-all" ? "read" : "none";
  return permissions.contents ?? "none";
}

const jobs = readdirSync(WORKFLOWS)
  .filter((file) => file.endsWith(".yml"))
  .sort()
  .flatMap((file) => {
    const workflow = Bun.YAML.parse(readFileSync(`${WORKFLOWS}/${file}`, "utf8")) as { jobs?: Record<string, Job>; permissions?: Permissions };
    return Object.entries(workflow.jobs ?? {}).map(([name, job]) => ({
      key: `${file}:${name}`,
      job,
      contents: contentsPermission(job.permissions ?? workflow.permissions),
    }));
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

  // A `gh` a step runs from bash goes around the counter in `adapters/github/gh.ts`. Matched
  // by the subcommands that reach the API, so a list of tool names (`git gh jq`) is not a call.
  const GH_SUBCOMMAND =
    /(?:^|[\s($|;&])gh (?:api|attestation|cache|gist|issue|label|org|pr|project|release|repo|ruleset|run|search|secret|variable|workflow)\b/;
  test("every gh a step runs from bash is counted on the line before it", () => {
    const counted = `>> "\${${GH_CALLS_FILE_ENV}:-/dev/null}"`;
    const uncounted: string[] = [];
    const direct: string[] = [];
    for (const { key, job } of jobs) {
      for (const step of job.steps ?? []) {
        const lines = (step.run ?? "").split("\n");
        lines.forEach((line, index) => {
          if (!GH_SUBCOMMAND.test(line)) return;
          if (/^\s*(?:#|echo )/.test(line)) return;
          direct.push(`${key}: ${step.name}`);
          if (!lines.slice(0, index).reverse().find((before) => before.trim() !== "")?.includes(counted)) {
            uncounted.push(`${key}: ${step.name}`);
          }
        });
      }
    }
    // Found at all, so a pattern that stopped matching does not pass by finding nothing.
    expect(direct.length).toBeGreaterThan(0);
    expect(uncounted).toEqual([]);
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

/**
 * The jobs that commit their record to `atomaton-data` rather than leave an artifact.
 *
 * Every job that may, does: each artifact is one more list-and-download for patrol. A job
 * may when it can write the repository's contents and runs nothing the project declared.
 * Left out, with the reason:
 *
 * - `atomaton-runner.yml:run` sets up the project's environment and runs its agent.
 * - `atomaton-deploy.yml:deploy-w*` run the project's deploy commands.
 * - every other job has `contents: read`; none is given more to push.
 */
const PUSH_JOBS = [
  "atomaton-entry.yml:route",
  "atomaton-manual-comment.yml:parse",
  "atomaton-merge-queue.yml:advance",
  "atomaton-patrol.yml:collect",
  "atomaton-patrol.yml:dashboard",
  "atomaton-patrol.yml:prune-rescue",
  "atomaton-pr-closed.yml:aggregate-sub-issues",
  "atomaton-pr-closed.yml:freeze-guard",
  "atomaton-pr-closed.yml:notify-parent",
  "atomaton-pr-closed.yml:notify-rejected",
  "atomaton-pr-closed.yml:parse",
  "atomaton-pr-closed.yml:reinvoke-origin-agent",
  "atomaton-pr-closed.yml:resolve-parent",
  "atomaton-pr-closed.yml:stop-run",
  "atomaton-pr-closed.yml:strip-turn-labels",
  "atomaton-run-watch.yml:watch",
  "atomaton-sub-issue-closed.yml:aggregate",
  "atomaton-sub-issue-closed.yml:branch-guard",
  "atomaton-sub-issue-closed.yml:check",
  "atomaton-sub-issue-closed.yml:dashboard",
  "atomaton-sub-issue-closed.yml:prune",
  "atomaton-sub-issue-closed.yml:resume-waiting",
  "atomaton-sub-issue-closed.yml:stop-run",
  "atomaton-sub-issue-closed.yml:strip-turn-labels",
  "atomaton-validate-pr.yml:auto-merge",
  "atomaton-validate-pr.yml:validate",
];

const recordStep = (job: Job): Step | undefined => job.steps?.find((step) => step.run?.includes("record-gh-calls.ts"));
const uploadStep = (job: Job): Step | undefined =>
  job.steps?.find((step) => step.uses?.startsWith("actions/upload-artifact@") && String(step.with?.name).startsWith("gh-calls-"));
const pushes = (job: Job): boolean => recordStep(job)?.run?.includes('--push "true"') ?? false;

/** A step that runs what the project declared: its environment setup, or its own commands. */
function runsProjectCommands(job: Job): boolean {
  const env = (step: Step) => ({ ...job.env, ...step.env });
  return (job.steps ?? []).some((step) => step.run?.includes("run-environment-setup.ts") || "ATOMATON_COMMANDS" in env(step));
}

describe("where a job's gh-call record goes", () => {
  test("these jobs, and only these, push it", () => {
    expect(jobs.filter(({ job }) => pushes(job)).map(({ key }) => key).sort()).toEqual(PUSH_JOBS);
  });

  test("a job that pushes may write contents, runs no project command, and keeps its credentials", () => {
    for (const { key, job, contents } of jobs.filter(({ job }) => pushes(job))) {
      expect(contents, `${key}: contents permission`).toBe("write");
      expect(runsProjectCommands(job), `${key} runs a project command`).toBe(false);
      const checkouts = (job.steps ?? []).filter((step) => step.uses?.startsWith("actions/checkout@"));
      expect(checkouts.some((step) => step.with?.path === undefined), `${key} checks this repository out at the root`).toBe(true);
      for (const step of checkouts) expect(String(step.with?.["persist-credentials"] ?? true), `${key}: persist-credentials`).toBe("true");
      // A push that hangs must leave time for the upload step that keeps the record.
      expect(recordStep(job)?.["timeout-minutes"], `${key}: record step's time limit`).toBe(2);
    }
  });

  // The other way round: a job left out of the list must have a reason the list gives.
  test("a job that may write contents, runs no project command, and keeps its credentials, pushes", () => {
    const could = jobs.filter(({ job, contents }) => {
      const checkouts = (job.steps ?? []).filter((step) => step.uses?.startsWith("actions/checkout@"));
      return (
        recordStep(job) !== undefined &&
        contents === "write" &&
        !runsProjectCommands(job) &&
        checkouts.some((step) => step.with?.path === undefined) &&
        checkouts.every((step) => String(step.with?.["persist-credentials"] ?? true) === "true")
      );
    });
    expect(could.length, "some job could push").toBeGreaterThan(0);
    for (const { key, job } of could) expect(pushes(job), `${key} could push and does not`).toBe(true);
  });

  test("every record is keyed by run, attempt, job, and a matrix entry's index", () => {
    const key = "${{ github.run_id }}-${{ github.run_attempt }}-${{ github.job }}";
    const index = "${{ strategy.job-index }}";
    for (const { key: name, job } of jobs.filter(({ job }) => recordStep(job) !== undefined)) {
      const matrix = job.strategy !== undefined;
      expect(uploadStep(job)?.with?.name, `${name}: artifact name`).toBe(`gh-calls-${key}${matrix ? `-${index}` : ""}`);
      expect(recordStep(job)?.run?.includes(`--index "${index}"`), `${name}: record index`).toBe(matrix);
    }
    expect(jobs.some(({ job }) => job.strategy !== undefined && recordStep(job) !== undefined), "a matrix job is checked").toBe(true);
  });
});

/**
 * The metrics report runs at the end of every agent run and reads the ledger the patrol
 * collects. It used to read every comment of the repository from there, most of what the
 * installation spent in an hour; without a token in its reach it cannot start again.
 */
describe("the metrics report asks GitHub nothing", () => {
  const reports = jobs.flatMap(({ key, job }) =>
    (job.steps ?? []).filter((step) => step.run?.includes("write-metrics-report.ts")).map((step) => ({ key, job, step })),
  );

  test("the report has a step", () => {
    expect(reports.map((r) => r.key)).toEqual(["atomaton-runner.yml:run"]);
  });

  test.each(reports.map((r) => [r.key, r] as const))("%s: no token in the step's or the job's env", (_key, { job, step }) => {
    for (const env of [step.env ?? {}, job.env ?? {}]) {
      expect(Object.keys(env)).not.toContain("GH_TOKEN");
      expect(Object.keys(env)).not.toContain("GITHUB_TOKEN");
    }
  });
});
