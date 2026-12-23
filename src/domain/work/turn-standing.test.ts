/**
 * turn-standing.test.ts — how a turn ended, folded out of the thread (#1122 群1).
 *
 * Two things are pinned here, and they are the two the change is for.
 *
 * **Where each signal comes from.** Every fact about the node is read off a standing:
 * whether a run is still on its way is the thread's ask plus the run listing, the park is
 * the issue tree, the check state is the pull request's own record, and a merge is the
 * node's closure. None of them is a step output any more, so a reading that disagrees
 * with another reading is no longer possible — there is one.
 *
 * **What each absence means.** A read that failed is not a read that said no: an
 * unreadable listing holds, an unreadable tree parks, an unreadable pull request waits
 * for a validation. Each of those is the direction that costs a label rather than the one
 * that loses work, and each is a separate case below.
 */
import { describe, expect, test } from "bun:test";
import {
  readThreadStanding,
  type CheckStanding,
  type MergeSignalsRead,
  type RunLiveness,
  type SiblingStanding,
  type SiblingsRead,
  type ThreadStanding,
  type ThreadStandingReads,
} from "./thread-standing.ts";

import { addressed } from "./testing/addressee.ts";
import type { IdentifiedComment, TurnReaders } from "./thread.ts";
import type { NodeState } from "./work-tree.ts";
import { shouldMentionOnCompletion } from "./completion-mention.ts";
import { armsChecksWait, shouldReleaseGuard, type TurnEnding } from "./turn.ts";
import { endingFromStanding, type RunWord } from "./turn-standing.ts";

/** The vocabulary the fold reads, stubbed — the same shape `thread.test.ts` uses. */
const readers: TurnReaders = {
  ending: (body) => (body.startsWith("WAITING") ? "waiting" : ""),
  requestedAgent: (body) => (body.startsWith("DISPATCH") ? (body.split(/\s/)[1] ?? "") : ""),
  isDispatchMarker: (body) => body.startsWith("DISPATCH"),
  claim: (body) => {
    const m = /^CLAIM (\d+) RUN (\d+)/m.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  answeredAsk: () => undefined,
  supersededAsk: () => undefined,
  endingAgent: () => "",
  wrappedUp: () => false,
  isMachineryHold: (body) => body.startsWith("HOLD"),
  machineryHold: (body) => {
    const m = /^HOLD ask=(\d+) run=(\d+)/.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  dispatches: () => undefined,
};

const entry = (id: number, body: string, human = false): IdentifiedComment => ({ id, body, isHuman: human });

/** The thread asking for a run, with nothing claiming it. */
const ASKING = [entry(10, "DISPATCH reviewer")];

const standing = (
  over: {
    thread?: readonly IdentifiedComment[] | undefined;
    nodeClosed?: boolean;
    checks?: readonly CheckStanding[];
    runLiveness?: RunLiveness;
    mergeSignals?: MergeSignalsRead;
    siblings?: SiblingsRead;
  } = {},
): ThreadStanding => {
  const { thread, nodeClosed, checks, runLiveness, mergeSignals, siblings } = over;
  const reads: ThreadStandingReads = {
    // `thread: undefined` is the READ FAILING, not an empty thread — the two are
    // opposite answers and this file needs both (#1066).
    thread: () => (Object.hasOwn(over, "thread") ? thread : []),
    readers,
    ...(nodeClosed === undefined ? {} : { nodeClosed: () => nodeClosed }),
    ...(checks === undefined ? {} : { checks: () => checks }),
    ...(runLiveness === undefined ? {} : { runLiveness: () => runLiveness }),
    ...(mergeSignals === undefined ? {} : { mergeSignals: () => mergeSignals }),
    ...(siblings === undefined ? {} : { siblings: () => siblings }),
  };
  return readThreadStanding(reads);
};

/** The run's own account of itself: nothing here is a fact about the node. */
const word = (over: Partial<RunWord> = {}): RunWord => ({
  succeeded: true,
  endedBecause: "completed",
  loopLimitReached: false,
  reported: true,
  isPullRequest: true,
  ...over,
});

/** Whether the result comment would fetch a person: the question the park's narrowing is about. */
const mentioned = (ending: TurnEnding, chainContinues: boolean): boolean =>
  shouldMentionOnCompletion({
    ending,
    chainContinues,
    notify: "octocat",
    agentCalledHuman: false,
    isSubIssue: false,
    issueClosed: false,
  });

const LIVE: RunLiveness = { source: "run-infrastructure", node: { read: true, live: true } };
const IDLE: RunLiveness = { source: "run-infrastructure", node: { read: true, live: false } };
const UNREADABLE: RunLiveness = { source: "run-infrastructure", node: { read: false, why: "refused" } };

/**
 * One child, as the tree and this node's thread say it stands (#1278).
 *
 * `launched` defaults to true and the two finishing facts to false: a child a run was
 * started on and which has not finished is what a park is about, so a case that is not
 * about those three facts does not have to spell them.
 */
type ChildFact = Partial<Omit<SiblingStanding, "number" | "state">> & { state?: NodeState };

const children = (...facts: readonly ChildFact[]): SiblingsRead => ({
  source: "issue-tree",
  read: true,
  children: facts.map((fact, index) => ({
    number: 100 + index,
    state: fact.state ?? "open",
    launched: fact.launched ?? true,
    reported: fact.reported ?? false,
    merged: fact.merged ?? false,
  })),
  pullRequests: [],
});

/** Pull requests under the node and no children — the park `create_pr` leaves (#1145). */
const pullRequests = (states: readonly NodeState[]): SiblingsRead => ({
  source: "issue-tree",
  read: true,
  children: [],
  pullRequests: states.map((state, index) => ({ number: 200 + index, state })),
});
const UNREADABLE_TREE: SiblingsRead = { source: "issue-tree", read: false, why: "refused" };

const merge = (
  over: Partial<{
    checks: readonly CheckStanding[];
    requiredChecks: readonly string[];
    activeRuns: readonly { readonly name: string; readonly evidence: { readonly status: string } }[];
  }> = {},
): MergeSignalsRead => ({
  source: "merge-signals",
  read: true,
  signals: {
    verdict: "blocked",
    isOpen: true,
    isDraft: false,
    authoredByAgent: true,
    checks: [{ name: "test", standing: "passing" }],
    activeRuns: [],
    headStarted: true,
    validationInFlight: false,
    requiredChecks: ["test"],
    requiredChecksEnforceable: true,
    labels: [],
    ...over,
  },
});

describe("endingFromStanding", () => {
  test("a run that did not come back failed, whatever the node says", () => {
    const ended = endingFromStanding(standing({ siblings: children({}) }), word({ succeeded: false }));
    expect(ended.ending.ended).toBe("failed");
  });

  test("a run that said nothing is its own ending", () => {
    expect(endingFromStanding(standing(), word({ reported: false })).ending.ended).toBe("no-report");
  });

  describe("the dispatch still on its way", () => {
    /**
     * The thread can only say half of it: an ask with no claim is a request nothing has
     * taken up. Whether anything is coming is the listing's answer, and the two together
     * are the fact — which is why this is a fold and not two readers.
     */
    test("an unclaimed ask and a live run mean a run is coming", () => {
      const ended = endingFromStanding(standing({ thread: ASKING, runLiveness: LIVE }), word());
      expect(ended.chainContinues).toBe(true);
      expect(ended.ending.ended, "a run on another node is not a hand-off here (#449)").toBe("finished");
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
    });

    test("the same ask with nothing listed is nothing coming", () => {
      const ended = endingFromStanding(standing({ thread: ASKING, runLiveness: IDLE }), word());
      expect(ended.chainContinues).toBe(false);
      expect(shouldReleaseGuard(ended.ending)).toBe(true);
    });

    test("a claim on the thread has taken it up", () => {
      const claimed = [entry(10, "DISPATCH reviewer"), entry(11, "CLAIM 10 RUN 7")];
      const ended = endingFromStanding(standing({ thread: claimed, runLiveness: IDLE }), word());
      expect(ended.chainContinues).toBe(false);
    });

    /** "Nobody could tell" is not "nothing is coming" (#1105): the node stays held. */
    test("a listing that could not be read holds", () => {
      const ended = endingFromStanding(standing({ thread: ASKING, runLiveness: UNREADABLE }), word());
      expect(ended.chainContinues).toBe(true);
      expect(ended.ending.continues).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
    });

    test("and a thread nobody could read holds too", () => {
      const ended = endingFromStanding(standing({ thread: undefined, runLiveness: LIVE }), word());
      expect(ended.chainContinues).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
    });

    test("a thread nobody could read parks an issue, and is never a wait for its checks (#1701)", () => {
      const ended = endingFromStanding(standing({ thread: undefined }), word({ isPullRequest: false }));
      expect(ended.ending.ended).toBe("parked");
    });

    test("a thread that asks nothing decides nothing about a run", () => {
      // The listing saying "live" without the thread asking is a run working somewhere
      // else: this node's turn is over and nothing here is waiting for it.
      expect(endingFromStanding(standing({ runLiveness: LIVE }), word()).chainContinues).toBe(false);
    });
  });

  describe("the park", () => {
    test("work open under the node is the park, and holds the guard", () => {
      const ended = endingFromStanding(standing({ siblings: children({ state: "open" }, { state: "done" }) }), word());
      expect(ended.ending.ended).toBe("parked");
      expect(ended.heldByOpenWork).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
    });

    test("nothing open under it is a finish", () => {
      const ended = endingFromStanding(standing({ siblings: children({ state: "done" }) }), word());
      expect(ended.ending.ended).toBe("finished");
      expect(ended.heldByOpenWork).toBe(false);
    });

    test("a tree nobody could read parks rather than handing the node back", () => {
      const ended = endingFromStanding(standing({ siblings: UNREADABLE_TREE }), word());
      expect(ended.ending.ended).toBe("parked");
      expect(ended.heldByOpenWork).toBe(true);
    });

    /**
     * #1277/#1278: a child nobody started is not work in progress.
     *
     * A later phase of a plan sits unlaunched until the phase before it finishes, so no run
     * is coming for it and no aggregation re-invocation fires. The parent parked on it
     * anyway — held for a turn that could never come, with the completion mention silenced
     * — and this is the case the narrowing exists for: it ends ordinarily, and the mention
     * is what reaches a person who can start the unlaunched phase by hand.
     */
    test("a child nobody started does not park the parent, and the mention asks a person", () => {
      const ended = endingFromStanding(standing({ siblings: children({ launched: false }) }), word());
      expect(ended.ending.ended).toBe("finished");
      expect(ended.heldByOpenWork).toBe(false);
      expect(shouldReleaseGuard(ended.ending), "nothing is coming, so the node is free").toBe(true);
      expect(mentioned(ended.ending, ended.chainContinues)).toBe(true);
    });

    /** The same parent with a launched child left: work is under way, so it parks and is silent. */
    test("a launched child that has not finished still parks, and silences the mention", () => {
      const ended = endingFromStanding(standing({ siblings: children({}, { launched: false }) }), word());
      expect(ended.ending.ended).toBe("parked");
      expect(ended.heldByOpenWork).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
      expect(mentioned(ended.ending, ended.chainContinues)).toBe(false);
    });

    /**
     * The boundary the change moves: a child that reported is finished however its state
     * still reads, so a parent whose launched children have all finished and which is left
     * with only unlaunched ones is NOT parked — it asks a person, where it used to park.
     */
    test("launched children that all finished leave only the unlaunched ones, and that is no park", () => {
      const ended = endingFromStanding(
        standing({ siblings: children({ reported: true }, { merged: true }, { launched: false }) }),
        word(),
      );
      expect(ended.ending.ended).toBe("finished");
      expect(mentioned(ended.ending, ended.chainContinues)).toBe(true);
    });

    /**
     * #1145 review: the park is children AND pull requests.
     *
     * A leaf issue has no children at all, and `create_pr` parks on the pull request it
     * just opened — the reader this fold replaces counted both (`openUnderOf`). Counting
     * only children read that park as "nothing is open under this node", released the
     * guard mid-review, and the `done` this turn then wrote cancelled the `waiting` the
     * tool had posted on the thread.
     */
    test("an open pull request under a leaf issue is a park too", () => {
      const ended = endingFromStanding(standing({ siblings: pullRequests(["open"]) }), word());
      expect(ended.ending.ended).toBe("parked");
      expect(ended.heldByOpenWork).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
    });

    test("and a pull request that landed is not", () => {
      const ended = endingFromStanding(standing({ siblings: pullRequests(["done"]) }), word());
      expect(ended.ending.ended).toBe("finished");
      expect(ended.heldByOpenWork).toBe(false);
    });

    test("a path that did not ask the tree holds nothing", () => {
      expect(endingFromStanding(standing(), word()).heldByOpenWork).toBe(false);
    });
  });

  describe("the checks a pull request still owes", () => {
    test("a check still running is the wait, and asks for the arm", () => {
      const ended = endingFromStanding(
        standing({ mergeSignals: merge({ checks: [{ name: "test", standing: "pending" }], activeRuns: [{ name: "Validate", evidence: { status: "in_progress" } }] }) }),
        word(),
      );
      expect(ended.ending.ended).toBe("awaiting-checks");
      expect(armsChecksWait(ended.ending)).toBe(true);
      expect(shouldReleaseGuard(ended.ending)).toBe(false);
    });

    /** A required context the commit carries nothing of is the same wait, for the same reason. */
    test("a required context with no run of its own is a wait", () => {
      const ended = endingFromStanding(standing({ mergeSignals: merge({ checks: [], requiredChecks: ["test", "lint"] }) }), word());
      expect(ended.ending.ended).toBe("awaiting-checks");
    });

    /**
     * #1145 review: the question is per CONTEXT, never a count.
     *
     * `checks` is every name the head carries a run of — a project's own `pull_request`
     * CI, a second app's check — so a green check nobody requires would satisfy a length
     * comparison while the required context was absent, and the ending would be `finished`
     * with `arm_checks` false where the `checks-missing` wait #937 exists for is the answer.
     */
    test("a green check nobody requires does not stand in for an absent required one", () => {
      const ended = endingFromStanding(
        standing({
          mergeSignals: merge({
            checks: [
              { name: "test", standing: "passing" },
              { name: "other-project", standing: "passing" },
            ],
            requiredChecks: ["test", "atomaton-check"],
          }),
        }),
        word(),
      );
      expect(ended.ending.ended).toBe("awaiting-checks");
      expect(armsChecksWait(ended.ending)).toBe(true);
    });

    /** And the same head with every required context green is a judgement delivered. */
    test("every required context standing green is a finish, however many others there are", () => {
      const ended = endingFromStanding(
        standing({
          mergeSignals: merge({
            checks: [
              { name: "test", standing: "passing" },
              { name: "other-project", standing: "pending" },
            ],
            requiredChecks: ["test"],
          }),
        }),
        word(),
      );
      expect(ended.ending.ended).toBe("finished");
    });

    test("checks that landed are a finish", () => {
      const ended = endingFromStanding(standing({ mergeSignals: merge() }), word());
      expect(ended.ending.ended).toBe("finished");
      expect(armsChecksWait(ended.ending)).toBe(false);
    });

    /** A red check is a decision to return, not a wait: no validation changes it. */
    test("a failing required check is a judgement", () => {
      const ended = endingFromStanding(standing({ mergeSignals: merge({ checks: [{ name: "test", standing: "failing" }] }) }), word());
      expect(ended.ending.ended).toBe("finished");
      expect(armsChecksWait(ended.ending)).toBe(false);
    });

    test("a hand-off over a red check goes now, even with a run on the head", () => {
      const red = merge({
        checks: [{ name: "test", standing: "failing" }],
        activeRuns: [{ name: "Validate", evidence: { status: "in_progress" } }],
      });
      const handed = endingFromStanding(standing({ mergeSignals: red }), word({ directive: addressed("engineer") }));
      expect(handed.ending.ended).toBe("handed-off");
      // Without a hand-off the same head is still the wait it was.
      expect(endingFromStanding(standing({ mergeSignals: red }), word()).ending.ended).toBe("awaiting-checks");
    });

    test("a hand-off written before the checks have a result waits for them", () => {
      const pending = merge({ checks: [{ name: "test", standing: "pending" }] });
      const handed = endingFromStanding(standing({ mergeSignals: pending }), word({ directive: addressed("reviewer") }));
      expect(handed.ending.ended).toBe("awaiting-checks");
    });

    test("a pull request nobody could read waits for a validation to read it again", () => {
      const ended = endingFromStanding(
        standing({ mergeSignals: { source: "merge-signals", read: false, why: "refused" } }),
        word(),
      );
      expect(ended.ending.ended).toBe("awaiting-checks");
      expect(armsChecksWait(ended.ending)).toBe(true);
    });

    test("an issue has no head to wait for", () => {
      expect(endingFromStanding(standing(), word()).ending.ended).toBe("finished");
    });

    /** A merge is a judgement delivered, and it outranks an earlier not-yet. */
    test("a closed node is a judgement, whatever the checks said", () => {
      const ended = endingFromStanding(
        standing({ nodeClosed: true, mergeSignals: merge({ checks: [{ name: "test", standing: "pending" }], activeRuns: [{ name: "Validate", evidence: { status: "in_progress" } }] }) }),
        word(),
      );
      expect(ended.ending.ended).toBe("finished");
      expect(armsChecksWait(ended.ending)).toBe(false);
    });
  });

  test("the run's own word outranks the node: a stop with a child running stops", () => {
    const ended = endingFromStanding(standing({ siblings: children({}) }), word({ endedBecause: "stopped" }));
    expect(ended.ending.ended).toBe("stopped");
    expect(ended.heldByOpenWork, "the tree is still read, for the notice that asks about it").toBe(true);
  });

  /**
   * The hand-off is the run's own word about its own text — `/engineer` in the closing
   * message — and every earlier reading of who runs next was a step output beside it.
   * Here it arrives already resolved (`domain/work/addressee.ts`), and the fold treats it
   * as what it is: a destination this turn chose.
   */
  test("a directive is a hand-off, and a run already coming outranks it as `continues`", () => {
    const handed = endingFromStanding(standing({ thread: ASKING, runLiveness: LIVE }), word({ directive: addressed("engineer") }));
    expect(handed.ending.ended).toBe("handed-off");
    expect(handed.ending.continues).toBe(true);
  });
});
