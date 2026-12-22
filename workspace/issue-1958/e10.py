def sub(p,a,b,c=1):
    s=open(p).read()
    assert s.count(a)==c,(p,a[:60],s.count(a))
    open(p,'w').write(s.replace(a,b))
p='aggregation.test.ts'
s=open(p).read(); i=s.index('/**\n * Who a failure notice mentions'); j=s.index('/** A dispatch GitHub refused',i)
s=s[:i]+'''/**
 * The parent's object, carrying who a failure notice mentions. `dispatchRunner` reads the
 * state off the same answer. Rules are first-match, so it has to be listed after the thread
 * (its path is a prefix of the listing's) and before `PARENT_IS_OPEN`.
 */
const NOTIFY_MOCHA: FakeGhRule = {
  match: ["api", "issues/5"],
  stdout: JSON.stringify({ state: "open", body: "<!-- atomaton:notify=mocha -->", user: { login: "mocha", type: "User" } }),
};

'''+s[j:]
open(p,'w').write(s)
sub('actions/dispatch.test.ts','''        bodyNames("reviewer"),
        threadRule(300, [
          { id: 4, body: "<!-- atomaton:dispatch=reviewer -->\\n<!-- atomaton:dispatches=0 -->\\nAtomaton: `reviewer` starting.", user: { type: "Bot" } },
          CLAIM(5, 4, 7),
          RESULT(6, { agent: "reviewer", verb: "done", answers: 4, run: 7 }),
        ]),
''','''        threadRule(300, [
          { id: 4, body: "<!-- atomaton:dispatch=reviewer -->\\n<!-- atomaton:dispatches=0 -->\\nAtomaton: `reviewer` starting.", user: { type: "Bot" } },
          CLAIM(5, 4, 7),
          RESULT(6, { agent: "reviewer", verb: "done", answers: 4, run: 7 }),
        ]),
        bodyNames("reviewer"),
''')
