import pathlib, re
def sub(path, old, new):
    p = pathlib.Path(path); s = p.read_text()
    assert old in s, (path, old)
    p.write_text(s.replace(old, new, 1))

def cut(path, start, end, new):
    p = pathlib.Path(path); s = p.read_text()
    a = s.index(start); b = s.index(end, a)
    p.write_text(s[:a] + new + s[b:])

M = "src/entrypoints/machinery/"
G = M + "guard-comment-during-run.ts"
sub(G, '''      "this issue's run is waiting for its sub-issues to finish. Nothing here reaches anyone before then, " +
      "so please comment again once they are done and the parent has resumed."
''', '''      "this issue's run is waiting for the sub-issues and pull requests under it to close. Nothing here reaches " +
      "anyone while it waits, and it may not start again by itself: a sub-issue nobody has started has to be " +
      "started on its own thread."
''')
sub(G, " * A park resumes when the children finish, an agent hands back", " * A park ends when what is under the node closes, an agent hands back")

cut("src/domain/work/completion-mention.ts", " * A park (`ended === \"parked\"`) is the same fact", " * The hand-off is the one of the three", ''' * A park (`ended === "parked"`) silences too (#208): the turn waits on the sub-issues and
 * pull requests open under this node, and saying "task completed. No agent runs next"
 * beside an ending tag that says `waiting` would be the machinery contradicting its own tag.
 * A child nobody started parks like any other (#2060), so nobody is mentioned for it
 * either; the notice on a removed comment is what says how to get out.
 *
''')

sub("src/domain/work/turn.test.ts", '''   * a launched child or a pull request under its node parks however it ended, and one
   * that left nothing under way hands back however many dispatches it made. The count
   * carries that narrowing (#1278) — a child nobody started is not in it.''', '''   * a sub-issue or pull request open under its node parks however it ended, and one
   * that left nothing open hands back however many dispatches it made (#2060).''')
sub("src/domain/work/turn.ts", "until the children finish — the label stays on", "until what is under it closes — the label stays on")

T = M + "guard-comment-during-run.test.ts"
sub(T, '''  // #208, 案1: a parked node holds the turn too, and the notice names the resume
  // moment — "the agents working under it" — rather than a run the person would
  // wait for in vain.
  test("a comment on a parked node is removed, and the notice names the resume moment", () => {''', '''  // #208, #2060: a parked node holds the turn too. What it waits on may never close by
  // itself, so the notice says how to get out and promises no resume.
  test("a comment on a parked node is removed, and the notice says what it waits on and how to get out", () => {''')
sub(T, '''      expect(notice).toContain("waiting for its sub-issues to finish");
      expect(notice).toContain("the parent has resumed");''', '''      expect(notice).toContain("waiting for the sub-issues and pull requests under it to close");
      expect(notice).toContain("may not start again by itself");
      expect(notice).toContain("a sub-issue nobody has started has to be started on its own thread");''')

sub("docs/reference/commands-and-labels.md", "parked waiting on child issues,", "parked waiting on open sub-issues or pull requests,")
