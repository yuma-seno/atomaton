import pathlib
M = "src/entrypoints/machinery/"

def cut(s, start, end, new):
    a = s.index(start); b = s.index(end, a)
    return s[:a] + new + s[b:]

p = pathlib.Path(M + "lib/post-result/testing/standing.ts"); s = p.read_text()
a = s.index("/**\n * `n` children of this node are open, and whether a run was started")
b = s.index("/**\n * `n` pull requests open against this node")
s = s[:a] + '''/** `n` children of this node are open: the parent is held, started or not (#2060). */
export function openChildren(n: number): SiblingsRead {
  return {
    source: "issue-tree",
    read: true,
    children: Array.from({ length: n }, (_, index) => ({ number: 100 + index, state: "open" })),
    pullRequests: [],
  };
}

''' + s[b:]
p.write_text(s)

p = pathlib.Path(M + "post-result-comment.test.ts"); s = p.read_text()
s = cut(s, "  /**\n   * #1277/#1278: a park is work already UNDER WAY.",
        '  test("an open pull request under the node writes `waiting` too', "")
s = s.replace("\n  unlaunchedChildren,", "")
p.write_text(s)

p = pathlib.Path(M + "decide-turn-ending.test.ts"); s = p.read_text()
s = cut(s, "    /**\n     * #1277/#1278: an open child nobody started is not work in progress.",
        '    test("a tree nobody could read parks', '''    /** #2060: the parent waits until the child closes, whatever state the child is in. */
    test("an open child nobody started parks the node too", () => {
      const r = run(["--outcome", "success", "--reported", "true"], [thread(), ...childrenOpen(1, false)]);
      expect(r.out.ended).toBe("parked");
      expect(r.out.held_by_open_work).toBe("true");
    });

''')
s = cut(s, "/**\n * An issue with `count` open children, each of them launched", "const childrenOpen =",
'''/**
 * An issue with `count` open children. `launched` writes an agent's dispatch marker on
 * each child's thread; the park does not depend on it.
 */
''')
p.write_text(s)

p = pathlib.Path("src/domain/work/turn.ts"); s = p.read_text()
s = cut(s, "  /**\n   * How many things under this node are already work under way", "  openUnder?: number;",
'''  /**
   * How many sub-issues and pull requests are still open under this node (#2060).
   *
   * The park's whole signal. It is read rather than inferred, and read from the same
   * account of the node the guard asks about a `waiting` thread, so the two cannot
   * describe one node differently.
   *
   * Whether a run was started on a child, or has reported, does not matter: the parent's
   * turn comes when the child closes. The cost is that a child nobody starts holds its
   * parent with nobody mentioned.
   *
   * Optional, and absent means "nothing known open" — which is the answer for every
   * caller that predates the park concept, and the same answer those runs deserve.
   * A read that FAILED is not this: it is `openUnderUnread` beside it.
   */
''')
p.write_text(s)
