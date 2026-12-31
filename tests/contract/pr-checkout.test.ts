/**
 * Pins the pull-request checkout to the script that owns it (#301).
 *
 * The re-label target must be the tip the step fetched, not the job-start snapshot: when
 * it was the snapshot (`HEAD`, the detached `refs/pull/N/head` that `actions/checkout` took),
 * a push landing between job start and this step left the worktree on the stale head while
 * `fetch-events` built the diff from the API's current head — the reviewer's two halves of
 * one evidence base, disagreeing within one run.
 *
 * That behaviour lives in `checkout-pr-branch.ts` now, and it is measured there against a
 * real remote: `src/entrypoints/machinery/checkout-branch.test.ts` builds a clone detached
 * one commit behind its origin and requires the checkout to come out one commit ahead, on
 * a named branch. A `toContain` over a shell body could only ever have asserted the shape
 * of the command that did it.
 *
 * What is left for this file is the half only the generated workflow can answer: that the
 * step runs that script, from the machinery checkout, with the resolution feeding it.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { name?: string; run?: string; if?: string; "continue-on-error"?: unknown; env?: Record<string, string> };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

describe("the pull-request checkout is the script its behaviour is tested in (#301)", () => {
  const workflow = Bun.YAML.parse(
    readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8"),
  ) as WorkflowDocument;

  const steps = Object.values(workflow.jobs ?? {}).flatMap((job) => job.steps ?? []);
  const checkout = steps.find((s) => s.name === "Check out the pull request's head branch");

  test("the step runs checkout-pr-branch.ts from the machinery", () => {
    expect(checkout, "the PR checkout step must exist").toBeDefined();
    expect(checkout?.run ?? "").toContain(".github/atomaton-runtime/scripts/checkout-pr-branch.ts");
  });

  test("and no longer carries a git invocation of its own", () => {
    for (const command of ["git fetch", "git checkout", "GITHUB_ENV"]) {
      expect(checkout?.run ?? "", `${command} belongs to the script`).not.toContain(command);
    }
  });

  test("the branch it is given is the one the resolution step read", () => {
    expect(checkout?.env?.BRANCH_NAME ?? "", "fed by resolve-pr-branch.ts").toContain("steps.pr-branch.outputs.branch");
  });

  test("a branch step that fails keeps the agent from starting (#2536)", () => {
    const guarded = steps.filter((s) => /pull request's head branch/.test(s.name ?? ""));
    expect(guarded).toHaveLength(2);
    for (const step of guarded) expect(step["continue-on-error"]).toBeUndefined();
    const agent = steps.find((s) => s.name === "Run agent");
    expect(agent, "the agent step must exist").toBeDefined();
    // A status function in `if:` would run the step after an earlier one failed.
    expect(agent?.if ?? "").not.toMatch(/(always|failure|cancelled)\(\)/);
  });
});
