def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
p='adapters/github/thread.test.ts'
sub(p,'''        // The body read is the one carrying `--jq`; the comments read is the one whose
        // path goes on to `/comments`.
        { match: ["repos/o/r/issues/7", "--jq"], stdout: body },
        { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(comments) },
''','''        // First match wins: the comments path contains the object's.
        { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify(comments) },
        { match: ["repos/o/r/issues/7"], stdout: JSON.stringify({ body }) },
''')
p='adapters/actions/dispatch.test.ts'
sub(p,'''  /** The node's own body, as `readThread` reads it — the `--jq .body` read. */
  const body = (text: string): FakeGhRule => ({ match: ["api", "repos/owner/repo/issues/300", "--jq"], stdout: text });
''','''  /** The node's own object, body and state in one answer. It must precede `threadRule`'s listing. */
  const body = (text: string): FakeGhRule => ({
    match: ["api", "repos/owner/repo/issues/300"],
    stdout: JSON.stringify({ state: "open", body: text }),
  });
''')
