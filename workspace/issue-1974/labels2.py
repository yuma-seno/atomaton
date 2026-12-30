d='src/domain/work/turn-labels.ts'
s=open(d).read()
a=s.index('/**\n * Running while work is open under the node, unless')
head=s[:a]
tail=s[a:]
a2=tail.index(' /**') if False else None
new='''/**
 * The labels for a checks-wait expiry that could not answer the claim the park left open.
 *
 * Not `labelPhase`, though the question is the same: the expiry has already read the claim's
 * run, and `standNode` would read for itself on top of that. A run that could not be read
 * decides nothing.
 */
export function claimOpenLabels(standing: ThreadStanding): TurnLabelMove {
  if (standing.nodeClosed) return { write: true, phase: "closed", why: "the node closed (#352), so neither turn label belongs on it" };
  if (!standing.readable) return { write: false, why: "the thread could not be read, so nobody can say whose turn this is" };
  if (standing.holder === "machine") return { write: true, phase: "running", why: "a request stands that no run has claimed yet (#965)" };
  if (standing.holder === "agent") {
    const claim = standing.runLiveness?.claim;
    if (claim === undefined) return { write: false, why: "the standing carries no word on the run holding the turn" };
    if (!claim.read) return { write: false, why: `the run holding the turn could not be read (${claim.why})` };
    if (!claim.finished) return { write: true, phase: "running", why: "the run that claimed the turn is still running" };
  }
  const read = standing.request;
  const request = read?.read === true ? read.request : undefined;
  if (request?.state === "waiting" && request.to === "person") {
    return { write: true, phase: "with-person", why: "the open request is for a person" };
  }
  const held = heldByOpenWork(standing);
  if (held !== undefined) return held;
  // A hand-back written after the request outranks it: one that answers no ask (`answers=0`)
  // leaves the request reading as open, and the turn it gave away is a person's (#1872).
  const newest = standing.newestTurnEvent;
  const handedBackSince = newest?.event === "returned" && request !== undefined && newest.id > request.ask;
  if (request?.state === "waiting" && !handedBackSince) {
    return { write: true, phase: "running", why: `the open request is for ${request.to}, not a person` };
  }
  return { write: true, phase: "with-person", why: "nothing is working on the node, so the turn is a person's" };
}

'''
b=tail.index('function heldByOpenWork')
b=tail.rindex('/**',0,b)
# heldByOpenWork ends before the next doc comment
e=tail.find('\n/**', b+3)
held=tail[b:] if e<0 else tail[b:e]
open(d,'w').write(head+new+held.rstrip()+'\n')

def rep(p,o,n):
    s=open(p).read(); assert s.count(o)==1,(p,o); open(p,'w').write(s.replace(o,n))
p='src/entrypoints/machinery/expire-checks-wait.ts'
rep(p,' const move = projectTurnLabels(standing, claim.state === "open" ? "reconciling" : "giving-back");',' const move = claim.state === "open" ? claimOpenLabels(standing) : projectTurnLabels(standing, "giving-back");')
rep(p,'that arm asks the thread instead (`reconciling`), which stands the move down where the\n * run\'s life is the deciding fact this read does not carry — a label named from nothing is\n * the drift #1122 exists to remove.','that arm asks the claim instead (`claimOpenLabels`), which stands the move down where the\n * run\'s life could not be read — a label named from nothing is the drift #1122 exists to\n * remove.')
s=open(p).read()
import re
s,n=re.subn(r'import \{ projectTurnLabels([^}]*)\} from "\.\./\.\./domain/work/turn-labels\.ts";',r'import { claimOpenLabels, projectTurnLabels\1} from "../../domain/work/turn-labels.ts";',s)
assert n==1; open(p,'w').write(s)
p='src/entrypoints/machinery/reconcile-run-ending.ts'
rep(p,'import { projectTurnLabels, type TurnLabelMove }','import { labelPhase, projectTurnLabels, type TurnLabelMove }')
rep(p,'import { restartDecision } from "../../domain/work/patrol-restart.ts";\n','import { restartDecision } from "../../domain/work/patrol-restart.ts";\nimport { patrolRecords } from "./lib/restart-facts.ts";\n')
