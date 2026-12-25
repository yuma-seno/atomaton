import pathlib
def sub(p, a, b, n=1):
    f = pathlib.Path(p); s = f.read_text()
    assert s.count(a) == n, (p, a, s.count(a))
    f.write_text(s.replace(a, b))

T = "src/adapters/github/thread.ts"
sub(T, "export function readRunWatchThread(repo: string, number: string | number): RunWatchThread {\n  const listed = listComments(repo, number);\n",
"""export function readRunWatchThread(
  repo: string,
  number: string | number,
  list: () => Comment[] = () => listComments(repo, number),
): RunWatchThread {
  const listed = list();
""")
sub(T, "  number: string | number,\n): readonly WatchComment[] | undefined {\n  try {\n    return readRunWatchThread(repo, number).entries;",
"""  number: string | number,
  list?: () => Comment[],
): readonly WatchComment[] | undefined {
  try {
    return readRunWatchThread(repo, number, list).entries;""")

M = "src/adapters/github/merge-standing.ts"
sub(M, "  readonly refs: PullRequestRefs;\n}\n", """  readonly refs: PullRequestRefs;
  /** The comments the standing's thread was read from; absent when that read failed. */
  readonly comments?: readonly Comment[];
}
""")
sub(M, "  const { standing, declared, refs } = gatherMergeSignals(repo, number, throwOnFailure);", "  const { standing, declared, refs, thread } = gatherMergeSignals(repo, number, throwOnFailure);")
sub(M, "  return {\n    standing: readThreadStanding({", "  let comments: Comment[] | undefined;\n  return {\n    standing: readThreadStanding({")
sub(M, "      thread: () => threadOrUnreadable(repo, number),", "      thread: () => threadOrUnreadable(repo, number, () => (comments = thread())),")
s = pathlib.Path(M).read_text()
s = s.replace("    declared,\n    refs,\n  };\n}", "    declared,\n    refs,\n    // After `standing`, whose read is what fills it.\n    ...(comments === undefined ? {} : { comments }),\n  };\n}")
s = s.replace('import { readers, threadOrUnreadable } from "./thread.ts";', 'import { readers, threadOrUnreadable, type Comment } from "./thread.ts";')
pathlib.Path(M).write_text(s)
