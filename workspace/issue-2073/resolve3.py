import re,os
def blocks(p,f):
    s=open(p).read()
    s=re.sub(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',lambda m:f(m[1],m[2]),s,flags=re.S)
    open(p,'w').write(s)
theirs=lambda o,t:t
blocks('src/entrypoints/machinery/dispatch-post-merge.ts',theirs)
blocks('src/entrypoints/machinery/patrol-turns.ts',theirs)
blocks('src/content/skills/engineering/environment/SKILL.md',lambda o,t:o.replace('Call `create_root_issue` for the gap, and pass','Call `create_root_issue` for the gap with `defect: {source: "environment", kind: "missing"}`, and pass'))
def gh(o,t):
    t=re.sub(r"that goes to the tree's owner with report_to_owner, which makes no issue\.","report that on your own issue or pull request and leave the turn with a person.",t)
    t=t.replace("starts nothing. The result says which agent","starts nothing. No agent is started on an issue while its sub-issues are still working, here or for a duplicate filed onto it. The result says which agent")
    return t
blocks('src/entrypoints/tools/mcp/github.ts',gh)
os.remove('src/entrypoints/machinery/lib/base-sync-gate.ts')
