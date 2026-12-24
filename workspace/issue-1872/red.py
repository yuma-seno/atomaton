def load(p):
    global s,path; path=p; s=open(p).read()
def rep(old,new,all=False):
    global s
    assert old in s,(path,old)
    s=s.replace(old,new) if all else s.replace(old,new,1)
def save(): open(path,'w').write(s)
load('src/domain/work/pr-validation.ts')
rep("""  // The request this validation advances is the only thing it may start anybody for. A
  // green verdict hands it to the agent it names; a red one gives it back to the agent
  // that made it, who pushed the commit that failed.
  const next = handTo(request, request?.to === "agent" ? request.addressee : undefined);
  const redNext = handTo(request, request?.sender);
""","""  // The request this validation advances is the only thing it may start anybody for, and
  // it starts the agent it names whether CI is green or red (#2211).
  const next = handTo(request, request?.to === "agent" ? request.addressee : undefined);
""")
rep("  const redHandedOn = redNext.next !== undefined;\n","")
rep("...redNext,","...next,",True)
rep("if (redHandedOn) {","if (handedOn) {")
rep("redHandedOn ?","handedOn ?",True)
rep("""  /** Started by a green verdict: the agent the request names, when it names one that exists. */
  readonly addressee?: Addressee;
  /** Started by a red verdict: the agent that made the request, when it exists. */
  readonly sender?: Addressee;
""","""  /** Started by the verdict: the agent the request names, when it names one that exists. */
  readonly addressee?: Addressee;
""")
rep("who the two outcomes start.","who the verdict starts.")
rep("green hands it to the agent it names, red gives it back to the","green or red hands it to the agent it names") if False else None
assert "redHandedOn" not in s and "redNext" not in s
save()
load('src/domain/work/request.ts')
rep(""" * `refused` ending or a red verdict gives it back, a `stopped` ending withdraws it.""",""" * `refused` ending gives it back, a `stopped` ending withdraws it.""")
rep("""  /**
   * The agent that wrote the ending comment. A red check starts this agent again, so the
   * sender is read from the request rather than written into a tag. Absent when the
   * comment carries no agent tag.
   */
""","""  /** The agent that wrote the ending comment, when it carries an agent tag. */
""")
rep("""  /** The ask a red check verdict answers. */
  readonly redAnswers?: number;
""","")
rep("""  if (entry.redAnswers === ask) return "returned";
""","")
save()
load('src/adapters/github/request-fields.ts')
rep("RED_VERDICT_TAG, ","")
rep("""  const red = RED_VERDICT_TAG.readProse(body);
""","")
rep("""    ...(red === undefined ? {} : { redAnswers: red.answers }),
""","")
save()
load('src/adapters/github/request-thread.ts')
s=s[:s.index('/** Say that a red validation gave the request back.')].rstrip()+'\n'
rep('import { commentOn } from "./comments.ts";\n','')
rep('import { RED_VERDICT_TAG } from "./tags.ts";\n','')
save()
load('src/adapters/github/tags.ts')
a=s.index('/**\n * A red validation giving a request back');b=s.index('/**\n * The agent a run\'s ENDING handed')
s=s[:a]+s[b:]; save()
load('src/entrypoints/machinery/validate-pull-request.ts')
rep("the agents it names, resolved","the agent it names, resolved")
rep("""  const sender = addresseeOf(resolve(request.sender ?? ""));
""","")
rep("""    ...(sender === undefined ? {} : { sender }),
""","")
a=s.index("  // The request this verdict advanced is answered on the thread, so")
b=s.index("  // The machinery's hold, given back when this verdict starts nobody.")
s=s[:a]+s[b:]
rep('import { postRedVerdict, readRequest }','import { readRequest }')
save()
