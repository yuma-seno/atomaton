import os,re
R="src/"
def sub(f,old,new,count,name):
    p=R+f; s=open(p).read()
    assert s.count(old)==count,(f,old,s.count(old))
    s=s.replace(old,new)
    rel=os.path.relpath("src/adapters/runner/pause.ts",os.path.dirname(p))
    if not rel.startswith("."): rel="./"+rel
    m=list(re.finditer(r'^(?:import [^\n]*?from "[^"]+";|import \{\n(?:[^\n}]*\n)*?\} from "[^"]+";)\n',s,re.M))
    last=m[-1].end()
    s=s[:last]+f'import {{ {name} }} from "{rel}";\n'+s[last:]
    open(p,"w").write(s)
for f,n in [("adapters/github/gh.ts",2),("adapters/github/comments.ts",1),("adapters/github/merge-signals.ts",1),("adapters/actions/dispatch.ts",2),("entrypoints/machinery/dispatch-agent.ts",1),("entrypoints/machinery/save-agent-session.ts",1),("entrypoints/machinery/lib/turn-labels.ts",1)]:
    sub(f,"Bun.sleepSync(delay);","pause(delay);",n,"pause")
sub("entrypoints/machinery/claim-turn.ts","await Bun.sleep(delay);","await pauseAsync(delay);",3,"pauseAsync")
sub("adapters/aggregation.ts","Bun.sleepSync(2000 * attempt);","pause(2000 * attempt);",1,"pause")
sub("entrypoints/machinery/validate-pull-request.ts",
"""    Bun.sleepSync(Math.max(0, Math.min(interval * 1000, deadline - Date.now())));""",
"""    // Only the re-read of a late conclusion is a retry. The ordinary poll is not capped:
    // it asks until the deadline, so a shorter interval is that many more calls.
    const intervalMs = lateConclusionReads > 0 ? capped(interval * 1000) : interval * 1000;
    Bun.sleepSync(Math.max(0, Math.min(intervalMs, deadline - Date.now())));""",1,"capped")
h="entrypoints/machinery/testing/harness.ts"
sub(h,"""        ...hermeticEnv(),
        ...opts.env,""","""        ...hermeticEnv(),
        // The retries keep their count and stop costing their production seconds.
        [PAUSE_CAP_VAR]: "1",
        ...opts.env,""",1,"PAUSE_CAP_VAR")
