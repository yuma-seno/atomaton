import pathlib
def cut(path, start, end, new):
    p = pathlib.Path(path); s = p.read_text()
    a = s.index(start); b = s.index(end, a)
    p.write_text(s[:a] + new + s[b:])
def sub(path, old, new):
    p = pathlib.Path(path); s = p.read_text()
    assert s.count(old) == 1, (path, old)
    p.write_text(s.replace(old, new))

cut("src/adapters/aggregation.ts", "  // No exclusion (#1149).", "  const count = () =>",
    """  // No exclusion (#2060): an open child an agent launched counts, the one that woke this
  // gate included, whatever its report or pull request says.
""")
cut("src/entrypoints/machinery/aggregate-sub-issues.ts", "  // Nothing is excluded (#1149).", "  const result = await",
    """  // Nothing is excluded (#2060): `closedNum` still counts while its issue is open, even
  // though the pull request that brought this run here has merged.
""")
sub("src/entrypoints/machinery/lib/thread-standing.ts",
    "Read the node's children and whether each posted its completion report here (#1144).",
    "Read the node's sub-issues and pull requests, and whether each is open (#1144).")
sub("src/domain/work/thread-standing.ts",
    "This node's children, and whether each posted its completion report here (#1144).",
    "This node's sub-issues and pull requests, and whether each is open (#1144).")
