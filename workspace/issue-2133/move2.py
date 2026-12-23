R='domain/record/gh-calls.ts'
def edit(p, f):
    s=open(p).read(); n=f(s); assert n!=s,p; open(p,'w').write(n)
D='domain/delivery/api-usage.ts'
edit('src/adapters/github/gh.ts', lambda s: s.replace('import { CallCounter, ghCallLine } from "../../domain/delivery/api-usage.ts";','import { CallCounter } from "../../domain/delivery/api-usage.ts";\nimport { ghCallLine } from "../../domain/record/gh-calls.ts";'))
edit('src/adapters/github/gh-call-file.ts', lambda s: s.replace(D,R))
edit('src/entrypoints/machinery/log-rate-limit.ts', lambda s: s.replace('import { ghCallLine, parseCoreRateLimit, rateLimitLine } from "../../domain/delivery/api-usage.ts";','import { parseCoreRateLimit, rateLimitLine } from "../../domain/delivery/api-usage.ts";\nimport { ghCallLine } from "../../domain/record/gh-calls.ts";'))
edit('src/workflows/atomaton-runner.wac.ts', lambda s: s.replace(D,R))
edit('src/workflows/actions/base.ts', lambda s: s.replace(D,R))
edit('src/entrypoints/machinery/lib/gh-call-records.ts', lambda s: s.replace('zip-read.ts";\n\n\n','zip-read.ts";\n\n'))
t='src/domain/delivery/api-usage.test.ts'
s=open(t).read()
a=s.index('describe("buildGhCallRecord"'); b=s.index('describe("CallCounter.snapshot"')
block=s[a:b]
s=s[:a]+s[b:]
s=s.replace('import { buildGhCallRecord, CallCounter, endpointKey, ghCallLine, ghCallRecordLine, parseCoreRateLimit, rateLimitLine }','import { CallCounter, endpointKey, parseCoreRateLimit, rateLimitLine }')
open(t,'w').write(s)
g='src/domain/record/gh-calls.test.ts'
s=open(g).read()
s=s.replace('import { hourLabel,','import { buildGhCallRecord, ghCallLine, ghCallRecordLine, hourLabel,')
open(g,'w').write(s.rstrip()+"\n\n"+block.rstrip()+"\n")
