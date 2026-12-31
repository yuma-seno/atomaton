import re,glob,io
def sub(p,a,b,count=1):
    s=open(p).read()
    n=s.count(a)
    assert n==count or (count==0 and n>0),(p,a,n)
    open(p,'w').write(s.replace(a,b))
open('src/domain/machinery/bun-isolation.ts','w').write('''/**
 * What every bun the machinery starts is given, right after the program name.
 *
 * Bun reads `bunfig.toml` (whose `preload` runs code) and `.env` from its working
 * directory, which in a run is the pull request's tree. A child bun does not inherit
 * these, so each start carries its own.
 */
export const BUN_ISOLATION_FLAGS: readonly string[] = ["--config=/dev/null", "--no-env-file"];

/** The start of a shell command that runs bun. */
export const ISOLATED_BUN = ["bun", ...BUN_ISOLATION_FLAGS].join(" ");
''')
yamls=['src/entrypoints/defaults.yaml']+glob.glob('src/content/delegates/*/tools.yaml')
for p in yamls:
    s=open(p).read()
    s=re.sub(r'(command: bun\n(?:[ \t]*#.*\n)*([ \t]*)args:\n(?:[ \t]*#.*\n)*)([ \t]*)- run\n',
             lambda m:f"{m[1]}{m[3]}- --config=/dev/null\n{m[3]}- --no-env-file\n{m[3]}- run\n",s)
    s=s.replace('${ATOMATON_MACHINERY_ROOT:-.}','${ATOMATON_MACHINERY_ROOT}')
    print(p,s.count('command: bun'),s.count('- --no-env-file'))
    open(p,'w').write(s)
for p in glob.glob('src/entrypoints/tools/hooks/*.ts'):
    if p.endswith('.test.ts'): continue
    sub(p,'#!/usr/bin/env bun\n','#!/usr/bin/env -S bun --config=/dev/null --no-env-file\n')
def imp(p,line):
    s=open(p).read()
    i=s.index('\nimport ')
    s=s[:i+1]+line+'\n'+s[i+1:]
    open(p,'w').write(s)
M='../../domain/machinery/bun-isolation.ts'
for p in ['src/entrypoints/machinery/ask-again.ts','src/entrypoints/machinery/decide-reask.ts']:
    sub(p,'spawnSync("bun", ["run",','spawnSync("bun", [...BUN_ISOLATION_FLAGS, "run",'); imp(p,f'import {{ BUN_ISOLATION_FLAGS }} from "{M}";')
p='src/entrypoints/machinery/verify-followed-definitions.ts'
sub(p,'cmd: ["bun", "run",','cmd: ["bun", ...BUN_ISOLATION_FLAGS, "run",'); imp(p,f'import {{ BUN_ISOLATION_FLAGS }} from "{M}";')
p='src/entrypoints/machinery/check-live-tools.ts'
sub(p,'"bun", "run", writer,','"bun", ...BUN_ISOLATION_FLAGS, "run", writer,'); imp(p,f'import {{ BUN_ISOLATION_FLAGS }} from "{M}";')
p='src/adapters/github/gh.ts'
sub(p,'[process.execPath, fake]','[process.execPath, ...BUN_ISOLATION_FLAGS, fake]'); imp(p,f'import {{ BUN_ISOLATION_FLAGS }} from "{M}";')
p='src/entrypoints/tools/mcp/lib/attachments/publish-draft.ts'
sub(p,'[process.execPath, fake]','[process.execPath, ...BUN_ISOLATION_FLAGS, fake]'); imp(p,'import { BUN_ISOLATION_FLAGS } from "../../../../../domain/machinery/bun-isolation.ts";')
W='../../domain/machinery/bun-isolation.ts'
for p,a,b in [('src/workflows/actions/script-call.ts','return `bun run ','return `${ISOLATED_BUN} run '),
  ('src/workflows/actions/script-arrival.ts','`bun run "$SCRIPT"`','`${ISOLATED_BUN} run "$SCRIPT"`'),
  ('src/workflows/actions/secret-slots.ts','\nbun run "$SCRIPT"','\n${ISOLATED_BUN} run "$SCRIPT"')]:
    sub(p,a,b); imp(p,f'import {{ ISOLATED_BUN }} from "{W}";')
p='src/workflows/atomaton-runner.wac.ts'
sub(p,'&& bun add --no-save','&& ${ISOLATED_BUN} add --no-save'); imp(p,'import { ISOLATED_BUN } from "../domain/machinery/bun-isolation.ts";')
