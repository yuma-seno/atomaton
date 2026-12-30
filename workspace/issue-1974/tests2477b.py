p = "entrypoints/tools/mcp/mcp.test.ts"
s = open(p).read()
start = s.index('test("create_pr parks the turn on the validation it dispatched"')
i = s.index("      expect(posted).toHaveLength(1);\n", start)
s = s[:i] + '''      // The issue's own record says the run started work under it, not that anything waits.
      const onIssue = readFileSync(log, "utf8").trim().split("\\n").map((line) => JSON.parse(line) as string[])
        .find((argv) => argv[0] === "issue" && argv[1] === "comment" && argv[2] === "1");
      expect(onIssue?.join(" ")).toContain("atomaton:ended=launched ");
''' + s[i:]
start = s.index('test("a reload whose dispatch is refused takes its hand-off comment back"')
i = s.index('      const deleted = calls.filter(', start)
s = s[:i] + '''      // The hand-off says who it is for; no reader infers that from the word.
      const handOff = calls.find((argv: string[]) => argv[0] === "issue" && argv[1] === "comment");
      expect(handOff?.join(" ")).toContain("to=agent");
''' + s[i:]
open(p, "w").write(s)
