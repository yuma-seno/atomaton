import pathlib, re

p = pathlib.Path("src/adapters/github/sibling-check.ts"); s = p.read_text()
a = s.index(" *\n * Exported because the park's own read asks"); b = s.index(" */", a)
s = s[:a] + s[b:]
s = s.replace("export function mergedPullRequestOf(", "function mergedPullRequestOf(")
p.write_text(s)

p = pathlib.Path("src/domain/work/turn-labels.test.ts"); s = p.read_text()
a = s.index("  /** #1850: a parent waiting on children")
s = s[:a] + '''  /** #1850, #2060: a parent with open work under it is not waiting on a person. */
  describe("a parent with work under it", () => {
    const finishedRun = { finished: true } as const;
    const under = [
      ["sub-issue", "children"],
      ["pull request", "pullRequests"],
    ] as const;

    for (const [kind, key] of under) {
      test(`an open ${kind} keeps the turn running, at the run's end and at the patrol's pass`, () => {
        const work = { [key]: [open, closed] };
        expect(projectTurnLabels(standing([ask, claim], work), "giving-back")).toMatchObject({ phase: "running" });
        expect(projectTurnLabels(standing([ask, claim], { ...finishedRun, ...work }), "reconciling")).toMatchObject({ phase: "running" });
        expect(projectTurnLabels(standing([ask, claim, done], work), "reconciling")).toMatchObject({ phase: "running" });
      });

      test(`a closed ${kind} hands the turn to a person`, () => {
        const work = { [key]: [closed] };
        expect(projectTurnLabels(standing([ask, claim], work), "giving-back")).toMatchObject({ phase: "with-person" });
        expect(projectTurnLabels(standing([ask, claim, done], work), "reconciling")).toMatchObject({ phase: "with-person" });
      });
    }
  });
});
'''
p.write_text(s)

p = pathlib.Path("src/domain/work/turn-standing.test.ts"); s = p.read_text()
a = s.index("/**\n * One child, as the tree and this node's thread say")
b = s.index("const children = (", a)
s = s[:a] + '''/** One child, as the tree says it stands; open unless the case is about a closed one. */
type ChildFact = { state?: NodeState };

''' + s[b:]
a = s.index("    /**\n     * #1277/#1278: a child nobody started is not work in progress.")
b = s.index("    /**\n     * #1145 review: the park is children AND pull requests.")
s = s[:a] + '''    /** #2060: open is the whole test, whatever was started or reported there. */
    test("one open child among closed ones parks the parent and silences the mention", () => {
      const ended = endingFromStanding(standing({ siblings: children({}, { state: "done" }) }), word());
      expect(ended.ending.ended).toBe("parked");
      expect(ended.heldByOpenWork).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
      expect(mentioned(ended.ending, ended.chainContinues)).toBe(false);
    });

''' + s[b:]
p.write_text(s)

p = pathlib.Path("src/adapters/adapters.test.ts")
print(p.read_text()[2500:12000])
