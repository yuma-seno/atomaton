import { describe, expect, test } from "bun:test";
import { workflowLoadProblems } from "./workflow-load.ts";

const PATH = ".github/workflows/atomaton-x.yml";
const problemsOf = (content: string, path = PATH) => workflowLoadProblems([{ path, content }]);

describe("a workflow GitHub would not load", () => {
  test.each([
    ["broken YAML", "jobs: [a\n", "not valid YAML"],
    ["no jobs", "name: x\n", "not a workflow"],
    ["an empty job", "jobs:\n  a:\n", "not a workflow"],
    ["a context its key lacks", "jobs:\n  a:\n    env:\n      X: ${{ runner.temp }}\n", "`runner` context"],
    ["an operator the language lacks", "jobs:\n  a:\n    steps:\n      - run: echo ${{ 1 + 1 }}\n", "not a GitHub Actions operator"],
  ])("is named with its reason: %s", (_name, content, reason) => {
    const problems = problemsOf(content);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain(PATH);
    expect(problems[0]).toContain(reason);
  });

  test("only workflow files are read", () => {
    expect(problemsOf("jobs: [a\n", ".github/atomaton-runtime/scripts/a.ts")).toEqual([]);
  });
});
