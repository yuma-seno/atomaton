import { describe, expect, test } from "bun:test";
import { workflowConditionProblems, workflowExpressionProblems } from "./workflow-expressions.ts";

/**
 * What the scan must tell apart: arithmetic, which GitHub rejects the whole file for,
 * from characters that are part of the language. Both halves are the test — a scan that
 * reported every `*` would fail the object filter, and one that reported none would pass
 * the expression the release died on.
 */
describe("an expression GitHub cannot parse", () => {
  test("is reported with the character, its column and the expression", () => {
    const text = "    timeout-minutes: ${{ fromJSON(needs.plan.outputs.wait_minutes) * 6 }}\n";
    expect(workflowExpressionProblems("atomaton-deploy.yml", text)).toEqual([
      "atomaton-deploy.yml:1: `*` at column 44 is not a GitHub Actions operator " +
        "in `fromJSON(needs.plan.outputs.wait_minutes) * 6`",
    ]);
  });

  test("is reported on the line it sits on, in a file with many", () => {
    const text = [
      "jobs:",
      "  a:",
      "    if: ${{ always() }}",
      "    env:",
      "      BUDGET: ${{ fromJSON(needs.plan.outputs.wait) / 2 }}",
    ].join("\n");
    const found = workflowExpressionProblems("w.yml", text);
    expect(found).toHaveLength(1);
    expect(found[0]).toStartWith("w.yml:5: `/` at column 36");
  });

  test("reports every character the language has no operator for", () => {
    for (const operator of ["+", "-", "*", "/", "%"]) {
      const text = `  x: \${{ a ${operator} b }}`;
      expect(workflowExpressionProblems("w.yml", text), `\`${operator}\` is not an operator`).toHaveLength(1);
    }
  });

  test("reports a string literal that is never closed", () => {
    const found = workflowExpressionProblems("w.yml", "  x: ${{ contains(a, 'b) }}");
    expect(found[0]).toContain("is never closed");
  });
});

describe("an expression GitHub parses", () => {
  test("keeps the object filter's asterisk", () => {
    const text = "  x: ${{ join(github.event.issue.labels.*.name, ', ') }}";
    expect(workflowExpressionProblems("w.yml", text)).toEqual([]);
  });

  test("keeps an asterisk inside a string literal", () => {
    expect(workflowExpressionProblems("w.yml", "  x: ${{ contains(a, 'a * b') }}")).toEqual([]);
  });

  test("keeps a hyphen inside a property name", () => {
    expect(workflowExpressionProblems("w.yml", "  x: ${{ needs.plan-deploy.outputs.wait_attempts }}")).toEqual([]);
  });

  test("keeps every operator the language has, and a folded expression", () => {
    const text = [
      "  if: ${{",
      "    (always() && !cancelled())",
      "    && needs.plan-deploy.outputs.w1 != '[]'",
      "    && (needs.deploy-w1.result == 'success' || needs.deploy-w1.result == 'skipped')",
      "    && !startsWith(github.ref, 'refs/tags/')",
      "    && fromJSON(matrix.timeout_minutes) > 0 && fromJSON(matrix.timeout_minutes) <= 60",
      "  }}",
    ].join("\n");
    expect(workflowExpressionProblems("w.yml", text)).toEqual([]);
  });

  test("keeps a sign that is part of a number", () => {
    expect(workflowExpressionProblems("w.yml", "  x: ${{ fromJSON(a) > 1e+3 && fromJSON(b) >= -1 }}")).toEqual([]);
  });

  test("keeps text that holds no expression at all", () => {
    expect(workflowExpressionProblems("w.yml", "run: bun run ./x.ts --repo ${ATOMATON_REPO}\n")).toEqual([]);
  });
});

describe("an if: that mixes ${{ }} with bare text", () => {
  const workflow = (condition: string, run = "echo hi") =>
    ["jobs:", "  a:", "    steps:", "      - name: Step one", `        if: ${condition}`, `        run: ${run}`].join("\n");

  test("is reported with the job, step index and name", () => {
    const found = workflowConditionProblems("w.yml", workflow("${{ inputs.x }} != 'true'"));
    expect(found).toHaveLength(1);
    expect(found[0]).toContain('w.yml: job a step 0 "Step one"');
  });

  test("is reported on a job and in a folded multi-line value", () => {
    const text = ["jobs:", "  a:", "    if: >-", "      always() &&", "      ${{ inputs.x }} != 'true'", "    steps: []"].join("\n");
    expect(workflowConditionProblems("w.yml", text)).toHaveLength(1);
  });

  test("says nothing about a file that is not YAML", () => {
    expect(workflowConditionProblems("w.yml", "jobs: [unclosed\n  - : :\n")).toEqual([]);
  });

  test("passes a wholly wrapped, a bare, and a run-only expression", () => {
    expect(workflowConditionProblems("w.yml", workflow("${{ inputs.x != 'true' }}"))).toEqual([]);
    expect(workflowConditionProblems("w.yml", workflow("inputs.x != 'true'"))).toEqual([]);
    expect(workflowConditionProblems("w.yml", workflow("always()", "echo ${{ inputs.x }}"))).toEqual([]);
  });
});
