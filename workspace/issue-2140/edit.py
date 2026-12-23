import re
def sub(p, old, new, count=1):
    s=open(p).read()
    assert s.count(old)==count, (p,old,s.count(old))
    open(p,'w').write(s.replace(old,new))
P='src/entrypoints/machinery/patrol-turns.ts'
V='src/entrypoints/machinery/validate-pull-request.ts'
R='src/domain/delivery/required-check.ts'

# mirrorNames moves to the domain, so the patrol asks for the same names validation writes.
s=open(V).read()
i=s.index("export function mirrorNames(")
start=s.rindex("/**",0,i)
end=s.index("\n}\n",i)+3
block=s[start:end]
s=s[:start]+s[end:].lstrip("\n")
open(V,'w').write(s)
open(R,'a').write("\n"+block)

sub(P,'''const NO_CI_STARTED = "GitHub gave no reason, and no CI run started for the head commit.";''',
'''const NO_VALIDATION_RESULT = "GitHub gave no reason, and no validation result arrived for the head commit.";''')
sub(P,'args.agent === "validation" ? NO_CI_STARTED : NO_REFUSAL_TEXT','args.agent === "validation" ? NO_VALIDATION_RESULT : NO_REFUSAL_TEXT')
sub(P,'''      "Atomaton: no CI run was ever started for this pull request's head commit, so the patrol started " +
        `validation again''','''      "Atomaton: no validation result had arrived for this pull request, so the patrol started " +
        `validation again''')

sub(P,'type ImmediateReason = "stalled" | "refused" | "startup-failure";','type ImmediateReason = "stalled" | "refused" | "startup-failure" | "ci-running";')
sub(P,'''    case "refused":
      return''','''    case "ci-running":
      return `Atomaton: CI on the head commit of this ${what} was still unfinished after 6 hours, so the patrol stopped waiting for it.`;
    case "refused":
      return''')

sub(P,''' * The same rule as above, and one more: the mention resolves through `notify`, so the
 * person who asked for the work is the person pinged rather than a reader of their own
 * issue finding out later.
 */''',''' * The mention resolves through `notify`, so the person who asked for the work is the person
 * pinged rather than a reader of their own issue finding out later.
 *
 * Unlike a restart's record it IS a turn event: an `ended=done` addressed to a person. A
 * label move alone does not hand the turn back — the thread would go on saying the machinery
 * holds it, the next pass would label it in-progress again, and the guard would go on taking
 * a person's comments down.
 */''')
sub(P,'''  /**
   * The attempt's record could not be posted, so `attempts`''','''  /** The request this notice ends, when the thread has one to name. */
  answers?: number;
  /**
   * The attempt's record could not be posted, so `attempts`''')
sub(P,'''  return withLLMContext(
    "exclude",
    [
      PATROL_TAG.write(PATROL_ESCALATED),
      "",
      tried,
      ...(args.lastRefusal === undefined
        ? args.recordFailed === true''','''  return [
      ...turnHeader({ ended: "done", audience: "person", answers: args.answers }),
      PATROL_TAG.write(PATROL_ESCALATED),
      "",
      tried,
      ...(args.lastRefusal === undefined
        ? args.recordFailed === true || args.reason === "ci-running"''')
sub(P,'''        `or close this ${what} if the work is no longer wanted.`,
    ].join("\\n"),
  );
}''','''        `or close this ${what} if the work is no longer wanted.`,
    ].join("\\n");
}''')

sub(P,'''    escalationBody({
      agent,
      type,
      attempts,''','''    escalationBody({
      agent,
      type,
      attempts,
      answers: standing.readable && standing.comments.some((c) => c.id === ask && eventOf(c, readers) !== undefined) ? ask : undefined,''')

# the unvalidated head
s=open(P).read()
i=s.index("/**\n * A pull request whose head commit never had CI started")
j=s.index("  const entryFailure = startupFailedEntryRun(repo, refs.headRefName);")
new='''/**
 * A pull request whose validation result never arrived, and the validation started again
 * for it.
 *
 * "Arrived" is the test, not "CI was started": a validation can start CI and die before it
 * writes anything, and the CI run it left behind is dispatched at the default branch, so the
 * pull request shows no check at all. Two states are an unanswered one:
 *
 *   - a validation's hold is still the thread's newest turn event, whatever the head carries
 *     — a verdict ends it (the hand-off's marker, the hold's take-down, or an ending);
 *   - no hold stands and a context validation writes (`mirrorNames`) has no conclusion on the
 *     head — a first dispatch refused outright, or `Atomaton PR Entry` failing to start.
 *
 * A concluded head whose mirror disagrees with CI's run as it stands now (a person's Re-run)
 * is validated again too. Every open pull request is in scope, whoever opened it. All of
 * these must hold:
 *
 *   - the clock has run past a validation's start-up window (`VALIDATION_HOLD_STALE_MINUTES`,
 *     the number `check_merge_readiness` judges by): from the standing hold, else from the
 *     later of the pull request's creation and its head commit;
 *   - no run for the node is queued or running, a validation included (`liveRunForNode`);
 *   - nothing is still running on the head commit. CI that runs past `PATROL_STALL_MS` is
 *     a person's to look at.
 *
 * Whose turn it is does not enter, except on a pull request that has been held before and
 * whose turn is no longer the machinery's: that turn was given back.
 *
 * `undefined` is "not this": the pass goes on to the ordinary judgement. A read that did not
 * answer is `skipped` — not an empty one — so a failed listing never starts a second
 * validation beside a live one.
 *
 * The validation is dispatched by `dispatchPrValidation`, the function `create_pr` uses, and
 * named for the head so a validation already live for it is reused rather than cancelled. It
 * reuses a passed CI run. Its attempts are counted and escalated by the same records as an
 * agent's.
 */
function patrolUnvalidatedHead(repo: string, node: OpenNode, standing: ReadableStanding, runs: () => LiveRunListing): Verdict | undefined {
  const number = node.number;
  const heldAt = newestValidationHoldAt(listComments(repo, number));
  if (heldAt !== undefined && standing.holder !== "machine") return undefined;
  const startedAt = heldAt ?? Date.parse(node.created_at ?? "");
  // A validation run that is dead with no verdict (queued with no jobs, never started) is
  // waited for no longer than the clock would: the window is for runs that may still start.
  if (!Number.isFinite(startedAt)) return undefined;
  if (!validationHoldStale(startedAt, Date.now()) && !validationStranded(repo, number, startedAt)) return undefined;

  const live = liveRunForNode(repo, number, undefined, runs());
  if (!live.read) {
    log(`#${number}: the run listing did not answer (${live.why}), so an unvalidated head is not restarted`);
    return "skipped";
  }
  if (live.live) return "skipped";

  const { standing: pullRequest, refs } = gatherMergeSignals(repo, number, (why) => {
    throw new Error(why);
  });
  if (!pullRequest.isOpen) return undefined;
  const newestEvent = newestEventEntry(standing.comments, readers);
  const held = newestEvent !== undefined && readers.isMachineryHold(newestEvent.body);
  const mirrorBehind = pullRequest.checks.some((check) => check.stale);
  const concluded = mirrorNames(pullRequest.requiredChecks).every((name) => {
    const verdict = standingFor(pullRequest.checks, name).standing;
    return verdict === "passing" || verdict === "failing";
  });
  if (!held && concluded && !mirrorBehind) return undefined;

  // A push that just moved the head has not had its window yet. Without a standing hold
  // nothing dates the wait but the pull request's creation, which a later push does not move.
  let since = startedAt;
  if (!held) {
    const pushedAt = headCommitTime(repo, refs.headRefOid);
    if (pushedAt === undefined) {
      log(`#${number}: the head commit's time could not be read, so an unvalidated head is not restarted`);
      return "skipped";
    }
    if (!validationHoldStale(pushedAt, Date.now()) && !validationStranded(repo, number, pushedAt)) return undefined;
    since = pushedAt;
  }

  const records = patrolRecords(standing.comments);
  if (records.escalated) return undefined;
  // A concluded head behind its mirror has nothing to wait for.
  const running =
    !(concluded && mirrorBehind) &&
    (pullRequest.activeRuns.length > 0 || pullRequest.checks.some((check) => check.standing === "pending"));
  const overdue = running && Date.now() - since >= PATROL_STALL_MS;
  if (running && !overdue) {
    log(`#${number}: something is still running on the head commit, so no validation is restarted`);
    return undefined;
  }
'''
s=s[:i]+new+s[j:]
s=s.replace('''  if (records.attempts >= PATROL_ATTEMPT_LIMIT) {
    const told = escalate({
      repo,
      number,
      type: "pr",''','''  if (overdue || records.attempts >= PATROL_ATTEMPT_LIMIT) {
    const told = escalate({
      repo,
      number,
      type: "pr",
      reason: overdue ? "ci-running" : undefined,''')
s=s.replace('''      `#${number}: ${records.attempts} validation restarts and no CI run, so ` +''','''      `#${number}: ${overdue ? "CI unfinished past the stall limit" : `${records.attempts} validation restarts and no result`}, so ` +''')
s=s.replace('''  // The request this chain stands on: the hold, else''','''  // The request this chain stands on: the hold, else''')
s=s.replace(''' * - **A validation's hold, while it is young or anything is behind it.**''',''' * - **A validation's hold, while it is young or anything is behind it.**''')
s=s.replace(''' older than `VALIDATION_HOLD_STALE_MINUTES` on a pull request with no run for the node and
 *   nothing started for its head: that is a validation whose request for CI was refused, and
 *   the patrol starts it again (`patrolUnvalidatedHead`).''',''' older than `VALIDATION_HOLD_STALE_MINUTES` on a pull request with no run for the node and
 *   nothing running on its head: that is a validation whose result never arrived, and the
 *   patrol starts it again (`patrolUnvalidatedHead`).''')
s=s.replace('''sees a person has already been told rather than telling them again every half hour.''','''sees a person has already been told rather than telling them again every half hour. The notice
 * is also the ending that gives the turn back (`escalationBody`).''') if False else s
s=s.replace('''import { PATROL_ATTEMPT_LIMIT, PATROL_STALL_MS,''','''import { mirrorNames } from "../../domain/delivery/required-check.ts";
import { standingFor } from "../../domain/delivery/standing-verdict.ts";
import { eventOf, newestEventEntry } from "../../domain/work/thread.ts";
import { turnHeader } from "../../adapters/github/turn-comment.ts";
import { PATROL_ATTEMPT_LIMIT, PATROL_STALL_MS,''')
open(P,'w').write(s)
