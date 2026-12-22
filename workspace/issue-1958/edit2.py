import re
p='src/workflows/atomaton-deploy.wac.ts'
s=open(p).read()
s=s.replace(' | "wait_minutes" | "wait_attempts", string>>',' string>>') if False else s.replace('Record<DeployWaveOutput | "tags_before" | "wait_minutes" | "wait_attempts", string>','Record<DeployWaveOutput | "tags_before", string>')
def cut(start,end,new=''):
    global s
    i=s.index(start); j=s.index(end,i); s=s[:i]+new+s[j:]
i=s.index('      // How long a job waiting on a deployment run must allow')
j=s.index('\n    },',i)
s=s[:i].rstrip(' \n')+s[j:]
cut('        // No poll budget here:','        // The two ends of what a push delivered.')
cut("        // Read by the tag dispatch's `timeout-minutes`",'        "  exit 0",')
open(p,'w').write(s)

p='src/workflows/actions/wave-fallback.ts'
s=open(p).read()
s=s.replace(''' because no job reads it. `wait_minutes` is written too: it is new in the same release,
 * and `dispatch-new-tags`'s `timeout-minutes` reads it even when that job is skipped, so
 * an unwritten one fails the run at the expression rather than at a deployment.
''',''' because no job reads it.
''')
open(p,'w').write(s)
