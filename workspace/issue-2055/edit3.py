def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
p='src/adapters/github/thread.ts'
sub(p,'export function readRunWatchThread(repo: string, number: string | number): RunWatchThread {\n  const listed = listComments(repo, number);','''export function readRunWatchThread(\n  repo: string,\n  number: string | number,\n  list = listComments,\n): RunWatchThread {\n  const listed = list(repo, number);''')
sub(p,'''  number: string | number,
): readonly WatchComment[] | undefined {
  try {
    return readRunWatchThread(repo, number).entries;''','''  number: string | number,
  list = listComments,
): readonly WatchComment[] | undefined {
  try {
    return readRunWatchThread(repo, number, list).entries;''')
p='src/adapters/github/awaited-issues.ts'
sub(p,'function readWaits(repo: string, number: number):','function readWaits(repo: string, number: number, list = listComments):')
sub(p,'of listComments(repo, number)) {','of list(repo, number)) {')
sub(p,'export function heldFromAutoWake(repo: string, number: number): boolean {\n  const { awaited, unfixed } = readWaits(repo, number);','export function heldFromAutoWake(repo: string, number: number, list = listComments): boolean {\n  const { awaited, unfixed } = readWaits(repo, number, list);')
p='src/adapters/github/agent-on-issue.ts'
sub(p,'export function mostRecentAgentOn(repo: string, number: number): string {','export function mostRecentAgentOn(repo: string, number: number, list = listComments): string {')
sub(p,'return mostRecentAgent(listComments(repo, number),','return mostRecentAgent(list(repo, number),')
p='src/adapters/aggregation.ts'
sub(p,'''  const standing = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(opts.repo, opts.parent),''','''  // The three readers of this thread below share one read: nothing is written between them.
  let listed: ReturnType<typeof listComments> | undefined;
  const parentComments = () => (listed ??= listComments(opts.repo, opts.parent));
  const standing = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(opts.repo, opts.parent, parentComments),''')
sub(p,'heldFromAutoWake(opts.repo, opts.parent)','heldFromAutoWake(opts.repo, opts.parent, parentComments)')
s=open(p).read()
print([l for l in s.split('\n') if 'parentAgent(' in l or 'mostRecentAgentOn' in l or 'listComments' in l or 'comment-list' in l or 'thread.ts' in l])
