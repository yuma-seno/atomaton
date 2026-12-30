p='src/entrypoints/tools/mcp/mcp.test.ts'
s=open(p).read()
s=s.replace('''        return {
          result: r.result,
          text: r.result.content[0].text as string,''','''        console.log("DBG", r.result.content[0].text, calls.map((c) => c.join(" ").slice(0, 120)).join("\\n"));
        return {
          result: r.result,
          text: r.result.content[0].text as string,''')
open(p,'w').write(s)
