/**
 * runner-preflight-and-warnings.test.ts — what a self-hosted runner is told before it fails.
 *
 * The generated workflows are read from `dist/`, as the other contract tests do.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

interface Step {
  name?: string;
  run?: string;
  env?: Record<string, string>;
}
type Workflow = { jobs: Record<string, { steps?: Step[] }> };

function workflow(file: string): Workflow {
  return Bun.YAML.parse(readFileSync(`dist/.github/workflows/${file}`, "utf8")) as Workflow;
}

describe("the agent job checks the image before its work", () => {
  const steps = workflow("atomaton-runner.yml").jobs.run!.steps!;

  test("it follows the reused-runner check and lists every missing tool at once", () => {
    const first = steps[1]!;
    expect(first.run).toContain("command -v");
    for (const tool of ["sudo", "useradd", "visudo", "setfacl", "git", "gh", "jq", "curl", "node", "npm", "pip3"]) {
      expect(first.run, tool).toMatch(new RegExp(`\\b${tool}\\b`));
    }
    // It collects before it fails: one `exit 1` after the loop, none inside it.
    expect(first.run!.indexOf("exit 1")).toBeGreaterThan(first.run!.indexOf("done"));
    expect(first.run).toContain("image");
  });
});

describe("validate-pr warns about the runner variables", () => {
  const steps = workflow("atomaton-validate-pr.yml").jobs.validate!.steps!;
  const warn = steps.find((step) => step.run?.includes("warn-runs-on"));

  test("the step exists, takes the three variables, and cannot fail the job", () => {
    expect(warn).toBeDefined();
    for (const name of ["ATOMATON_RUNS_ON", "ATOMATON_RUNS_ON_AGENT", "ATOMATON_RUNS_ON_WATCH"]) {
      expect(warn!.env?.[name], name).toBe(`\${{ vars.${name} }}`);
    }
    expect(warn!.env?.REPO_PRIVATE).toContain("github.event.repository.private");
    expect(warn!.run).toContain("|| true");
  });
});
