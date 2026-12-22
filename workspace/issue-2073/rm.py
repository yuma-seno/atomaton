def cut(p, start_marker, end_marker, back='/**'):
    s=open(p).read()
    a=s.index(start_marker)
    if back: a=s.rindex(back,0,a)
    b=s.index(end_marker,a+len(back or '')+1)
    if back: b=s.rindex(back,0,b) if end_marker!='' else b
    print('----- removed from',p); print(s[a:b])
    open(p,'w').write(s[:a]+s[b:])
p='src/entrypoints/tools/mcp/lib/github/issues.ts'
s=open(p).read()
a=s.index('function treeOwner(')
a=s.rindex('\n/**',0,a)+1
r=s.index('export async function reportToOwner(')
b=s.index('\n}\n',r)+3
print(s[a:b])
s=s[:a]+s[b:].lstrip('\n')
s=s.replace('dispatchAgentOnOwnerReport, ','')
open(p,'w').write(s)
p='src/entrypoints/tools/mcp/lib/github/plumbing.ts'
s=open(p).read()
a=s.index("/** `report_to_owner`'s arguments")
b=s.index('\n});\n',a)+5
s=s[:a]+s[b:].lstrip('\n')
open(p,'w').write(s)
p='src/entrypoints/tools/mcp/github.ts'
s=open(p).read()
n=s.index('name: "report_to_owner"')
a=s.rindex('  defineMcpTool({',0,n)
b=s.index('  }),\n',n)+6
print(s[a:b]); s=s[:a]+s[b:]
s=s.replace('  REPORT_TO_OWNER_SCHEMA,\n','').replace('reportToOwner, ','')
open(p,'w').write(s)
p='src/entrypoints/machinery/resume-waiting-issue.ts'
s=open(p).read()
s=s.replace('''  console.log(`Resumed #${waiting} for #${closed}: ${outcome}`);
''','''  console.log(`Resumed #${waiting} for #${closed}: ${outcome}`);
  // The directive is taken down with the refusal (#2073), and the close would then be on
  // no thread the waiting issue's next agent reads.
  if (outcome === "refused-working-children") {
    const noted = commentOn(
      repo,
      waiting,
      withLLMContext(
        "include",
        `${RESUMED_BY_TAG.write(closed)}\\nAtomaton: #${closed}, which this issue was waiting for, was closed as completed. No agent was started, because sub-issues here are still working.`,
      ),
    );
    if (!noted) process.exit(1);
  }
''')
open(p,'w').write(s)
