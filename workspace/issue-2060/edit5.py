import pathlib
p = pathlib.Path("src/adapters/adapters.test.ts"); s = p.read_text()

a = s.index("  /**\n   * The parent's thread, with the reports that stand on it (#1149).")
b = s.index("  const reports = (", a)
s = s[:a] + '''  /** The parent's thread, with completion reports standing on it. */
''' + s[b:]

a = s.index("  /** The links `issueLinks` reads for ONE child, whose own pull request merged. */")
b = s.index("  /**\n   * This number decides whether the atomaton is re-invoked.", a)
s = s[:a] + '''  /** #2060: the child's close is what finishes it. */
  test("a child still open blocks the count though it posted its completion report", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [...links(child(10, "OPEN")), thread(10, true), reports(10)]),
    ).toBe("1");
  });

''' + s[b:]

a = s.index("  /**\n   * This number decides whether the atomaton is re-invoked.")
b = s.index("  test(\"a parent's thread that could not be read throws rather than counting zero\"", a)
s = s[:a] + '''  /**
   * This number decides whether the atomaton is re-invoked. The parent's thread holds the
   * launches held for CI, so one nobody could read must not be counted as holding none.
   */
''' + s[b:]
p.write_text(s)
