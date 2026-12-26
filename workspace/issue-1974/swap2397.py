import re
def sub(p, a, b, n=1):
    s = open(p).read()
    assert s.count(a) == n, (p, a, s.count(a))
    open(p, 'w').write(s.replace(a, b))
p = 'lib/thread-standing.ts'
sub(p, '''export function threadStandingOn(source: ThreadStandingSource): ThreadStanding {
  const number = String(source.number);
  const sessions = source.sessions;
  return readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(source.repo, number),
    stopRequested: (body) => STOP_TAG.hasProse(body),
''', '''export function threadStandingOn(source: ThreadStandingSource): ThreadStanding {
  const number = String(source.number);
  const sessions = source.sessions;
  return readThreadStanding({
    ...threadReads(source.repo, () => threadOrUnreadable(source.repo, number)),
''')
sub(p, '''      ? { mergeSignals: () => mergeStandingOn(source.repo, Number(number)) }
      : {}),
    request: (facts: ThreadFacts) =>
      requestOf(facts.comments.map((c) => ({ id: c.id, ...requestFieldsOf(c.body, { isHuman: c.isHuman, login: c.authorLogin }, source.repo) }))),
  });
}
''', '''      ? { mergeSignals: () => mergeStandingOn(source.repo, Number(number)) }
      : {}),
  });
}

/**
 * The thread and whether the node is closed, both from the one query `standNode`'s snapshot
 * is read by. For a path that asks only whether the thread moved past what it is about to
 * write. That is not whose turn it is: a pull request in the merge queue is the machinery's
 * turn, and a run stopped on it still has its own claim to close.
 */
export function recordStandingOn(
  repo: string,
  number: string | number,
  /** `false` for a path that writes on a closed node too (`ThreadStandingSource.nodeClosed`). */
  options: { readonly nodeClosed?: boolean } = {},
): ThreadStanding {
  const read = readNodeSnapshot(repo, Number(number));
  const thread = () =>
    threadOrUnreadable(repo, number, () => {
      if (!read.read) throw new Error(read.why);
      return read.found.thread;
    });
  return readThreadStanding({
    ...threadReads(repo, thread),
    ...(options.nodeClosed === false ? {} : { nodeClosed: () => read.read && !read.found.open }),
  });
}

function threadReads(repo: string, thread: ThreadStandingReads["thread"]) {
  return {
    readers,
    thread,
    stopRequested: (body: string) => STOP_TAG.hasProse(body),
    request: (facts: ThreadFacts) =>
      requestOf(facts.comments.map((c) => ({ id: c.id, ...requestFieldsOf(c.body, { isHuman: c.isHuman, login: c.authorLogin }, repo) }))),
  };
}
''')
sub(p, 'import { gatherMergeSignals }', 'import { readNodeSnapshot } from "../../../adapters/github/node-snapshot.ts";\nimport { gatherMergeSignals }')

p = 'report-cancelled-run.ts'
sub(p, 'threadStandingOn({ repo, number: values.number })', 'recordStandingOn(repo, values.number)')
p = 'report-pre-claim-failure.ts'
sub(p, 'threadStandingOn({ repo, number })', 'recordStandingOn(repo, number)')
p = 'notify-limit-reached.ts'
sub(p, 'standing: threadStandingOn({ repo: process.env.GITHUB_REPOSITORY ?? "", number: values.number }),', 'standing: recordStandingOn(process.env.GITHUB_REPOSITORY ?? "", values.number),')
p = 'decide-reask.ts'
sub(p, 'threadStandingOn({ repo: values.repo!, number: values.node! })', 'recordStandingOn(values.repo!, values.node!)')
p = 'reconcile-run-ending.ts'
sub(p, 'const standing = threadStandingOn({ repo, number });', 'const standing = recordStandingOn(repo, number);')
for p in ['report-cancelled-run.ts','report-pre-claim-failure.ts','notify-limit-reached.ts','decide-reask.ts','reconcile-run-ending.ts']:
    s = open(p).read()
    s = re.sub(r'(import \{[^}]*?)\bthreadStandingOn\b([^}]*\} from "\./lib/thread-standing\.ts";)', r'\1recordStandingOn\2', s)
    open(p,'w').write(s)
    print(p, [l for l in s.splitlines() if 'threadStandingOn' in l])
