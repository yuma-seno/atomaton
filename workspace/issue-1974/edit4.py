import re,sys
p='entrypoints/machinery/claim-turn.ts'
s=open(p).read()
def sub(old,new,count=1):
    global s
    n=s.count(old)
    if n!=count: sys.exit(f"expected {count} of {old[:80]!r}, got {n}")
    s=s.replace(old,new)
a=s.index('function readComments(repo: string, number: number)')
b=s.index('\n}\n',a)+3
s=s[:a]+'''function readComments(repo: string, number: number) {
  const view = restandThread(repo, number);
  return {
    ...view,
    comments: view.comments.map((comment) => ({
      id: comment.id,
      body: comment.body ?? "",
      human: actorOfUserType(comment.user?.type) === "person",
      updatedAt: comment.updated_at ?? "",
    })),
  };
}
'''+s[b:]
a=s.index('/** Write a comment\'s body in place, as the footer append does. */')
b=s.index('\n}\n',a)+4
s=s[:a]+s[b:]
sub('patchCommentBody(repo, ask, claimOnMarkerBody(stripped, { ask, run: runId, head }))','updateCommentFromView(comments, ask, claimOnMarkerBody(stripped, { ask, run: runId, head }))')
sub('patchCommentBody(repo, ask, claimOnMarkerBody(original, { ask, run: runId, head }))','updateCommentFromView(comments, ask, claimOnMarkerBody(original, { ask, run: runId, head }))')
sub('claimHeld(thread, () => mustSucceed(patchCommentBody(repo, ask, original), `release the claim on #${number}`));',
    'claimHeld(thread, (seen) => mustSucceed(updateCommentFromView(seen, ask, original), `release the claim on #${number}`));',2)
sub('patchCommentBody(repo, ask, original)','updateCommentFromView(thread, ask, original)',2)
sub('const comments = readComments(repo, number);\n  const askComment = comments.find(','const comments = readComments(repo, number);\n  const askComment = comments.comments.find(')
sub('readComments(repo, number).some(','readComments(repo, number).comments.some(',2)
sub('readComments(repo, number).find(','readComments(repo, number).comments.find(')
sub('let thread: ReturnType<typeof readComments> = [];','let thread: ReturnType<typeof readComments> | undefined;')
sub('const current = thread.find((comment) => comment.id === ask);','const current = thread.comments.find((comment) => comment.id === ask);')
sub('if (held === undefined) throw','if (held === undefined || thread === undefined) throw')
s=re.sub(r'answeredOn\(comments,','answeredOn(comments.comments,',s)
s=re.sub(r'raceOutcome\(thread,','raceOutcome(thread.comments,',s)
sub('const claimHeld = (thread: readonly { id: number; body: string; human: boolean }[], release: () => void): void => {',
    'const claimHeld = (thread: ReturnType<typeof readComments>, release: (seen: Fresh<NodeRef>) => void): void => {')
sub('const verdict = startBlocker(readStartChain(repo, number, runId), askTime(repo, ask));','const started = restandStartChain(repo, number, runId);\n    const verdict = startBlocker(started.chain, askTime(repo, ask));')
sub('release();\n      record(false, ask);\n      return;\n    }\n    if (verdict.kind','release(started);\n      record(false, ask);\n      return;\n    }\n    if (verdict.kind')
sub('release();\n      record(false, ask);\n      const notice','release(started);\n      record(false, ask);\n      const notice')
sub('''gh("api", `repos/${repo}/issues/${number}/comments`, "--method", "POST", "-f", `body=${withLLMContext("exclude", notice)}`),''','''commentFromViewWithId(started, withLLMContext("exclude", notice)),''')
sub('closeOlderCommands(repo, number, ask, runId, (values.agent ?? "").trim(), thread, ','closeOlderCommands(repo, number, ask, runId, (values.agent ?? "").trim(), thread.comments, ')
sub('const posted = gh("api", `repos/${repo}/issues/${number}/comments`, "--method", "POST", "-f", `body=${claimCommentBody({ ask, run: runId, head })}`, "--jq", ".id");',
    'const posted = commentFromViewWithId(comments, claimCommentBody({ ask, run: runId, head }));')
sub('claimHeld(thread, () => mustSucceed(gh("api", `repos/${repo}/issues/comments/${claimId}`, "--method", "DELETE"), `release the claim on #${number}`));',
    'claimHeld(thread, (seen) => mustSucceed(deleteCommentFromView(seen, claimId), `release the claim on #${number}`));')
sub('const removed = gh("api", `repos/${repo}/issues/comments/${claimId}`, "--method", "DELETE");','const removed = deleteCommentFromView(thread, claimId);')
sub('import { closeAsk } from "../../adapters/github/removed-comment.ts";','''import { closeAsk } from "../../adapters/github/removed-comment.ts";
import { commentFromViewWithId, deleteCommentFromView, updateCommentFromView } from "../../adapters/github/comments.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { restandThread } from "../../adapters/github/node-snapshot.ts";''')
sub('readStartChain } from','restandStartChain } from') if 'readStartChain } from' in s else None
open(p,'w').write(s)
