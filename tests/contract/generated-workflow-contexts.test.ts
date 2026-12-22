/**
 * generated-workflow-contexts.test.ts — no generated workflow reads a context in a key
 * GitHub does not offer it in. v0.45.21 shipped `jobs.<id>.env` holding `runner.temp`;
 * GitHub refused every such workflow with zero jobs. Sweeps `dist/`, what a release ships.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { workflowContextProblems } from "../../src/domain/delivery/workflow-contexts.ts";

const WORKFLOWS = "dist/.github/workflows";
const files = readdirSync(WORKFLOWS).filter((name) => name.endsWith(".yml")).sort();

describe("the contexts in the generated workflows", () => {
  test("are all ones GitHub offers in the key that holds them", () => {
    expect(files.length).toBeGreaterThan(0);
    expect(
      files.flatMap((name) => workflowContextProblems(name, Bun.YAML.parse(readFileSync(`${WORKFLOWS}/${name}`, "utf8")))),
    ).toEqual([]);
  });

  test("reject the job-level env v0.45.21 shipped", () => {
    const workflow = Bun.YAML.parse(`
jobs:
  patrol:
    runs-on: ubuntu-latest
    env:
      ATOMATON_GH_CALLS_FILE: \${{ runner.temp }}/gh-calls.jsonl
    steps:
      - run: echo \${{ runner.temp }}
`);
    const problems = workflowContextProblems("atomaton-patrol.yml", workflow);
    expect(problems.length).toBe(1);
    expect(problems[0]).toContain("runner");
  });

  test("reject runner in runs-on and secrets in if, and accept needs in if", () => {
    const workflow = Bun.YAML.parse(`
jobs:
  a:
    runs-on: \${{ runner.os }}
    if: \${{ secrets.X != '' && needs.b.result == 'success' }}
`);
    expect(workflowContextProblems("w.yml", workflow).length).toBe(2);
  });
});
