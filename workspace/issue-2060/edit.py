import re, pathlib

def sub(path, old, new, count=1):
    p = pathlib.Path(path)
    s = p.read_text()
    assert s.count(old) == count, (path, old[:60], s.count(old))
    p.write_text(s.replace(old, new))

def cut(path, start, end, new):
    p = pathlib.Path(path)
    s = p.read_text()
    a, b = s.index(start), s.index(end)
    p.write_text(s[:a] + new + s[b:])

T = "src/domain/work/thread-standing.ts"
cut(T, "/** One child of this node, as the tree and this node's thread say", "/**\n * The claim the walk leaves open",
'''/** A sub-issue or pull request under this node, and how it stands (#1144). */
export interface SiblingStanding {
  readonly number: number;
  /** How the work there stands, in the tree's own vocabulary. */
  readonly state: NodeState;
}

/**
 * What is attached under this node — children, and pull requests (#1144).
 *
 * Both lists, because a turn parks on either: `launch_sub_agent` starts an issue under
 * this node and waits for it, and `create_pr` waits on the pull request it just opened.
 * A leaf issue has no children at all, so a read that carried only children would call
 * that park "nothing is open under this node" and release a node a reviewer is working
 * (#1145 review).
 */
export type SiblingsRead =
  | {
      readonly source: "issue-tree";
      readonly read: true;
      readonly children: readonly SiblingStanding[];
      readonly pullRequests: readonly SiblingStanding[];
    }
  | { readonly source: "issue-tree"; readonly read: false; readonly why: string };

/**
 * How much under this node is still open (#2060).
 *
 * Open is the whole test: whether anything was started there, and whether it has reported
 * or merged, do not matter. A parent waits until what is under it is closed, and both its
 * labels and the end of its run ask this.
 */
export function openUnder(siblings: Extract<SiblingsRead, { readonly read: true }>): number {
  return [...siblings.children, ...siblings.pullRequests].filter((node) => node.state === "open").length;
}

''')

L = "src/domain/work/turn-labels.ts"
sub(L, 'import { childStillWorking, type ThreadStanding }', 'import { openUnder, type ThreadStanding }')
cut(L, "/**\n * The turn leaves the run: a person's", "function handedToPerson(",
'''/**
 * The turn leaves the run: a person's, unless a sub-issue or pull request is still open
 * under the node (#1850, #2060). A parent with open work under it is not waiting on a
 * person, so it keeps `running` until that work is closed. A standing with no siblings
 * read (or none readable) decides nothing here, so the caller that wants this answer reads
 * `siblings`.
 */
''')
sub(L, 'siblings?.read === true && siblings.children.some(childStillWorking)', 'siblings?.read === true && openUnder(siblings) > 0')
sub(L, '"a child an agent launched is still working under this node, so the turn waits on it, not on a person (#1850)"',
       '"work is still open under this node, so the turn waits on it, not on a person (#1850, #2060)"')

S = "src/domain/work/turn-standing.ts"
sub(S, 'import { childStillWorking, type CheckStanding,', 'import { openUnder, type CheckStanding,')
cut(S, "/**\n * The park's signal, off the standing's own read of the issue tree", "function openUnderOf(",
'''/**
 * The park's signal, off the standing's own read of the issue tree (#1118, #2060): anything
 * open under the node, sub-issue or pull request, holds it. The labels ask the same
 * `openUnder`, so a run's ending and the label it leaves cannot disagree.
 *
 * A path that did not ask reads "nothing known open", the direction that cannot leave a
 * guard held on a read nobody made. A read that failed is `openUnderUnread` instead, and
 * parks: releasing a node whose subtree may be working is the one error nothing collects.
 */
''')
p = pathlib.Path(S); s = p.read_text()
a = s.index("function openUnderOf(")
s = s[:a] + '''function openUnderOf(standing: ThreadStanding): { openUnder?: number; openUnderUnread?: boolean } {
  if (!standing.readable) return { openUnderUnread: true };
  const siblings = standing.siblings;
  if (siblings === undefined) return {};
  if (!siblings.read) return { openUnderUnread: true };
  return { openUnder: openUnder(siblings) };
}
'''
s = s.replace("narrowed to children something is already coming for", "counting what is still open")
p.write_text(s)

for f in pathlib.Path("src").rglob("*.ts"):
    s = f.read_text()
    if "launchedOpenUnder" in s:
        f.write_text(s.replace("launchedOpenUnder", "openUnder"))

sub("src/domain/work/turn.ts", "so a child nobody started does not hold the node", "so anything still open under the node holds it")

E = "src/entrypoints/machinery/lib/thread-standing.ts"
cut(E, "/**\n * How the children stand, whether each was started", "function siblingsOn(",
'''/**
 * The children and pull requests under a node, and whether each is open.
 *
 * `issueLinks` reports a failed read as `unavailable` instead of throwing, which is its
 * answer and not this one's to invent: it becomes the read's own "could not look", so a
 * judgment cannot read an unanswered tree as a node with no children.
 */
''')
sub(E, '''    children: links.children.map((child) => ({
      number: child.number,
      state: child.state,
      launched: wasLaunchedByAgentOn(repo, child.number),
      reported: findSubIssueReport(repo, parent, child.number) !== undefined,
      merged: mergedPullRequestOf(repo, child.number),
    })),
''', '''    children: links.children.map((child) => ({ number: child.number, state: child.state })),
''')

C = "src/adapters/github/sibling-check.ts"
cut(C, " * ## What counts as done (#1149)", " * ## Why \"launched\" is read from the thread",
''' * ## What counts as done
 *
 * A closed child, and nothing else (#2060). A completion report or a merged pull request on
 * a child still open does not wake the parent; the child's close does.
 *
''')
cut(C, "  const open = links.children.filter", "/**\n * The open sub-issues under `parent` that hold its close",
'''  // Only a child this issue started is one it waits for (#1283). A child a person started
  // by hand is running on their account, and its close does not wake the parent
  // (`adapters/aggregation.ts` reads the same fact). A child nothing started is left out
  // too: a later phase of a plan is launched by the parent this count wakes (#1278).
  return held + links.children.filter((child) => child.state === "open" && wasLaunchedByAgentOn(opts.repo, child.number)).length;
}

''')
sub(C, 'import { childStillWorking } from "../../domain/work/thread-standing.ts";\n', '')
sub(C, " * (`entrypoints/machinery/lib/thread-standing.ts`, for `SiblingStanding.merged`).", "XXX") if False else None

for f, o in [("src/entrypoints/machinery/dispatch-agent.ts", "threadStandingOn({ repo, number, nodeClosed: false });"),
             ("src/entrypoints/machinery/patrol-turns.ts", "const standing = threadStandingOn({ repo, number });\n  // The word this handover"),
             ("src/entrypoints/machinery/expire-checks-wait.ts", 'checks: why === "no-conclusion", runLiveness: true });')]:
    sub(f, o, o.replace("nodeClosed: false });", "nodeClosed: false, siblings: true });").replace("{ repo, number });", "{ repo, number, siblings: true });").replace("runLiveness: true });", "runLiveness: true, siblings: true });"))

D = "docs/reference/commands-and-labels.md"
sub(D, "A parent whose run ended while a child an agent launched is still working keeps it, and is not given `atomaton/waiting-for-person`: the turn waits on the child, not on a person.",
       "A parent with a sub-issue or pull request still open under it keeps it, and is not given `atomaton/waiting-for-person`, until they are all closed.")
sub(D, "Never put on a parent while a child an agent launched is still working; the children's reports wake the parent, and only its report can leave a question for a person.",
       "Never put on a parent while a sub-issue or pull request is open under it, whether or not anything was started there.")
