t='src/entrypoints/machinery/request-stop-dead-run.test.ts'
s=open(t).read()
s=s.replace('    console.log(r.stderr, r.ghCalls.map((c) => c.join(" ").slice(0, 150)).join("\\n"));\n','')
a='''    const r = run("resume-subtree.ts", ["--number", "900", "--ask", "7002", "--asked-at", new Date().toISOString(), "--notify", "alice"], treeRules(stopped));
'''
b='''    const r = run("resume-subtree.ts", ["--number", "900", "--ask", "7002", "--asked-at", new Date().toISOString(), "--notify", "alice"], [
      // The marker the dispatch posts, and the listing it is read back from.
      { match: ["api", "issues/901/comments", "POST"], stdout: "9001" },
      { match: ["api", "issues/901/comments"], stdout: JSON.stringify([...stopped[901]!, bot(9001, "a notice", 0)]) },
      ...treeRules(stopped),
    ]);
'''
if a in s: s=s.replace(a,b)
open(t,'w').write(s)
