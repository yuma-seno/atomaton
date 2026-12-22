y = "src/workflows/atomaton-update.wac.ts"
s = open(y).read()
a = s.index("  // is what editing the update's pull request needs"); b = s.index("  // under the update token, which this workflow's permission block neither grants")
s = s[:a] + '''  // is what editing the update's pull request needs; `issues` is the notice it
  // answers and closes; `contents: read` is the checkout and the releases it reads. The
  // writes that decide anything -- the push, the pull request's opening, the merge -- travel
''' + s[b:]
a = s.index("      // The update's own budget, not the shared five"); b = s.index('      "timeout-minutes": 60,', a)
s = s[:a] + '''      // The update's own budget, not the shared five: it downloads releases, applies
      // one, pushes and opens a pull request.
''' + s[b:]
s = s.replace("the checks the merge is gated on are started by\n  // the token's identity", "the checks the merge is gated on are started by\n  // the token's identity")
s = s.replace("while the checks the merge waits on are started by", "while the checks the merge is gated on are started by")
open(y, "w").write(s)
t = "src/entrypoints/machinery/lib/update-follow-up.test.ts"
s = open(t).read()
a = s.index("  /** Past releases' files, when"); b = s.index("\n}", a)
s = s[:a].rstrip() + s[b:]
a = s.index("    `const past = "); b = s.index("    `process.stdout.write", a)
s = s[:a] + s[b:]
s = s.replace("release, history})));", "release})));")
s = s.replace('''const LOOKUP = `(tag) => {
  const files''', '''const LOOKUP = `(tag) => {
  process.stderr.write("release read " + tag + "\\\\n");
  const files''')
s = s.replace('  const data = JSON.stringify({ base: BASE, target: TARGET });', '''  // `old.md` is what the release the tree came from shipped and the new one dropped.
  const data = JSON.stringify({ base: { ...BASE, ".github/atomaton/old.md": "shipped once\\n" }, target: TARGET });''')
s = s.replace('  const PAST = [{ tag: "v0.0.9", files: { ".github/atomaton/old.md": "shipped once\\n" } }];\n\n', "")
s = s.replace(", history: PAST }", " }")
s = s.replace("a file an earlier release shipped", "a file the old release shipped")
s = s.replace("equals a past release's copy", "equals the old release's copy")
s = s.replace("its content matches no release that shipped it", "its content differs from the old release's copy")
s = s.replace('''  test("re-validating finds the standing issue''', '''  test("each of the two releases is read once, leftovers and all", () => {
    const root = withLeftover(false, "edited by hand\\n");
    const { stderr } = run({ headTree: root }, [openIssueList, created]);
    expect(stderr.match(/^release read .*$/gm)).toEqual(["release read v0.1.0", "release read v0.2.0"]);
  });

  test("re-validating finds the standing issue''')
open(t, "w").write(s)
t = "src/entrypoints/machinery/update-atomaton.test.ts"
s = open(t).read()
a = s.index('  test("a path only an older release shipped is removed'); b = s.index('  test("a tree with nothing the release dropped', a)
s = s[:a] + '''  test("what the old release shipped and the new one dropped is sorted by two downloads alone", () => {
    const SAME = ".github/atomaton/skills/same.md";
    const EDITED = ".github/atomaton/skills/edited.md";
    const THEIRS = ".github/workflows/theirs.yml";
    const base: Tree = { ...BASE_FILES, [SAME]: "old: one\\n", [EDITED]: "old: one\\n" };
    const { dir } = fixtureRepo(base, "v0.1.0");
    for (const [path, content] of [[EDITED, "old: edited\\n"], [THEIRS, "mine\\n"]] as const) {
      writeFileSync(join(dir, path), content);
    }
    gitIn(dir, ["add", "-A"]);
    gitIn(dir, ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-m", "adopter files"]);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { base });
    expect(r.status, r.stderr).toBe(0);
    expect(existsSync(join(dir, SAME)), "unedited since the old release shipped it").toBe(false);
    expect(existsSync(join(dir, EDITED))).toBe(true);
    expect(existsSync(join(dir, THEIRS))).toBe(true);
    const downloads = r.ghCalls.filter((call) => call[0] === "release" && call[1] === "download");
    expect(downloads.map((call) => call[2])).toEqual(["v0.1.0", "v0.2.0"]);
    expect(r.ghCalls.filter((call) => call.some((arg) => arg.endsWith("/releases")))).toEqual([]);
    const create = r.ghCalls.find((call) => call[0] === "pr" && call[1] === "create") ?? [];
    const body = create[create.indexOf("--body") + 1] ?? "";
    expect(body).toContain(`\\`${EDITED}\\``);
    expect(body).not.toContain(THEIRS);
    expect(body.match(/このリリースから配られなくなったファイル/g), "one section, whatever it lists").toHaveLength(1);
    expect(body).toContain(`| \\`${SAME}\\` |`);
  });

''' + s[b:]
s = s.replace('''    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, {}, [
      { match: [`repos/${UPSTREAM_REPO}/releases`, "--paginate"], stdout: "v0.1.0\\nv0.2.0\\n" },
    ]);''', '''    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });''')
open(t, "w").write(s)
