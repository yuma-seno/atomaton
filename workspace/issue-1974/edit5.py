import re,sys
def load(p): 
    global s,path
    path=p; s=open(p).read()
def sub(old,new,count=1):
    global s
    n=s.count(old)
    if n!=count: sys.exit(f"{path}: expected {count} of {old[:80]!r}, got {n}")
    s=s.replace(old,new)
def save(): open(path,'w').write(s)
load('entrypoints/machinery/launch-gate.ts')
sub('readonly comments: () => Comment[];','readonly thread: () => Fresh<NodeThread>;')
sub('readonly post: (body: string) => void;','readonly post: (seen: Fresh<NodeRef>, body: string) => void;')
sub('=> boolean;\n  /** Tells a person. */','=> boolean;\n  /** Tells a person. A report that the launch did not happen, so no view decides it. */') if False else None
s,n=re.subn(r'readonly startAgent: \(([^)]*)\) => boolean;',r'readonly startAgent: (seen: Fresh<NodeRef>, \1) => boolean;',s); assert n==1
sub('const standing = gateStanding(gateEntries(deps.comments()));','const seen = deps.thread();\n  const standing = gateStanding(gateEntries(seen.comments));')
sub('deps.post(doneBody({ id: record.id, outcome, reds }, text));','deps.post(seen, doneBody({ id: record.id, outcome, reds }, text));')
sub('deps.startAgent(record.by, text)) return;','deps.startAgent(seen, record.by, text)) return;')
sub('deps.post(recordBody({ ...record, id: newGateId() }, "The parent','deps.post(seen, recordBody({ ...record, id: newGateId() }, "The parent')
sub('const entries = gateEntries(io.deps.comments());','const seen = io.deps.thread();\n  const entries = gateEntries(seen.comments);')
sub('deps.post(doneBody({ id: record.id, outcome: "escalated"','deps.post(seen, doneBody({ id: record.id, outcome: "escalated"')
sub('deps.post(doneBody({ id: record.id, outcome: "refused", reds: record.reds }, `The parent branch','deps.post(seen, doneBody({ id: record.id, outcome: "refused", reds: record.reds }, `The parent branch')
sub('deps.startAgent(record.by, text)) deps.tellPerson(','deps.startAgent(seen, record.by, text)) deps.tellPerson(')
sub('deps.post(recordBody({ ...record, id: newGateId(), sha: head }','deps.post(seen, recordBody({ ...record, id: newGateId(), sha: head }')
sub('comments: () => listComments(repo, parent),','thread: () => restandThread(repo, parent),')
sub('''    post: (body) => {
      if (!commentOn(repo, parent, body)) throw''','''    post: (seen, body) => {
      if (!commentFromView(seen, body).ok) throw''')
sub('''    startAgent: (agent, text) => {
      commentOn(repo, parent, withLLMContext("include", text));''','''    startAgent: (seen, agent, text) => {
      commentFromView(seen, withLLMContext("include", text));''')
sub('import { commentOn } from "../../adapters/github/comments.ts";','''import { commentFromView, commentOn } from "../../adapters/github/comments.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { restandThread, type NodeThread } from "../../adapters/github/node-snapshot.ts";''')
save()
load('entrypoints/machinery/launch-gate.test.ts')
sub('comments: () => thread,','thread: () => ({ repo: "o/r", number: "5", comments: thread, fresh: true }),')
sub('post: (body) => void thread.push','post: (_seen, body) => void thread.push')
sub('startAgent: (agent, text) => {','startAgent: (_seen, agent, text) => {')
save()
