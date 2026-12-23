import pathlib, re
p = pathlib.Path("src/domain/work/turn-standing.ts"); s = p.read_text()
a = s.index("<<<<<<< HEAD\n"); b = s.index("\n", s.index(">>>>>>> ", a)) + 1
s = s[:a] + """ * | `openUnder` / `…Unread` | the standing's read of the issue tree, counting what is still open |
 * | `checksNotLanded` / `checksRed` / `checksUnread` | the pull request's own record of its head and its required checks |
""" + s[b:]
p.write_text(s)

p = pathlib.Path("src/adapters/github/sibling-check.ts"); s = p.read_text()
def span(start, end, new):
    global s
    a = s.index(start); b = s.index(end, a)
    s = s[:a] + new + s[b:]

# The module header: main's side of this conflict, if any, is replaced by this branch's rule.
span(" * ## What counts as done", ' * ## Why "launched" is read from the thread', """ * ## What counts as done
 *
 * To the parent's wait (`countOpenSiblings`): a closed child, and nothing else (#2060). A
 * completion report or a merged pull request on a child still open does not wake the parent;
 * the child's close does.
 *
 * `workingChildren` asks a narrower question, whether a start on the parent would collide
 * with work under way, and says so where it is.
 *
""")

a = s.index("/**\n * How many sub-issues under `parent` are still")
b = s.index("/** Whether a run holds the turn on `node`.")
block = s[a:b]
doc_end = block.index("export function countOpenSiblings")
count_doc = block[:doc_end]
count_doc = count_doc[:count_doc.index(" */\n") + 4] if "<<<<<<<" in count_doc else count_doc
mid = '''export function countOpenSiblings(opts: CountOpenSiblingsOptions): number {
  const links = issueLinks(opts.repo, opts.parent);
  if (links.unavailable) {
    throw new Error(`countOpenSiblings: could not read the sub-issues of #${opts.parent}: ${links.unavailable}`);
  }

  // A launch still held for CI (`heldLaunchTasks`) has not dispatched its tasks, so no
  // dispatch marker stands on them yet, so nothing below counts
  // them -- and with every earlier child closed the count would reach zero and wake the
  // parent into concluding over work it has not handed out. Its tasks count as working.
  return heldLaunchTasks(opts.repo, opts.parent).length + startedOpenChildren(opts.repo, links.children).length;
}

/**
 * The open children this issue's agent started. Only those are waited for (#1283): a child a
 * person started by hand is running on their account, and its close does not wake the parent
 * (`adapters/aggregation.ts` reads the same fact). A child nothing started is left out too: a
 * later phase of a plan is launched by the parent this count wakes (#1278).
 */
function startedOpenChildren(repo: string, children: readonly { number: number; state: string }[]): number[] {
  return children.filter((child) => child.state === "open" && wasLaunchedByAgentOn(repo, child.number)).map((child) => child.number);
}

/**
 * The sub-issues whose work is under way below `issue`, which is what forbids waking it
 * (#2073). Empty for an issue with none.
 *
 * Not the number `countOpenSiblings` answers: a child that posted its completion report, or
 * whose pull request merged with nothing else going, is not under way though it is still
 * open. The count keeps the parent waiting for its close; this only refuses a start that
 * would collide with work. Every child named here is counted there too, so the count never
 * wakes a parent only to have this refuse it for good.
 *
 * A merged pull request alone does not end a child: a run may be judging the merge, or a
 * second pull request may be open.
 *
 * A launch still held for CI on `issue` is not counted: nothing is running under it yet.
 *
 * Throws when the children could not be read: "none" must not be the answer to that.
 */
export function workingChildren(repo: string, parent: number): number[] {
  const links = issueLinks(repo, parent);
  if (links.unavailable) throw new Error(`could not read the sub-issues of #${parent}: ${links.unavailable}`);
  const started = startedOpenChildren(repo, links.children);
  if (started.length === 0) return [];
  const reported = reportedChildren(repo, parent);
  return started.filter(
    (child) => !reported.has(child) && !(mergedPullRequestOf(repo, child) && !goingOnAfterMerge(repo, child)),
  );
}

'''
s = s[:a] + count_doc + mid + s[b:]
p.write_text(s)
