import re
def block(path):
    s=open(path).read()
    ms=list(re.finditer(r'^<<<<<<< HEAD\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', s, re.M|re.S))
    assert len(ms)==1,(path,len(ms))
    return s,ms[0]
def put(path,fn):
    s,m=block(path)
    open(path,'w').write(s[:m.start()]+fn(m.group(1),m.group(2))+s[m.end():])
put('src/entrypoints/machinery/save-agent-session.ts', lambda a,b:
  'import { SESSION_UNSAVED_TAG, withLLMContext } from "../../adapters/github/tags.ts";\nimport { archiveSession, compactionArchiveDir, saveSession, sessionTargetPath } from "./lib/atomaton-data.ts";\n')
def shell(a,b):
    new='add it to `environment.system_commands` (what needs sudo or a global install) or `environment.setup_commands` (what the work tree declares) in .github/atomaton/config.yaml'
    old='add it to `environment.setup_commands` in .github/atomaton/config.yaml'
    assert b.count(old)==1
    return b.replace(old,new)
put('src/entrypoints/tools/mcp/shell.ts', shell)
put('src/workflows/atomaton-runner.wac.ts', lambda a,b:
  a.split('// The fetch, the re-label')[0] + '// The fetch, the re-label and when they fail the run are `checkout-pr-branch.ts`,\n')
def check(a,b):
    doc=b[:b.index('/** The plain checks move')]
    return (doc + ' * The plain checks move the machinery out of the pull request\'s tree; see `plainCheckSteps`.\n * They run its code on the default branch\'s run, so they may only read the cache (#2503).\n */\nconst PLAIN_CHECK_MATRIX = { ...CHECK_MATRIX, machinery: EXPORTED_MACHINERY, cacheMode: "read" } as const;\n') if False else None
s,m=block('src/workflows/atomaton-check.wac.ts')
a,b=m.group(1),m.group(2)
func=b[:b.index('/** The plain checks move')]
head=s[:m.start()]
assert head.endswith('/**\n'), head[-80:]
s=head[:-4]+'/**\n'+func+'/**\n'+a+s[m.end():]
open('src/workflows/atomaton-check.wac.ts','w').write(s)
