p="src/entrypoints/machinery/patrol-turns.ts"
s=open(p).read()
def rep(a,b,p_=None):
    global s
    assert s.count(a)==1,(a,s.count(a))
    s=s.replace(a,b)
rep("""!(concluded && mirrorBehind) &&""","""!(headVerdictWritten && mirrorBehind) &&""")
rep("// A concluded head behind its mirror has","// A head whose verdict is behind its mirror has")
rep('import { mirrorNames } from "../../domain/delivery/required-check.ts";\n','')
rep('validation restarts and no result`','validation restarts and no verdict`')
a=s.index(" *   - no hold stands and a context validation writes")
b=s.index(" * Whose turn it is does not enter, except on a pull request that has been held")
s=s[:a]+""" *   - no hold stands and no validation's verdict is on the head (`headVerdictWritten`) — a
 *     first dispatch refused outright, `Atomaton PR Entry` failing to start, or a validation
 *     cancelled after CI had started.
 *
 * A verdict whose mirror disagrees with CI's run as it stands now (a person's Re-run) is
 * validated again too. Every open pull request is in scope, whoever opened it. All of
 * these must hold:
 *
 *   - the clock has run past a validation's start-up window (`VALIDATION_HOLD_STALE_MINUTES`,
 *     the number `check_merge_readiness` judges by): from the standing hold, else from the
 *     later of the pull request's creation and its head commit;
 *   - no run for the node is queued or running, a validation included (`liveRunForNode`);
 *   - nothing is still running on the head commit. CI that runs past `PATROL_STALL_MS` is
 *     a person's to look at.
 *
"""+s[b:]
s=s.replace("no validation result had arrived","no validation verdict had arrived") if False else s
open(p,"w").write(s)
p="src/entrypoints/machinery/patrol-turns.test.ts"
exec(open("/tmp/atomaton-workspace/resolve3.py").read().split("doc=")[0])
import re
s=open(p).read()
pat=re.compile(r"<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> refs/remotes/origin/main\n",re.S)
ms=list(pat.finditer(s))
for i,m in enumerate(ms): print(i,"---OURS",m[1],"---THEIRS",m[2])
