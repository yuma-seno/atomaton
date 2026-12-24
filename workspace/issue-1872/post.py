def load(p):
    global s,path; path=p; s=open(p).read()
def rep(old,new,all=False):
    global s
    assert old in s,(path,old)
    s=s.replace(old,new) if all else s.replace(old,new,1)
def save(): open(path,'w').write(s)
def cut(a,b,keep_b=True):
    global s
    i=s.index(a); j=s.index(b,i)
    s=s[:i]+s[j if keep_b else j+len(b):]

load('src/adapters/github/thread.ts')
rep('const hold = threadHold(shaped.events, shaped.openClaim);','const hold = verdictHold(shaped.events, shaped.openClaim);')
s=s.replace('threadHold(shaped.events, shaped.openClaim).kind !== "free"','verdictHold(shaped.events, shaped.openClaim).kind !== "free"')
if 'The agent that wrote the request, when the request is a hand-off its turn held for CI.' in s:
    cut("/**\n * The agent that wrote the request, when the request is a hand-off its turn held for CI.","/**\n * Read a node's thread once and answer both request questions")
for old in ['  /** The agent that wrote `newestRequest` as a hand-off held for CI, if that is what it is. */\n  heldFrom?: Addressee;\n',
 '  /** The author of `newest`, when it is a hand-off held for CI — see `ValidationInput.heldFrom`. */\n  heldFrom?: string;\n',
 '  const heldFrom = heldHandOffAuthor(comments, newest);\n',
 '  const heldFrom = read.heldFrom === undefined ? undefined : addresseeOf(resolve(read.heldFrom));\n',
 '    ...(heldFrom === undefined ? {} : { heldFrom }),\n']:
    if old in s: s=s.replace(old,'')
    else: print('MISSING',old)
s=s.replace('return { newest, hold, ...(heldFrom === undefined ? {} : { heldFrom }) };','return { newest, hold };')
save()

load('src/domain/work/turn-standing.ts')
cut("/**\n * Whether a required check on the head is failing, whatever else is running on it.","function requiredStandings(")
rep("      checksRed: hasRedRequired(standing),\n","")
rep("`checksNotLanded` / `checksRed` / `checksUnread`","`checksNotLanded` / `checksUnread`")
save()

load('src/domain/work/turn.ts')
cut("  /**\n   * The commit this run pushed, as","  /** Did the agent step complete")
cut("  /**\n   * A required check on the head is failing.","checksRed?: boolean;\n",False)
cut("  /**\n   * On `handed-off`: the request waits for the checks of this commit","readonly checksSha?: string;\n",False)
rep('return ending.ended === "handed-off" && ending.checksSha === undefined ? ending.next : undefined;','return ending.ended === "handed-off" ? ending.next : undefined;')
save()

load('src/entrypoints/machinery/lib/post-result/ending.ts')
rep('export function requestTags(ending: TurnEnding): { to?: "agent" | "subtree"; checksSha?: string } {','export function requestTags(ending: TurnEnding): { to?: "agent" | "subtree" } {')
rep('return { to: "agent", ...(ending.checksSha === undefined ? {} : { checksSha: ending.checksSha }) };','return { to: "agent" };')
rep(""" * The request tags an ending carries: who it is for, and the commit whose checks it waits
 * for. A hand-off is for the agent it named; a park or a checks wait is for the subtree
""",""" * The request tags an ending carries: who it is for. A hand-off is for the agent it named;
 * a park or a checks wait is for the subtree
""")
save()

load('src/adapters/github/request-thread.test.ts')
rep("NEXT_TAG, RED_VERDICT_TAG }","NEXT_TAG }")
cut('  test("a red verdict gives the request back','  test("a person\'s comment carrying')
rep('const forged = person(11, RED_VERDICT_TAG.write({ answers: 10 }));','const forged = person(11, DISPATCHES_TAG.write({ kind: "comment", id: 10 }));')
rep("a hand-over or a verdict","or a hand-over")
save()

load('src/domain/work/request.test.ts')
rep('a refused ending or a red verdict gives it back','a refused ending gives it back')
rep('    expect(requestOf([handoff(), { id: 11, dispatchedFor: 10 }, { id: 12, redAnswers: 10 }])?.state).toBe("returned");\n','')
save()

load('src/domain/work/pr-validation.ts')
rep(""" * (`waitingForChecks`): green hands it to the agent it names, red gives it back to the
 * agent that made it, who pushed the commit that failed. With no such request -- none at
 * all, one""",""" * (`waitingForChecks`): whatever CI answered — green, red or nothing — it starts the agent
 * the request names. With no such request -- none at all, one""")
rep('    const lead = noConclusionLead(input.ciRunStatus ?? "");\n','''    const lead = noConclusionLead(input.ciRunStatus ?? "");
    // A named agent is started whatever CI answered, and reads it for itself (#1872).
    if (handedOn) return { verdict: "no-conclusion", ...next, summary: lead };
''')
rep(""" * found — is deliberately NOT treated as a failure to hand to the engineer:
 * there is no defect to fix, and dispatching one would spend a model run
 * discovering that. It writes a failing check, which blocks the merge, and
 * stops — `contextsPassed` is what makes that check a failing one. A human reads
 * the pull request and decides.""",""" * found — is not a failure: there is no defect to repair, so it asks for no repair.
 * It writes a failing check, which blocks the merge — `contextsPassed` is what makes
 * that check a failing one. It starts the agent a waiting request names; with none, a
 * human reads the pull request and decides.""")
save()
