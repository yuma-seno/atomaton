def sub(p,old,new):
    s=open(p).read(); assert s.count(old)==1,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))
sub('src/adapters/github/merge-execution.ts','  type AutoMergeToken, PROVENANCE_CONTEXT } from','  type AutoMergeToken,\n  PROVENANCE_CONTEXT,\n} from')
sub('src/entrypoints/machinery/validate-pull-request.test.ts','''      existing: ciActionRun("completed", "success"),
      agents: ["reviewer"],
      thread: queuedThread,
      extraRules: [...markedRules,''','''      existing: ciActionRun("completed", "success"),
      asked: false,
      agents: ["reviewer"],
      thread: queuedThread,
      extraRules: [...markedRules,''')
sub('tests/contract/update-pr-final-verdict.test.ts','source.indexOf("PROVENANCE_CONTEXT}`", decided)','source.indexOf("writeProvenance(repo, sha", decided)')
