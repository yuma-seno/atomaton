p='entrypoints/machinery/request-stop.ts'
s=open(p).read()
a=s.index('/**\n * request-stop.ts')
b=s.index('import { parseArgs }')
s=s[:a]+'''/**
 * request-stop.ts — Act on a `!stop` comment: stop the work on and under an issue, close
 * what is under it (`lib/stop-close.ts`), and post the receipt.
 *
 * The request is a comment because nothing outside a workflow job can reach into that
 * job's filesystem. The running job polls for `STOP_TAG` and, when it finds one newer than
 * its own start, writes the file `atoma run --stop-file` is watching (`watch-for-stop.ts`).
 *
 * The person's `!stop` comment stays on the thread. The receipt is tagged
 * `llm-context=exclude`, so it is not read back into a session.
 *
 * Usage:
 *   request-stop.ts --number N --commenter LOGIN
 */
'''+s[b:]
open(p,'w').write(s)
p='workflows/atomaton-manual-comment.wac.ts'
s=open(p).read()
i=s.index('requestStopRef, {')
a=s.rfind('new TypedOutputsStep(',0,i)
e=s.index('\n',s.index('run: `${scriptCommandWithArgs(WORKTREE_MACHINERY, requestStopRef',a))
seg=s[a:s.index('});',i)+3]
new=seg.replace('    COMMENT_ID: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.id),\n','').replace('    "comment-id": "\\${COMMENT_ID}",\n','').replace('"comment-id": "\\${COMMENT_ID}", ','')
s=s.replace(seg,new)
open(p,'w').write(s)
