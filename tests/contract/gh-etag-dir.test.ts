/**
 * gh-etag-dir.test.ts — which jobs keep REST answers to ask again with `If-None-Match`.
 *
 * A body in the store is what a decision reads on the next 304, so a job where code from
 * the checked-out tree runs as the runner's user must not have one: that code could write
 * it (`src/adapters/github/gh-conditional.ts`). Read from the generated workflows, so a
 * job added later is held to it without anyone remembering to.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { GH_ETAG_DIR_ENV } from "../../src/adapters/github/gh-conditional.ts";
import { WAVE_SLOTS } from "../../src/domain/delivery/wave-plan.ts";
import { buildAgentEnv } from "../../src/entrypoints/machinery/lib/agent-env.ts";

interface Step {
  run?: string;
  env?: Record<string, string>;
}
interface Job {
  steps?: Step[];
  env?: Record<string, string>;
}

const WORKFLOWS = "dist/.github/workflows";

const jobs = readdirSync(WORKFLOWS)
  .filter((file) => file.endsWith(".yml"))
  .sort()
  .flatMap((file) => {
    const workflow = Bun.YAML.parse(readFileSync(`${WORKFLOWS}/${file}`, "utf8")) as { jobs?: Record<string, Job> };
    return Object.entries(workflow.jobs ?? {})
      .filter(([, job]) => job.steps !== undefined)
      .map(([name, job]) => ({ key: `${file}:${name}`, job }));
  });

const makesStore = (job: Job): boolean => (job.steps ?? []).some((step) => step.run?.includes(GH_ETAG_DIR_ENV) ?? false);

/** A step that runs what the project declared: its environment setup, or its own commands. */
function runsProjectCommands(job: Job): boolean {
  return (job.steps ?? []).some((step) => step.run?.includes("run-environment-setup.ts") || "ATOMATON_COMMANDS" in { ...job.env, ...step.env });
}

/** The jobs with no store, and only these. */
const WITHOUT_STORE = [
  "atomaton-check.yml:atomaton-tools",
  ...WAVE_SLOTS.map((w) => `atomaton-check.yml:checks-w${w}`),
  ...WAVE_SLOTS.map((w) => `atomaton-check.yml:credentialled-checks-w${w}`),
  ...WAVE_SLOTS.map((w) => `atomaton-deploy.yml:deploy-w${w}`),
].sort();

/**
 * Jobs that run the project's environment setup and still keep a store, with the reason.
 *
 * The runner's `run` runs the environment setup from the work tree as this user. That
 * code can already write `GITHUB_ENV`, and so every later step's environment -- the same
 * premise `ATOMATON_GH_CALLS_FILE` stands on -- so a store adds nothing it could not
 * already do. The agent and its tool servers run as another user, the store is `0700`,
 * and the agent's environment does not name it (below).
 */
const SETUP_WITH_STORE: Record<string, string> = {
  "atomaton-runner.yml:run": "setup already writes GITHUB_ENV as this user; the agent runs as another user",
};

describe("the store of kept REST answers", () => {
  test("every job but these makes one", () => {
    expect(jobs.length).toBeGreaterThan(20);
    expect(jobs.filter(({ job }) => !makesStore(job)).map(({ key }) => key).sort()).toEqual(WITHOUT_STORE);
  });

  test("a job that runs project commands makes none, but for the reasons given", () => {
    for (const { key, job } of jobs.filter(({ job }) => runsProjectCommands(job))) {
      if (key in SETUP_WITH_STORE) continue;
      expect(makesStore(job), `${key} runs project commands and keeps REST answers`).toBe(false);
    }
    for (const key of Object.keys(SETUP_WITH_STORE)) {
      expect(jobs.find((j) => j.key === key)?.job, `${key} is still a job`).toBeDefined();
    }
  });

  test("the agent's tool servers are not told where it is", () => {
    const names = buildAgentEnv({ [GH_ETAG_DIR_ENV]: "/tmp/gh-etag" }, { toolCache: "/t", runDir: "/r" }).map((entry) => entry.split("=")[0]);
    expect(names.length).toBeGreaterThan(5);
    expect(names).not.toContain(GH_ETAG_DIR_ENV);
  });

  test("it is made 0700 under the runner's temp, and named only when this step made it", () => {
    for (const { key, job } of jobs.filter(({ job }) => makesStore(job))) {
      const step = job.steps!.find((s) => s.run?.includes(GH_ETAG_DIR_ENV))!.run!;
      expect(step, key).toContain(
        `if mkdir -m 700 "\${RUNNER_TEMP}/gh-etag"; then echo "${GH_ETAG_DIR_ENV}=\${RUNNER_TEMP}/gh-etag" >> "$GITHUB_ENV"; fi`,
      );
    }
  });
});
