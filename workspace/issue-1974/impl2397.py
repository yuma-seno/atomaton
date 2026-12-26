def sub(p, a, b):
    s = open(p).read()
    assert s.count(a) == 1, (p, a, s.count(a))
    open(p, 'w').write(s.replace(a, b))
p = 'adapters/github/node-snapshot.ts'
sub(p, 'const { before, without, links } = options;', 'const { before, without, links, endingRun } = options;\n  const live = options.liveRun ?? ((runs: readonly number[]) => liveRun(repo, runs));')
sub(p, '''    liveRun: options.liveRun ?? ((runs) => liveRun(repo, runs)),
    runsSince: (at) => runsSince(repo, number, at),''', '''    ...(endingRun === undefined ? {} : { endingRun }),
    liveRun: (runs) => {
      const others = runs.filter((run) => run !== endingRun);
      return others.length === 0 ? undefined : live(others);
    },
    runsSince: (at) => runsSince(repo, number, at, endingRun),''')
sub(p, 'function runsSince(repo: string, number: number, at: string): RunRecord[] {', 'function runsSince(repo: string, number: number, at: string, endingRun: number | undefined): RunRecord[] {')
sub(p, 'run.id === asking || parseRunTitle', '(run.id === asking && run.id !== endingRun) || parseRunTitle')
sub(p, 'const live = !runFinished(status);', 'const live = run.id !== endingRun && !runFinished(status);')
p = 'domain/work/node-standing.ts'
sub(p, '  readonly liveRun: (runs: readonly number[]) => number | undefined;\n', '''  /** The run whose ending is being handled, listed by `runsSince` as one that is over. */
  readonly endingRun?: number;
  readonly liveRun: (runs: readonly number[]) => number | undefined;
''')
sub(p, '''  if (ask.at === undefined || nowMs - Date.parse(ask.at) < ASK_UNSEEN_GRACE_SECONDS * 1000) return waiting;

  const runs = node.runsSince(ask.at);
''', '''  if (ask.at === undefined) return waiting;
  const young = nowMs - Date.parse(ask.at) < ASK_UNSEEN_GRACE_SECONDS * 1000;
  if (young && node.endingRun === undefined) return waiting;

  const runs = node.runsSince(ask.at);
  // An ending run made since the request is the run that was for it, so none is on its way.
  // An older one says nothing about a request written while it was finishing.
  if (young && !runs.some((run) => run.id === node.endingRun && run.workflow === "agent")) return waiting;
''')
p = 'adapters/github/node-snapshot.test.ts'
s = open(p).read().rstrip('\n')
assert s.endswith('  });\n});')
s = s[:-len('});')] + '''
  test("a request written as the ending run finishes still waits for its own run", () => {
    const { standing } = restandWith(
      [nodeThreadRule(7, [person(1, "/engineer", 0)]), canWrite, runsSince({ ...ownRun, id: 8, status: "completed" })],
      { endingRun: 7 },
      7,
    );
    expect(standing).toEqual(settled({ holder: "machine", on: "start" }));
  });
});
'''
open(p, 'w').write(s)

p = 'entrypoints/machinery/lib/validation-failure.ts'
sub(p, 'import { readPullRequest } from', 'import { readNodeSnapshot } from "../../../adapters/github/node-snapshot.ts";\nimport { readPullRequest } from')
sub(p, 'import { readers } from "../../../adapters/github/thread.ts";', 'import { readers, threadOrUnreadable } from "../../../adapters/github/thread.ts";')
sub(p, 'import { newestEventEntry } from "../../../domain/work/thread.ts";\nimport type { ReadableStanding } from "../../../domain/work/thread-standing.ts";', 'import { standNode } from "../../../domain/work/node-standing.ts";\nimport { newestEventEntry } from "../../../domain/work/thread.ts";\nimport { readThreadStanding, type ReadableStanding } from "../../../domain/work/thread-standing.ts";')
sub(p, 'import { threadStandingOn } from "./thread-standing.ts";\n', '')
