exec(open('/tmp/atomaton-workspace/edit.py').read())
M='src/entrypoints/machinery/'
FREEZE='{ id: 99, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }'

def append(p, text):
    s=open(p).read(); open(p,'w').write(s+text)

def harness_import(p, name):
    s=open(p).read()
    m=s.index('./testing/harness.ts";'); a=s.rindex('import {',0,m)
    if name not in s[a:m]:
        s=s[:a]+s[a:].replace('import {','import { '+name+',',1) if not s[a:].startswith('import {\n') else s[:a]+s[a:].replace('import {\n','import {\n  '+name+',\n',1)
    open(p,'w').write(s)

T=M+'resume-waiting-issue.test.ts'
sub(T,'''  test("a refused command does not end the wait", () => {''','''  test("a waiter that is frozen itself is not handed over", () => {
    const freeze = { id: 6, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
    const r = run([issue(WAITING, "not_planned"), ...waiter([PARKED, freeze])]);
    expect(r.status).toBe(0);
    expect(githubWrites(r.ghCalls)).toEqual([]);
  });

  test("a refused command does not end the wait", () => {''')
harness_import(T,'githubWrites')

T=M+'resume-subtree.test.ts'
harness_import(T,'githubWrites')
append(T,'''
describe("resume-subtree.ts over a frozen node", () => {
  const links = (number: number, children: number[]): FakeGhRule => ({
    match: ["graphql", `number=${number}`],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            parent: null,
            subIssues: { nodes: children.map((child) => ({ number: child, title: `#${child}`, state: "OPEN", labels: { nodes: [] } })) },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  });

  test("a stopped node that waits on work of its own, frozen since, is written nothing", () => {
    const thread = [
      { id: 9, body: "<!-- atomaton:ended=stopped answers=0 run=0 -->", user: { type: "Bot" } },
      { id: 10, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } },
    ];
    const r = runWithFakeGh(scriptPath("resume-subtree.ts"), ["--number", "5", "--ask", "7000", "--asked-at", "2026-01-03T00:00:00Z"], {
      env: { GITHUB_REPOSITORY: "o/r" },
      rules: [
        linkHistoryRule(5, null),
        linkHistoryRule(6, 5, { title: "#6" }),
        linkHistoryRule(7, 6, { title: "#7" }),
        links(5, [6]),
        links(6, [7]),
        links(7, []),
        { match: ["api", "issues/6/comments"], stdout: JSON.stringify(thread) },
        { match: ["api", "issues/5/comments"], stdout: "[]" },
        { match: ["api", "issues/7/comments"], stdout: "[]" },
        { match: ["pr", "list", "parent-issue="], stdout: "[]" },
        { match: ["api", "repos/o/r/issues/"], notMatch: ["comments", "--method"], stdout: '{"state":"open","body":"","labels":[]}' },
      ],
    });
    expect(r.status, r.stderr).toBe(0);
    // #5 is not frozen and waits again, which is written there.
    expect(githubWrites(r.ghCalls).filter((write) => write.includes("6"))).toEqual([]);
  });
});
''')

T=M+'close-with-remove-branch.test.ts'
s=open(T).read()
i=s.index('describe("close-with-remove-branch.ts", () => {\n')+len('describe("close-with-remove-branch.ts", () => {\n')
s=s[:i]+'''  test("a frozen node under the issue keeps every branch and leaves the issue open", () => {
    const frozen = thread(CHILD, JSON.stringify([{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }]));
    const r = run([open(ROOT), open(CHILD), tree(CHILD), refs(ROOT, `atomaton/issue-${ROOT}`), refs(CHILD, `atomaton/issue-${CHILD}`)], "issue", [frozen]);
    expect(r.status).toBe(0);
    expect(r.deletes).toEqual([]);
    expect(r.closes).toEqual([]);
    expect(r.dispatches).toEqual([]);
    expect(r.said).toContain(`#${CHILD} is under a freeze`);
  });

'''+s[i:]
open(T,'w').write(s)

T=M+'dispatch-pr-validation.test.ts'
sub(T,'''  /** A head branch that is gone''','''  test("a fork's head on a frozen pull request is not answered", () => {
    const { root, work } = makeRemote(["main"]);
    try {
      const r = run(
        [
          headRule("main", true),
          { match: ["api", "issues/9/comments"], stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }]) },
          { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "PullRequest", parent: null } } } }) },
          { match: ["api", "repos/owner/repo/issues/9"], notMatch: ["comments", "--method"], stdout: '{"state":"open","pull_request":{}}' },
          dispatched,
          commented,
        ],
        ["--repo", "owner/repo", "--number", "9", "--commenter", "octocat"],
        work,
      );
      expect(r.status).toBe(0);
      expect(githubWrites(r.ghCalls)).toEqual([]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  /** A head branch that is gone''')
harness_import(T,'githubWrites')

T=M+'patrol-turns.test.ts'
sub(T,'''describe("a low API quota defers the pass", () => {''','''describe("a frozen closed node that still wears a turn label", () => {
  test("keeps it", () => {
    const r = run(PASS, [
      { match: ["api", "issues?state=closed", "labels=atomaton%2Fin-progress"], stdout: JSON.stringify([{ number: 9 }]) },
      { match: ["api", "issues/9/comments"], stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }]) },
      {
        match: ["api", "issues/9"],
        stdout: JSON.stringify({ state: "closed", login: "alice", type: "User", labels: [{ name: "atomaton/in-progress" }] }),
      },
      ...rules([]),
    ]);
    expect(r.status).toBe(0);
    expect(removedLabels(r.ghCalls)).toEqual([]);
  });
});

describe("a low API quota defers the pass", () => {''')

T='src/adapters/aggregation.test.ts'
sub(T,'''  /**
   * One completion, one comment.''','''  test("a frozen parent gets no marker and no run", () => {
    const frozen: FakeGhRule = {
      match: ["api", "issues/5/comments"],
      stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }]),
    };
    const { kind, ghCalls } = runGate([frozen, linkHistoryRule(5, null), ...NO_SIBLINGS, PARENT_AGENT, AGGREGATION_MARKER_POST, DISPATCH_WORKS, PARENT_IS_OPEN]);
    expect(kind).toBe("frozen");
    expect(wroteMarker(ghCalls)).toBe(false);
    expect(dispatched(ghCalls)).toBe(false);
  });

  /**
   * One completion, one comment.''')

T='src/entrypoints/tools/mcp/mcp.test.ts'
sub(T,'''      async function mergeBehind(options: { mergeState?: string; red?: boolean; comment: FakeGhRule }) {''','''      async function mergeBehind(options: { mergeState?: string; red?: boolean; frozen?: boolean; comment: FakeGhRule }) {''')
s=open(T).read()
i=s.index('async function mergeBehind(')
old='{ match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },'
j=s.index(old,i)
s=s[:j]+'''{
                  match: ["api", "issues/802/comments", "--paginate"],
                  stdout: JSON.stringify(options.frozen ? [{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }] : []),
                },'''+s[j+len(old):]
open(T,'w').write(s)
sub(T,'''      test("merge_pr refuses a conflicting pull request and does not queue it", async () => {''','''      test("merge_pr on a frozen pull request merges, queues and writes nothing", async () => {
        const { result, comments, dispatches, merges } = await mergeBehind({ frozen: true, comment: posted });
        expect(JSON.parse(result.content[0].text)).toMatchObject({ merged: false });
        expect(comments).toEqual([]);
        expect(dispatches).toEqual([]);
        expect(merges).toEqual([]);
      });

      test("merge_pr refuses a conflicting pull request and does not queue it", async () => {''')
s=open(T).read()
a=s.index('...rootPullReads(802, "owner/repo"),{ match: ["issue", "create"]')
s=s[:a]+s[a:].replace('...rootPullReads(802, "owner/repo"),{ match','{ match',1)
open(T,'w').write(s)
