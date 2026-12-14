import { describe, expect, test } from "bun:test";
import { planUpdate, verdictSentence } from "./update-plan.ts";

/**
 * The classification an overwrite is priced by.
 *
 * `localDifferences` is the whole of it: the paths where this tree differs from the
 * release it came from, which are the paths an overwrite would replace. Everything
 * else the plan says is about the two releases — what upstream changed, what it
 * dropped — and none of it decides anything on its own.
 */

/** Fixture builders: content is just text; equality is what the plan reads. */
const base = (content: string) => new Map([["in", content]]);
const target = (content: string) => new Map([["in", content]]);
const ours = (content: string | undefined) => (content === undefined ? new Map() : new Map([["in", content]]));

describe("where this tree differs from its release", () => {
  test("a tree that kept the release's copy differs nowhere", () => {
    const plan = planUpdate("v1", "v2", base("old"), target("new"), ours("old"));
    expect(plan.localDifferences).toEqual([]);
    expect(plan.take).toEqual(["in"]);
  });

  test("a file the adopter edited is a local difference, whatever upstream did", () => {
    const unchangedUpstream = planUpdate("v1", "v2", base("old"), target("old"), ours("edited"));
    expect(unchangedUpstream.localDifferences.map((entry) => entry.path)).toEqual(["in"]);

    const movedUpstream = planUpdate("v1", "v2", base("old"), target("new"), ours("edited"));
    expect(movedUpstream.localDifferences.map((entry) => entry.path)).toEqual(["in"]);
  });

  test("a file the adopter deleted is a local difference", () => {
    const plan = planUpdate("v1", "v2", base("old"), target("new"), ours(undefined));
    expect(plan.localDifferences.map((entry) => entry.path)).toEqual(["in"]);
  });

  test("a file of the adopter's standing where the release starts shipping one is a local difference", () => {
    const plan = planUpdate("v1", "v2", new Map(), new Map([["new.ts", "hi"]]), new Map([["new.ts", "mine"]]));
    expect(plan.localDifferences.map((entry) => entry.path)).toEqual(["new.ts"]);
    expect(plan.add).toEqual([]);
  });

  test("a change the adopter made to exactly the target's content still differs from the release they came from", () => {
    // The overwrite would write the same bytes it finds, so nothing is lost — but the
    // classification is "differs from the release this tree came from", and the
    // first-stage check recomputes it the same way.
    const plan = planUpdate("v1", "v2", base("old"), target("new"), ours("new"));
    expect(plan.localDifferences.map((entry) => entry.path)).toEqual(["in"]);
  });

  test("a file the adopter deleted where upstream dropped it too is still a difference, and costs nothing", () => {
    // The classification is "differs from the release this tree came from", and a
    // deletion does. The overwrite would write nothing here, so the stop is cautious
    // rather than protective — the safe side of a valve that must not guess.
    const plan = planUpdate("v1", "v2", base("old"), new Map(), ours(undefined));
    expect(plan.localDifferences.map((entry) => entry.path)).toEqual(["in"]);
    expect(plan.delete).toEqual([]);
  });

  test("`merge` and `keep` are kinds of difference, and every one of them is a local difference", () => {
    const baseFiles = new Map([
      ["both.yml", "old"],
      ["gone.yml", "old"],
    ]);
    const plan = planUpdate(
      "v1",
      "v2",
      baseFiles,
      new Map([
        ["both.yml", "new"],
        ["added.yml", "new"],
      ]),
      new Map([
        ["both.yml", "mine"],
        ["gone.yml", "mine"],
        ["added.yml", "mine"],
      ]),
    );
    expect(plan.merge).toEqual(["both.yml"]);
    expect(plan.kept.map((entry) => entry.path)).toEqual(["added.yml", "gone.yml"]);
    expect(plan.localDifferences.map((entry) => entry.path)).toEqual(["added.yml", "both.yml", "gone.yml"]);
  });
});

describe("the plan as a whole", () => {
  const baseFiles = new Map([
    ["keep.yml", "same"],
    ["update.yml", "old"],
    ["both.yml", "old"],
    ["dropped.yml", "old"],
  ]);
  const targetFiles = new Map([
    ["keep.yml", "same"],
    ["update.yml", "new"],
    ["both.yml", "new"],
    ["added.yml", "hi"],
  ]);
  const oursFiles = new Map([
    ["keep.yml", "same"],
    ["update.yml", "old"],
    ["both.yml", "mine"],
    ["dropped.yml", "old"],
    ["mine-own.yml", "never in any release"],
  ]);

  test("a path in neither release is invisible to the plan", () => {
    const plan = planUpdate("v1", "v2", baseFiles, targetFiles, oursFiles);
    expect(plan.entries.map((e) => e.path)).not.toContain("mine-own.yml");
    expect(plan.localDifferences.map((e) => e.path)).not.toContain("mine-own.yml");
  });

  test("every path in either release appears exactly once, sorted", () => {
    const plan = planUpdate("v1", "v2", baseFiles, targetFiles, oursFiles);
    expect(plan.entries.map((e) => e.path)).toEqual([
      "added.yml",
      "both.yml",
      "dropped.yml",
      "keep.yml",
      "update.yml",
    ]);
  });

  test("the buckets agree with the entries", () => {
    const plan = planUpdate("v1", "v2", baseFiles, targetFiles, oursFiles);
    expect(plan.take).toEqual(["update.yml"]);
    expect(plan.add).toEqual(["added.yml"]);
    expect(plan.delete).toEqual(["dropped.yml"]);
    expect(plan.localDifferences.map((e) => e.path)).toEqual(["both.yml"]);
  });
});

describe("the verdict", () => {
  test("a tree with no local difference is told the update applies itself", () => {
    expect(verdictSentence("v1", "v2", 0)).toContain("applies itself");
  });

  test("a tree with differences is told how many an overwrite replaces, and where they come back", () => {
    const said = verdictSentence("v1", "v2", 3);
    expect(said).toContain("3");
    expect(said).toContain("differs");
    expect(said, "the copy is replaced, not preserved").toContain("release's copy stands there afterwards");
    expect(said, "and the follow-up is where the old content is named").toContain("follow-up issue");
    expect(said).not.toContain("applies itself");
  });
});
