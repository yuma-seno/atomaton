/**
 * generated-workflow-expressions.test.ts — every `${{ }}` a generated workflow holds is
 * an expression GitHub Actions parses.
 *
 * ## The gap this closes
 *
 * `generated-workflow-syntax.test.ts` runs the generated files through two YAML parsers,
 * and both accept `${{ fromJSON(...) * 6 }}`: the FILE is YAML, the expression inside it
 * is not. GitHub parses the expressions too, and refuses the whole file at load time —
 * the run that starts is failed with zero jobs and no log line names the expression, so
 * `if:` and `timeout-minutes` never come into it. #1361 is where that cost a release:
 * a deploy workflow holding an arithmetic expression could not be dispatched at all.
 *
 * ## Why it sweeps `dist/` and not `.github/workflows/`
 *
 * `dist/` is what the next release hands an adopter, so a finding here is caught before
 * anyone receives it. `.github/workflows/` is this repository's APPLIED copy and lags by
 * design; a release that shipped a broken file is repaired there by the update, not by
 * a work pull request. What the sweep has to guarantee is that no such release leaves.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
  workflowConditionProblems,
  workflowExpressionProblems,
} from "../../src/domain/delivery/workflow-expressions.ts";

const WORKFLOWS = "dist/.github/workflows";

/** The generated workflows, sorted so a failure reads the same way twice. */
function generated(): string[] {
  return readdirSync(WORKFLOWS)
    .filter((name) => name.endsWith(".yml"))
    .sort();
}

describe("the expressions in the generated workflows", () => {
  test("are all ones GitHub Actions can parse", () => {
    const files = generated();
    expect(files.length, "the build should have written the workflows").toBeGreaterThan(0);

    const text = files.map((name) => readFileSync(join(WORKFLOWS, name), "utf8")).join("\n");
    expect(text.match(/\$\{\{/g)?.length ?? 0, "the scan is looking at expressions at all").toBeGreaterThan(100);

    expect(
      files.flatMap((name) => {
        const content = readFileSync(join(WORKFLOWS, name), "utf8");
        return [...workflowExpressionProblems(name, content), ...workflowConditionProblems(name, content)];
      }),
    ).toEqual([]);
  });

  /**
   * The half that makes the first worth anything: the same call has to reject the line
   * the release died on, put back into the file it was in. A scan that accepted
   * everything would pass the sweep above on the incident's own asset.
   */
  test("reject the arithmetic expression the release stopped on", () => {
    const name = "atomaton-deploy.yml";
    const correct = "${{ fromJSON(needs.plan-deploy.outputs.wait_attempts) }}";
    const text = readFileSync(join(WORKFLOWS, name), "utf8");
    expect(text, "the plan no longer publishes the poll budget as an output").toContain(correct);

    const found = workflowExpressionProblems(
      name,
      text.replace(correct, "${{ fromJSON(needs.plan-deploy.outputs.wait_minutes) * 6 }}"),
    );
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("`*` at column");
    expect(found[0]).toContain("is not a GitHub Actions operator");
  });

  /** An `if:` that mixes `${{ }}` with bare text is always true; the sweep must see it. */
  test("reject an if: that mixes ${{ }} with bare text", () => {
    const name = "atomaton-validate-pr.yml";
    const correct = "inputs.asked_by_person != 'true'";
    const text = readFileSync(join(WORKFLOWS, name), "utf8");
    expect(text, "the step's if: no longer ends with the bare term").toContain(correct);

    const found = workflowConditionProblems(name, text.replace(correct, "${{ inputs.asked_by_person }} != 'true'"));
    expect(found).toHaveLength(1);
    expect(found[0]).toContain("Hand the node back");
  });
});
