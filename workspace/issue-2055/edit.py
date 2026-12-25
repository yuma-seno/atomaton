def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))

p='adapters/github/sibling-check.ts'
sub(p,'''export function countOpenSiblings(opts: CountOpenSiblingsOptions): number {
  const links''','''export function countOpenSiblings(opts: CountOpenSiblingsOptions): number {
  return openSiblings(opts).remaining;
}

export interface OpenSiblings {
  /** What `countOpenSiblings` answers: the held tasks plus `open`. */
  remaining: number;
  /** The open children the parent is waiting for. */
  open: number[];
  /** Tasks of a launch still held for CI. */
  held: number;
}

export function openSiblings(opts: CountOpenSiblingsOptions): OpenSiblings {
  const links''')
sub(p,'''  return heldLaunchTasks(opts.repo, opts.parent).length + startedOpenChildren(opts.repo, links.children).length;
}''','''  const held = heldLaunchTasks(opts.repo, opts.parent).length;
  const open = startedOpenChildren(opts.repo, links.children);
  return { remaining: held + open.length, open, held };
}

/**
 * Whether GitHub still reads every one of these issues as open, in one query. It is what a
 * wait for a lagging close asks between counts: while none has closed, the count cannot
 * have reached zero. False when that could not be read, so the caller counts again in full.
 */
export function allStillOpen(repo: string, numbers: readonly number[]): boolean {
  const [owner, name] = repo.split("/");
  if (!owner || !name || numbers.length === 0) return false;
  const aliases = numbers.map((n) => `s${n}: issue(number: ${n}) { state }`).join(" ");
  try {
    const answer = ghGraphqlRead<{ repository?: Record<string, { state?: string } | null> | null }>(
      `query($owner:String!, $name:String!) { repository(owner:$owner, name:$name) { ${aliases} } }`,
      { owner, name },
    );
    return numbers.every((n) => saysOpen(answer.repository?.[`s${n}`]?.state ?? ""));
  } catch {
    return false;
  }
}''')
sub(p,'''export function siblingsHoldingClose(opts: CountOpenSiblingsOptions): {
  unlaunched: number[];
  startedElsewhere: number[];
} {
  const links = issueLinks(opts.repo, opts.parent);
''','''export function siblingsHoldingClose(
  opts: CountOpenSiblingsOptions,
  links: IssueLinks = issueLinks(opts.repo, opts.parent),
): {
  unlaunched: number[];
  startedElsewhere: number[];
} {
''')
sub(p,'import { issueLinks } from "./issue-links.ts";\n','''import { ghGraphqlRead } from "./gh.ts";
import { issueLinks } from "./issue-links.ts";
import { saysOpen } from "./outcome.ts";
import type { IssueLinks } from "../../domain/work/issue-links.ts";
''')
sub(p,'export function workingChildren(repo: string, parent: number): number[] {\n  const links = issueLinks(repo, parent);','export function workingChildren(repo: string, parent: number, readLinks = issueLinks): number[] {\n  const links = readLinks(repo, parent);')

p='adapters/github/issue-links.ts'
sub(p,'''export function issueLinks(repo: string, number: number): IssueLinks {''','''export function issueLinks(repo: string, number: number): IssueLinks {''')
s=open(p).read().rstrip('\n')
s+='''

/**
 * An `issueLinks` that reads each issue once, for checks that run back to back with no
 * write between them. Do not keep one across a write or a wait: it would answer with what
 * was true before. A failed read is not kept, so the next asker tries again.
 */
export function issueLinksOnce(): typeof issueLinks {
  const kept = new Map<string, IssueLinks>();
  return (repo, number) => {
    const key = `${repo}#${number}`;
    const links = kept.get(key) ?? issueLinks(repo, number);
    if (links.unavailable === undefined) kept.set(key, links);
    return links;
  };
}
'''
open(p,'w').write(s)

p='adapters/github/busy-descendants.ts'
sub(p,'export function busyDescendants(repo: string, root: number, ownRunId: number | undefined = askingRunId()): Descendants {','''export function busyDescendants(
  repo: string,
  root: number,
  ownRunId: number | undefined = askingRunId(),
  readLinks = issueLinks,
): Descendants {''')
sub(p,'const links = issueLinks(repo, node.number);','const links = readLinks(repo, node.number);')

p='adapters/actions/dispatch.ts'
sub(p,'working = workingChildren(repo, above);','working = workingChildren(repo, above, readLinks);')
sub(p,'const refusedForChildren = refuseWhileChildrenWork(d, chain, commandedByPerson);','''// Both checks below ask about the same issue's links, with no write between them.
  const readLinks = issueLinksOnce();
  const refusedForChildren = refuseWhileChildrenWork(d, chain, commandedByPerson, readLinks);''')
sub(p,'const under = busyDescendants(repoOf(d), target);','const under = busyDescendants(repoOf(d), target, undefined, readLinks);')
import re
s=open(p).read()
i=s.index('function refuseWhileChildrenWork(')
j=s.index('): DispatchOutcome | undefined {',i)
seg=s[i:j].rstrip()
if seg.endswith(','): new=seg+'\n  readLinks: ReturnType<typeof issueLinksOnce>,\n'
else: new=seg+', readLinks: ReturnType<typeof issueLinksOnce>'
s=s[:i]+new+s[j:]
open(p,'w').write(s)

p='adapters/github/sub-issue-report.ts'
sub(p,'''export function reportSubIssueToParent(repo: string, child: number, report: string): boolean {
  const links = issueLinks(repo, child);
''','''export function reportSubIssueToParent(
  repo: string,
  child: number,
  report: string,
  links: IssueLinks = issueLinks(repo, child),
): boolean {
''')

p='adapters/github/notify.ts'
s=open(p).read()
sub(p,'export function resolveNotify(repo: string, number: number): string {','export function resolveNotify(repo: string, number: number, knownParent?: number): string {')
sub(p,'const parent = d.is_pr ? PARENT_ISSUE_TAG.readProse(body) : nativeParentOf(repo, current);','''const parent = d.is_pr
      ? PARENT_ISSUE_TAG.readProse(body)
      : current === number && knownParent !== undefined
        ? knownParent || undefined
        : nativeParentOf(repo, current);''')
s=open(p).read()
i=s.index('export function resolveNotify')
j=s.rindex('*/',0,i)
s=s[:j]+'*\n * `knownParent` is `number`\'s parent issue (0 for none) from links the caller has already\n * read, which saves reading it again.\n '+s[j:]
open(p,'w').write(s)

p='adapters/aggregation.ts'
sub(p,'''  options: { continuesChain?: boolean } = {},
): Promise<DispatchGateResult> {
  const found = parentIssueOf(repo, subIssueNum);''','''  // `links`: the sub-issue's own, when the caller already read them. A close and a comment
  // do not move the parent edge, so it is not read twice.
  options: { continuesChain?: boolean; links?: IssueLinks } = {},
): Promise<DispatchGateResult> {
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
