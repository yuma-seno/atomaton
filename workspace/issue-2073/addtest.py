p='src/entrypoints/tools/mcp/mcp.test.ts'
s=open(p).read()
i=s.index('parent_outcome: "reinvoked",')
a=s.rindex('\n    test(', 0, i)
a2=s.index('\n    /**\n     * `merge_pr`\'s close-directly fallback closes', i)
t=s[a:a2]
lines=t.split('\n')
name=lines[1]
t=t.replace(name, '    test("merge_pr neither wakes nor closes a delivered issue whose sub-issue is still working", async () => {')
t=t.replace('...issueLinksGraphql(300, { parent: "unread" }),', '''...issueLinksGraphql(300, { parent: "unread", children: [{ number: 301 }] }),
              ...issueLinksGraphql(301),
              { match: ["api", "repos/owner/repo/issues/301", ".body"], stdout: "" },
              { match: ["api", "repos/owner/repo/issues/301/comments"], stdout: JSON.stringify([
                { id: 700, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=engineer -->\\n<!-- atomaton:dispatched-by=atomaton -->" },
              ]) },''')
b=t.index('        expect(parsed).toMatchObject({')
c=t.index('      } finally {')
t=t[:b]+'''        expect(parsed).toMatchObject({ merged: true, closed_issue: null, parent_outcome: "held" });

        const calls = readFileSync(ghLog, "utf8").trim().split("\\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
        expect(calls.filter((c) => (c[0] === "workflow" && c[1] === "run") || (c[0] === "issue" && c[1] === "close"))).toEqual([]);
'''+t[c:]
s=s[:a2]+t+s[a2:]
open(p,'w').write(s)
