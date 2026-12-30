exec(open('/tmp/atomaton-workspace/edit.py').read())
A='adapters/actions/dispatch.ts'
sub(A,'''  /** The target, or an issue above it, is closed or stopped. Nobody was dispatched. */
  | "refused-closed"''','''  /** The target, or an issue above it, is closed or stopped. Nobody was dispatched. */
  | "refused-closed"
  /**
   * The target is in a frozen tree. Nobody was dispatched and nothing was written: the
   * request stays open, so a caller must write nothing about it either.
   */
  | "refused-frozen"''')
sub(A,'''  } else if (verdict.kind === "blocked") {
    const node''','''  } else if (verdict.kind === "blocked" && verdict.reason === "frozen") {
    (d.log ?? ((message: string) => console.error(message)))(
      `${d.context}: #${verdict.node} is frozen, so nothing was dispatched onto #${d.number} or written`,
    );
    return "refused-frozen";
  } else if (verdict.kind === "blocked") {
    const node''')

T='adapters/actions/dispatch-targets.ts'
sub(T,'''    return "refused-closed";
  }
  // `dispatches=self`''','''    return verdict.reason === "frozen" ? "refused-frozen" : "refused-closed";
  }
  // `dispatches=self`''')
sub(T,'''    case "refused-closed":''','''    case "refused-frozen":
      return "The issue is under a freeze, so nobody was started.";
    case "refused-closed":''')
sub(T,'''): boolean {
  // Before the dispatch, and inside''','''): boolean {
  // `true` when frozen: there is no refusal for a caller to report or hand to a person.
  if (leftFrozen(repo, prNumber, "validating")) return true;
  // Before the dispatch, and inside''')
sub(T,'''/** Walk the queue of `base`, after an approved head got its verdict. */
export function dispatchMergeQueue(repo: string, base: string): boolean {
  return''','''/**
 * Walk the queue of `base`, after the approved head of pull request `number` got its
 * verdict. `true` without starting it when that pull request is frozen.
 */
export function dispatchMergeQueue(repo: string, base: string, number: number): boolean {
  if (leftFrozen(repo, number, `walking the merge queue of ${base} for`)) return true;
  return''')
imp(T,'import { leftFrozen } from "../github/freeze-gate.ts";')

G='adapters/aggregation.ts'
sub(G,'''  /** Not this issue's business: GitHub has it under nothing. */''','''  /** The parent is in a frozen tree: nothing was started or written. */
  | { kind: "frozen" }
  /** Not this issue's business: GitHub has it under nothing. */''')
sub(G,'''  let attributed: boolean;
  try {''','''  if (leftFrozen(opts.repo, opts.parent, "waking the parent")) return { kind: "frozen" };
  let attributed: boolean;
  try {''')
imp(G,'import { leftFrozen } from "./github/freeze-gate.ts";')

D='entrypoints/tools/lib/dispatch-sub-agent.ts'
sub(D,'''  if (outcome === "refused-closed") {''','''  if (outcome === "refused-frozen") {
    throw new Error(`${name} was not started on #${issue}: it is under a freeze.`);
  }
  if (outcome === "refused-closed") {''')

E='adapters/github/merge-execution.ts'
sub(E,'''  stage: "not-ready" | "refused" | "merged" | "held";''','''  /** `frozen`: a freeze holds it. Nothing was written, and the caller writes nothing either. */
  stage: "not-ready" | "refused" | "merged" | "held" | "frozen";''')
sub(E,'''  // Ahead of the verdict, which would be about a commit the caller did not ask for.''','''  // Ahead of every other answer: the callers write on each of them.
  const freeze = freezeOn(repo, number);
  if (freeze.kind !== "clear") {
    const detail =
      freeze.kind === "frozen"
        ? `#${freeze.node} is frozen, so #${number} is not merged`
        : `whether a freeze holds #${number} could not be read, so it is not merged: ${freeze.why}`;
    log(`refusing #${number} (as ${actor}): ${detail}`);
    return { standing, declared, refs, readiness, stage: freeze.kind === "frozen" ? "frozen" : "refused", detail };
  }
  // Ahead of the verdict, which would be about a commit the caller did not ask for.''')
imp(E,'import { freezeOn } from "./freeze-gate.ts";')

M='entrypoints/tools/mcp/lib/github/merge.ts'
sub(M,'''  if (execution.stage === "held") return''','''  if (execution.stage === "frozen") return JSON.stringify({ merged: false, reason: execution.detail });
  if (execution.stage === "held") return''')

AM='entrypoints/machinery/auto-merge.ts'
sub(AM,'''  console.error(`[auto-merge] #${number} is left to a person: ${detail}`);''','''  if (leftFrozen(repo, number, "handing back")) return;
  console.error(`[auto-merge] #${number} is left to a person: ${detail}`);''')
sub(AM,'''  if (execution.stage === "held") {''','''  if (execution.stage === "frozen") return;
  if (execution.stage === "held") {''')
sub(AM,'''  if (!dispatchMergeQueue(repo, base))''','''  if (!dispatchMergeQueue(repo, base, number))''')
imp(AM,'import { leftFrozen } from "../../adapters/github/freeze-gate.ts";')

Q='entrypoints/machinery/merge-queue.ts'
sub(Q,'''  | { readonly kind: "moved" }''','''  | { readonly kind: "moved" }
  | { readonly kind: "frozen" }''')
sub(Q,'''  if (attempt.kind === "refused") return leaveToPerson''','''  // Left queued and unmarked; the entries behind it are walked.
  if (attempt.kind === "frozen") return true;
  if (attempt.kind === "refused") return leaveToPerson''')
P='entrypoints/machinery/lib/merge-queue-ports.ts'
sub(P,'''      if (execution.stage === "refused") return''','''      if (execution.stage === "frozen") return { kind: "frozen" };
      if (execution.stage === "refused") return''')

V='entrypoints/machinery/validate-pull-request.ts'
sub(V,'''!dispatchMergeQueue(repo, baseRef)''','''!dispatchMergeQueue(repo, baseRef, Number(values.number))''')

PT='entrypoints/machinery/patrol-turns.ts'
sub(PT,'''  try {
    applyTurnLabels("closed", repo, String(node.number));''','''  try {
    if (leftFrozen(repo, node.number, "stripping the turn labels of")) return;
    applyTurnLabels("closed", repo, String(node.number));''')
sub(PT,'''function postBody(repo: string, number: number, body: string): boolean {
''','''function postBody(repo: string, number: number, body: string): boolean {
  if (leftFrozen(repo, number, "posting a patrol record on")) return false;
''')
s=open(PT).read()
i=s.index('function escalate(args: {'); j=s.index('): boolean {\n', i)+len('): boolean {\n')
s=s[:j]+'  if (leftFrozen(args.repo, args.number, "telling a person about")) return false;\n'+s[j:]
open(PT,'w').write(s)
sub(PT,'''  const cancel = gh("run", "cancel", String(runId), "--repo", repo);''','''  if (leftFrozen(repo, number, `cancelling run ${runId} of`)) return "skipped";

  const cancel = gh("run", "cancel", String(runId), "--repo", repo);''')
sub(PT,'''dispatchMergeQueue(repo, base) ? "redispatched"''','''dispatchMergeQueue(repo, base, number) ? "redispatched"''')
sub(PT,'''if (!sameLabels(worn, turnLabelsFor(move.phase))) applyTurnLabels''','''if (!sameLabels(worn, turnLabelsFor(move.phase)) && !leftFrozen(repo, node.number, "relabelling")) applyTurnLabels''')
sub(PT,'''  if (outcome === "superseded" || ''','''  if (outcome === "superseded" || outcome === "refused-frozen" || ''')
imp(PT,'import { leftFrozen } from "../../adapters/github/freeze-gate.ts";')

LW='entrypoints/machinery/lib/lost-wake.ts'
sub(LW,'''  try {
    const awaited = fromAwaited''','''  try {
    if (leftFrozen(repo, number, "waking")) return undefined;
    const awaited = fromAwaited''')
imp(LW,'import { leftFrozen } from "../../../adapters/github/freeze-gate.ts";')

LG='entrypoints/machinery/launch-gate.ts'
sub(LG,'''  const workflow = ciWorkflow();
  const runs = io.runs(workflow);''','''  if (io.frozen()) return undefined;

  const workflow = ciWorkflow();
  const runs = io.runs(workflow);''')
sub(LG,'''  readonly startCi: (head: string) => CiStart;
}''','''  readonly startCi: (head: string) => CiStart;
  /** A frozen parent's launch is neither settled nor tried again: the record stays. */
  readonly frozen: () => boolean;
}''')
sub(LG,'''    startCi: (head) => startCi(repo, ciWorkflow(), head, parentBranch(parent)),
  };''','''    startCi: (head) => startCi(repo, ciWorkflow(), head, parentBranch(parent)),
    frozen: () => leftFrozen(repo, parent, "the launch held for CI on"),
  };''')
sub(LG,'''  log(`#${parent}: ${JSON.stringify(settleWithoutFailing''','''  // The record stays unsettled, and the patrol takes it after the freeze.
  if (leftFrozen(repo, parent, "settling the launch held on")) return;
  log(`#${parent}: ${JSON.stringify(settleWithoutFailing''')
imp(LG,'import { leftFrozen } from "../../adapters/github/freeze-gate.ts";')

R='entrypoints/machinery/reconcile-run-ending.ts'
sub(R,'''  // The thread decides, so the thread must be readable''','''  // Ahead of everything the watch writes: notices, handovers and labels.
  if (leftFrozen(repo, number, "reconciling the ending of a run on")) return;

  // The thread decides, so the thread must be readable''')
imp(R,'import { leftFrozen } from "../../adapters/github/freeze-gate.ts";')

C='entrypoints/machinery/claim-turn.ts'
sub(C,'''  if (!Number.isInteger(number) || number <= 0) throw new Error("--number must be a positive number");
''','''  if (!Number.isInteger(number) || number <= 0) throw new Error("--number must be a positive number");
  // Ahead of the claim itself, which is a write. The ask stays open, and naming none
  // keeps the run from moving a label.
  if (leftFrozen(repo, number, "claiming a turn on")) {
    record(false, 0);
    return;
  }
''')
imp(C,'import { leftFrozen } from "../../adapters/github/freeze-gate.ts";')
