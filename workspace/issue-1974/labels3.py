import re
p='src/domain/work/turn-labels.test.ts'
s=open(p).read()
a=s.index('  describe("a stopped request the patrol will restart"')
b=s.index('  test("closing: the close strip')
new='''  describe("labelPhase: the labels copy standNode's answer", () => {
    const thread = standing([ask, claim]) as Extract<ThreadStanding, { readonly readable: true }>;
    const settled = (turn: Turn, due: Due = { kind: "nothing" }): Standing => ({ kind: "settled", turn, due });
    const phaseOf = (turn: Turn, over: Partial<Parameters<typeof labelPhase>[0]> = {}) =>
      labelPhase({ open: true, standing: settled(turn), thread, escalated: false, ...over });
    const run: Turn = { holder: "machine", on: "run" };
    const start: Turn = { holder: "machine", on: "start" };
    const child: Turn = { holder: "child", open: [2] };
    const person: Turn = { holder: "person" };
    const quiet: RestartFacts = {
      nodeClosed: false,
      stopRequested: false,
      endedStopped: false,
      handedBackSince: false,
      humanSpokeSince: false,
      runOutcome: undefined,
      attempts: 0,
      askAgeMs: 0,
    };

    test("the machinery's and a child's turn are running, a person's is with-person", () => {
      for (const turn of [run, start, child]) expect(phaseOf(turn)).toMatchObject({ write: true, phase: "running" });
      expect(phaseOf(person)).toMatchObject({ write: true, phase: "with-person" });
    });

    test("a closed node wears neither, and a node nothing started on is untouched", () => {
      expect(phaseOf(run, { open: false })).toMatchObject({ phase: "closed" });
      const empty = standing([]) as typeof thread;
      expect(phaseOf(person, { thread: empty })).toMatchObject({ phase: "untouched" });
    });

    test("a turn that could not be read moves nothing", () => {
      expect(phaseOf(person, { standing: { kind: "unreadable", why: "x" } }).write).toBe(false);
    });

    test("a stopped request the patrol will restart is waiting-for-retry", () => {
      expect(phaseOf(person, { retry: () => quiet })).toMatchObject({ phase: "waiting-for-retry" });
    });

    test("a stopped request the patrol leaves is a person's", () => {
      for (const facts of [
        { ...quiet, attempts: PATROL_ATTEMPT_LIMIT },
        { ...quiet, runOutcome: { kind: "startup-failure" as const, url: "u" } },
        { ...quiet, stopRequested: true },
      ]) {
        expect(phaseOf(person, { retry: () => facts })).toMatchObject({ phase: "with-person" });
      }
    });

    test("a live run is running, and nothing is asked about a restart", () => {
      const retry = () => {
        throw new Error("asked");
      };
      expect(phaseOf(run, { retry })).toMatchObject({ phase: "running" });
    });

    test("a held node is running although the turn reads as a person's", () => {
      expect(phaseOf(person, { held: true })).toMatchObject({ phase: "running" });
    });

    test("once a person was told, a run that is only expected does not make it running", () => {
      expect(phaseOf(start, { escalated: true })).toMatchObject({ phase: "with-person" });
      expect(phaseOf(run, { escalated: true })).toMatchObject({ phase: "running" });
    });
  });

'''
s=s[:a]+new+s[b:]
def convert(s):
    out=[]; i=0; key='projectTurnLabels('
    while True:
        j=s.find(key,i)
        if j<0: out.append(s[i:]); return ''.join(out)
        k=j+len(key); depth=0; args=[]; last=k; q=None
        while True:
            c=s[k]
            if q:
                if c==q: q=None
            elif c in '"`': q=c
            elif c in '([{': depth+=1
            elif c in ')]}':
                if depth==0: break
                depth-=1
            elif c==',' and depth==0: args.append(s[last:k]); last=k+1
            k+=1
        args.append(s[last:k]); args=[x for x in args if x.strip()]
        if len(args)>1 and args[1].strip()=='"reconciling"':
            out.append(s[i:j]+'claimOpenLabels('+args[0].strip()+')')
        else:
            out.append(s[i:k+1])
        i=k+1
s=convert(s)
s=s.replace('import { projectTurnLabels } from "./turn-labels.ts";','import { claimOpenLabels, labelPhase, projectTurnLabels } from "./turn-labels.ts";\nimport type { Due, Standing, Turn } from "./node-standing.ts";')
open(p,'w').write(s)
