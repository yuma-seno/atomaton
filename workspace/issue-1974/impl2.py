root='/home/runner/work/atomaton/atomaton/src/'
def sub(p,old,new,count=1):
    f=root+p; s=open(f).read()
    assert s.count(old)==count,(p,old,s.count(old))
    open(f,'w').write(s.replace(old,new))
A='../../../adapters/github/'; D='../../../../../adapters/github/'
i='entrypoints/tools/mcp/lib/github/issues.ts'
sub(i,'''function linkToExisting(
  number: number,''','''function linkToExisting(
  existing: Fresh<NodeRef>,''')
sub(i,'''  const same = found.defectKey === undefined ? "this title"''','''  const number = Number(existing.number);
  const same = found.defectKey === undefined ? "this title"''')
sub(i,'const posted = commentOnDetailed(REPO, number, comment);','const posted = commentFromView(existing, comment);')
sub(i,'return linkToExisting(duplicate, title, body, { filedBy: "create_sub_issue", start: false });','return linkToExisting(duplicate, title, body, { filedBy: "create_sub_issue", start: false });')
sub(i,f'import {{ commentOnDetailed }} from "{D}comments.ts";',f'''import {{ commentFromView, commentOnDetailed }} from "{D}comments.ts";
import type {{ Fresh, NodeRef }} from "{D}fresh.ts";
import {{ closeNotPlannedWithCommentFromView, editIssueBodyFromView }} from "{D}node-writes.ts";''')

c='entrypoints/tools/lib/conclude-issue.ts'
sub(c,f'import {{ gh, mustSucceed }} from "{A}gh.ts";',f'''import {{ mustSucceed }} from "{A}gh.ts";
import {{ restandAuthor, restandWear }} from "{A}node-snapshot.ts";
import {{ closeIssueFromView }} from "{A}node-writes.ts";''')
sub(c,f'import {{ commentOnDetailed }} from "{A}comments.ts";',f'import {{ commentFromView }} from "{A}comments.ts";')
for line in [f'import {{ actorOfIsBot }} from "{A}actor.ts";\n',f'import {{ readTargetState }} from "{A}target-state.ts";\n',f'import type {{ GhIssueAuthor }} from "{A}wire-types.ts";\n']:
    sub(c,line,'')

sub('entrypoints/tools/mcp/atomaton.ts','import { commentOn } from "../../../adapters/github/comments.ts";','import { commentFromView } from "../../../adapters/github/comments.ts";')
m='entrypoints/tools/mcp/lib/github/merge.ts'
sub(m,f'import {{ holdForQueue, queueRecordBody }}',f'''import type {{ Fresh, NodeRef }} from "{D}fresh.ts";
import {{ holdForQueue, queueRecordBody }}''')
p='entrypoints/tools/mcp/lib/github/pr-write.ts'
sub(p,f'import {{ readPullRequestOrThrow }} from "{D}pull-request.ts";',f'''import {{ restandPullRequest }} from "{D}pull-request.ts";
import {{ editPullBodyFromView }} from "{D}node-writes.ts";''')
