import re
def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)>=1, (p,old)
    s=s.replace(old,new,count)
    open(p,'w').write(s)

p='src/adapters/github/sibling-check.ts'
sub(p,'''  const held = heldLaunchTasks(opts.repo, opts.parent);

  const open''','''  return heldLaunchTasks(opts.repo, opts.parent) + unfinishedChildren(links.children, opts).length;
}

/** The linked children the parent still waits for: open, and `childStillWorking`. */
function unfinishedChildren(children: readonly { number: number; state: string }[], opts: CountOpenSiblingsOptions): number[] {
  const open''')
sub(p,'''links.children.filter((child) => child.state === "open");
  // Nothing''','''children.filter((child) => child.state === "open");
  // Nothing''')
sub(p,'''  if (open.length === 0) return held;

  const reported''','''  if (open.length === 0) return [];

  const reported''')
sub(p,'''  return held + open.filter((child) =>''','''  return open.filter((child) =>''')
sub(p,'''  ).length;
}
''','''  ).map((child) => child.number);
}

/**
 * The sub-issues whose work is under way below `issue`, which is what forbids waking it
 * (#2073). Empty for an issue with none.
 *
 * The same children `countOpenSiblings` counts, less two that have not started: a launch
 * still held for CI, and a child whose run was held because `issue`'s own branch would not
 * take the base (`base-sync-hold`). Counting the second would refuse the one run that can
 * release it, the conflict resolution on `issue`.
 *
 * Throws when the children could not be read: "none" must not be the answer to that.
 */
export function workingChildren(repo: string, issue: number): number[] {
  const links = issueLinks(repo, issue);
  if (links.unavailable) throw new Error(`could not read the sub-issues of #${issue}: ${links.unavailable}`);
  return unfinishedChildren(links.children, { repo, parent: issue }).filter(
    (child) =>
      !listComments(repo, child).some(
        (comment) =>
          actorOfUserType(comment.user?.type) !== "person" &&
          readBaseSyncHolds(comment.body ?? "").some((hold) => hold.on === issue),
      ),
  );
}
''')
sub(p,'''import { childStillWorking } from''','''import { childStillWorking } from''')
sub(p,'''import { issueLinks } from "./issue-links.ts";''','''import { actorOfUserType } from "./actor.ts";
import { readBaseSyncHolds } from "./base-sync-hold.ts";
import { issueLinks } from "./issue-links.ts";''')

p='src/adapters/actions/dispatch.ts'
sub(p,'''  /** A request for an agent was already outstanding on the target.''','''  /**
   * Sub-issues are still working below the target, and no person asked for this run
   * (#2073). Nobody was dispatched, and a marker the caller or this module posted is
   * removed.
   */
  | "refused-working-children"
  /** A request for an agent was already outstanding on the target.''')
sub(p,'''  restart?: { ask: number; attempt: number; limit: number };''','''  restart?: { ask: number; attempt: number; limit: number };
  /**
   * A person's comment started this dispatch, though no comment it names says so:
   * `/resume` restarting the nodes below the one it was typed on. Such a start is the
   * person's own, so the working-children refusal does not apply to it.
   */
  resumedByPerson?: boolean;''')
sub(p,'''  // The marker goes out before the check, so the check has something to be ordered''','''  const refusedForChildren = refuseWhileChildrenWork(d, chain, commandedByPerson);
  if (refusedForChildren !== undefined) return refusedForChildren;

  // The marker goes out before the check, so the check has something to be ordered''')
sub(p,'''/**
 * Dispatch the runner, unless''','''/**
 * No run is started on an issue, or on the pull request that delivers it, while its
 * sub-issues are working (#2073). Held here because every start an agent run can cause
 * comes through `dispatchRunner`, so a new caller cannot forget it.
 *
 * Two starts are not "waking" anyone: a person's own request, and an issue run going on
 * as itself (a hand-off or a reload on its own number). A pull request's own number is
 * not such an exemption: the validation job carries the pull request's number while
 * being started by whatever run moved its branch, a child's among them.
 */
function refuseWhileChildrenWork(
  d: RunnerDispatch,
  chain: readonly ChainNode[],
  commandedByPerson: boolean,
): DispatchOutcome | undefined {
  if (commandedByPerson || d.resumedByPerson === true) return undefined;
  const target = Number(d.number);
  if (d.type === "issue" && target === nodeNumber()) return undefined;

  // A pull request's sub-issues are those of the issue it delivers, one step up.
  const above = d.type === "issue" ? target : chain[1]?.number;
  if (above === undefined) return undefined;

  let working: number[];
  try {
    if (above === 0) throw new Error(`the issue #${target} delivers could not be read`);
    working = workingChildren(d.repo ?? resolveRepoSlug(), above);
  } catch (error) {
    const why = (error as Error).message;
    if (defers(d, why)) return deferDispatch(d, why);
    return refuseClosedTarget(d, { known: false, why }, undefined, false);
  }
  if (working.length === 0) return undefined;

  const log = d.log ?? ((message: string) => console.error(message));
  log(
    `${d.context}: ${working.map((n) => `#${n}`).join(", ")} still working under #${above}, ` +
      `so ${d.agent} was not started on #${target}`,
  );
  if (d.markerCommentId !== undefined && String(d.markerCommentId).trim() !== "") {
    gh("api", "--method", "DELETE", `repos/${d.repo ?? "{owner}/{repo}"}/issues/comments/${d.markerCommentId}`);
  }
  return "refused-working-children";
}

/**
 * Dispatch the runner, unless''')
sub(p,'''import { readStartChain } from "../../adapters/github/start-chain.ts";''','''import { readStartChain } from "../../adapters/github/start-chain.ts";
import { workingChildren } from "../github/sibling-check.ts";''')
sub(p,'''import { startBlocker, type StartBlock }''','''import { startBlocker, type ChainNode, type StartBlock }''')

p='src/adapters/aggregation.ts'
sub(p,'''  if (outcome === "refused-outstanding") return { kind: "parent-busy" };''','''  if (outcome === "refused-outstanding") return { kind: "parent-busy" };
  // A sub-issue started between the count above and the dispatch. Its own close reaches
  // this gate, and the marker is already gone.
  if (outcome === "refused-working-children") return { kind: "waiting", remaining: count() };''')

p='src/entrypoints/machinery/patrol-turns.ts'
s=open(p).read()
s=s.replace('outcome === "refused-outstanding" || outcome === "refused-closed") {','outcome === "refused-outstanding" || outcome === "refused-closed" || outcome === "refused-working-children") {')
open(p,'w').write(s)

p='src/entrypoints/machinery/resume-subtree.ts'
sub(p,'dispatchRunner({\n','dispatchRunner({\n      resumedByPerson: true,\n')

p='src/entrypoints/tools/lib/dispatch-sub-agent.ts'
sub(p,'''  if (outcome === "refused-outstanding") {''','''  if (outcome === "refused-working-children") {
    throw new Error(`#${issue} has sub-issues still working, so ${name} was not started on it.`);
  }
  if (outcome === "refused-outstanding") {''')

p='src/adapters/actions/dispatch-targets.ts'
sub(p,'''    case "refused-closed":''','''    case "refused-working-children":
      return "Sub-issues are still working under that issue, so nobody was started on it. The agent that takes it up when they finish reads its thread.";
    case "refused-closed":''')
s=open(p).read()
a=s.index('export function dispatchAgentOnOwnerReport(')
a=s.rindex('/**',0,a)
b=s.index('export function filedIssueStartNote')
b=s.rindex('/**',0,b)
print(s[a-200:b])
s=s[:a]+s[b:]
s=''.join(l for l in s.splitlines(True) if not l.startswith(' * | `dispatchAgentOnOwnerReport`'))
open(p,'w').write(s)

p='src/entrypoints/machinery/resume-waiting-issue.ts'
s=open(p).read()
print(s[s.index('const outcome = dispatchAgentOnResumedIssue')-1500:])
