import subprocess,sys,re
M=[
 ("close-with-remove-branch","src/entrypoints/machinery/close-with-remove-branch.ts",'if (frozen.length > 0) refuse(','if (false) refuse('),
 ("held-writes (request_close_issue etc)","src/entrypoints/tools/lib/held-writes.ts",'if (why !== undefined) {\n        throw','if (false) {\n        throw'),
 ("return-to-parent","src/entrypoints/tools/lib/return-to-parent.ts",'if (leftFrozen(','if (false && leftFrozen('),
 ("reopen-unfinished","src/entrypoints/tools/lib/reopen-unfinished.ts",'const held = holdOn(repo, issue);','const held = undefined as string | undefined;'),
 ("aggregation","src/adapters/aggregation.ts",'if (leftFrozen(','if (false && leftFrozen('),
 ("dispatch-post-merge","src/entrypoints/machinery/dispatch-post-merge.ts",'const held = holdOn(repo, Number(prNumber));','const held = undefined as string | undefined;'),
 ("merge-execution","src/adapters/github/merge-execution.ts",'if (freeze.kind === "frozen") {','if (false) {'),
 ("freeze-guard","src/entrypoints/machinery/freeze-guard.ts",'writeStepOutput({ frozen });','writeStepOutput({ frozen: false });'),
]
for name,p,a,b in [m for m in M if m[0] in sys.argv[1:]]:
    s=open(p).read()
    if s.count(a)!=1: print(name,"PATTERN",s.count(a),flush=True); continue
    open(p,'w').write(s.replace(a,b))
    try:
        files={"reopen-unfinished":"./src/entrypoints/tools/mcp/mcp.test.ts -t unfinished",
          "aggregation":"./src/adapters/aggregation.test.ts",
          "dispatch-post-merge":"./src/entrypoints/machinery/dispatch-post-merge.test.ts",
          "merge-execution":"./src/adapters/github/merge-execution.test.ts",
          "freeze-guard":"./src/entrypoints/machinery/freeze-guard.test.ts"}[name]
        r=subprocess.run("ATOMATON_GH_CALLS_FILE= timeout 200 bun test "+files,shell=True,capture_output=True,text=True)
    finally:
        open(p,'w').write(s)
    out=r.stdout+r.stderr
    fails=[l for l in out.splitlines() if l.startswith("(fail)")]
    print(name,"rc",r.returncode,"fails",len(set(fails)),flush=True)
    for l in sorted(set(fails))[:4]: print("    ",l,flush=True)
