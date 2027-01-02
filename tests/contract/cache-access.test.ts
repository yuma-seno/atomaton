import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CONFIG_FILE, MACHINERY_ROOT_VAR, TOOL_PACKAGES_FILE } from "../../src/domain/machinery/machinery-layout.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

/**
 * A pull request's code must not write a cache that a later run restores (#2503). CI is
 * dispatched on the default branch, so what its jobs save lands where every run reads.
 *
 * A job that only runs the pull request's code declares `cache-mode: read`, which GitHub
 * enforces on the job's token. The agent's job has to save, so it saves before that code
 * first runs and nothing of it saves afterwards.
 */

type Step = { id?: string; name?: string; uses?: string; run?: string; if?: string; with?: Record<string, unknown> };
type Job = { "cache-mode"?: string; steps?: Step[] };

const WORKFLOWS = "dist/.github/workflows";
const AGENT_JOB = "atomaton-runner.yml run";

const jobs: [string, Job][] = readdirSync(WORKFLOWS)
  .filter((file) => file.startsWith("atomaton-") && file.endsWith(".yml"))
  .sort()
  .flatMap((file) => {
    const workflow = Bun.YAML.parse(readFileSync(join(WORKFLOWS, file), "utf8")) as { jobs?: Record<string, Job> };
    return Object.entries(workflow.jobs ?? {}).map(([name, job]): [string, Job] => [`${file} ${name}`, job]);
  });

/** A checkout of a pull request's head with no `path:` makes it the tree the job's commands run in. */
const runsPullRequestCode = ({ steps = [] }: Job): boolean =>
  steps.some(
    (step) =>
      step.uses?.startsWith("actions/checkout@") === true &&
      step.with?.path === undefined &&
      /pr_head|inputs\.branch|refs\/pull|pull_request\.head|head_ref/.test(String(step.with?.ref ?? "")),
  );

describe("a job that runs a pull request's code", () => {
  test("may only read the cache, and no other job's cache access is changed", () => {
    const expected = jobs
      .filter(([name, job]) => name !== AGENT_JOB && runsPullRequestCode(job))
      .map(([name]) => [name, "read"]);
    expect(expected.map(([name]) => name)).toContain("atomaton-check.yml checks-w1");
    expect(expected.map(([name]) => name)).toContain("atomaton-check.yml atomaton-tools");

    const declared = jobs.flatMap(([name, job]) => (job["cache-mode"] === undefined ? [] : [[name, job["cache-mode"]]]));
    expect(declared).toEqual(expected);
  });
});

describe("the agent's job", () => {
  const steps = jobs.find(([name]) => name === AGENT_JOB)?.[1].steps ?? [];
  const indexOf = (name: string): number => steps.findIndex((step) => step.name === name);
  /** Where the pull request's code first runs. */
  const projectSetup = indexOf("Run configured environment setup");
  const systemSetup = indexOf("Run configured system setup");

  const restoreOf = (path: string): number =>
    steps.findIndex((step) => step.uses === "actions/cache/restore@v4" && String(step.with?.path).includes(path));
  const saveOf = (path: string): number =>
    steps.findIndex((step) => step.uses === "actions/cache/save@v4" && String(step.with?.path).includes(path));

  test("has no step that saves a cache once the pull request's code has run, post processing included", () => {
    // Every action is listed, because one that saves in its post step looks like any other.
    expect([...new Set(steps.flatMap((step) => (step.uses === undefined ? [] : [step.uses])))].sort()).toEqual([
      "actions/cache/restore@v4",
      "actions/cache/save@v4",
      "actions/checkout@v4",
      "actions/upload-artifact@v4",
      "oven-sh/setup-bun@v2",
    ]);
    expect(steps.find((step) => step.uses === "oven-sh/setup-bun@v2")?.with?.["no-cache"]).toBe(true);
    expect(steps.slice(projectSetup).filter((step) => step.uses === "actions/cache/save@v4")).toEqual([]);
  });

  for (const [what, path] of [
    ["the MCP server package downloads", "~/.npm"],
    ["the reranker model", "atomaton-transformers"],
    ["the environment extras", "steps.environment-extras.outputs.cache-paths"],
  ] as const) {
    test(`saves ${what} on a miss, after the system setup and before the pull request's code`, () => {
      const restore = steps[restoreOf(path)];
      const at = saveOf(path);
      const save = steps[at];
      expect(save, "a save of its own").toBeDefined();
      expect(at).toBeGreaterThan(systemSetup);
      expect(at).toBeLessThan(projectSetup);
      expect(save?.with?.path).toBe(restore?.with?.path);
      expect(save?.with?.key).toBe(restore?.with?.key);
      expect(restore?.id, "the restore is asked whether it hit").toBeDefined();
      expect(save?.if ?? "").toContain(`steps.${restore?.id}.outputs.cache-hit != 'true'`);
    });
  }

  // `hashFiles` sees only the work tree, and the machinery has left it by now: keyed
  // that way, the key never changes and the first save is the only one there is.
  test("keys the npm cache on both package lists the run installs from", () => {
    const key = String(steps[restoreOf("~/.npm")]?.with?.key ?? "");
    const [, id, name] = /\$\{\{ steps\.([\w-]+)\.outputs\.([\w-]+) \}\}/.exec(key) ?? [];
    const script = steps.find((step) => step.id !== undefined && step.id === id)?.run;
    expect(script, `a step that computes the key, instead of ${key}`).toBeDefined();

    /** `shipped` is the release's `packages.json`, `declared` is the project's `tools.packages`. */
    const keyFor = (shipped: string, declared: string): string | undefined => {
      const root = mkdtempSync(join(tmpdir(), "npm-cache-key-"));
      try {
        cpSync("dist/.github", join(root, ".github"), { recursive: true });
        writeFileSync(join(root, TOOL_PACKAGES_FILE), JSON.stringify({ npm: [shipped] }));
        writeFileSync(join(root, CONFIG_FILE), JSON.stringify({ tools: { packages: { npm: [declared] } } }));
        const output = join(root, "output");
        const { status, stderr } = spawnSync("bash", ["-eo", "pipefail", "-c", script ?? ""], {
          cwd: root,
          env: { ...hermeticEnv(), [MACHINERY_ROOT_VAR]: root, GITHUB_OUTPUT: output },
          encoding: "utf8",
        });
        expect(status, stderr).toBe(0);
        const value = readFileSync(output, "utf8")
          .split("\n")
          .find((line) => line.startsWith(`${name}=`));
        expect(value, `an output named ${name}`).toBeDefined();
        return value;
      } finally {
        rmSync(root, { recursive: true, force: true });
      }
    };

    const before = keyFor("a", "c");
    expect(keyFor("a", "c")).toBe(before);
    expect(keyFor("b", "c"), "the shipped list changed").not.toBe(before);
    expect(keyFor("a", "d"), "the project's list changed").not.toBe(before);
  });

  // An entry saved under the model name alone may hold half a model, and a fallback key
  // would restore it into the directory saved under the new one.
  test("restores the reranker model by its exact key, with no fallback", () => {
    expect(steps[restoreOf("atomaton-transformers")]?.with?.["restore-keys"]).toBeUndefined();
  });

  // The search server loads the model while the agent runs, which is after the save.
  test("downloads the reranker model itself on a miss, and saves it only when that succeeded", () => {
    const fetchAt = steps.findIndex((step) => step.run?.includes("fetch-reranker.ts") === true);
    const fetch = steps[fetchAt];
    expect(fetch, "a step that downloads the model").toBeDefined();
    expect(fetchAt).toBeGreaterThan(restoreOf("atomaton-transformers"));
    expect(fetchAt).toBeLessThan(saveOf("atomaton-transformers"));
    expect(fetch?.id).toBeDefined();
    expect(steps[saveOf("atomaton-transformers")]?.if ?? "").toContain(`steps.${fetch?.id}.outcome == 'success'`);
  });
});
