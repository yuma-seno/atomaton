import pathlib
def sub(p, a, b, n=1):
    f = pathlib.Path(p); s = f.read_text()
    assert s.count(a) == n, (p, a, s.count(a))
    f.write_text(s.replace(a, b))

S = "src/adapters/github/merge-signals.ts"
sub(S, "  title?: string;\n  labels?: { name?: string }[];\n}\n", "  title?: string;\n  labels?: { name?: string }[];\n  mergeStateStatus?: string;\n}\n")
sub(S, "function readValidationInFlight(repo: string, number: number): boolean {\n  let comments: Comment[];\n  try {\n    comments = listComments(repo, number);\n",
"function readValidationInFlight(repo: string, number: number, thread: () => Comment[]): boolean {\n  let comments: Comment[];\n  try {\n    comments = thread();\n")
sub(S, "): { standing: MergeStanding; declared: MergeDeclaration; refs: PullRequestRefs; headVerdictWritten: boolean } {\n",
"""): {
  standing: MergeStanding;
  declared: MergeDeclaration;
  refs: PullRequestRefs;
  headVerdictWritten: boolean;
  /**
   * The pull request's comments, read once per gather however many ask. Only an answer is
   * kept: a failed read throws and the next asker reads again.
   */
  thread: () => Comment[];
} {
  let comments: Comment[] | undefined;
  const thread = (): Comment[] => (comments ??= listComments(repo, num));

""")
a = s0 = None
f = pathlib.Path(S); s = f.read_text()
start = s.index("  const pr = readPullRequest<PullRequestView>(repo, num, [")
end = s.index("  for (const delay of MERGE_STATE_RETRY_DELAY_MS) {")
new = '''  const fields = [
    // `isDraft` is not a second opinion on mergeability: `mergeStateStatus` came back
    // `CLEAN` for a draft, so the verdict alone reported one as ready to merge.
    //
    // `mergeable` is deliberately absent: `mergeStateStatus` is the verdict, and
    // requesting it is already what makes GitHub compute mergeability.
    //
    // `title` and `labels` are here for `merge.gates` only. They ride along on a
    // call already being made, so a project that declares no gate pays nothing
    // for the ones it could have declared.
    "isDraft",
    "author",
    "state",
    "headRefOid",
    "headRefName",
    "baseRefName",
    "title",
    "labels",
    // Which issue this pull request delivers. Only a stacked merge asks, and the
    // line it reads is one every pull request carries, so this rides along on a
    // call already being made.
    "body",
  ];
  // `mergeStateStatus` rides on the same read, and is dropped from it when the read
  // fails: it is the field GitHub is most willing to refuse (`Resource not accessible
  // by integration`), and its refusal must not take the draft, author and governed-path
  // checks down with it.
  let pr = readPullRequest<PullRequestView>(repo, num, [...fields, "mergeStateStatus"]);
  if (!pr.known) pr = readPullRequest<PullRequestView>(repo, num, fields);
  // The one read whose failure ends the call. Naming the read is `pull-request.ts`'s
  // now, so the message an agent sees still says which call refused it.
  if (!pr.known) return throwOnFailure(pr.why);
  const view = pr.value;

  // Missing reads as `UNKNOWN`, which `decideMergeReadiness` already treats as a
  // blocker. So the degraded answer refuses the merge and says it could not determine
  // mergeability; it does not quietly become a yes.
  //
  // `UNKNOWN` on an open pull request is GitHub still computing, usually just after the
  // base moved; the request itself starts the computation, so it is asked again a few
  // times. A closed one stays `UNKNOWN`, so it is not waited for.
  const readMergeState = () => readPullRequest<{ mergeStateStatus?: string }>(repo, num, "mergeStateStatus");
  let mergeState: ReturnType<typeof readMergeState> =
    view.mergeStateStatus === undefined ? readMergeState() : { known: true, value: view };
'''
s = s[:start] + new + s[end:]
f.write_text(s)
sub(S, "validationInFlight: headStarted ? false : readValidationInFlight(repo, num),", "validationInFlight: headStarted ? false : readValidationInFlight(repo, num, thread),")
sub(S, "    headVerdictWritten,\n  };\n}", "    headVerdictWritten,\n    thread,\n  };\n}")
