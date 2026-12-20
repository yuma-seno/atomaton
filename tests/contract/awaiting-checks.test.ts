/**
 * awaiting-checks.test.ts — the turn that ends waiting for the checks its merge
 * needed, held over the real wire format, the real readers and the generated
 * workflows (#937, #942).
 *
 * The ending is a decision with two halves, and both were once taken in the wrong
 * place: a reviewer told by `check_merge_readiness` that a required check had not
 * landed reported that and stopped, and its turn handed the node back to a person.
 * The check landed minutes later, the green verdict could not re-deliver the reviewer
 * (#282 — the same agent's verdict already on the thread), and `waiting-for-person`
 * said the work had stopped.
 *
 * So the criteria are held here as the things that have to keep agreeing:
 *
 *   1. the ending is `awaiting-checks`, from BOTH conditions and only from both, and
 *      the guard stays held, so the label write never says `waiting-for-person`
 *   2. exactly one Validate PR is armed for it, carrying the ask #285 verifies
 *   3. the comment it writes reads as `waiting`, so the turn is the machinery's: the
 *      green verdict serves whatever call the thread still carries — the reviewer again,
 *      while one stands — and neither the run watch nor #822's take-down fires meanwhile
 *   4. a turn that delivered a judgement is not this ending at all
 *
 * What is NOT here: that a reviewer is told to do this. That is prose in
 * `src/content/agent-definitions/reviewer.md`, and the machinery does not read it —
 * it reads the readiness answer the tool recorded.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { AGENT_TAG, CHANGED_TAG, ENDED_TAG } from "../../src/adapters/github/tags.ts";
import { endingWalkReaders, readers } from "../../src/adapters/github/thread.ts";
import { decideValidationOutcome, handsToPerson } from "../../src/domain/work/pr-validation.ts";
import { endingLeftBy } from "../../src/domain/work/run-report.ts";
import { addressed } from "../../src/domain/work/testing/addressee.ts";
import { addresseeName } from "../../src/domain/work/addressee.ts";
import {
  askStanding,
  askSuperseded,
  latestRequest,
  shapedThread,
  threadHold,
  type IdentifiedComment,
} from "../../src/domain/work/thread.ts";
import { shouldReleaseGuard } from "../../src/domain/work/turn.ts";
import { endingFromStanding } from "../../src/domain/work/turn-standing.ts";
import type { ThreadStanding } from "../../src/domain/work/thread-standing.ts";
import {
  CHECKS_FAILING,
  CHECKS_LANDED,
  CHECKS_NOT_LANDED,
  CHECKS_UNREAD,
  NO_RUN,
  openChildren,
  standingOf,
} from "../../src/entrypoints/machinery/lib/post-result/testing/standing.ts";
import { endedTag } from "../../src/entrypoints/machinery/lib/post-result/ending.ts";
import {
  buildCommentBody,
  makesCompletionMention,
} from "../../src/entrypoints/machinery/lib/post-result/comment-body.ts";
import { isResultComment } from "../../src/adapters/github/tags.ts";
import {
  hermeticEnv,
  parseGithubOutput,
  removeTemp,
  runWithFakeGh,
  scriptPath,
} from "../../src/entrypoints/machinery/testing/harness.ts";

type Step = { id?: string; name?: string; run?: string; if?: string; env?: Record<string, string> };
type WorkflowDocument = { jobs?: Record<string, { steps?: Step[] }> };

const runners = Object.values(
  (Bun.YAML.parse(readFileSync("dist/.github/workflows/atomaton-runner.yml", "utf8")) as WorkflowDocument).jobs ?? {},
).flatMap((job) => job.steps ?? []);
const validator = Object.values(
  (Bun.YAML.parse(readFileSync("dist/.github/workflows/atomaton-validate-pr.yml", "utf8")) as WorkflowDocument).jobs ?? {},
).flatMap((job) => job.steps ?? []);

const REVIEWER = addressed("reviewer");
const ENGINEER = addressed("engineer");
/**
 * The request the reviewer is called back for (#1230): the run's own `awaiting-checks`
 * result comment, which is the ask this validation was armed with and the one the
 * reviewer's next run claims. The contract is about who runs, so the carrier is fixed.
 */
const REVIEW_REQUEST = { agent: REVIEWER, claim: { kind: "comment" as const, id: 1 } };

/**
 * The ending this contract is about, built the way the runner builds it: from the
 * canonical standing, by the one fold both writers of the ending use (#1122).
 *
 * What makes it this ending is the pull request's own record — a required check on the
 * head that has not concluded — and not a blocker list a run wrote down about itself.
 */
const word = { succeeded: true, endedBecause: "completed", loopLimitReached: false, reported: true, directive: undefined, isPullRequest: true };
const endingOn = (standing: ThreadStanding) => endingFromStanding(standing, word).ending;

/** The standing this whole contract is read against: the head owes its required check. */
const SUITE_STANDING = standingOf({ mergeSignals: CHECKS_NOT_LANDED });
const waiting = endingOn(SUITE_STANDING);

/**
 * The comment that ending writes, as the runner writes it: the reviewer's own result
 * comment, answering the ask its run claimed.
 */
const REARMED_ASK = 412;
const REVIEWER_RUN = 5311;
const resultComment = (
  overrides: { standing?: ThreadStanding; directive?: ReturnType<typeof addressed> } = {},
) =>
  buildCommentBody({
    isPullRequest: true,
    agent: "reviewer",
    notify: "octocat",
    ask: 77,
    "run-id": REVIEWER_RUN,
    // The comment writes its ending off the SAME read the decision was taken on, in the
    // same process: there is no second reading to disagree with this one (#1122).
    standing: overrides.standing ?? SUITE_STANDING,
    directive: overrides.directive,
    runUrl: "https://example.test/run/1",
    output: "The required check `test` has not finished, so this merge cannot be decided.",
  });

/**
 * The thread as it stands when the verdict comes back: the ask the reviewer claimed,
 * the claim itself, and the result comment.
 *
 * `shapedThread` is the fold every reader shares, so building the thread once here is
 * what keeps these answers about the same thread rather than three threads that
 * happen to carry the same bodies.
 */
function threadBody(): IdentifiedComment[] {
  return [
    { id: 412, isHuman: false, body: "<!-- atomaton:dispatch=reviewer -->\n\nReview this." },
    { id: 500, isHuman: false, body: `<!-- atomaton:took=412 run=${REVIEWER_RUN} -->` },
    { id: 600, isHuman: false, body: resultComment() },
  ];
}

describe("the ending itself (#937)", () => {
  test("a readiness answer of not-yet, and no judgement delivered, is the ending", () => {
    expect(waiting.ended).toBe("awaiting-checks");
    expect(waiting.next).toBeUndefined();
    // Not the person's: the machinery armed the wait, and the label write is gated on
    // this one boolean.
    expect(shouldReleaseGuard(waiting)).toBe(false);
  });

  /** Criterion 4, in one place: an ending with a judgement in it is never this one. */
  test("a verdict delivered — a merge, a directive — is not this ending", () => {
    const verdicts: { what: string; standing: ThreadStanding; directive?: ReturnType<typeof addressed> }[] = [
      // The node closed: the merge WAS the judgement, whatever its head still owes.
      { what: "merged", standing: standingOf({ nodeClosed: true, mergeSignals: CHECKS_NOT_LANDED }) },
      // A directive written once the checks have landed is delivered at once; written before
      // they land it is held (the next test), so this is the landed case.
      { what: "a directive", standing: standingOf({ mergeSignals: CHECKS_LANDED }), directive: REVIEWER },
      // A check that concluded red is a decision to return, not a wait.
      { what: "checks-failing", standing: standingOf({ mergeSignals: CHECKS_FAILING }) },
      // Every check landed.
      { what: "checks-landed", standing: standingOf({ mergeSignals: CHECKS_LANDED }) },
      { what: "no pull request at all", standing: standingOf({}) },
    ];
    for (const { what, standing, directive } of verdicts) {
      const ending = endingOn2(standing, directive);
      const label = what;
      expect(["finished", "handed-off"], label).toContain(ending.ended);
      // Held for the hand-off, released for every ending that delivered a merge or a
      // blocker that is a decision: those hand the node back, so nothing may keep its
      // label on the "somebody is working here" claim.
      expect(shouldReleaseGuard(ending), label).toBe(ending.ended !== "handed-off");
    }
  });

  test("a directive written after a push is held for that commit's checks, keeping its name", () => {
    const ending = endingFromStanding(SUITE_STANDING, { ...word, directive: REVIEWER, pushedSha: "abc1234" }).ending;
    expect(ending.ended).toBe("handed-off");
    expect(ending.checksSha).toBe("abc1234");
    expect(ending.next).toEqual({ agent: REVIEWER });
    // No push: nothing to wait for, whatever the head's checks read.
    const unconditioned = endingOn2(SUITE_STANDING, REVIEWER);
    expect(unconditioned.ended).toBe("handed-off");
    expect(unconditioned.checksSha).toBeUndefined();
  });
});

/** The same fold, with the run's own word overridden — the directive is the run's. */
const endingOn2 = (standing: ThreadStanding, directive?: ReturnType<typeof addressed>) =>
  endingFromStanding(standing, { ...word, directive }).ending;

describe("the wire word the comment carries (#937)", () => {
  test("the ending is written as `waiting`, and never as a hand-off", () => {
    expect(endedTag(waiting)).toBe("waiting");
    const tag = ENDED_TAG.readProse(resultComment());
    expect(tag).toEqual({ verb: "waiting", answers: 77, run: REVIEWER_RUN, to: "subtree" });
  });

  /**
   * The two readers that would otherwise take the hold for something else, read off
   * the same comment through the real readers:
   *
   *   - `isResultComment`: the tallies walk result comments, and a `waiting` body used
   *     to be excluded because only a park wrote one. Excluded, a turn that ends
   *     `awaiting-checks` is one no hand-off count and no no-progress count ever sees,
   *     and a wait that never ends would never reach the chain's limits.
   *   - `threadHold`: `parked` is the hold a green verdict may dispatch in. Read as
   *     `with-person` — which is what `finished` writes — the verdict that lands has
   *     nobody to start, which is the whole defect this ending replaces.
   */
  test("the comment is a result comment, and the thread it leaves is held by the machinery", () => {
    const entries = threadBody();
    const body = resultComment();
    expect(isResultComment(body)).toBe(true);

    const shaped = shapedThread(entries, readers);
    expect(shaped.events[shaped.events.length - 1]).toBe("waiting");
    expect(threadHold(shaped.events, shaped.openClaim)).toEqual({ kind: "parked" });
  });
});

describe("the recovery, from the thread the ending left (#937)", () => {
  const entries = threadBody();
  const shaped = shapedThread(entries, readers);
  const hold = threadHold(shaped.events, shaped.openClaim);

  /**
   * Criterion 3, green: a call the thread still carries is served — the same reviewer,
   * called back — and #282 does not refuse it. Since #1402 that call is a comment or an
   * unspent body line, never the body once a dispatch has served it; the companion test
   * below asserts the other half of the same rule.
   */
  test("a green verdict dispatches the reviewer again, and the standing-verdict refusal stays shut", () => {
    const outcome = decideValidationOutcome({
      conclusion: "success",
      reviewerRequest: REVIEW_REQUEST,
      engineerAgent: ENGINEER,
      hold,
    });
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");

    // The dispatch quotes this run's result comment as its ask, and #282's comparison
    // finds no verdict on the thread answering it: the reviewer delivered none.
    expect(askSuperseded(entries, readers, 600, "reviewer", true)).toBeUndefined();
  });

  /**
   * Criterion 3 over a thread the WIRE wrote, with the request read OFF it (#1402).
   *
   * The assertion above hands the verdict a request built by hand, and that is the gap
   * this test closes: the routing's real input is `latestRequest`, and on a pull request
   * past its first review nothing on the thread is still asking. Here the thread is the
   * whole fix cycle — the body's `/<agent>` line the first review was dispatched off, the
   * marker recording that (`atomaton:dispatches=0`), the reviewer's hand-off, the
   * engineer's marker serving it, and the engineer's `waiting` park, which is the ending
   * that armed this validation. Every comment has been served and the body was served by
   * the first dispatch, so nobody is named: the engineer's closing comment asked for no
   * one, and a verdict may not invent a successor for it.
   *
   * This is the answer that replaced its opposite (#1381 held the body's line standing so
   * that the reviewer was called back here). A call is made once: the cycle continues when
   * the run that pushed hands the turn on in its own closing comment, which is the
   * `/<agent>` line every agent definition is told to write. What a green verdict that
   * dispatches nobody does is unchanged, and is what keeps this from being a dead end —
   * `handsToPerson` is true, so the park is written off (#1347) and the label moves to
   * `waiting-for-person`.
   */
  test("green over a served fix cycle names nobody, and the turn is a person's", () => {
    const cycle: IdentifiedComment[] = [
      {
        id: 700,
        isHuman: false,
        body: "<!-- atomaton:dispatch=reviewer -->\n<!-- atomaton:dispatches=0 -->\n<!-- atomaton:took=700 run=11 -->\nAtomaton: `reviewer` starting on this pull request.",
      },
      {
        id: 710,
        isHuman: false,
        body: `<!-- atomaton:agent=reviewer -->\n<!-- atomaton:ended=handoff answers=700 run=11 -->\n\nOne thing to fix.\n\n/engineer`,
      },
      {
        id: 720,
        isHuman: false,
        body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatches=710 -->\n<!-- atomaton:took=720 run=21 -->\nAtomaton: `engineer` starting on this pull request.",
      },
      {
        id: 730,
        isHuman: false,
        body: `<!-- atomaton:agent=engineer -->\n<!-- atomaton:changed=yes -->\n<!-- atomaton:ended=waiting answers=720 run=21 -->\n\nFixed the test that was failing.`,
      },
    ];
    const cycleShaped = shapedThread(cycle, readers);
    const cycleHold = threadHold(cycleShaped.events, cycleShaped.openClaim);
    expect(cycleHold).toEqual({ kind: "parked" });

    // The request the validation routes by: nothing. The body was served by the first
    // dispatch and every comment by the run it named.
    expect(latestRequest("/reviewer\n\nPart of #157", cycle, readers)).toBeUndefined();

    const outcome = decideValidationOutcome({
      conclusion: "success",
      engineerAgent: ENGINEER,
      hold: cycleHold,
    });
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next).toBeUndefined();
    // The label half, and the park's write-off: a green verdict that dispatches nobody is
    // the hand-over that hands the pull request to a person rather than leaving the thread
    // saying the machinery still holds it (#1343, #1347).
    expect(handsToPerson(outcome, cycleHold)).toBe(true);

    // And nothing in this thread's own record would refuse a run a CALL asked for: the
    // reviewer delivered no verdict on it, so #282's comparison has nothing to fire on.
    // The gap is the call, not the machinery.
    expect(askSuperseded(cycle, readers, 730, "reviewer", true)).toBeUndefined();
  });

  /**
   * The contrast that keeps the assertion above from being vacuous: the same quoted
   * ask, answered by the same agent's own `returned` verdict, is the refusal #282
   * exists for — so the thread above is genuinely a shape the machinery could serve,
   * rather than a comparison that never fires.
   */
  test("a verdict of the same agent on that ask is refused", () => {
    const withVerdict: IdentifiedComment[] = [
      // A plain ask, not a dispatch marker: an unclaimed marker refuses as `run-coming`
      // before the standing verdict is ever compared.
      { id: 412, isHuman: false, body: "Please review this." },
      {
        id: 600,
        isHuman: false,
        body: [
          AGENT_TAG.write("reviewer"),
          CHANGED_TAG.write("no"),
          ENDED_TAG.write({ verb: "done", answers: 412, run: REVIEWER_RUN }),
          "Looks fine to me.",
        ].join("\n"),
      },
    ];
    expect(askSuperseded(withVerdict, readers, 412, "reviewer", true)).toBe("own-verdict");
  });

  /** Red and no-conclusion are the paths they already were. */
  test("red still hands the fix to the agent the thread names, and a missing conclusion still stops", () => {
    const red = decideValidationOutcome({
      conclusion: "failure",
      reviewerRequest: REVIEW_REQUEST,
      engineerAgent: ENGINEER,
      hold,
    });
    expect(red.verdict).toBe("failed");
    expect(red.next && addresseeName(red.next.agent)).toBe("reviewer");

    const silent = decideValidationOutcome({
      conclusion: "",
      reviewerRequest: REVIEW_REQUEST,
      engineerAgent: ENGINEER,
      hold,
    });
    expect(silent.verdict).toBe("no-conclusion");
    expect(silent.next).toBeUndefined();
  });

  /** Criterion 5, the run watch: this run reported, so nothing is settled beside it. */
  test("the run watch sees the ending the run left, and settles nothing", () => {
    expect(endingLeftBy(entries.map((e) => ({ body: e.body })), REVIEWER_RUN, endingWalkReaders)).toBe(true);
  });

  /**
   * Criterion 5, #822: the ask the re-armed validation quotes is this run's own
   * comment, which is nobody's command. It is the live request — nothing has taken it
   * up — so the take-down has nothing of a person's to remove.
   */
  test("the ask is a live machinery comment, not a person's command", () => {
    expect(askStanding(entries, readers, 600)).toBe("newest");
  });
});

describe("the wiring in the generated workflows (#937)", () => {
  /** Criterion 2: one dispatch per ending, and it is the Validate PR workflow. */
  test("exactly one step arms the wait, gated on the ending's own output", () => {
    const arming = runners.filter((step) => (step.run ?? "").includes("dispatch-pr-validation.ts"));
    expect(arming.length).toBe(1);
    const [step] = arming;
    expect(step?.if).toContain("arm_checks");
    expect(step?.if).toContain("'true'");
    // The ask the re-armed validation carries, and the branch this run resolved: the
    // same identity a hand-off passes (#285).
    expect(step?.run).toContain("--ask");
    expect(step?.env?.ASK).toContain("comment_id");
    expect(step?.run).toContain("--branch");
    // #822's take-down only removes a PERSON's command; the ask here is the
    // machinery's own result comment, so the flag is not passed and the default
    // (`false`) holds.
    expect(step?.run).not.toContain("asked-by-person");
    // The ask is the guard, inside the step (#933 review): a result comment that was
    // never posted leaves `comment_id` empty, and an ask-less validation is refused
    // silently on green with `next_agent` set — the expiry's other clause never fires
    // and the node sits held. A guard in `if` would skip the step and no outcome of
    // any kind would follow; failing INSIDE is what the `not-armed` expiry reads.
    expect(step?.run).toContain('if [ -z "$ASK" ]');
    expect(step?.run).toContain("exit 1");
    // And the guard is not an `if` on the step itself.
    expect(step?.if).not.toContain("comment_id");
  });

  /**
   * The arm is not stood down by a dispatch that already happened (#937 review).
   *
   * `check_merge_readiness` starts a validation itself for a required check that has
   * never run, and that dispatch names no ask — so the verdict's own dispatch takes its
   * request from the pull request's thread instead (#1230), and the hold that tool posted
   * is taken down either way: by the verdict when it dispatches nobody, and by the
   * dispatch when the agent it named was not started. There is therefore no "already
   * watched" suppression anywhere: the arm step's only gate is the ending's own output,
   * and it always carries an ask.
   */
  test("the arm is not suppressed by the tool's own mid-turn dispatch, and always carries an ask", () => {
    const decide = runners.find((step) => step.name === "Decide how this turn ended");
    expect(decide?.run).not.toContain("--checks-watched");
    const arming = runners.find((step) => (step.run ?? "").includes("dispatch-pr-validation.ts"));
    expect(arming?.if, "the ending's own output is the whole gate").not.toContain("checks_watched");
    // The two runs would be in one concurrency group, so arming over the earlier one
    // cancels it rather than racing it.
    const validate = Bun.YAML.parse(readFileSync("dist/.github/workflows/atomaton-validate-pr.yml", "utf8")) as {
      jobs?: Record<string, { concurrency?: { group?: string; "cancel-in-progress"?: boolean } }>;
    };
    const groups = Object.values(validate.jobs ?? {}).map((job) => job.concurrency);
    expect(groups.some((c) => c?.group?.includes("inputs.number") && c["cancel-in-progress"] === true)).toBe(true);
  });

  /**
   * Criterion 2's other half: the two facts come from the ops log, not from prose. */
  test("both writers of the ending read the head's checks for themselves", () => {
    const decide = runners.find((step) => step.name === "Decide how this turn ended");
    expect(decide).toBeDefined();
    // The node, its kind and this run's id: everything else the script reads through
    // `lib/thread-standing.ts`, in its own process, from the pull request's own record
    // of its head (#1122).
    expect(decide?.run).toContain("decide-turn-ending.ts");
    for (const passed of ["--number", "--type", "--run-id"]) {
      expect(decide?.run, passed).toContain(passed);
    }
    expect(decide?.env?.GH_TOKEN, "the read is GitHub's").toBeDefined();
    expect(decide?.env?.NUMBER).toBe("${{ inputs.number }}");

    // And no step-output path for a fact about the node survives, which is the
    // acceptance criterion this whole change is judged on.
    for (const gone of ["--readiness-blockers", "--readiness-unread", "--merged", "--open-under", "--chain-continues", "--directive "]) {
      expect(decide?.run ?? "", gone).not.toContain(gone);
    }

    const postResult = runners.find((step) => (step.run ?? "").includes("post-result-comment.ts"));
    expect(postResult?.run, "the comment writes the ending, so it reads the same node").toContain(
      "post-result-comment.ts",
    );
    expect(postResult?.run).toContain("--number");
    for (const gone of ["--readiness-blockers", "--readiness-unread", "--merged", "--open-under", "--chain-continues", "--directive "]) {
      expect(postResult?.run ?? "", gone).not.toContain(gone);
    }
  });

  /**
   * The order the whole ending depends on: `decide-turn-ending.ts` reads this run's own
   * result comment, so it has to come AFTER the step that posts it — and the label step
   * after that.
   */
  test("the ending is decided after the comment that writes it", () => {
    // By NAME, not by the script in the command: the step that writes the run's own
    // ending mentions `decide-turn-ending.ts` in its prose, and a script-name search
    // finds that step first.
    const commentAt = runners.findIndex((step) => step.name === "Post result comment");
    const decideAt = runners.findIndex((step) => step.name === "Decide how this turn ended");
    expect(commentAt).toBeGreaterThan(-1);
    expect(decideAt, "the decision reads the comment this run posted").toBeGreaterThan(commentAt);
  });

  /**
   * Criterion 1: the label write that says `waiting-for-person` is gated on the release
   * flag, and the flag is false for this ending — so nothing has to be excluded beside
   * it.
   */
  test("`waiting-for-person` is written only when the thread says the turn is a person's", () => {
    // #937's criterion in the shape #1122 group 3 gave it: the release step no longer fires
    // on `should_release`, because that is the run's bookkeeping and the labels belong to
    // the node. It runs always and the projection answers — a parked turn keeps the guard,
    // and only a turn the thread reads as a person's gets the person's label.
    const label = runners.find((step) => step.name === "Move the turn labels: the labels the thread now says");
    expect(label).toBeDefined();
    expect(label?.if).toBe("always()");
    expect(label?.run).toContain('--act "reconciling"');
    expect(label?.if ?? "").not.toContain("should_release");
  });

  /**
   * Criterion 3's other outcome, and the state #937's decision says must not survive:
   * a wait that could not be armed, or could not conclude, hands the node back.
   *
   * Both writers go to one script, and each gate is exactly the case it is for.
   */
  test("the arm is for a pull request's run only (#1701)", () => {
    const arm = runners.find((step) => step.id === "arm-checks-wait");
    expect(arm?.if, "an issue number has no validation to arm").toContain("inputs.type == 'pr'");
  });

  test("the runner hands the node back when the arm itself failed", () => {
    const runnerExpiry = runners.find((step) => step.run?.includes("expire-checks-wait.ts") && step.run.includes("not-armed"));
    expect(runnerExpiry).toBeDefined();
    expect(runnerExpiry?.if).toContain("steps.arm-checks-wait.outcome == 'failure'");
    expect(runnerExpiry?.if, "a skipped arm is not a failed one").toContain("always()");
    // The ask is the fact the expiry re-reads the thread against (#961): the result
    // comment carrying the `waiting` ending is what makes the wait identifiable, and
    // a wait that is no longer the thread's newest word stands down instead of
    // telling a person the turn is theirs.
    expect(runnerExpiry?.run).toContain("--ask");
    expect(runnerExpiry?.env?.ASK).toBe("${{ steps.post-result.outputs.comment_id }}");
  });

  /**
   * The validation's half, and the clause that keeps it honest (#937 review).
   *
   * `conclusion` is empty for all three verdicts that reached no CI answer —
   * `no-conclusion`, `deliverable-invalid` and `dispatch-refused` — but only
   * `no-conclusion` leaves nobody to run: the other two carry a next agent and the
   * dispatch step above starts it. So the gate is the fact the notice claims — nobody
   * was dispatched — as well as the empty conclusion, or a person is told "nothing is
   * running now" while a reviewer starts and `with-person` lands under a run that is
   * about to write `running`.
   */
  test("the validation hands the node back only when nobody was dispatched", () => {
    const validationExpiry = validator.find((step) => step.run?.includes("expire-checks-wait.ts") && step.run.includes("no-conclusion"));
    expect(validationExpiry).toBeDefined();
    expect(validationExpiry?.if).toContain("steps.validate.outputs.next_agent == ''");
    expect(validationExpiry?.if).toContain("steps.validate.outputs.conclusion == ''");
    // Not for a person's command: #822's take-down already names them.
    expect(validationExpiry?.if).toContain("asked_by_person");
    // The wait's own identity, carried into the expiry so the re-read (#961) can tell
    // this wait from a newer one: an ask-less validation stands down rather than
    // guessing whose turn it is.
    expect(validationExpiry?.run).toContain("--ask");
    expect(validationExpiry?.env?.ASK).toBe("${{ inputs.ask }}");
    // The run the validation was waiting on, so the expiry can read it at the moment it
    // writes: the notification is the one a person reads seconds later, and what it may
    // say about CI depends on that run's state then, not on the verdict's own read (#1158).
    expect(validationExpiry?.run).toContain("--ci-run");
    expect(validationExpiry?.env?.CI_RUN).toBe("${{ steps.validate.outputs.ci_run }}");
    // And the reference above resolves only against the step that writes it: the id has to
    // be `validate`, or GitHub answers the whole reference with the empty string and the
    // expiry goes back to describing no run at all.
    const validateStep = validator.find((step) => (step.run ?? "").includes("validate-pull-request.ts"));
    expect(validateStep?.id).toBe("validate");

    // The `next_agent` clause is not decoration — the other two verdicts that reached no
    // CI answer carry a next agent, and the dispatch step above them starts it.
    const hold = { kind: "parked" } as const;
    for (const verdict of ["deliverable-invalid", "dispatch-refused", "machinery-mismatch"] as const) {
      const outcome = decideValidationOutcome({
        conclusion: "",
        reviewerRequest: REVIEW_REQUEST,
        engineerAgent: ENGINEER,
        hold,
        deliverableProblems: verdict === "deliverable-invalid" ? ["a problem"] : [],
        machineryProblems: verdict === "machinery-mismatch" ? ["a difference"] : [],
        dispatchRefused: verdict === "dispatch-refused" ? "no workflow to start" : "",
      });
      expect(outcome.verdict, verdict).toBe(verdict);
      expect(outcome.next, verdict).toBeDefined();
    }
    const noConclusion = decideValidationOutcome({ conclusion: "", reviewerRequest: REVIEW_REQUEST, engineerAgent: ENGINEER, hold });
    expect(noConclusion.verdict).toBe("no-conclusion");
    expect(noConclusion.next).toBeUndefined();
  });

  /**
   * The hand-over's other half, and the one #1043 found: the label write says a person
   * has the turn, so it has to pass the same judgment every person-ward handover does.
   * It can only do that when the workflow hands it the turn's identity — the ask this
   * validation was started for, and the run making the move. Without them the script's
   * gate (`askId > 0`) is false and the judgment never runs, so `waiting-for-person`
   * landed over a `/reviewer` a person wrote while the verdict was being decided.
   */
  test("the label move carries the turn's identity so the handover judgment runs", () => {
    const label = validator.find((step) => (step.run ?? "").includes("manage-turn-labels.ts"));
    expect(label).toBeDefined();
    expect(label?.run).toContain("--ask");
    expect(label?.env?.ASK).toBe("${{ inputs.ask }}");
    expect(label?.run).toContain("--run-id");
    expect(label?.env?.RUN_ID).toBe("${{ github.run_id }}");
  });

  /**
   * The label move that follows a verdict anchors on the ending that verdict wrote, when
   * it wrote one (#1347).
   *
   * A green verdict with nobody to dispatch writes the park off, and that record is a turn
   * event NEWER than `inputs.ask` — which is the parked result comment itself. The
   * hand-back judgment reads a newer turn event as the thread having moved and stands down,
   * which is right for a move anchored on the ask and wrong for this one: it would leave
   * `atomaton/in-progress` on a pull request whose turn is a person's. So the verdict
   * publishes the record's id and the move anchors on it. Empty when the verdict wrote
   * nothing, and the anchor falls back to the ask exactly as before.
   */
  test("the label move anchors on the record a green verdict wrote over the park", () => {
    const label = validator.find((step) => (step.run ?? "").includes("manage-turn-labels.ts"));
    expect(label?.run).toContain("--ending-comment-id");
    expect(label?.env?.PARK_RECORD).toBe("${{ steps.validate.outputs.park_record }}");
    // A reference to an output resolves only against the step that declares it: without
    // the id `validate`, GitHub answers the whole reference with the empty string.
    const validateStep = validator.find((step) => (step.run ?? "").includes("validate-pull-request.ts"));
    expect(validateStep?.id).toBe("validate");
  });

  /**
   * The #938 residue this leaf cleared: the validation workflow's dispatch step wrote
   * its ops entries — including the `dispatch-attempt` record a refused dispatch
   * leaves — to the default path in `/tmp`, on a machine that keeps none of it.
   */
  test("the validation workflow's dispatch writes to a run directory, and creates it", () => {
    const dispatch = validator.find((step) => (step.run ?? "").includes("dispatch-agent.ts"));
    expect(dispatch).toBeDefined();
    expect(dispatch?.env?.ATOMATON_OPS_LOG).toContain("atomaton_ops.log");
    expect(dispatch?.env?.ATOMATON_OPS_LOG).not.toBe("/tmp/atomaton_ops.log");
    expect(dispatch?.run?.startsWith("mkdir -p")).toBe(true);
  });
});

/**
 * The head nobody could read (#947, #1122).
 *
 * A pull request whose own record cannot be read is not a pull request with no checks:
 * an empty answer would say the merge is ready, which is the opposite of "nobody could
 * tell", and the turn would fall out `finished` with the ball in nobody's hands. So the
 * ending waits, one Validate PR is armed to read it again, and the comment it writes says
 * `waiting` — off the same read the decision was taken on.
 *
 * What travels here is the whole way that fact reaches the runner: the read, through the
 * real `decide-turn-ending.ts`, and out as the arm the release step consumes.
 */
describe("a head nobody could read (#947)", () => {
  /** A machinery root carrying the roster a directive would have to resolve against. */
  function machineryRoot(): string {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-readiness-root-"));
    const defs = join(dir, ".github", "atomaton", "agent-definitions");
    mkdirSync(defs, { recursive: true });
    writeFileSync(join(defs, "engineer.md"), "---\nname: engineer\n---\n");
    return dir;
  }

  /** `decide-turn-ending.ts`, run the way the workflow runs it, off `$GITHUB_OUTPUT`. */
  function decide(withPullRequest: boolean): Record<string, string> {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-readiness-step-"));
    const root = machineryRoot();
    const output = join(dir, "github-output.txt");
    writeFileSync(output, "");
    try {
      const r = runWithFakeGh(
        scriptPath("decide-turn-ending.ts"),
        [
          "--outcome", "success", "--type", "pr", "--number", "802", "--run-id", "9", "--reported", "true",
        ],
        {
          env: { ...hermeticEnv(), ATOMATON_MACHINERY_ROOT: root, GITHUB_REPOSITORY: "o/r", GITHUB_OUTPUT: output },
          rules: [
            // The head's own record, refused exactly as `check_merge_readiness` records
            // the refusal: `gh` exits non-zero and answers nothing.
            { match: ["pr", "view", "802"], code: 1, stdout: "" },
          ],
        },
      );
      expect(r.status, r.stderr).toBe(0);
      return parseGithubOutput(readFileSync(output, "utf8"));
    } finally {
      removeTemp(dir);
      removeTemp(root);
    }
  }

  test("a refused read is its own fact, and decides the held ending and its one arm", () => {
    const ending = decide(true);
    expect(ending.ended).toBe("awaiting-checks");
    expect(ending.arm_checks, "one Validate PR reads the answer again").toBe("true");
  });

  /**
   * The comment that turn writes is what the verdict lands on: `waiting` keeps the
   * thread's hold the machinery's, and the mention stays silent because a validation —
   * not a person — is what runs next.
   */
  test("the comment it writes says `waiting`, and mentions nobody", () => {
    const standing = standingOf({ mergeSignals: CHECKS_UNREAD });
    const body = buildCommentBody({
    isPullRequest: true,
      agent: "reviewer",
      notify: "octocat",
      ask: 77,
      "run-id": REVIEWER_RUN,
      standing,
      runUrl: "https://example.test/run/1",
      output: "The readiness read failed, so this merge cannot be decided.",
    });
    expect(ENDED_TAG.readProse(body)).toEqual({ verb: "waiting", answers: 77, run: REVIEWER_RUN, to: "subtree" });
    expect(endingOn(standing).ended).toBe("awaiting-checks");
    expect(makesCompletionMention(standing, { notify: "octocat", reported: true, isPullRequest: true })).toBe(false);
  });
});
