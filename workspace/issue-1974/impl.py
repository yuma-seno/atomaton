import re
def sub(path, old, new, count=1):
    s=open(path).read()
    assert s.count(old)>=1, (path, old[:80])
    s=s.replace(old,new,count)
    open(path,'w').write(s)

P='adapters/github/node-snapshot.ts'
sub(P,'import { issueLinks, type IssueLinks } from "./issue-links.ts";','import { issueLinks } from "./issue-links.ts";')
s=open(P).read()
s=re.sub(r'(} from "../../domain/work/node-standing.ts";\n)',r'\1import type { IssueLinks } from "../../domain/work/issue-links.ts";\n',s,1)
s=s.replace('''  const found = new Map<number, NodeRead | { why: string }>();
  for (let from''','''  const found = new Map<number, NodeRead | { why: string }>();
  // One node is read by the single query, which pages its whole thread itself.
  if (numbers.length === 1) {
    try {
      found.set(numbers[0]!, readThread(repo, numbers[0]!));
    } catch (error) {
      found.set(numbers[0]!, { why: (error as Error).message });
    }
    return found;
  }
  for (let from''')
s=s.replace('''export function snapshotOf(''','''/** The standing of each node `readThreads` answered for. */
export function standFound(repo: string, found: NodeRead | { why: string }, options: SnapshotOptions = {}): Standing {
  const snapshot = "why" in found
    ? { read: false as const, why: found.why }
    : { read: true as const, node: snapshotOf(repo, found, options) };
  return standNode(snapshot, Date.now());
}

function snapshotOf(''')
open(P,'w').write(s)

P='adapters/github/work-tree.ts'
s=open(P).read()
a=s.index('/**\n * Whether a run is in flight on a node, from its thread.')
b=s.index('/**\n * The issues filed under `parent`')
s=s[:a]+'''/** A node as the listings give it, before anybody has asked whose turn it is. */
type Placed = Omit<WorkNode, "running">;

/**
 * The root, read with its thread: it is the one node no listing describes, and the same read
 * answers its turn.
 */
function placeRoot(repo: string, number: number, found: NodeRead): Placed {
  const isPr = found.isPullRequest;
  return {
    number,
    kind: isPr ? "pr" : "issue",
    state: found.open ? "open" : isPr ? pullRequestOutcome(found.merged) : issueOutcome(found.stateReason),
    // A pull request's parent is its `atomaton:parent-issue` tag; an issue's is
    // GitHub's own sub-issue link, read by the walk that goes downward. The body
    // is GitHub's, so the tag is read out of its prose: a sample of the tag in a
    // fenced block is not a parent (#304).
    parent: isPr ? PARENT_ISSUE_TAG.readProse(found.body) : undefined,
  };
}

'''+s[b:]
s=s.replace('''function readChildren(repo: string, parent: number): { nodes: WorkNode[]; problems: string[] } {
  const nodes: WorkNode[] = [];''','''function readChildren(repo: string, parent: number): { nodes: Placed[]; links: IssueLinks; problems: string[] } {
  const nodes: Placed[] = [];''')
# PR listing rows
a=s.index('    // Whether it merged is `gh`\'s own word on this row')
b=s.index('  // The sub-issues, and the pull requests GitHub itself knows about.')
s=s[:a]+'''    nodes.push({
      number: found.number,
      kind: "pr",
      // `gh` says outright whether it merged, so the outcome needs nothing else.
      state: saysOpen(found.state) ? "open" : pullRequestOutcome(found.state === "MERGED"),
      parent,
    });
  }

'''+s[b:]
a=s.index('  for (const child of links.children) {\n    if (already.has')
b=s.index('/**\n * `root` and everything under it.')
s=s[:a]+'''  for (const child of links.children) {
    if (already.has(child.number)) continue;
    already.add(child.number);
    nodes.push({
      number: child.number,
      kind: "issue",
      // Already the tree's vocabulary: `issue-links.ts` reads GitHub's reason and
      // answers in it, so there is nothing left here to decide.
      state: child.state,
      parent,
      startedAt: child.startedAt,
    });
  }
  for (const linked of links.pullRequests) {
    if (already.has(linked.number)) continue;
    already.add(linked.number);
    nodes.push({ number: linked.number, kind: "pr", state: linked.state, parent });
  }

  return { nodes, links, problems };
}

'''+s[b:]
a=s.index('export function readWorkTree(')
b=s.index('/**\n * How the last run on `number` ended, or that')
head=s[:a]
body=s[a:b]
body=body.replace('''export function readWorkTree(repo: string, root: number): { nodes: WorkNode[]; problems: string[] } {
  const { node, problem } = readNode(repo, root);
  if (!node) return { nodes: [], problems: [problem ?? `could not read #${root}`] };

  const nodes: WorkNode[] = [node];
  const problems: string[] = [];
  if (node.kind === "issue") {''','''export function readWorkTree(
  repo: string,
  root: number,
  liveRun: LiveRun = rememberingRuns(repo, "every-answer"),
): { nodes: WorkNode[]; problems: string[] } {
  const rootRead = readThreads(repo, [root]).get(root)!;
  if ("why" in rootRead) return { nodes: [], problems: [`could not read the thread on #${root}: ${rootRead.why}`] };

  const node = placeRoot(repo, root, rootRead);
  const nodes: Placed[] = [node];
  const links = new Map<number, IssueLinks>();
  const problems: string[] = [];
  if (node.kind === "issue") {''')
body=body.replace('''      problems.push(...found.problems);
''','''      problems.push(...found.problems);
      links.set(parent, found.links);
''')
body=body.replace('''  return { nodes, problems };
}''','''  // The turns, judged once the whole tree is known: its threads are read together, and a
  // node's links are the ones the walk already read.
  const threads = readThreads(repo, nodes.map((placed) => placed.number).filter((number) => number !== root));
  threads.set(root, rootRead);
  const judged: WorkNode[] = [];
  for (const placed of nodes) {
    const found = threads.get(placed.number)!;
    const standing = standFound(repo, found, { liveRun, links: links.get(placed.number) });
    // A turn nobody could read is a problem, not "nothing is running": a stop that read it
    // as idle would leave a live run going.
    if (standing.kind === "unreadable") {
      problems.push(`could not read whose turn #${placed.number} is: ${standing.why}`);
      continue;
    }
    judged.push({ ...placed, running: standing.turn.holder === "machine" });
  }

  return { nodes: judged, problems };
}''')
s=head+body+s[b:]
s=s.replace('import { listComments, runInFlight, shapeComment } from "./thread.ts";','''import { listComments, shapeComment } from "./thread.ts";
import { readThreads, rememberingRuns, standFound, type LiveRun, type NodeRead } from "./node-snapshot.ts";
import type { IssueLinks } from "../../domain/work/issue-links.ts";''')
# stop / close share the tree's reading of runs with the receipt's read
s=s.replace('''  runHoldingRoot: () => RunHolding;
}''','''  runHoldingRoot: () => RunHolding;
  /** The reading of runs the tree is judged with, so `runHoldingRoot` can share it. */
  liveRun?: LiveRun;
}''')
s=s.replace('const { nodes, problems } = readWorkTree(repo, root);\n  return across(','const { nodes, problems } = readWorkTree(repo, root, request.liveRun);\n  return across(')
open(P,'w').write(s)

P='adapters/github/thread.ts'
s=open(P).read()
a=s.index('/**\n * What a stop aimed at an in-flight run on this node has to know before writing')
b=s.index('/**\n * Whether a run is in flight on a node, read from its thread.')
c=s.index('/**\n * Whether an agent was ever dispatched onto a node')
new='''/**
 * Whether a stop is already on the thread that the run now holding the node would see.
 *
 * The watcher honours only a stop written after the run began watching
 * (`watch-for-stop.ts` asks for every comment written since its own start, and the cutoff
 * is `created_at`), so a stop left by an earlier run on this node is invisible to this
 * one. Counting it would suppress the request and leave a run nobody can stop. The
 * comparison is positional -- the listing arrives oldest first -- so it needs no timestamps
 * and cannot disagree with the order the readers fold.
 *
 * A quotation is skipped: it carries the removed author's words, so a stop tag inside one
 * is not the machinery asking.
 */
export function stopAskedSinceClaim(comments: readonly Comment[]): boolean {
  let claimAt = -1;
  let stopAt = -1;
  comments.map(shapeComment).forEach((entry, index) => {
    if (entry.quoted === true) return;
    if (readers.claim(entry.body) !== undefined) claimAt = index;
    if (STOP_TAG.hasProse(entry.body)) stopAt = index;
  });
  return stopAt > claimAt;
}

'''
s=s[:a]+new+s[c:]
open(P,'w').write(s)
