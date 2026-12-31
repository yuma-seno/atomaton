def sub(p,a,b,count=1):
    s=open(p).read()
    n=s.count(a); assert n==count,(p,a,n)
    open(p,'w').write(s.replace(a,b))
for p in ['tests/contract/delegate-yaml.test.ts','tests/contract/hardened-servers.test.ts','tests/contract/delegate-live-tools.test.ts']:
    sub(p,'"${ATOMATON_MACHINERY_ROOT:-.}/";','"${ATOMATON_MACHINERY_ROOT}/";')
p='tests/contract/exact-tool-sets.test.ts'
sub(p,'const script = (servers[name]?.args ?? [])[1] ?? "";','const args = servers[name]?.args ?? [];\n      const script = args[args.indexOf("run") + 1] ?? "";')
sub(p,').toContain("${ATOMATON_MACHINERY_ROOT:-.}");',').toContain("${ATOMATON_MACHINERY_ROOT}");')
sub('tests/contract/tools-yaml.test.ts','const script = (args[1] ?? "").split("/").pop() ?? "";','const script = (args[args.indexOf("run") + 1] ?? "").split("/").pop() ?? "";')
sub('tests/contract/runner-layout.test.ts',"""'RUNNER_TEMP}" && bun add',""","""'RUNNER_TEMP}" && ${ISOLATED_BUN} add',""")
sub('tests/contract/new-release-notice.test.ts','/bun run "','/--no-env-file run "')
p='src/workflows/actions/script-call.test.ts'
sub(p,'`bun run ${script} --defaults','`${ISOLATED_BUN} run ${script} --defaults')
s=open(p).read(); i=s.index('\nimport {'); open(p,'w').write(s[:i+1]+'import { ISOLATED_BUN } from "../../domain/machinery/bun-isolation.ts";\n'+s[i+1:])
