def sub(p, old, new):
    s=open(p).read()
    assert s.count(old)==1, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))
p='src/adapters/github/thread.ts'
sub(p,''' * When the comment is in the listing, the answer is whether the shaping keeps it — the
 * same walk `keptCommentIds` gives the context builder, so the guard and the run's own
 * context cannot disagree about a comment that is on the page.
''',''' * When the comment is in the listing, the answer is whether the shaping keeps it.
''')
sub(p,'''  // thread leaves. The same rule as `keptCommentIds`, over the walk already made.
''','''  // thread leaves.
''')
sub('src/adapters/github/thread.test.ts','''describe("a quoted marker is not a turn marker (#972)", () => {''','''/** The ids of the comments the shaping keeps, over comments as the API lists them. */
function shapedIds(comments: Parameters<typeof shapeComment>[0][] & { id: number }[]): number[] {
  const entries = comments.map((c) => ({ id: c.id, ...shapeComment(c) }));
  return shapedThread(entries, readers).comments.map((entry) => entry.id);
}

describe("a quoted marker is not a turn marker (#972)", () => {''')
