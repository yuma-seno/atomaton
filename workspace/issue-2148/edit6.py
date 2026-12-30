import re
p='entrypoints/machinery/resume-subtree.ts'
s=open(p).read()
a=s.index('/**\n * resume-subtree.ts')
b=s.index('import { parseArgs }')
s=s[:a]+'''/**
 * resume-subtree.ts — what `!resume` does before the typed node's agent is started: record
 * the lift of the stop, and decide whether that agent may be started at all.
 *
 * Only the typed node is woken. A sub-issue a `!stop` closed goes on when it is reopened or
 * launched again, and a freeze is lifted for the whole tree by `!unfreeze`.
 *
 * ## A node with unfinished work under it gets no agent (#2084)
 *
 * A node that still waits for something (an open pull request, or a sub-issue
 * `countOpenSiblings` counts) is put back into the parked state instead: the `waiting`
 * record and the in-progress label. The aggregation that already exists wakes it when the
 * last child closes.
 *
 * The workflow dispatches the typed node through `resolve-resume-agent.ts` and the ordinary
 * dispatch path. This writes `hold=true` when that dispatch must not happen.
 *
 * Usage:
 *   resume-subtree.ts --number N --ask COMMENT_ID --asked-at ISO
 */
'''+s[b:]
s=s.replace('import { descendants, listNodes, nodesToResume, resumeCandidates, subtree, type WorkNode } from','import type { WorkNode } from')
s=s.replace('import { dispatchRunner } from "../../adapters/actions/dispatch.ts";\n','')
s=s.replace('import { leftFrozen }','import { leftFrozen }')
s=s.replace('import { lastEnding, readWorkTree }','import { readWorkTree }')
s=s.replace('  /** The `!resume` comment: the ask a restored wait is recorded under. */\n  ask: string | number;\n  "asked-at": string;\n  notify: string;\n','  /** The `!resume` comment: the ask a restored wait is recorded under. */\n  ask: string | number;\n  "asked-at": string;\n')
s=s.replace('"Atomaton: `!resume` did not start an agent here, because the work under this node is not finished. " +\n      "This node waits for it again, and its agent is started when the last of it closes. " +\n      "A child that nothing is running on needs its own `/<agent>`.",','''"Atomaton: `!resume` did not start an agent here, because the work under this node is not finished. " +
      "This node waits for it again, and its agent is started when the last of it closes. " +
      "A sub-issue that nothing is running on needs its own `/<agent>`, and one that carries its own `!stop` needs `!resume` there.",''')
a=s.index('/**\n * Record the person\'s `!resume`')
b=s.index('function main(): void {')
s=s[:a]+'''/**
 * Record the person's `!resume` on the node they typed it on. It lifts the stops typed here
 * or above, and not one typed directly on a node further down.
 */
function liftStop(repo: string, number: number, askedAt: number): boolean {
  return commentOn(
    repo,
    number,
    withLLMContext(
      "exclude",
      `${PERSON_ASKED_TAG.write(askedAt)}\\nAtomaton: \\`!resume\\` lifted the stops typed on this issue or above it, ` +
        "for this issue and the work under it. A `!stop` typed on an issue further down still holds that one.",
    ),
  );
}

'''+s[b:]
s=s.replace('options: { number: { type: "string" }, ask: { type: "string" }, "asked-at": { type: "string" }, notify: { type: "string" } },','options: { number: { type: "string" }, ask: { type: "string" }, "asked-at": { type: "string" } },')
s=s.replace('--asked-at ISO [--notify LOGIN]','--asked-at ISO')
a=s.index('  // The endings come one node at a time')
b=s.index('if (import.meta.main) main();')
s=s[:a]+'''  // A frozen node is written nothing.
  if (leftFrozen(repo, root, "restoring the wait on")) return;
  const waits = waitsOn(repo, nodes, rootNode);
  if (!waits.read) {
    console.error(`::warning::could not tell whether #${root} still waits on work under it, so it was not started: ${waits.why}`);
  }
  if (waits.read && !waits.waits) return;
  writeStepOutput({ hold: "true" });
  // A running node is already held, by a run or by its wait.
  if (!rootNode.running && !park(repo, root, ask)) console.error(`::warning::could not restore the wait on #${root}.`);
}

'''+s[b:]
open(p,'w').write(s)

p='workflows/atomaton-manual-comment.wac.ts'
s=open(p).read()
i=s.index('const resumeSubtreeStep = new TypedOutputsStep(')
a=s.rfind('/**',0,i)
s=s[:a]+'''/**
 * `!resume`: lift the stop on the typed node, and decide whether it gets the dispatch below.
 *
 * A node with unfinished work under it is put back to waiting, and `hold` says so (#2084).
 * Only the typed node is woken: see `resume-subtree.ts`.
 */
'''+s[i:]
i=s.index('const resumeSubtreeStep')
j=s.index('}, ["hold"] as const);',i)
seg=s[i:j]
new=seg.replace('"Resume the work this issue was stopped with"','"Lift the stop on this issue"')
new=new.replace('    NOTIFY: githubEvent<IssueCommentCreatedEvent>((e) => e.comment.user.login),\n','').replace('    notify: "\\${NOTIFY}",\n','')
s=s[:i]+new+s[j:]
open(p,'w').write(s)

p='domain/work/work-tree.ts'
s=open(p).read()
a=s.index('/**\n * The nodes a `!resume` could reach on the tree alone.')
b=s.index('/** Every node but the one the person named. */')
s=s[:a]+s[b:]
open(p,'w').write(s)
