/**
 * update-pr-final-verdict.test.ts — what an update pull request's green is allowed to
 * decide, and the fact that makes it a question.
 *
 * ## The failure this exists for
 *
 * A pull request's checks are planned from the DEFAULT branch's `checks`. The plan job
 * checks that branch out and runs `plan-checks.ts` there, and that is the design: it is
 * what stops a pull request adding a check, renaming one, or widening the secrets one
 * receives. An update pull request is the only one it costs: the tree it carries is the
 * release's, so the list that ran is the list the tree is LEAVING.
 *
 * That is invisible on the pull request. Every check is green, the list is not shown
 * anywhere, and the one case that matters — a release whose `config.yaml` drops a
 * `checks` entry, or drops them all — leaves a green measured against a shorter list, or
 * against no list at all, where the matrix is empty, the jobs are skipped, and the
 * aggregate reads `skipped` as a pass. Nothing about that failure announces itself later:
 * the base branch ends up on a release whose checks nothing ran.
 *
 * ## What is fixed here
 *
 * Two halves, because either alone is decoration. That the checks come from the default
 * branch (the workflow's own structure, not a comment), and that the update run refuses
 * to merge on a green that does not cover the tree it would put on the base branch
 * (`domain/machinery/final-verdict.ts`, and the run reading its answer before the wait
 * for the check). Plus the one place a reader looks for this: the pull request's body and
 * the comment that ends the run both say which CI the verdict rests on.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { checksVerdict, updateMergeVerdict, type ReleaseConfig } from "../../src/domain/machinery/final-verdict.ts";
import { planUpdate } from "../../src/domain/machinery/update-plan.ts";
import { OPENED_BY_LINE, openedByAgent, openedByFootnote, openedByValue } from "../../src/domain/work/opened-by.ts";
import { doneComment, SETUP_LINES_HEADING, updateBody, type UpdateReport } from "../../src/entrypoints/machinery/update-atomaton.ts";

/** The workflow that plans and runs a pull request's checks. */
const CHECK_WORKFLOW = ".github/workflows/atomaton-check.yml";

/** One release, as the plan reads it: path → content. */
function release(entries: Record<string, string>): Map<string, string> {
  return new Map(Object.entries(entries));
}

/** A release that ships this config.yaml, parsed by the boundary. */
function ships(config: unknown): ReleaseConfig {
  return { state: "read", config };
}

/** A pull request's body, rendered from a plan that replaced nothing and changed nothing. */
function reportFor(checks: ReturnType<typeof checksVerdict>): UpdateReport {
  const files = release({ ".github/atomaton/config.yaml": "checks: {}\n" });
  const plan = planUpdate("v1.0.0", "v1.1.0", files, files, files);
  return {
    plan,
    overwritten: [".github/atomaton/config.yaml"],
    removed: [],
    abandoned: [],
    modified: [],
    checks,
    definitionsDiff: "",
    instructionsChanged: false,
    configProblems: [],
    setupLinesToMove: [],
    hasEngineer: false,
  };
}

describe("the checks a pull request runs are planned from the default branch", () => {
  const workflow = Bun.YAML.parse(readFileSync(CHECK_WORKFLOW, "utf8")) as {
    jobs: Record<string, { steps: { name?: string; with?: { ref?: string }; run?: string }[] }>;
  };

  test("the plan job checks out the default branch, and reads the list from there", () => {
    const plan = workflow.jobs["plan-checks"];
    expect(plan, `${CHECK_WORKFLOW} has no plan-checks job, so nothing here is measured`).toBeDefined();
    const refs = plan!.steps.map((step) => step.with?.ref).filter((ref) => ref !== undefined);
    expect(refs).toContain("${{ github.event.repository.default_branch }}");
    // The same job is where the planner runs: the list it publishes is the one that
    // checkout's config.yaml declares, not the pull request's.
    const runs = plan!.steps.map((step) => step.run ?? "").join("\n");
    expect(runs).toContain("plan-checks.ts");
  });

  test("nothing in the plan job checks out the pull request's own tree", () => {
    // The half that makes the other half mean something: a plan job that also fetched
    // the head would be free to read the pull request's `checks`, and the fact would be
    // gone without any test failing.
    const plan = workflow.jobs["plan-checks"];
    const refs = plan!.steps.map((step) => step.with?.ref).filter((ref) => ref !== undefined);
    expect(refs.every((ref) => !ref!.includes("head"))).toBe(true);
  });
});

describe("an overwrite that empties `checks` is not judged by its own green", () => {
  test("this repository's own checks list, emptied, is a stop", () => {
    // The real config.yaml, not a fixture: the shape this file is about is the one this
    // repository would meet if a release ever shipped `checks: {}`.
    const config = Bun.YAML.parse(readFileSync(".github/atomaton/config.yaml", "utf8")) as unknown;
    expect((config as { checks?: { jobs?: unknown } }).checks?.jobs).toBeDefined();
    const emptied = ships({ ...(config as Record<string, unknown>), checks: {} });
    const verdict = checksVerdict(ships(config), emptied);
    expect(verdict.headDecides).toBe(false);
    expect(verdict.lost.length).toBeGreaterThan(0);
    expect(updateMergeVerdict({ localDifferences: 0, instructionsChanged: false, checks: verdict }).merge).toBe(false);
  });

  test("a release that keeps the same list is merged on its green", () => {
    const config = Bun.YAML.parse(readFileSync(".github/atomaton/config.yaml", "utf8")) as unknown;
    const verdict = checksVerdict(ships(config), ships(config));
    expect(verdict.headDecides).toBe(true);
    expect(updateMergeVerdict({ localDifferences: 0, instructionsChanged: false, checks: verdict }).merge).toBe(true);
  });
});

describe("the run reads the verdict from the releases, and merges only through it", () => {
  const source = readFileSync("src/entrypoints/machinery/update-atomaton.ts", "utf8");

  test("both `checks` declarations come out of the release assets, not out of this checkout", () => {
    // This tree's config.yaml is the one the overwrite is about to replace: asking it
    // would answer about the tree being left behind with the confidence of one about the
    // tree being made.
    expect(source).toContain("configOf(baseRelease.files.files");
    expect(source).toContain("configOf(targetRelease.files.files");
  });

  test("the status write and the validation dispatch come after the verdict, so nothing is vouched for around it", () => {
    const decided = source.indexOf("updateMergeVerdict(");
    expect(decided, "the run no longer asks `updateMergeVerdict`, so its vouching is unguarded").toBeGreaterThan(-1);
    const status = source.indexOf("writeProvenance(repo, sha", decided);
    expect(status, "the status is not written after the verdict").toBeGreaterThan(decided);
    expect(source.indexOf("dispatchPrValidation(repo, prNumber, branch, { askedByPerson: false, head", decided)).toBeGreaterThan(decided);
  });

  test("the run neither waits nor merges: that is the auto-merge job's", () => {
    for (const gone of ["waitForRequiredCheck", "executeMerge", "--watch"]) expect(source).not.toContain(gone);
  });
});

describe("the verdict says which CI it rests on, where a reader looks", () => {
  const decided = checksVerdict(
    ships({ checks: { jobs: [{ name: "verify" }] } }),
    ships({ checks: { jobs: [{ name: "verify" }] } }),
  );
  const stopped = checksVerdict(
    ships({ checks: { jobs: [{ name: "verify" }, { name: "test" }] } }),
    ships({ checks: { jobs: [{ name: "verify" }] } }),
  );

  test("the pull request's body names the default branch as the list that ran", () => {
    expect(updateBody(reportFor(decided))).toContain("default branch");
  });

  test("a body that will not be merged says so, and why, instead of promising a merge", () => {
    const body = updateBody(reportFor(stopped));
    expect(body).toContain("default branch");
    expect(body).toContain("`test`");
    expect(body).toContain("a person's to read and merge");
    expect(body).not.toContain("when they pass, the update merges it");
  });

  test("the comment that ends the run names it too, whichever state the run ends in", () => {
    const plan = reportFor(stopped).plan;
    for (const merging of [true, false]) {
      expect(doneComment(plan, 7, merging, stopped, false, false)).toContain("default branch");
    }
  });
});

describe("an update whose release changes the agent instructions", () => {
  const decides = checksVerdict(
    ships({ checks: { jobs: [{ name: "verify" }] } }),
    ships({ checks: { jobs: [{ name: "verify" }] } }),
  );

  test("says in the pull request and in the run's comment that the engineer takes them in and a person merges", () => {
    const report = { ...reportFor(decides), instructionsChanged: true };
    expect(updateBody(report)).toContain("`engineer` is started");
    expect(doneComment(report.plan, 7, false, decides, true, false)).toContain("`engineer` is started");
  });

  test("promises neither a merge nor the engineer while the diff is not all on the pull request", () => {
    for (const instructionsChanged of [true, false]) {
      // A diff longer than the body holds, with its comments not yet confirmed.
      const report = { ...reportFor(decides), instructionsChanged, definitionsDiff: "+line\n".repeat(20_000) };
      for (const text of [updateBody(report), doneComment(report.plan, 7, false, decides, instructionsChanged, true)]) {
        expect(text).toContain("does not merge it");
        expect(text).not.toContain("`engineer` is started");
        expect(text).not.toContain("merges it and closes");
        expect(text).not.toContain("it can merge");
      }
    }
  });
});

describe("setup_commands lines that have to move", () => {
  const checks = checksVerdict(ships({}), ships({}));

  test("the body names each line and where it goes", () => {
    const body = updateBody({
      ...reportFor(checks),
      setupLinesToMove: [{ command: "sudo apt-get install -y ffmpeg", reason: "sudo を使う" }],
    });
    expect(body).toContain(SETUP_LINES_HEADING);
    expect(body).toContain("`` sudo apt-get install -y ffmpeg `` → `environment.system_commands`");
  });

  test("there is no section when there is nothing to move", () => {
    expect(updateBody(reportFor(checks))).not.toContain(SETUP_LINES_HEADING);
  });
});

describe("the Opened by footnote on an update pull request body", () => {
  const checks = checksVerdict(ships({}), ships({}));
  const longDiff = "+line\n".repeat(20_000);
  const expected = openedByFootnote(openedByValue("engineer"));

  test("names engineer without origin-agent when engineer exists and the diff is complete", () => {
    for (const instructionsChanged of [true, false]) {
      const body = updateBody({ ...reportFor(checks), instructionsChanged, hasEngineer: true });
      expect(body.endsWith(expected)).toBe(true);
      expect(OPENED_BY_LINE.exec(body)?.[1]).toBe(openedByValue("engineer"));
      expect(openedByAgent(body)).toBe("engineer");
      expect(body).not.toContain("atomaton:origin-agent");
    }
  });

  test("is omitted when the project has no engineer definition or when the diff is incomplete", () => {
    expect(updateBody({ ...reportFor(checks), hasEngineer: false })).not.toContain("Opened by");
    expect(updateBody({ ...reportFor(checks), hasEngineer: true, definitionsDiff: longDiff })).not.toContain("Opened by");
    expect(updateBody({ ...reportFor(checks), hasEngineer: true, definitionsDiff: longDiff }, "confirmed").endsWith(expected)).toBe(true);
    expect(updateBody({ ...reportFor(checks), hasEngineer: true, definitionsDiff: longDiff }, "stale")).not.toContain("Opened by");
  });
});
