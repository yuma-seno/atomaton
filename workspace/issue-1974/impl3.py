root='/home/runner/work/atomaton/atomaton/src/'
def sub(p,old,new,count=1):
    f=root+p; s=open(f).read()
    assert s.count(old)==count,(p,old,s.count(old))
    open(f,'w').write(s.replace(old,new))
t='entrypoints/tools/lib/hold-launch.test.ts'
sub(t,'import type { CiRun }','import type { Fresh, NodeRef } from "../../../adapters/github/fresh.ts";\nimport type { GateStanding } from "../../../domain/work/launch-gate.ts";\nimport type { CiRun }')
sub(t,'const ciRun =','''const parentWith = (standing: GateStanding | undefined): Fresh<NodeRef & { standing: GateStanding | undefined }> =>
  ({ repo: "o/r", number: "1", standing, fresh: true });

const ciRun =''')
sub(t,'standing: () => undefined,','standing: () => parentWith(undefined),')
sub(t,'writeRecord: (record) => {','writeRecord: (_view, record) => {')
sub(t,'''      standing: () => ({
        record: { id: "old", sha: "9999999", by: "atomaton", reds: 1, tasks: TASKS },
        recordedAt: undefined,
        done: { id: "old", outcome: "red", reds: 2 },
      }),''','''      standing: () => parentWith({
        record: { id: "old", sha: "9999999", by: "atomaton", reds: 1, tasks: TASKS },
        recordedAt: undefined,
        done: { id: "old", outcome: "red", reds: 2 },
      }),''')
