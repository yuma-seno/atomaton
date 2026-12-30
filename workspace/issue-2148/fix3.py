import re
p='src/entrypoints/machinery/reconcile-run-ending.ts'
s=open(p).read()
a=s.index('let freezeAnswer: boolean | undefined;')
b=s.index('function settleHandoverNeverTaken(')
block=s[a:b]; start=s.rindex('/** Whether the watch posted', 0, a); outcome=s[start:a]
s=s[:start]+outcome+s[b:]
# the freeze answer goes ahead of the doc of the function it is not about
d=s.rindex('\n/**', 0, start)
s=s[:d+1]+block+s[d+1:]
open(p,'w').write(s)
p='src/workflows/atomaton-sub-issue-closed.wac.ts'
s=open(p).read()
a=s.index('/**\n * An issue closed with its own branch still on the remote')
b=s.index('const freezeGuardStep'); c=s.index('const branchGuardStep')
s=s[:a]+s[b:c]+s[a:b]+s[c:]
open(p,'w').write(s)

exec(open('/tmp/atomaton-workspace/edit.py').read())
M='src/entrypoints/machinery/'
T=M+'auto-merge.test.ts'
s=open(T).read()
i=s.index('  // The queue (#2320)')
s=s[:i]+'''  test("a frozen pull request is not handed to a person, even when the job cannot merge it", () => {
    const view = { ...VIEW, body: "<!-- atomaton:auto-merge=update -->\\n" };
    const freeze = { id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
    const calls = runScript(view, ["src/a.ts"], { ATOMATON_UPDATE_TOKEN: "" }, [
      { match: ["api", "issues/7/comments"], stdout: JSON.stringify([freeze]) },
      { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "PullRequest", parent: null } } } }) },
    ]);
    expect(labelled(calls)).toBe(false);
    expect(commented(calls)).toBe("");
  });

'''+s[i:]
open(T,'w').write(s)
