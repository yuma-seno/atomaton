import pathlib,re
def sub(path, old, new, count=1):
    p=pathlib.Path(path); s=p.read_text()
    n=s.count(old)
    if n!=count: raise SystemExit(f"{path}: {n} of {old[:70]!r}")
    p.write_text(s.replace(old,new))
def imp(path, lines, rm=()):
    p=pathlib.Path(path); s=p.read_text()
    m=re.search(r'^import ', s, re.M)
    s=s[:m.start()]+"".join(l+"\n" for l in lines)+s[m.start():]
    p.write_text(s)
M='entrypoints/machinery/'
L3='../../../adapters/github/'
L2='../../adapters/github/'

# validation report: the head's slot is found in the thread the write is decided from
f=M+'validate-pull-request.ts'
sub(f,'function reportCommentFor(repo: string, number: string, headSha: string): Comment | undefined {\n  let comments: Comment[];\n  try {\n    comments = listComments(repo, number);\n  } catch',
'''function reportCommentFor(
  repo: string,
  number: string,
  headSha: string,
): { readonly view?: Fresh<NodeThread>; readonly standing?: Comment } {
  let view: Fresh<NodeThread>;
  try {
    view = restandThread(repo, Number(number));
  } catch''')
sub(f,'''        (error as Error).message,
    );
    return undefined;
  }
  // Oldest first''','''        (error as Error).message,
    );
    return {};
  }
  // Oldest first''')
sub(f,'const standing = comments.filter(','const standing = view.comments.filter(')
sub(f,'return standing[standing.length - 1];\n}','return { view, standing: standing[standing.length - 1] };\n}')
sub(f,'const standing = reportCommentFor(repo, number, headSha);','const { view, standing } = reportCommentFor(repo, number, headSha);')
sub(f,'updateCommentDetailed(repo, standing.id, bodyWith(mention))','updateCommentFromView(view!, standing.id, bodyWith(mention))')
sub(f,'const posted = commentOnDetailed(repo, number, bodyWith(told ? "" : mention));','''const last = bodyWith(told ? "" : mention);
  // No view where the thread could not be read: the verdict is reported all the same.
  const posted = view ? commentFromView(view, last) : commentOnDetailed(repo, number, last);''')

# update stand-down and superseded notice: deduped against the view they are posted from
f=M+'update-atomaton.ts'
sub(f,'''  if (alreadyReported(repo, thread, said)) {
    log(`${branch}: this stand-down is already reported on #${thread}; nothing more was posted`);
    return;
  }
  const told = commentOnDetailed(repo, thread, said);''','''  const unsaid = unsaidOn(repo, thread, said);
  if (unsaid.said) {
    log(`${branch}: this stand-down is already reported on #${thread}; nothing more was posted`);
    return;
  }
  const told = unsaid.view ? commentFromView(unsaid.view, said) : commentOnDetailed(repo, thread, said);''')
sub(f,'''  if (alreadyReported(repo, thread, said)) {
    log(`#${thread} already carries this report; nothing more was posted`);
    return;
  }
  const told = commentOnDetailed(repo, thread, said);''','''  const unsaid = unsaidOn(repo, thread, said);
  if (unsaid.said) {
    log(`#${thread} already carries this report; nothing more was posted`);
    return;
  }
  const told = unsaid.view ? commentFromView(unsaid.view, said) : commentOnDetailed(repo, thread, said);''')
sub(f,'`alreadyReported` below is the guard','`unsaidOn` below is the guard')
sub(f,'''function alreadyReported(repo: string, number: number, said: string): boolean {
  try {
    return commentBodies(repo, number).some((body) => body === said);
  } catch''','''function unsaidOn(repo: string, number: number, said: string): { readonly said: boolean; readonly view?: Fresh<NodeThread> } {
  try {
    const view = restandThread(repo, number);
    return { said: view.comments.some((comment) => (comment.body ?? "") === said), view };
  } catch''')
sub(f,'''stand-down was already reported: ${why}`);
    return false;''','''stand-down was already reported: ${why}`);
    return { said: false };''')

f=M+'lib/superseded-updates.ts'
sub(f,'''  try {
    if (commentBodies(repo, number).includes(said)) return;
  } catch''','''  let view: Fresh<NodeThread> | undefined;
  try {
    view = restandThread(repo, number);
    if (view.comments.some((comment) => (comment.body ?? "") === said)) return;
  } catch''')
sub(f,'const told = commentOnDetailed(repo, number, said);','const told = view ? commentFromView(view, said) : commentOnDetailed(repo, number, said);')

f='adapters/actions/workflow-change-notice.ts'
sub(f,'''  // `undefined` means''','''  // `undefined` means''')
sub(f,'if (noticeAlreadyPosted(repo, prNumber) !== false) return;','''const view = unnotified(repo, prNumber);
  if (view === undefined) return;''')
sub(f,'const posted = commentOnDetailed(repo, prNumber, noticeBody());','const posted = commentFromView(view, noticeBody());')
sub(f,'function noticeAlreadyPosted(repo: string, prNumber: number): boolean | undefined {','function unnotified(repo: string, prNumber: number): Fresh<NodeThread> | undefined {')
sub(f,'''    return listComments(repo, prNumber)
      .map(shapeComment)
      .some((entry) => !entry.isHuman && WORKFLOW_NOTICE_TAG.hasProse(entry.body));''','''    const view = restandThread(repo, prNumber);
    const posted = view.comments.map(shapeComment).some((entry) => !entry.isHuman && WORKFLOW_NOTICE_TAG.hasProse(entry.body));
    return posted ? undefined : view;''')

f=M+'resolve-resume-agent.ts'
sub(f,'function resumeTarget(repo: string, number: string): ResumeTarget {\n  try {\n    return { readable: true, agent: mostRecentAgent(listComments(repo, number), (login) => authorCanWrite(repo, login)) };',
'''function resumeTarget(repo: string, number: string): ResumeTarget {
  try {
    const view = restandThread(repo, Number(number));
    return { readable: true, view, agent: mostRecentAgent(view.comments, (login) => authorCanWrite(repo, login)) };''')
sub(f,'''    commentOn(
      repo,
      values.number,
      withLLMContext("exclude", "Atomaton: `!resume` found''','''    commentFromView(
      target.view,
      withLLMContext("exclude", "Atomaton: `!resume` found''')
s=pathlib.Path(f).read_text()
s=s.replace('readable: true; agent: string','readable: true; view: Fresh<NodeThread>; agent: string').replace('readonly readable: true; readonly agent: string','readonly readable: true; readonly view: Fresh<NodeThread>; readonly agent: string')
pathlib.Path(f).write_text(s)

f='adapters/github/sub-issue-report.ts'
sub(f,'const { code, stdout, stderr } = gh("issue", "comment", String(parent), "--repo", repo, "--body", body);',
'const { code, stdout, stderr } = gh("issue", "comment", String(parent), "--repo", repo, "--body", body);')
