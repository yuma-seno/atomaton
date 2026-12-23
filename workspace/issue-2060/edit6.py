import pathlib, re
M = "src/entrypoints/machinery/"
p = pathlib.Path(M + "lib/post-result/testing/standing.ts"); s = p.read_text()
a = s.index("/**\n * `n` children of this node are open, and whether a run was started")
b = s.index("/**\n * `n` pull requests open against this node")
s = s[:a] + '''/** `n` children of this node are open: the parent is held. */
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
a = s.index("  /**\n   * #1277/#1278: a park is work already UNDER WAY.")
b = s.index('  test("an open pull request under the node writes `waiting` too', a)
s = s[:a] + s[b:]
s = re.sub(r"\n[ \t]*unlaunchedChildren,", "", s)
s = s.replace("unlaunchedChildren, ", "").replace(", unlaunchedChildren", "")
p.write_text(s)

p = pathlib.Path(M + "decide-turn-ending.test.ts"); s = p.read_text()
a = s.index("    /**\n     * #1277/#1278: an open child nobody started is not work in progress.")
b = s.index('    test("a tree nobody could read parks', a)
s = s[:a] + s[b:]
p.write_text(s)
i = s.find("childrenOpen =")
if i < 0: i = s.index("function childrenOpen")
print(s[i-900:i+1800])
