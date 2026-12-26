def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p, old, s.count(old))
    open(p,'w').write(s.replace(old,new))

p='src/entrypoints/machinery/fetch-events.ts'
s=open(p).read()
a=s.index('  // The guard deletes a person\'s comment made while an agent')
b=s.index('  const commentEvents: GithubEvent[] = comments\n',a)
s=s[:a]+s[b:]
s=s.replace('''  const commentEvents: GithubEvent[] = comments
    .filter((c) => kept.has(c.id))
''','''  const commentEvents: GithubEvent[] = comments
    .filter((c) => !isRefused(c))
''')
a=s.index('  // Same shaping as the issue path: the model must not read')
b=s.index('  events.push(...prComments\n',a)
s=s[:a]+s[b:]
s=s.replace('.filter((comment) => keptPrComments.has(comment.id))','.filter((comment) => !isRefused(comment))')
s=s.replace('import { AGENT_TAG, LLM_CONTEXT_TAG, PARENT_ISSUE_TAG, withoutTags } from','import { AGENT_TAG, LLM_CONTEXT_TAG, PARENT_ISSUE_TAG, proseOnly, withoutTags } from')
s=s.replace('import { keptCommentIds, listComments, type Comment } from "../../adapters/github/thread.ts";','''import { listComments, type Comment } from "../../adapters/github/thread.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { commandsIn } from "../../domain/work/comment-command.ts";''')
i=s.index('function fetchPrEvents(')
j=s.index('function fetchIssueEvents(') if 'function fetchIssueEvents(' in s else i
k=min(i,j)
# insert above the doc comment of the first fetch function
d=s.rfind('\n\n',0,k)
helper='''

/**
 * A person's comment `guard-comment-during-run.ts` removes (#217: more than one command).
 * The delete may not have landed when a run reads the thread. Every other comment a person
 * wrote is read, including one written while a run held the node: the guard keeps it, and
 * the run it is delivered to has nothing else to learn it from.
 */
function isRefused(comment: Comment): boolean {
  return actorOfUserType(comment.user?.type) === "person" && commandsIn(proseOnly(comment.body ?? "")).length > 1;
}'''
s=s[:d]+helper+s[d:]
open(p,'w').write(s)

p='src/adapters/github/thread.ts'
s=open(p).read()
a=s.index('/**\n * Which of a list of comments survive the guard\'s shaping, by id.')
b=s.index('/**',a+3)
s=s[:a]+s[b:]
open(p,'w').write(s)

p='src/adapters/github/thread.test.ts'
s=open(p).read()
s=s.replace('import { endingWalkReaders, keptCommentIds, readers, shapeComment } from "./thread.ts";','import { endingWalkReaders, readers, shapeComment } from "./thread.ts";')
s=s.replace('[...keptCommentIds(comments)]','shapedIds(comments)')
open(p,'w').write(s)
