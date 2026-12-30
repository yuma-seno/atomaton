import subprocess,re
M='src/entrypoints/machinery/'
def t(p): return M+p+'.test.ts'
cases=[
 ('src/adapters/aggregation.ts','if (leftFrozen(opts.repo, opts.parent, "waking the parent")) return { kind: "frozen" };','', 'src/adapters/aggregation.test.ts'),
 (M+'lib/turn-labels.ts','if (options.unlessFrozen && leftFrozen(repo, Number(number), "relabelling")) return;','',t('patrol-turns')),
 (M+'dispatch-pr-validation.ts','if (leftFrozen(repo, Number(number), "refusing the validation of")) process.exit(0);','',t('dispatch-pr-validation')),
 (M+'auto-merge.ts','if (leftFrozen(repo, number, "handing back")) return;','',t('auto-merge')),
 ('src/entrypoints/tools/mcp/lib/github/merge.ts','if (execution.stage === "frozen") return JSON.stringify({ merged: false, reason: execution.detail });','','src/entrypoints/tools/mcp/mcp.test.ts'),
 (M+'resume-waiting-issue.ts','if (leftFrozen(repo, waiting, "handing over")) return "nothing";','',t('resume-waiting-issue')),
 (M+'resume-subtree.ts','!node.running && !leftFrozen(repo, node.number, "restoring the wait on")','!node.running',t('resume-subtree')),
 (M+'close-with-remove-branch.ts','if (frozen.length > 0) refuse({ kind: "frozen", nodes: frozen }, false);','',t('close-with-remove-branch')),
]
for f,old,new,test in cases:
    s=open(f).read(); assert s.count(old)==1,(f,old)
    open(f,'w').write(s.replace(old,new))
    try:
        r=subprocess.run(['bun','test','./'+test],capture_output=True,text=True,timeout=600)
        o=r.stdout+r.stderr
        print('==',f, r.returncode)
        print('\n'.join(l[:200] for l in o.split('\n') if re.match(r'\(fail\)|error|Expected|Received| *\d+ (pass|fail)$',l)))
    finally:
        open(f,'w').write(s)
