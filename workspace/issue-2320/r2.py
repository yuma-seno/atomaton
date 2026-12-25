def sub(p,old,new):
    s=open(p).read(); assert s.count(old)==1,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))
p='src/adapters/github/merge-queue-thread.ts'
sub(p,'base: { ref: string; repo?: { default_branch?: string } };\n  user?: { type?: string } | null;','base: { ref: string };')
sub(p,'authoredByBot: p.user?.type === "Bot",\n      intoDefaultBranch: p.base.ref === p.base.repo?.default_branch,','authoredByBot: false,\n      intoDefaultBranch: false,')
# the reads of a green, marked pull request, shared by the two tests that merge one
p='src/entrypoints/machinery/auto-merge.test.ts'
s=open(p).read()
i=s.index('const MARKED') if 'const MARKED' in s else s.index('const VIEW')
j=s.index('function runScript(')
block=s[i:j]
for n in ['const VIEW','const reads']:
    assert n in block,n
s=s[:i]+s[j:]
s=s.replace('import { hermeticEnv','import { reads, VIEW } from "./testing/marked-pull.ts";\nimport { hermeticEnv')
import re
head=s[:s.index('function runScript(')]
block=block.replace('const VIEW','export const VIEW').replace('const reads','export const reads')
open('src/entrypoints/machinery/testing/marked-pull.ts','w').write('/** A green pull request marked for auto-merge, as the fake `gh` answers for it. */\n'+block.rstrip()+'\n')
s=s.replace('''  test.each([
    ["release pull request behind its base", VIEW, behind],''','''  const pending = [
    {
      match: ["commits/abc123/check-runs"],
      stdout: JSON.stringify({ check_runs: [{ name: "atomaton-check", status: "in_progress", conclusion: null, external_id: "" }] }),
    },
  ];

  test.each([
    ["release pull request whose CI is still running", VIEW, pending],
    ["release pull request behind its base", VIEW, behind],''')
open(p,'w').write(s)

p='src/entrypoints/machinery/validate-pull-request.test.ts'
sub(p,'''    expect(v.out.auto_merge).toBe("false");
  });

  test("a person's command on an approved head''','''    expect(v.out.auto_merge).toBe("false");
    expect(startedQueue(v.ghCalls)).toBe(true);
  });

  test("a person's command on an approved head''')
