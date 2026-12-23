import re
def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) >= 1, (p, old)
    open(p, 'w').write(s.replace(old, new, count))

a = 'src/domain/delivery/api-usage.ts'
s = open(a).read()
start = s.index("/**\n * One job's calls, as the records")
block = s[start:]
open(a, 'w').write(s[:start].rstrip() + "\n")

g = 'src/domain/record/gh-calls.ts'
s = open(g).read()
start = s.index("/** What one job (or step) of one run asked")
end = s.index("const HOUR_MS")
block = block.replace("""/**
 * One job's calls, as the records a reader aggregates over. Shared with the metrics
 * breakdown, so a change to this shape is written on the thread that owns it.
 */""", "/** What one job of one run asked GitHub for. Written by the job, read by the metrics report. */")
s = s[:start] + block + "\n" + s[end:]
open(g, 'w').write(s)

sub('src/entrypoints/machinery/record-gh-calls.ts', 'domain/delivery/api-usage.ts', 'domain/record/gh-calls.ts')
sub('src/entrypoints/machinery/lib/gh-call-records.ts', 'import type { GhCallRecord } from "../../../domain/delivery/api-usage.ts";\n', '')
sub('src/entrypoints/machinery/lib/gh-call-records.ts', 'import { GH_CALLS_HOURS_SHOWN } from "../../../domain/record/gh-calls.ts";', 'import { GH_CALLS_HOURS_SHOWN, type GhCallRecord } from "../../../domain/record/gh-calls.ts";\nimport { GH_CALLS_ARTIFACT_PREFIX } from "../../../domain/record/metric-records.ts";')
s = open('src/entrypoints/machinery/lib/gh-call-records.ts').read()
s = re.sub(r'(?:/\*\*(?:(?!\*/).)*\*/\n)?export const GH_CALLS_ARTIFACT_PREFIX = "gh-calls-";\n', '', s, flags=re.S)
open('src/entrypoints/machinery/lib/gh-call-records.ts','w').write(s)

# tests follow the moved functions
t = 'src/domain/delivery/api-usage.test.ts'
s = open(t).read()
