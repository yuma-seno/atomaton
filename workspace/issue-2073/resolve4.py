import re
exec(open('/tmp/atomaton-workspace/resolve3.py').read().split("theirs=")[0])
p='src/entrypoints/tools/mcp/lib/github/issues.ts'
def f(o,t):
    if o.startswith('import { WAITING'): return t
    if o.startswith('import type { ReportingRun'): return t.replace('REPORT_TO_OWNER_SCHEMA, ','')
    a=t.index('/**\n * The issue that owns the tree')
    b=t.index('/**\n * What to tell the caller when an open issue already')
    return t[:a]+t[b:]
blocks(p,f)
p='src/entrypoints/machinery/resume-waiting-issue.ts'
def g(o,t):
    if o.startswith('import'): return o+t
    return o.replace('  if (!noted) process.exit(1);','  if (!noted) return false;').replace('  if (outcome === "failed" || outcome === "unconfirmed") process.exit(1);\n',t)
blocks(p,g)
blocks('src/entrypoints/machinery/resume-waiting-issue.test.ts',lambda o,t:o+'\n'+t)
