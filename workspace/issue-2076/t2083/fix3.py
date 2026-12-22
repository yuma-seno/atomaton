h=open('testing/harness.ts').read()
h=h.replace('export function parentChain(','''export function parentChain(''')
h+='''
/**
 * An issue with no parent, no sub-issue and no pull request. A dispatch onto an issue reads
 * this first and starts nobody when it cannot (#2083), so a test that expects a start on a
 * node with nothing under it lists these.
 */
export function unlinkedIssue(number: number): FakeGhRule[] {
  return [
    {
      match: ["graphql", "subIssues", `number=${number}`],
      stdout: JSON.stringify({
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "Issue",
              subIssues: { nodes: [] },
              closedByPullRequestsReferences: { nodes: [] },
              timelineItems: { nodes: [] },
            },
          },
        },
      }),
    },
    linkHistoryRule(number, null),
  ];
}
'''
open('testing/harness.ts','w').write(h)

p='report-config-findings.test.ts'; s=open(p).read()
i=s.index('dispatches the agent the config named, on the issue it opened')
j=s.index('const r = run(path, [\n',i)+len('const r = run(path, [\n')
s=s[:j]+'        ...unlinkedIssue(321),\n'+s[j:]
import re
s=re.sub(r'(import \{[^}]*)\} from "\./testing/harness\.ts";',lambda m:m.group(1).rstrip().rstrip(',')+', unlinkedIssue } from "./testing/harness.ts";',s,1)
open(p,'w').write(s)

p='dispatch-post-merge.test.ts'; s=open(p).read()
s=s.replace('import { makeConfigDir, runWithFakeGh, scriptPath } from','import { makeConfigDir, runWithFakeGh, scriptPath, unlinkedIssue } from')
for name in ['re-invokes the origin agent when the parent is open','re-invokes the agent a tag on the thread names']:
    i=s.index('test("'+name)
    k=s.index('    const r = run(',i)
    j=s.index('[\n',k)+2
    s=s[:j]+'      ...unlinkedIssue(17),\n'+s[j:]
open(p,'w').write(s)
