/**
 * auto-merge-job.test.ts — the `auto-merge` job of `atomaton-validate-pr`, and who may
 * write the status it trusts.
 *
 * The job merges with the workflow's token and the update's secret, so what keeps it
 * safe is its shape: it runs only after the verdict, only for a marked pull request,
 * only machinery from the default branch, and it is the one job here with the secret.
 * The provenance status it reads (`atomaton/auto-merge`) is proof only while nothing an
 * agent runs can write one, so `statuses: write` is pinned to the one shipped workflow that does.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { ATOMATON_WORKFLOW_PERMISSIONS } from "../../src/workflows/actions/permissions.ts";

const DIR = "dist/.github/workflows";

interface Step {
  name?: string;
  uses?: string;
  run?: string;
  with?: Record<string, string>;
  env?: Record<string, string>;
  if?: string;
}
interface Job {
  needs?: string | string[];
  if?: string;
  permissions?: Record<string, string>;
  steps?: Step[];
  outputs?: Record<string, string>;
}
interface Workflow {
  permissions?: Record<string, string>;
  jobs: Record<string, Job>;
}

const load = (file: string): Workflow => Bun.YAML.parse(readFileSync(`${DIR}/${file}`, "utf8")) as Workflow;
const validate = load("atomaton-validate-pr.yml");
const job = validate.jobs["auto-merge"] as Job;

describe("the auto-merge job", () => {
  test("it runs after the verdict, and only for a pull request the verdict marked and passed", () => {
    expect(job.needs).toEqual(["validate"]);
    // `!cancelled()` so a skipped `definitions` does not skip this job; the result check
    // so a `validate` that failed is not merged.
    expect(job.if).toBe(
      "((!cancelled()) && (needs.validate.result == 'success')) && (needs.validate.outputs.auto_merge == 'true')",
    );
    expect(validate.jobs.validate?.outputs?.auto_merge).toBe("${{ steps.validate.outputs.auto_merge }}");
  });

  test("it runs the default branch's machinery and never the pull request's tree", () => {
    const steps = job.steps ?? [];
    const checkouts = steps.filter((step) => step.uses?.startsWith("actions/checkout"));
    expect(checkouts).toHaveLength(1);
    expect(checkouts[0]?.with?.ref).toBe("${{ github.event.repository.default_branch }}");
    expect(JSON.stringify(steps)).not.toContain("inputs.branch");
  });

  test("it alone holds ATOMATON_UPDATE_TOKEN, and holds no write to checks or statuses", () => {
    const holders = Object.entries(validate.jobs)
      .filter(([, candidate]) => JSON.stringify(candidate).includes("secrets.ATOMATON_UPDATE_TOKEN"))
      .map(([name]) => name);
    expect(holders).toEqual(["auto-merge"]);
    expect(job.permissions).toEqual({
      contents: "write",
      "pull-requests": "write",
      issues: "write",
      actions: "write",
      checks: "read",
      statuses: "read",
    });
  });

  test("the verdict job neither merges nor holds the secret, and the reviewer dispatch is still gated on a next agent", () => {
    const steps = validate.jobs.validate?.steps ?? [];
    const dispatch = steps.find((step) => step.name === "Dispatch the agent the result calls for");
    expect(dispatch?.if).toBe("steps.validate.outputs.next_agent != ''");
    expect(JSON.stringify(steps)).not.toContain("auto-merge.ts");
  });

  test("the verdict job reads the provenance status it decides on", () => {
    expect(validate.jobs.validate?.permissions?.statuses).toBe("read");
  });
});

describe("statuses: write", () => {
  const GRANTED_TO = new Set(["atomaton-update.yml", "atomaton-merge-queue.yml"]);

  test("only the update workflow and the merge queue grant it", () => {
    const granting = readdirSync(DIR)
      .filter((file) => file.endsWith(".yml"))
      .filter((file) => {
        const workflow = load(file);
        return [workflow.permissions, ...Object.values(workflow.jobs).map((candidate) => candidate.permissions)].some(
          (permissions) => permissions?.statuses === "write",
        );
      });
    expect(granting.filter((file) => !GRANTED_TO.has(file))).toEqual([]);
  });

  test("an agent's jobs do not get it", () => {
    expect((ATOMATON_WORKFLOW_PERMISSIONS as Record<string, string>).statuses).toBeUndefined();
  });
});

/**
 * A job with no status function in its `if:` gets `success()`, which is false when any
 * ancestor was skipped -- also one behind a `needs` that itself ran past the skip.
 */
describe("a job behind one that runs past a skipped ancestor", () => {
  const STATUS = /\b(always|cancelled|failure|success)\(\)/;

  test("says which results it accepts, in every workflow", () => {
    const skipped = readdirSync(DIR)
      .filter((file) => file.endsWith(".yml"))
      .flatMap((file) => {
        const jobs: Record<string, Job> = load(file).jobs;
        const needs = (name: string): string[] => [jobs[name]?.needs ?? []].flat();
        const ancestors = (name: string): string[] => needs(name).flatMap((n) => [n, ...ancestors(n)]);
        const hasStatus = (name: string): boolean => STATUS.test(String(jobs[name]?.if ?? ""));
        const runsPastASkip = (name: string): boolean =>
          hasStatus(name) && ancestors(name).some((a) => jobs[a]?.if !== undefined);
        return Object.keys(jobs)
          .filter((name) => !hasStatus(name) && ancestors(name).some(runsPastASkip))
          .map((name) => `${file}: ${name}`);
      });
    expect(skipped).toEqual([]);
  });
});
