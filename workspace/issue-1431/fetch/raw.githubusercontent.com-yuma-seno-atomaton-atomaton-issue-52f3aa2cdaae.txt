import { describe, expect, test } from "bun:test";
import { carriesConflictMarkers } from "./conflict-markers.ts";
import { mergeDefinitions } from "./definition-merge.ts";

/** A path map as a caller builds it — one release's files, or this tree's. */
function tree(entries: Record<string, string>): Map<string, string> {
  return new Map(Object.entries(entries));
}

/** The result as plain data, so a test can compare whole answers and their order. */
function plain(result: ReturnType<typeof mergeDefinitions>): {
  files: Array<[string, string]>;
  removed: string[];
  conflicts: string[];
} {
  return { files: [...result.files], removed: [...result.removed], conflicts: [...result.conflicts] };
}

describe("a path the two sides agree about", () => {
  // Acceptance criterion: 差分なし. Nothing to write, nothing to resolve — the tree
  // already holds exactly this.
  test("all three the same produces nothing", () => {
    const same = "base_branch: main\n";
    const result = mergeDefinitions(tree({ "a.yaml": same }), tree({ "a.yaml": same }), tree({ "a.yaml": same }));
    expect(plain(result)).toEqual({ files: [], removed: [], conflicts: [] });
  });

  // Acceptance criterion: 片側のみ変更, locally.
  test("a local edit stands, because the release did not touch it", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "edited\n" }),
      tree({ "a.yaml": "a\n" }),
    );
    expect(plain(result)).toEqual({ files: [], removed: [], conflicts: [] });
  });

  // Acceptance criterion: 片側のみ変更, upstream.
  test("an upstream edit nothing local touched is taken whole", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "release\n" }),
    );
    expect(plain(result)).toEqual({ files: [["a.yaml", "release\n"]], removed: [], conflicts: [] });
  });

  // Acceptance criterion: 両側が同じ内容になった場合 — both changed, and arrived at the
  // same words. Not a disagreement, however different the two routes were.
  test("both sides reaching the same words is not a conflict", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "both\n" }),
      tree({ "a.yaml": "both\n" }),
    );
    expect(plain(result)).toEqual({ files: [], removed: [], conflicts: [] });
  });

  // The tree deleted the file and the release deleted it too: there is nothing of it
  // left to remove, and nothing to report.
  test("both sides deleting it leaves nothing to do", () => {
    const result = mergeDefinitions(tree({ "a.yaml": "a\n" }), tree({}), tree({}));
    expect(plain(result)).toEqual({ files: [], removed: [], conflicts: [] });
  });
});

describe("a path only one side has", () => {
  test("added upstream is taken", () => {
    const result = mergeDefinitions(tree({}), tree({}), tree({ "new.yaml": "new\n" }));
    expect(plain(result)).toEqual({ files: [["new.yaml", "new\n"]], removed: [], conflicts: [] });
  });

  test("the tree's own file is not touched", () => {
    const result = mergeDefinitions(tree({}), tree({ "mine.yaml": "mine\n" }), tree({}));
    expect(plain(result)).toEqual({ files: [], removed: [], conflicts: [] });
  });

  test("deleted upstream while the tree never touched it is removed", () => {
    const result = mergeDefinitions(tree({ "gone.yaml": "a\n" }), tree({ "gone.yaml": "a\n" }), tree({}));
    expect(plain(result)).toEqual({ files: [], removed: ["gone.yaml"], conflicts: [] });
  });
});

describe("the four disagreements across a deletion", () => {
  // Acceptance criterion: ローカル削除 × 上流変更. The tree deleted the file, the release
  // changed it: the deletion is one intent and the change is another, so the file comes
  // back marked rather than one of them winning quietly.
  test("deleted here and changed there is a conflict, with the release's words under the markers", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "keep: base\n" }),
      tree({}),
      tree({ "a.yaml": "keep: changed\n" }),
    );
    expect(result.conflicts).toEqual(["a.yaml"]);
    expect(result.removed).toEqual([]);
    expect(result.files.get("a.yaml")).toBe(
      "<<<<<<< ours\n=======\nkeep: changed\n>>>>>>> theirs\n",
    );
  });

  // Acceptance criterion: 上流削除 × ローカル変更.
  test("changed here and deleted there is a conflict, with the local words above the markers", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "keep: base\n" }),
      tree({ "a.yaml": "keep: local\n" }),
      tree({}),
    );
    expect(result.conflicts).toEqual(["a.yaml"]);
    expect(result.files.get("a.yaml")).toBe(
      "<<<<<<< ours\nkeep: local\n=======\n>>>>>>> theirs\n",
    );
  });

  // Acceptance criterion: 両側追加 — both sides added the same path, differently.
  test("added on both sides with different words is a conflict", () => {
    const result = mergeDefinitions(tree({}), tree({ "a.yaml": "mine\n" }), tree({ "a.yaml": "theirs\n" }));
    expect(result.conflicts).toEqual(["a.yaml"]);
    expect(result.files.get("a.yaml")).toBe("<<<<<<< ours\nmine\n=======\ntheirs\n>>>>>>> theirs\n");
  });

  // Acceptance criterion: base が空で両側が異なる内容で追加された場合. The base file exists
  // and holds nothing, so the region both sides wrote into is the same region and the
  // merge marks it rather than picking a side.
  test("both sides writing into an empty base file is a conflict", () => {
    const result = mergeDefinitions(tree({ "a.yaml": "" }), tree({ "a.yaml": "mine\n" }), tree({ "a.yaml": "theirs\n" }));
    expect(result.conflicts).toEqual(["a.yaml"]);
    expect(result.files.get("a.yaml")).toBe("<<<<<<< ours\nmine\n=======\ntheirs\n>>>>>>> theirs\n");
  });

  test("added on both sides with the same words is nothing to do", () => {
    const result = mergeDefinitions(tree({}), tree({ "a.yaml": "same\n" }), tree({ "a.yaml": "same\n" }));
    expect(plain(result)).toEqual({ files: [], removed: [], conflicts: [] });
  });
});

describe("three files that all differ", () => {
  // Acceptance criterion: 行単位で競合しないなら clean にマージ. Each side edited its own
  // region, so the merge carries both.
  test("edits to different regions merge cleanly", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "1\n2\n3\n4\n5\n" }),
      tree({ "a.yaml": "1\n2\nthree-local\n4\n5\n" }),
      tree({ "a.yaml": "1\n2\n3\n4\nFIVE\n" }),
    );
    expect(plain(result)).toEqual({
      files: [["a.yaml", "1\n2\nthree-local\n4\nFIVE\n"]],
      removed: [],
      conflicts: [],
    });
  });

  test("the same line changed by both sides is marked, the rest still merges", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "1\n2\n3\n4\n" }),
      tree({ "a.yaml": "1\nLOCAL\n3\n4\n" }),
      tree({ "a.yaml": "1\nUPSTREAM\n3\nFOUR\n" }),
    );
    expect(result.conflicts).toEqual(["a.yaml"]);
    expect(result.files.get("a.yaml")).toBe(
      "1\n<<<<<<< ours\nLOCAL\n=======\nUPSTREAM\n>>>>>>> theirs\n3\nFOUR\n",
    );
  });

  test("a hunk both sides changed to the same words is not a conflict", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "1\n2\n3\n4\n5\n" }),
      tree({ "a.yaml": "1\nX\nY\n4\n5\n" }),
      tree({ "a.yaml": "1\nX\nY\n4\nFIVE\n" }),
    );
    expect(plain(result)).toEqual({ files: [["a.yaml", "1\nX\nY\n4\nFIVE\n"]], removed: [], conflicts: [] });
  });

  test("a line added beside a line the other side changed merges cleanly", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb\n" }),
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "a\nb\nc\n" }),
    );
    expect(plain(result)).toEqual({ files: [["a.yaml", "a\nc\n"]], removed: [], conflicts: [] });
  });

  // The repro from #1439. A change beginning at line `p` and an insertion at `p` were
  // walked as two regions in the wrong order: the tree's `B` was written, the region's
  // base line `b` was written again, and the release's `X` ended up after both. Both
  // intents survive here, so the file is not marked.
  test("an insertion at a line the other side changed goes before the change", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb\nc\n" }),
      tree({ "a.yaml": "a\nB\nc\n" }),
      tree({ "a.yaml": "a\nX\nb\nc\n" }),
    );
    expect(plain(result)).toEqual({ files: [["a.yaml", "a\nX\nB\nc\n"]], removed: [], conflicts: [] });
    // The line the tree replaced must not come back: that duplication was the defect.
    expect(result.files.get("a.yaml")?.match(/^b$/gm) ?? []).toHaveLength(0);
  });

  test("the same shape at the very first line", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "A\n" }),
      tree({ "a.yaml": "x\na\n" }),
    );
    expect(plain(result)).toEqual({ files: [["a.yaml", "x\nA\n"]], removed: [], conflicts: [] });
  });

  // Which side the insertion came from must not decide the answer.
  test("the sides swapped give the same words", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb\nc\n" }),
      tree({ "a.yaml": "a\nX\nb\nc\n" }),
      tree({ "a.yaml": "a\nB\nc\n" }),
    );
    expect(result.files.get("a.yaml")).toBe("a\nX\nB\nc\n");
  });

  // Inserting where the other side deleted: the release's line and the deletion are both
  // kept. `git merge-file` marks this one, because its hunk context widens the region.
  test("a line inserted where the other side deleted merges cleanly", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb\n" }),
      tree({ "a.yaml": "a\n" }),
      tree({ "a.yaml": "a\nX\nb\n" }),
    );
    expect(plain(result)).toEqual({ files: [["a.yaml", "a\nX\n"]], removed: [], conflicts: [] });
  });

  // Two lines added in the same place are the one region with no base lines both sides
  // can hold, and neither can be written without deciding for the other.
  test("two insertions at one point are a conflict over that point", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb\n" }),
      tree({ "a.yaml": "a\nX\nb\n" }),
      tree({ "a.yaml": "a\nY\nb\n" }),
    );
    expect(result.conflicts).toEqual(["a.yaml"]);
    expect(result.files.get("a.yaml")).toBe("a\n<<<<<<< ours\nX\n=======\nY\n>>>>>>> theirs\nb\n");
  });

  test("a line without a terminator does not run into the marker below it", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb" }),
      tree({ "a.yaml": "a\nLOCAL" }),
      tree({ "a.yaml": "a\nUPSTREAM" }),
    );
    expect(result.files.get("a.yaml")).toBe("a\n<<<<<<< ours\nLOCAL\n=======\nUPSTREAM\n>>>>>>> theirs\n");
  });

  // Past the alignment bound the whole differing middle is one region and one conflict.
  // The bound exists so a pathological pair cannot spend a run's memory; what it must
  // not do is answer clean when the two sides disagree, and this is that claim measured.
  test("a file past the alignment bound still conflicts rather than guessing", () => {
    const lines = 2001;
    const base = Array.from({ length: lines }, (_, i) => `line ${i}\n`).join("");
    const ours = Array.from({ length: lines }, (_, i) => `local ${i}\n`).join("");
    const theirs = Array.from({ length: lines }, (_, i) => `release ${i}\n`).join("");
    const result = mergeDefinitions(tree({ "big.yaml": base }), tree({ "big.yaml": ours }), tree({ "big.yaml": theirs }));
    expect(result.conflicts).toEqual(["big.yaml"]);
    expect(carriesConflictMarkers(result.files.get("big.yaml") ?? "")).toBe(true);
  });
});

describe("the answer is the same every time", () => {
  const base = tree({ "b.yaml": "1\n2\n3\n", "a.yaml": "a\n", "gone.yaml": "g\n" });
  const ours = tree({ "b.yaml": "1\nLOCAL\n3\n", "a.yaml": "local\n", "gone.yaml": "g\n" });
  const theirs = tree({ "b.yaml": "1\nUPSTREAM\n3\n", "a.yaml": "release\n", "new.yaml": "n\n", "gone.yaml": "g2\n" });

  test("the same maps give byte-identical answers", () => {
    expect(plain(mergeDefinitions(base, ours, theirs))).toEqual(plain(mergeDefinitions(base, ours, theirs)));
  });

  // Map iteration order is insertion order, so a merge that walked the maps as it found
  // them would answer differently for the same three trees — and the pull request it
  // wrote would show a diff on a run that changed nothing.
  test("the order the maps were built in does not reach the answer", () => {
    const reorderedBase = tree({ "gone.yaml": "g\n", "a.yaml": "a\n", "b.yaml": "1\n2\n3\n" });
    const reorderedOurs = tree({ "gone.yaml": "g\n", "a.yaml": "local\n", "b.yaml": "1\nLOCAL\n3\n" });
    const reorderedTheirs = tree({ "new.yaml": "n\n", "gone.yaml": "g2\n", "b.yaml": "1\nUPSTREAM\n3\n", "a.yaml": "release\n" });
    expect(plain(mergeDefinitions(reorderedBase, reorderedOurs, reorderedTheirs))).toEqual(
      plain(mergeDefinitions(base, ours, theirs)),
    );
  });

  test("paths come back sorted, and every list with them", () => {
    const answer = plain(mergeDefinitions(base, ours, theirs));
    expect(answer.files.map(([path]) => path)).toEqual([...answer.files.map(([path]) => path)].sort());
    expect(answer.conflicts).toEqual([...answer.conflicts].sort());
    expect(answer.removed).toEqual([...answer.removed].sort());
  });

  test("the maps passed in are not touched", () => {
    const before = plain(mergeDefinitions(base, ours, theirs));
    mergeDefinitions(base, ours, theirs);
    expect(plain(mergeDefinitions(base, ours, theirs))).toEqual(before);
    expect([...ours.keys()]).toEqual(["b.yaml", "a.yaml", "gone.yaml"]);
  });
});

describe("the markers are the ones the tree is already read for", () => {
  test("a conflicted file is one conflict-markers.ts reports", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "a\nb\n" }),
      tree({ "a.yaml": "a\nLOCAL\n" }),
      tree({ "a.yaml": "a\nUPSTREAM\n" }),
    );
    const content = result.files.get("a.yaml") ?? "";
    expect(carriesConflictMarkers(content)).toBe(true);
    // Both ends own their line, which is the boundary that check draws.
    expect(content).toContain("\n<<<<<<< ours\n");
    expect(content).toContain("\n=======\n");
    expect(content).toContain("\n>>>>>>> theirs\n");
  });

  test("a cleanly merged file is not", () => {
    const result = mergeDefinitions(
      tree({ "a.yaml": "1\n2\n" }),
      tree({ "a.yaml": "1\nTWO\n" }),
      tree({ "a.yaml": "one\n2\n" }),
    );
    expect(carriesConflictMarkers(result.files.get("a.yaml") ?? "")).toBe(false);
  });
});
