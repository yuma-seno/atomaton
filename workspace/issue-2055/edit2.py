def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))

p='adapters/aggregation.ts'
sub(p,'''  const found = parentIssueOf(repo, subIssueNum);''','''  // `links`: the sub-issue's own, when the caller already read them. A close and a comment
  // do not move the parent edge, so it is not read twice.
  const found: ParentIssue =
    options.links && options.links.unavailable === undefined
      ? { known: true, parent: options.links.parent?.number ?? 0 }
      : parentIssueOf(repo, subIssueNum);''')
sub(p,'import { parentIssueOf } from "./github/parent-issue.ts";','import { parentIssueOf, type ParentIssue } from "./github/parent-issue.ts";\nimport type { IssueLinks } from "../domain/work/issue-links.ts";')
sub(p,'import { countOpenSiblings } from "./github/sibling-check.ts";','import { allStillOpen, openSiblings, type OpenSiblings } from "./github/sibling-check.ts";')
s=open(p).read()
i=s.index('  const count = () => countOpenSiblings(')
j=s.index('    console.error(why);',s.index('could not count #${opts.parent}\'s open sub-issues',i))
block=s[i:j]
new=block.replace('const count = () => countOpenSiblings({ repo: opts.repo, parent: opts.parent });','''const siblings = () => openSiblings({ repo: opts.repo, parent: opts.parent });
  const count = () => siblings().remaining;''')
new=new.replace('remaining = count();\n    if (opts.retry) {','let counted: OpenSiblings = siblings();\n    remaining = counted.remaining;\n    if (opts.retry) {')
new=new.replace('''Bun.sleepSync(2000 * attempt);
        remaining = count();''','''Bun.sleepSync(2000 * attempt);
        // The wait is for a close GitHub has not shown yet. While every counted child
        // still reads open there is none, and a full count would read all of it again.
        if (counted.held === 0 && allStillOpen(opts.repo, counted.open)) continue;
        counted = siblings();
        remaining = counted.remaining;''')
assert new!=block and 'allStillOpen' in new and 'let counted' in new
s=s[:i]+new+s[j:]
open(p,'w').write(s)

p='entrypoints/tools/lib/conclude-issue.ts'
sub(p,'''  let commentId: string | undefined;

  if (!isBot) {''','''  let commentId: string | undefined;

  // The issue's own links, read once for every step below: the comments and the close
  // this function writes move neither its parent, its sub-issues nor its pull requests.
  const links = issueLinks(repo, issue);

  if (!isBot) {''')
sub(p,'''      notify: resolveNotify(repo, issue),
      body,
      state: readTargetState(issue, repo),
      madeNothing: madeNothing(repo, issue),''','''      notify: resolveNotify(repo, issue, links.unavailable === undefined ? (links.parent?.number ?? 0) : undefined),
      body,
      // Read now, not taken from `links`: it is what decides whether there is anyone to ask.
      state: readTargetState(issue, repo),
      madeNothing: madeNothing(links),''')
sub(p,'held = siblingsHoldingClose({ repo, parent: issue });','held = siblingsHoldingClose({ repo, parent: issue }, links);')
sub(p,'''  reportSubIssueToParent(repo, issue, summary);
  const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, issue);''','''  // A read that failed above is tried again by each of these rather than handed on.
  const read = links.unavailable === undefined ? links : undefined;
  reportSubIssueToParent(repo, issue, summary, read);
  const aggregation = await dispatchOrchestratorIfSubIssueReady(repo, issue, { links: read });''')
sub(p,'''function madeNothing(repo: string, issue: number): boolean {
  const links = issueLinks(repo, issue);
''','''function madeNothing(links: IssueLinks): boolean {
''')
s=open(p).read()
s=s.replace('import { issueLinks } from "../../../adapters/github/issue-links.ts";','import { issueLinks } from "../../../adapters/github/issue-links.ts";\nimport type { IssueLinks } from "../../../domain/work/issue-links.ts";')
open(p,'w').write(s)

p='adapters/actions/dispatch.ts'
sub(p,'import { workingChildren } from "../github/sibling-check.ts";','import { workingChildren } from "../github/sibling-check.ts";\nimport { issueLinksOnce } from "../github/issue-links.ts";')
p='adapters/aggregation.ts'
s=open(p).read()
i=s.index('export async function dispatchOrchestratorIfSubIssueReady(')
j=s.index('{ continuesChain?: boolean } = {}',i)
s=s[:j]+'{ continuesChain?: boolean; links?: IssueLinks } = {}'+s[j+len('{ continuesChain?: boolean } = {}'):]
open(p,'w').write(s)
