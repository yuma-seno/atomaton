import re
p='entrypoints/machinery/guard-comment-during-run.test.ts'
lines=open(p).read().split('\n')
alive_at=[172,290,484,539,815,847,877,907,1410,1470,1505,1576,1612,1651]
since={1244:'runsSince(SELF)',1279:'runsSince(queuedRun(1))',1314:None,1380:'runsSince(SELF)'}
starts=sorted([i+1 for i,l in enumerate(lines) if re.match(r'\s*(test|describe)\(',l)])
def insert_after_rules(line_no, text):
    # first `rules:` at or after the test's line
    for i in range(line_no-1,len(lines)):
        l=lines[i]
        if 'rules:' in l:
            ind=len(l)-len(l.lstrip())
            if l.rstrip().endswith('['):
                lines[i]=l+'\n'+' '*(ind+2)+text+','
            else:
                m=re.match(r'(\s*rules: )(.*?),?$',l)
                expr=m.group(2)
                if expr.endswith('('):   # multi-line call
                    depth=0
                    for j in range(i,len(lines)):
                        depth+=lines[j].count('(')-lines[j].count(')')
                        if depth==0: break
                    lines[i]=m.group(1)+'['+text+', ...'+expr
                    lines[j]=lines[j].rstrip(',')+'],'
                else:
                    lines[i]=m.group(1)+'['+text+', ...'+expr+'],'
            return
    raise SystemExit('no rules after %d'%line_no)
todo=[(n,'RUN_7_ALIVE') for n in alive_at]+[(n,t) for n,t in since.items() if t]+[(1315,'runsSince(queuedRun(30))')]
for n,t in todo: assert n==1315 or n in starts,(n,)
for n,t in sorted(todo,reverse=True): insert_after_rules(n,t)
s='\n'.join(lines)

def sub(old,new,count=1):
    global s
    assert s.count(old)==count,(old,s.count(old))
    s=s.replace(old,new)

sub('''/** The exact `--body` of the notice''','''/** The claim's run 7, still going. A run nobody can be asked about fails the guard. */
const RUN_7_ALIVE = { match: ["actions/runs/7"], stdout: '{"status":"in_progress"}' };

/** The one read of the runs started since a request that no run has claimed. */
const runsSince = (...runs: object[]) => ({
  match: ["actions/runs?created="],
  stdout: JSON.stringify({ workflow_runs: runs }),
});
const run = (id: number, workflow: string, status: string, minutesAgo: number) => ({
  id,
  display_title: "#9",
  status,
  created_at: new Date(Date.now() - minutesAgo * 60_000).toISOString(),
  path: `.github/workflows/${workflow}.yml`,
});
/** The run this guard is a step of, which is never the run a request is waiting for. */
const SELF = run(500, "atomaton-manual-comment", "in_progress", 1);
const queuedRun = (minutesAgo: number) => run(501, "atomaton-entry", "queued", minutesAgo);

/** The exact `--body` of the notice''')

sub('{ match: ["actions/runs/7"], stdout: "in_progress" },','RUN_7_ALIVE,')

# the second read is the thread read again
sub('call.includes("--paginate") && call.some((a) => a.includes("/comments")) ? index : last','call.some((a) => a.includes("NodeThread")) ? index : last')
sub('{ match: ["api", "/issues/9/comments"], attempt: 2, code: 1,','{ match: ["graphql", "NodeThread"], attempt: 2, code: 1,')

# a command nothing has claimed is waiting to start
a=s.index('''   * The same answer where the request is a person's own command''')
a=s.rindex('  /**',0,a)
b=s.index('  /**',a+5)
new='''  /**
   * The same answer where the request is a person's own command and nothing has claimed
   * it yet (#965): the run is on its way, so a comment arriving before it starts is an
   * interruption of a turn that is starting.
   */
  test("takes down a comment after a writer's command that no run has started yet", () => {
    const configDir = makeConfigDir({});
    try {
      const r = runWithFakeGh(
        scriptPath("guard-comment-during-run.ts"),
        ["--number", "9", "--comment-id", "123", "--commenter", "octocat"],
        {
          cwd: configDir,
          env: { GITHUB_REPOSITORY: "owner/repo" },
          rules: [
            runsSince(),
            ...threadAs([["/engineer", true]]),
            readBack(123, "wait, actually"),
            { match: ["api", "DELETE"] },
            { match: ["issue", "comment"] },
          ],
        },
      );
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((c) => c.includes("DELETE") && c.join(" ").includes("comments/123"))).toBe(true);
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  });

'''
s=s[:a]+new+s[b:]

# an ended=waiting mark ends the claim
a=s.index('test("takes down the same comment under an expiry ending that answered nothing (#1265)"')
b=s.index('\n  });\n',a)
body=s[a:b].replace('takes down the same comment under an expiry ending that answered nothing (#1265)','keeps the comment under an expiry ending that answered nothing: the waiting ending closed the claim (#1265)')
body=body.replace('''            { match: ["api", "DELETE"] },
            { match: ["issue", "comment"] },
''','').replace('expect(r.ghCalls.some((c) => c.includes("DELETE") && c.join(" ").includes("comments/103"))).toBe(true);','''expect(r.ghCalls.some((c) => c.includes("DELETE"))).toBe(false);
      expect(noticeOf(r.ghCalls)).toBe("");''')
pre=s[:a]
doc=pre.rindex('  /**')
s=pre[:doc]+'''  /**
   * The same thread with the ending the expiry wrote until #1265, which answers nothing.
   * The run's own waiting ending already closed its claim, so no run holds the node.
   */
  '''+body+s[b:]

# a queued run with jobs is coming, however old the request
sub('''   * The guard holds a comment only for a request `requestOf` returns as waiting inside the
   * stale-ask grace, or a live claim. A queued run does not extend that: past the grace the
   * person's `/reviewer` is kept whether or not the run has jobs, and inside it the comment
   * is taken down as before.''','''   * A queued run that has jobs is the run a request is waiting for, however old the request.
   * One with no jobs will never start, so past the grace nothing is coming.''')
sub('''    // This ask is past the grace, so the queued run that has jobs does not hold it.
    test("with jobs does not hold an expired request: the comment is kept", () => {
      const r = attempt(1);
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((c) => c.includes("DELETE"))).toBe(false);''','''    test("with jobs is coming even past the grace: the comment is taken down", () => {
      const r = attempt(1);
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((c) => c.includes("DELETE") && c.join(" ").includes("comments/101"))).toBe(true);''')

# launch held for CI
sub('''  test("keeps a command on the child's turn"''','''  test("keeps a command on an issue whose child launch waits for CI", () => {
    const configDir = makeConfigDir({});
    const record = recordBody(
      { id: "g1", sha: "a".repeat(40), by: "atomaton", reds: 0, tasks: [{ issue: 12, agent: "engineer" }] },
      "Launch held until CI is green.",
    );
    const ending = "<!-- atomaton:llm-context=exclude -->\\n<!-- atomaton:ended=waiting answers=55 run=7 -->";
    try {
      const r = runWithFakeGh(
        scriptPath("guard-comment-during-run.ts"),
        ["--number", "9", "--comment-id", "103", "--commenter", "octocat", "--parsed", "true", "--state", "open"],
        {
          cwd: configDir,
          env: { GITHUB_REPOSITORY: "owner/repo" },
          rules: [
            ...threadAs([
              [OPEN_CLAIM, false],
              [record, false],
              [ending, false, new Date(Date.now() - 5 * 60_000).toISOString()],
              ["/reviewer", true],
            ]),
            ...NO_LINKS,
            readBack(103, "/reviewer"),
            { match: ["api", "DELETE"] },
            { match: ["issue", "comment"] },
          ],
        },
      );
      expect(r.status).toBe(0);
      expect(r.ghCalls.some((c) => c.includes("DELETE"))).toBe(false);
      expect(noticeOf(r.ghCalls)).toBe("");
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  });

  test("keeps a command on the child's turn"''')
sub('import { isQuotation }','import { recordBody } from "../../adapters/github/launch-gate-thread.ts";\nimport { isQuotation }')
open(p,'w').write(s)

# The guard keeps the command whether or not the launch record was read; restand tells them apart.
p='adapters/github/node-snapshot.test.ts'
s=open(p).read()
sub('''  test("a closed node with leftover requests''','''  test("an issue whose child launch waits for CI", () => {
    const record = `<!-- atomaton:launch-gate=g1 sha=${HEAD} by=atomaton reds=0 tasks=12:engineer -->\\nAtomaton: held.`;
    const waiting = "<!-- atomaton:ended=waiting answers=1 run=7 -->";
    const { standing } = restandWith([nodeThreadRule(7, [bot(1, CLAIM), bot(2, record), bot(3, waiting)])]);
    expect(standing).toEqual(settled({ holder: "machine", on: "checks" }));
  });

  test("a queued run with no jobs is not coming", () => {
    const { standing } = restandWith([
      nodeThreadRule(7, [person(1, "/engineer", 120)]),
      canWrite,
      runsSince({ id: 8, display_title: "#7", status: "queued", created_at: ago(30), path: ".github/workflows/atomaton-runner.yml" }),
      { match: ["actions/runs/8/jobs"], stdout: JSON.stringify({ total_count: 0, jobs: [] }) },
    ]);
    expect(standing).toEqual(settled({ holder: "person" }, { kind: "redispatch", ask: 1 }));
  });

  test("a closed node with leftover requests''')
open(p,'w').write(s)
