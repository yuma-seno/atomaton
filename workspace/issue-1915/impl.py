def sub(path, old, new):
    s = open(path).read()
    assert s.count(old) == 1, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))

t = "adapters/github/thread.ts"
sub(t, "  TOOK_TAG,\n  withoutTags,\n", "  LEFT_FOR_PATROL_TAG,\n  TOOK_TAG,\n  withoutTags,\n")
s = open(t).read()
a = s.index("/**\n * The readers, from the modules that own each format.")
s = s[:a] + '''/** Whether run `runId` left its ask for the patrol to resume (`atomaton:left-for-patrol`). */
export function leftForPatrolBy(comments: readonly { readonly body: string }[], runId: number): boolean {
  return comments.some((comment) => !isQuotation(comment.body) && LEFT_FOR_PATROL_TAG.readProse(comment.body)?.run === runId);
}

/** The same record, asked by ask: left by the run that holds the ask's newest claim. */
export function askLeftForPatrol(comments: readonly { readonly body: string }[], ask: number): boolean {
  const claim = comments
    .filter((comment) => !isQuotation(comment.body))
    .map((comment) => claimOf(comment.body))
    .findLast((found) => found?.ask === ask);
  return claim !== undefined && leftForPatrolBy(comments, claim.run);
}

''' + s[a:]
if "isQuotation," not in s and "isQuotation }" not in s:
    s = s.replace("  LEFT_FOR_PATROL_TAG,\n", "  isQuotation,\n  LEFT_FOR_PATROL_TAG,\n")
open(t, "w").write(s)

n = "adapters/github/node-lock.ts"
sub(n, "    leftForPatrol: false,\n", "    leftForPatrol: askLeftForPatrol(comments, ask.id),\n")
s = open(n).read()
import re
m = re.search(r'import \{([^}]*)\} from "\./thread\.ts";', s)
assert m
s = s[:m.start(1)] + " askLeftForPatrol," + m.group(1) + s[m.end(1):]
open(n, "w").write(s)

d = "domain/work/stale-lock.ts"
sub(d, '''  if (ask.answered) return "fresh";
  if (ask.claimed''', '''  if (ask.answered) return "fresh";
  // The record is the run's own word that it is over with nothing answered, so its
  // conclusion is not asked: it is `success` on purpose.
  if (ask.leftForPatrol) {
    if (!ask.run.read) return "unknown";
    return ask.run.live ? "fresh" : "stale";
  }
  if (ask.claimed''')
sub(d, ''' * Only `failure`: a run that succeeded without an ending, or was cancelled or stopped, is not
 * one a restart is known to fix.''', ''' * Only `failure`: a run that succeeded without an ending, or was cancelled or stopped, is not
 * one a restart is known to fix (a run that left `leftForPatrol` is judged before this).''')

c = "entrypoints/machinery/lib/post-result/comment-body.ts"
sub(c, '''export function leavesForPatrol(endedBecause: string | undefined, cause: FailureCause | undefined): boolean {
  return endedBecause === "failed" && cause === "transient";
}''', '''export function leavesForPatrol(
  endedBecause: string | undefined,
  cause: FailureCause | undefined,
  patrolOff: boolean | undefined,
): boolean {
  return endedBecause === "failed" && cause === "transient" && patrolOff !== true;
}''')
sub(c, ''' * A run that failed on a temporary provider fault writes neither its ending tag nor the
 * mention: the unanswered ask is what the patrol picks up and resumes (#1820), and an
 * ending would close that path.''', ''' * A run that failed on a temporary provider fault writes neither its ending tag nor the
 * mention: the unanswered ask is what the patrol picks up and resumes (#1820), and an
 * ending would close that path. It records that with `atomaton:left-for-patrol`. With
 * the patrol off nothing would resume it, so it ends like any other failure.''')
sub(c, '''  const failed = args.endedBecause === "failed";

  // This''', '''  const failed = args.endedBecause === "failed";
  const forPatrol = leavesForPatrol(args.endedBecause, args.cause, args.patrolOff);
  const identity = { answers: Number(args.ask ?? 0) || 0, run: Number(args["run-id"] ?? 0) || 0 };

  // This''')
sub(c, '''    ...(leavesForPatrol(args.endedBecause, args.cause)
      ? []
      : [
          ENDED_TAG.write({
            verb: endedTag(ending),
            answers: Number(args.ask ?? 0) || 0,
            run: Number(args["run-id"] ?? 0) || 0,
            ...requestTags(ending, headShaOf(args.standing)),
          }),
        ]),''', '''    forPatrol
      ? LEFT_FOR_PATROL_TAG.write(identity)
      : ENDED_TAG.write({ verb: endedTag(ending), ...identity, ...requestTags(ending, headShaOf(args.standing)) }),''')
sub(c, '''cause: args.cause }), "");''', '''cause: args.cause, patrolResumes: forPatrol }), "");''')
sub(c, '''  if (!leavesForPatrol(args.endedBecause, args.cause) && makesCompletionMention''', '''  if (!forPatrol && makesCompletionMention''')
sub(c, "ENDED_TAG, NEXT_TAG,", "ENDED_TAG, LEFT_FOR_PATROL_TAG, NEXT_TAG,")

f = "entrypoints/machinery/lib/failure-notice.ts"
sub(f, '''  if (args.cause === "transient") {
    lines.push("", "Because''', '''  if (args.patrolResumes === true) {
    lines.push("", "Because''')
s = open(f).read()
a = s.index("export function failureLines(args: {")
b = s.index("  cause?: FailureCause;\n", a) + len("  cause?: FailureCause;\n")
s = s[:b] + "  /** The run is left for the patrol, which the notice then says. */\n  patrolResumes?: boolean;\n" + s[b:]
open(f, "w").write(s)

p = "entrypoints/machinery/post-result-comment.ts"
sub(p, '''  const cause = failed ? failureCauseFrom(values["logs-file"]) : undefined;
''', '''  const cause = failed ? failureCauseFrom(values["logs-file"]) : undefined;
  // Read only for the one cause it changes anything for.
  const patrolOff = cause === "transient" && getPatrolMode() === PATROL_OFF;
''')
sub(p, "    cause,\n    // Read from the session", "    cause,\n    patrolOff,\n    // Read from the session")
sub(p, "!leavesForPatrol(endedBecause, cause) &&", "!leavesForPatrol(endedBecause, cause, patrolOff) &&")
sub(p, '''import { redact } from "../../shared/redaction.ts";
''', '''import { redact } from "../../shared/redaction.ts";
import { getPatrolMode } from "../../adapters/runner/config.ts";
import { PATROL_OFF } from "../../domain/delivery/declared-config.ts";
''')

r = "entrypoints/machinery/report-cancelled-run.ts"
sub(r, '''      console.log(`info: run ${runId} already left its ending on #${values.number}. Nothing to do.`);
      return;
    }
''', '''      console.log(`info: run ${runId} already left its ending on #${values.number}. Nothing to do.`);
      return;
    }
    // A record for the patrol is not an ending, and a notice here would close the ask the
    // patrol is to resume. A cancellation is a stop, and is told as one.
    if (runId > 0 && values.cancelled !== "true" && leftForPatrolBy(standing.comments, runId)) {
      console.log(`info: run ${runId} left its ask on #${values.number} to the patrol. Nothing to do.`);
      return;
    }
''')
sub(r, "import { endingWalkReaders }", "import { endingWalkReaders, leftForPatrolBy }")

w = "entrypoints/machinery/reconcile-run-ending.ts"
sub(w, '''  // A run that ended `failure` after it claimed is what the patrol restarts (the dispatch
  // hold reads its ask as stale), so''', '''  // A run that claimed and then either left its ask to the patrol or ended `failure` is what
  // the patrol restarts (the dispatch hold reads its ask as stale), so''')
sub(w, '''budget spent, a person's decision, a run that did not end `failure` — is told as before.''', '''budget spent, a person's decision, any other run — is told as before.''')
sub(w, '''  if ((values.conclusion ?? "").trim() === "failure") {''', '''  if (leftForPatrolBy(standing.comments, watchRunId) || (values.conclusion ?? "").trim() === "failure") {''')
sub(w, "failed after claiming on #${number}; the patrol", "left #${number} unanswered after claiming it; the patrol")
s = open(w).read()
m = re.search(r'import \{([^}]*)\} from "\.\./\.\./adapters/github/thread\.ts";', s)
assert m
s = s[:m.start(1)] + " leftForPatrolBy," + m.group(1) + s[m.end(1):]
open(w, "w").write(s)
