import re
def sub(p, old, new, count=1):
    s=open(p).read()
    n=s.count(old)
    assert n==count, (p, old[:60], n)
    open(p,'w').write(s.replace(old,new))

p='adapters/github/tags.ts'
sub(p,'to?: "agent" | "person" | "subtree";\n  /** The head','to?: "agent" | "person";\n  /** The head')
sub(p,'(stopped|limit|done|handoff|waiting|refused) answers','(stopped|limit|done|handoff|launched|waiting|refused) answers')
sub(p,'    const to = match[4] as "agent" | "person" | "subtree" | undefined;\n','''    // `subtree`, and the verb `waiting`, are read off old threads only: nothing writes them.
    const to = match[4] === "subtree" ? undefined : (match[4] as "agent" | "person" | undefined);
''')
s=open(p).read()
a=s.index(' * ## The one `waiting` ending that is a result (#937)')
b=s.index('export function isResultComment')
s=s[:a]+''' * A `launched` ending (and an old `waiting` one) is a run handing the node to the work under
 * it, unless `post-result-comment` wrote it: that writer also writes `atomaton:changed`.
 * `create_pr`'s request for a reviewer is no run's report either, and names a successor, so
 * counting it would read as a hand-off.
 */
'''+s[b:]
i=s.index('export function isResultComment')
j=s.index('\n}\n',i)+3
s=s[:i]+'''export function isResultComment(body: string): boolean {
  if (isQuotation(body)) return false;
  if (!AGENT_TAG.hasProse(body) || HOLD_TAG.hasProse(body)) return false;
  const verb = ENDED_TAG.readProse(body)?.verb;
  return (verb !== "launched" && verb !== "waiting") || CHANGED_TAG.hasProse(body);
}

/**
 * Whether this ending leaves the node waiting on something that will move it: children it
 * launched, a commit's checks, or an awaited issue. An old `waiting` alone says only that
 * the run ended.
 */
export function parksTurn(body: string): boolean {
  const ended = ENDED_TAG.readProse(body);
  if (ended === undefined) return false;
  if (ended.verb === "launched") return true;
  return (ended.verb === "done" || ended.verb === "waiting") && (ended.checksSha !== undefined || AWAITS_TAG.hasProse(body));
}
'''+s[j:]
open(p,'w').write(s)

p='adapters/github/turn-comment.ts'
sub(p,'export type TurnCommentEnding = "done" | "stopped" | "limit" | "handoff" | "waiting";','export type TurnCommentEnding = "done" | "stopped" | "limit" | "handoff" | "launched";')
sub(p,'ENDED_TAG.write({ verb: h.ended, answers: h.answers ?? 0, run: h.run ?? 0 }),','''ENDED_TAG.write({
      verb: h.ended,
      answers: h.answers ?? 0,
      run: h.run ?? 0,
      ...(h.to === undefined ? {} : { to: h.to }),
      ...(h.checksSha === undefined ? {} : { checksSha: h.checksSha }),
    }),''')
sub(p,'  run?: number;\n}','''  run?: number;
  /** Who the ending asks for. Absent: nobody. */
  to?: "agent";
  /** The commit whose checks the run ended on. */
  checksSha?: string;
}''')
sub(p,'turnCommentBody({ ended: "waiting"','turnCommentBody({ ended: "done"')

p='entrypoints/machinery/lib/post-result/ending.ts'
s=open(p).read()
i=s.index('/**\n * The request tags an ending carries')
j=s.index('export function endedTag')
s=s[:i]+'''/**
 * The request tags an ending carries: who it asks for, and the commit whose checks it ended
 * on. A hand-off asks for the agent it named; a checks wait asks only when the run calls
 * itself back once they are in.
 */
export function requestTags(ending: TurnEnding, headSha?: string): { to?: "agent"; checksSha?: string } {
  switch (ending.ended) {
    case "handed-off":
      return { to: "agent" };
    case "awaiting-checks":
      if (headSha === undefined) return {};
      return { ...(ending.next === undefined ? {} : { to: "agent" as const }), checksSha: headSha };
    default:
      return {};
  }
}

'''+s[j:]
open(p,'w').write(s)

p='domain/work/request.ts'
sub(p,'export type RequestTarget = "agent" | "person" | "subtree";','export type RequestTarget = "agent" | "person";')
sub(p,'const to = command !== undefined ? "agent" : (ended!.to ?? legacyTarget(ended!.verb));','const to = command !== undefined ? "agent" : ended!.to!;')
s=open(p).read()
i=s.index('    // A wait on the subtree names no comment')
j=s.index('    if (next !== undefined) state = next;',i)
s=s[:i]+'    const next = stateAfter(later, entry.id, ended?.answers ?? 0);\n'+s[j:]
i=s.index('function makesRequest')
j=s.index('/** The state a comment moves the request')
s=s[:i]+'''function makesRequest(entry: RequestEntry): boolean {
  return entry.command !== undefined || entry.ended?.to !== undefined;
}

'''+s[j:]
open(p,'w').write(s)
sub(p,'  if (entry.ended?.verb === "done" && (released','''  // `launched` and an old `waiting` are a run that ended, like `done`.
  if (["done", "launched", "waiting"].includes(entry.ended?.verb ?? "") && (released''')

p='domain/work/node-standing.ts'
sub(p,'''  readonly launched?: true;
  /** The machinery already''','''  readonly launched?: true;
  /** The comment records an environment issue the node waits for. */
  readonly awaits?: true;
  /** The machinery already''')
sub(p,'''  if (request?.to === "subtree" && request.state === "waiting") return judgeHandover(node, comments, request, nowMs);
''','''  // A pull request has no children to wait for.
  const handed = node.isPullRequest ? -1 : handedBelow(comments);
  const handover = handed < 0 ? undefined : judgeHandover(node, comments, handed, nowMs);
  if (handover !== undefined) return handover;
''')
sub(p,'''          (later.ended?.verb === "waiting" && later.endedRun === undefined),''','''          (later.ended !== undefined && recordsWorkBelow(later) && later.endedRun === undefined),''')
s=open(p).read()
i=s.index("/** The node was handed to its children:")
j=s.index("/** Two agent runs executing")
s=s[:i]+'''/** A run left work to wait for under the node. An old `waiting` may have, so its links are asked. */
const recordsWorkBelow = (comment: NodeComment): boolean =>
  comment.launched === true || comment.awaits === true || comment.ended?.verb === "waiting";

/** Whether this comment says the node went somewhere else than the work under it. */
function takesBack({ dispatchedAgent, tookAsk, ended }: NodeComment): boolean {
  if (dispatchedAgent !== undefined || tookAsk !== undefined) return true;
  if (ended === undefined) return false;
  // `answers=0 done` is the machinery handing the node back with no run's claim to name.
  return ended.to !== undefined || ["handoff", "stopped", "refused"].includes(ended.verb) || (ended.verb === "done" && ended.answers === 0);
}

/** The newest record of work under the node that nothing has taken the node back from, or -1. */
export function handedBelow(comments: readonly NodeComment[]): number {
  const index = comments.findLastIndex(recordsWorkBelow);
  // The record itself may be such an ending (`awaits` written with no claim), so only later ones count.
  return index < 0 || comments.slice(index + 1).some((c) => !recordsWorkBelow(c) && takesBack(c)) ? -1 : index;
}

/**
 * The node was handed to the work under it: the children's while one is open, then the parent
 * resumes. Undefined when the links show nothing was handed over.
 */
function judgeHandover(node: NodeSnapshot, comments: readonly NodeComment[], index: number, nowMs: number): Judged | undefined {
  const children = node.children();
  const open = children.filter((child) => child.open).map((child) => child.number);
  if (open.length > 0) return { turn: { holder: "child", open }, due: NOTHING };

  const handedAt = comments[index]!.at ?? "";
  // A child whose close time was not read counts as closed after the handover.
  const closed = children.filter((child) => child.closedAt === undefined || child.closedAt >= handedAt);
  if (closed.length > 0) {
    const agent = comments[index]!.agent ?? comments.findLast((c) => c.agent !== undefined)?.agent;
    if (agent === undefined) return PERSON;
    const last = closed.map((child) => child.closedAt ?? handedAt).sort().at(-1)!;
    const overdue = nowMs - Date.parse(last) >= PARK_COLLECTION_MINUTES * 60_000;
    return overdue ? { turn: PERSON.turn, due: { kind: "resume", agent } } : machine("start");
  }

  const launched = comments.findLastIndex((c, i) => i >= index && c.launched);
  if (launched < 0) return undefined;
  if (comments.slice(launched + 1).some((c) => c.escalated)) return PERSON;
  return { turn: PERSON.turn, due: { kind: "notify", comment: comments[launched]!.id } };
}

'''+s[j:]
open(p,'w').write(s)

p='adapters/github/node-snapshot.ts'
sub(p,'''    // The line `launch_sub_agent` lists its children under. An `ended=waiting` without it
    // (a question, a pull request waiting for CI) started none.
    (ended?.verb === "waiting" && body.includes("Atomaton: Launched sub-agent(s):"));''','''    ended?.verb === "launched" ||
    // The line `launch_sub_agent` lists its children under: a partial launch keeps the session
    // open and writes no ending, and an old `ended=waiting` with it started them.
    ((ended === undefined || ended.verb === "waiting") && body.includes("Atomaton: Launched sub-agent(s):"));''')
sub(p,'    ...(launched ? { launched: true as const } : {}),\n','''    ...(launched ? { launched: true as const } : {}),
    ...(AWAITS_TAG.readProse(body) === undefined ? {} : { awaits: true as const }),
''')
s=open(p).read()
s,n=re.subn(r'(import \{[^}]*?)(\bDISPATCH_TAG\b)',r'\1AWAITS_TAG, \2',s,count=1); assert n==1
open(p,'w').write(s)

p='adapters/github/busy-descendants.ts'
sub(p,'''  const request = requestOf(read.node.comments);
  if (request?.to === "subtree" && request.state === "waiting") return false;''','''  if (handedBelow(read.node.comments) >= 0) return false;
  if (read.node.heldLaunch !== undefined && requestOf(read.node.comments)?.state !== "waiting") return false;''')
s=open(p).read()
s,n=re.subn(r'import \{ ([^}]*\bstandNode\b[^}]*) \} from "../../domain/work/node-standing.ts";',r'import { handedBelow, \1 } from "../../domain/work/node-standing.ts";',s); assert n==1
open(p,'w').write(s)

p='adapters/github/thread.ts'
sub(p,'''    if (ended === "waiting") return "waiting";
    if (ended === "stopped" || ended === "limit" || ended === "done" || ended === "refused") return "returned";''','''    if (parksTurn(body)) return "waiting";
    if (ended === "stopped" || ended === "limit" || ended === "done" || ended === "refused" || ended === "waiting") return "returned";''')
s=open(p).read()
i=s.index('/**\n * Whether a `waiting` ending waits for checks')
j=s.index('/** The newest `waiting` ending\'s time')
s=s[:i]+s[j:]
s=s.replace('''    const ended = ENDED_TAG.readProse(entry.body);
    if (ended?.verb === "waiting") return { at: entry.at ?? "", answers: ended.answers, awaitingChecks: isCheckWait(entry.body) };''','''    if (!parksTurn(entry.body)) continue;
    const ended = ENDED_TAG.readProse(entry.body)!;
    return { at: entry.at ?? "", answers: ended.answers, awaitingChecks: ended.checksSha !== undefined };''')
s=s.replace('if (ENDED_TAG.readProse(entry.body)?.verb === "waiting") break;','if (parksTurn(entry.body)) break;')
s=s.replace('const awaitingChecks = isCheckWait(park.body);','const awaitingChecks = ENDED_TAG.readProse(park.body)?.checksSha !== undefined;')
s=s.replace('  isResultComment,\n','  parksTurn,\n',1) if s.count('isResultComment')==1 else s.replace('  isResultComment,\n','  isResultComment,\n  parksTurn,\n',1)
open(p,'w').write(s)

p='adapters/github/awaited-issues.ts'
sub(p,'''    if (on !== undefined || verb === "waiting") claimed = false;''','''    if (on !== undefined || verb === "launched") claimed = false;''')
sub(p,'''else if (!["waiting", "refused"].includes(verb ?? "waiting")) awaited.clear();''','''else if (verb !== undefined && verb !== "launched" && verb !== "refused") awaited.clear();''')

p='entrypoints/tools/mcp/atomaton.ts'
sub(p,'...turnHeader({ ended: "waiting", audience: "person", agent: runAgent(), ...endingIdentity() }),\n    `Atomaton: Launch held','...turnHeader({ ended: "done", audience: "person", agent: runAgent(), checksSha: result.sha, ...endingIdentity() }),\n    `Atomaton: Launch held')
sub(p,'? turnHeader({ ended: "waiting"','? turnHeader({ ended: "launched"')
sub(p,'''      ended: "handoff",
      audience: "person",''','''      ended: "handoff",
      to: "agent",
      audience: "person",''')
s=open(p).read()
s=s.replace('because the `waiting` tag means exactly that','because the `launched` tag means exactly that').replace('so it is not waiting and must not\n  // carry the tag.','so it must not\n  // carry the tag.').replace('so without `waiting` the node','so without `launched` the node').replace('took up, refusing to re-invoke the parent with `parent-busy`. `waiting` says','took up, refusing to re-invoke the parent with `parent-busy`. `launched` says').replace('so it is not waiting and must not carry\n    // the tag','so it must not carry\n    // the tag')
open(p,'w').write(s)

p='entrypoints/tools/mcp/lib/github/pr-write.ts'
sub(p,'turnCommentBody({ ended: "waiting", audience: "person", body: text','turnCommentBody({ ended: "launched", audience: "person", body: text')
sub(p,'ENDED_TAG.write({ verb: "waiting", answers: 0','ENDED_TAG.write({ verb: "done", answers: 0')

p='entrypoints/tools/mcp/lib/github/issues.ts'
sub(p,'ended: "waiting",','ended: "done",')
p='entrypoints/tools/mcp/lib/github/merge.ts'
sub(p,'        ended: "waiting",\n','        ended: "done",\n        checksSha: refs.headRefOid,\n')
p='entrypoints/machinery/resume-subtree.ts'
sub(p,'ended: "waiting",','ended: "done",')
s=open(p).read().replace('No claim goes with the `waiting`\n * ending','No claim goes with the\n * ending')
open(p,'w').write(s)

p='domain/work/pr-validation.ts'
sub(p,'return outcome.next === undefined && request !== undefined && request.to !== "subtree";','return outcome.next === undefined && request !== undefined;')

p='domain/work/turn-labels.ts'
sub(p,'''  if (request?.state === "waiting" && !handedBackSince) {''','''  if (newest?.event === "waiting") {
    return { write: true, phase: "running", why: "the newest ending waits on work the machinery will move" };
  }
  if (request?.state === "waiting" && !handedBackSince) {''')

p='entrypoints/machinery/lib/lost-wake.ts'
sub(p,'''export function patrolLostWake(repo: string, number: number, standing: ReadableStanding): LostWake {
  const park = standing.newestTurnEvent;
  if (park?.event !== "waiting" || standing.standingStop !== undefined) return undefined;''','''export function patrolLostWake(repo: string, number: number, standing: ReadableStanding, handed: boolean): LostWake {
  const park = standing.newestTurnEvent;
  if (!handed || park === undefined || standing.standingStop !== undefined) return undefined;''')

p='entrypoints/machinery/patrol-turns.ts'
sub(p,'''  /** The thread folded for what is not a turn judgement: claims, holds, stops and records. */
  readonly thread: ReadableStanding;
}''','''  /** The thread folded for what is not a turn judgement: claims, holds, stops and records. */
  readonly thread: ReadableStanding;
  /** Work under the node was recorded, and nothing has taken the node back since. */
  readonly handed: boolean;
}''')
sub(p,'return { standing, found: read.found, thread: foldOf(repo, read.found) };','return { standing, found: read.found, thread: foldOf(repo, read.found), handed: handedBelow(read.node.comments) >= 0 };')
sub(p,'const { standing, found, thread } = patrolled;','const { standing, found, thread, handed } = patrolled;')
sub(p,'patrolLostWake(repo, number, thread);','patrolLostWake(repo, number, thread, handed);')
s=open(p).read()
s,n=re.subn(r'import \{ ([^}]*\bstandNode\b[^}]*) \} from "../../domain/work/node-standing.ts";',r'import { handedBelow, \1 } from "../../domain/work/node-standing.ts";',s); assert n==1
open(p,'w').write(s)
