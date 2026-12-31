import { describe, expect, test } from "bun:test";
import { checksVerdict, updateMergeVerdict, type ReleaseConfig } from "./final-verdict.ts";

/** A release that ships this config.yaml, parsed. */
function ships(config: unknown): ReleaseConfig {
  return { state: "read", config };
}

/** A config.yaml's `checks`, as the boundary hands it over once parsed. */
function configWith(jobs: string[], extra: Record<string, unknown> = {}): ReleaseConfig {
  return ships({ checks: { jobs: jobs.map((name) => ({ name })), ...extra } });
}

describe("which CI an update's final judgement rests on", () => {
  test("the same entries on both sides: the head's green is the verdict", () => {
    const verdict = checksVerdict(configWith(["verify"]), configWith(["verify"]));
    expect(verdict.headDecides).toBe(true);
    expect(verdict.lost).toEqual([]);
    expect(verdict.why).toBe("");
  });

  test("the answer names the default branch, because that is the surprising half", () => {
    const verdict = checksVerdict(configWith(["verify"]), configWith(["verify"]));
    expect(verdict.basis).toContain("default branch");
    expect(verdict.basis).toContain("same entries");
  });

  test("a release that drops an entry leaves a green that is not the final verdict", () => {
    const verdict = checksVerdict(configWith(["verify", "e2e"]), configWith(["verify"]));
    expect(verdict.headDecides).toBe(false);
    expect(verdict.lost).toEqual(["e2e"]);
    expect(verdict.why).toContain("`e2e`");
  });

  test("a release that drops every entry — the emptied `checks` — is the same stop", () => {
    // The dangerous shape: no entries means no check job runs at all, and the
    // aggregate reads a skipped matrix as a pass.
    for (const emptied of [configWith([]), ships({ checks: {} }), ships({ checks: { jobs: [] } })]) {
      const verdict = checksVerdict(configWith(["verify", "test"]), emptied);
      expect(verdict.headDecides, JSON.stringify(emptied)).toBe(false);
      expect(verdict.lost).toEqual(["verify", "test"]);
      expect(verdict.why).toContain("`verify` and `test`");
    }
  });

  test("an entry the release adds does not stop the merge", () => {
    const verdict = checksVerdict(configWith(["verify"]), configWith(["verify", "e2e"]));
    expect(verdict.headDecides).toBe(true);
    expect(verdict.basis).toContain("`e2e`");
    expect(verdict.basis).toContain("once this lands");
  });

  test("a project's own workflow runs from the pull request's tree, so nothing is lost", () => {
    const own = ships({ checks: { your_workflow: "ci.yml" } });
    for (const [base, target] of [
      [own, own],
      [own, configWith(["verify"])],
      [configWith(["verify"]), own],
    ] as const) {
      const verdict = checksVerdict(base, target);
      expect(verdict.headDecides).toBe(true);
      expect(verdict.lost).toEqual([]);
      expect(verdict.basis).toContain("checks.your_workflow");
    }
  });

  test("a config.yaml that could not be read is not a list of nothing", () => {
    const broken: ReleaseConfig = { state: "broken" };
    for (const [base, target] of [
      [broken, configWith(["verify"])],
      [configWith(["verify"]), broken],
    ] as const) {
      const verdict = checksVerdict(base, target);
      expect(verdict.headDecides).toBe(false);
      expect(verdict.basis).toContain("not known");
      expect(verdict.why).toContain("could not be read");
    }
  });

  test("a release that ships no config.yaml declares nothing — which can be a loss", () => {
    // The overwrite deletes what only the older release shipped, so a target that drops
    // the file empties this tree's `checks`; a base that never shipped one never touched
    // it. The two are the same absence read in two directions.
    const absent: ReleaseConfig = { state: "absent" };
    const drops = checksVerdict(configWith(["verify"]), absent);
    expect(drops.headDecides).toBe(false);
    expect(drops.lost).toEqual(["verify"]);

    const neverHad = checksVerdict(absent, configWith(["verify"]));
    expect(neverHad.headDecides).toBe(true);
    expect(neverHad.lost).toEqual([]);
  });

  test("a `checks` list this cannot compare is refused rather than read as empty", () => {
    for (const brokenConfig of [{ checks: { jobs: "verify" } }, { checks: { jobs: [{ runs_on: "x" }] } }, { checks: 7 }]) {
      const broken = ships(brokenConfig);
      const verdict = checksVerdict(configWith(["verify"]), broken);
      expect(verdict.headDecides, JSON.stringify(brokenConfig)).toBe(false);
      expect(verdict.why).not.toBe("");
    }
  });

  test("a changes entry keeps the two jobs apart", () => {
    // `checks.jobs` is one job here and the switch to a list of them is the other; the
    // green in between was planned from the first, so it decides nothing about the second.
    const verdict = checksVerdict(ships({}), configWith(["verify"]));
    expect(verdict.headDecides).toBe(true);
    expect(verdict.lost).toEqual([]);
  });
});

describe("whether the machinery merges the update pull request", () => {
  const decides = checksVerdict(configWith(["verify"]), configWith(["verify"]));
  const doesNot = checksVerdict(configWith(["verify"]), configWith([]));

  test("nothing replaced and a green that covers this tree: merge", () => {
    expect(updateMergeVerdict({ localDifferences: 0, instructionsChanged: false, checks: decides })).toEqual({ merge: true, why: "" });
  });

  test("a replaced path holds the merge back, and says which work it waits for", () => {
    const decision = updateMergeVerdict({ localDifferences: 2, instructionsChanged: false, checks: decides });
    expect(decision.merge).toBe(false);
    expect(decision.why).toContain("2 path(s)");
    expect(decision.why).toContain("follow-up");
  });

  test("a definitions' diff that is not all on the pull request holds it back", () => {
    const decision = updateMergeVerdict({ localDifferences: 0, instructionsChanged: false, diffIncomplete: true, checks: decides });
    expect(decision.merge).toBe(false);
    expect(decision.why).toContain("diff");
  });

  test("a green planned from a list the release drops holds it back too", () => {
    const decision = updateMergeVerdict({ localDifferences: 0, instructionsChanged: false, checks: doesNot });
    expect(decision.merge).toBe(false);
    expect(decision.why).toBe(doesNot.why);
  });

  test("a release that changes what the agents are instructed by is a person's to merge", () => {
    const decision = updateMergeVerdict({ localDifferences: 0, instructionsChanged: true, checks: decides });
    expect(decision.merge).toBe(false);
    expect(decision.why).toContain("a person merges");
  });

  test("both at once: the replaced path is what the run says first", () => {
    const decision = updateMergeVerdict({ localDifferences: 1, instructionsChanged: false, checks: doesNot });
    expect(decision.merge).toBe(false);
    expect(decision.why).toContain("follow-up");
  });
});
