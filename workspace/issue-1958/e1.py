def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
p='src/adapters/github/gh.ts'
sub(p,'''/** Run the `gh` CLI. Refuses an argv that starts a workflow run — see `refuseDispatch`. */
export function gh(...args: string[]): RunResult {
  return runGh(args);
}
''','''let shared: Map<string, unknown> | undefined;

/**
 * Run one judgment with its reads shared: inside `judge`, the same `ghRead` (and so the
 * same `ghGraphqlRead`) is asked once, and any other call through `gh` drops everything
 * read so far.
 *
 * Opt-in and synchronous, because a judgment is built from the node as it stands when it
 * is made: a read-back, a race check or a poll is there to see somebody else's change, so
 * never put one that sleeps between reads inside.
 */
export function sharedReads<T>(judge: () => T): T {
  if (shared !== undefined) return judge();
  shared = new Map();
  try {
    return judge();
  } finally {
    shared = undefined;
  }
}

/** The current scope's memo, for a reader whose unit is smaller than one call (`link-history.ts`). */
export function sharedMemo(): Map<string, unknown> | undefined {
  return shared;
}

/** Run the `gh` CLI. Refuses an argv that starts a workflow run — see `refuseDispatch`. */
export function gh(...args: string[]): RunResult {
  // Not known to be a read, so taken for a write.
  shared?.clear();
  return runGh(args);
}
''')
sub(p,'''function runDispatch(argv: string[]): RunResult {
''','''function runDispatch(argv: string[]): RunResult {
  shared?.clear();
''')
sub(p,'''export function ghAs(token: UpdateToken, ...args: string[]): RunResult {
  return runGh(args,''','''export function ghAs(token: UpdateToken, ...args: string[]): RunResult {
  shared?.clear();
  return runGh(args,''')
sub(p,'''export function ghRead(...args: string[]): RunResult {
  return retryRead(args, () => gh(...args));
}''','''export function ghRead(...args: string[]): RunResult {
  const key = JSON.stringify(args);
  const held = shared?.get(key) as RunResult | undefined;
  if (held !== undefined) return held;
  const result = retryRead(args, () => runGh(args));
  if (result.code === 0) shared?.set(key, result);
  return result;
}''')

p='src/adapters/github/link-history.ts'
sub(p,'import { ghGraphqlRead } from "./gh.ts";','import { ghGraphqlRead, sharedMemo } from "./gh.ts";')
sub(p,'''  const missing = [...new Set(numbers)].filter((n) => !reading.asked.has(n));
''','''  // Inside `sharedReads` the unit is the node, not the query: the next hop of a walk asks
  // for the parent this hop already read, in a batch with other numbers.
  const memo = sharedMemo();
  const key = (n: number): string => `history ${reading.repo}#${n}`;
  const missing = [...new Set(numbers)].filter((n) => {
    if (reading.asked.has(n)) return false;
    if (!memo?.has(key(n))) return true;
    reading.asked.add(n);
    const history = memo.get(key(n)) as NodeHistory | undefined;
    if (history) reading.histories.set(n, history);
    return false;
  });
''')
sub(p,'''    readBatch(reading, chunk);
''','''    readBatch(reading, chunk);
    for (const n of chunk) memo?.set(key(n), reading.histories.get(n));
''')
