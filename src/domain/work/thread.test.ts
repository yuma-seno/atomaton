import { describe, expect, test } from "bun:test";
import {
  askStanding,
  askSuperseded,
  latestRequest,
  requestOutstanding,
  shapedThread,
  threadHold,
  turnEvents,
  whoseTurn,
  type IdentifiedComment,
  type ThreadEntry,
  type TurnReaders,
} from "./thread.ts";
import { requestReaderOf } from "./test-request-reader.ts";

/**
 * The readers, stubbed. The real ones live in `adapters/github/tags.ts` and
 * `parse-comment-command.ts`; what this module owns is the fold over their answers,
 * so the tests hand it the answers directly.
 */
const readersStubs: Omit<TurnReaders, "request" | "now"> = {
  // `RESULT ...` simulates a result comment: it carries an ending AND the result tag.
  // `ENDED ...` simulates a body with an ending and NO result tag -- the failure
  // notice, or a `launch_sub_agent` comment. Both are endings, which is the point.
  // `ANSWERS <n>` on either simulates the `answers=` field (#285); without one the
  // ending answers nothing, the way `answers=0` does.
  ending: (body) => {
    if (body.startsWith("RESULT handoff") || body.startsWith("ENDED handoff")) return "handed-off";
    if (body.startsWith("WAITING")) return "waiting";
    if (body.startsWith("RESULT") || body.startsWith("ENDED")) return "returned";
    return "";
  },
  requestedAgent: (body) => (body.startsWith("/") ? body.slice(1).split(/\s/)[0]! : ""),
  isDispatchMarker: (body) => body.startsWith("DISPATCH"),
  // The turn's identity stubs (#285): `CLAIM <ask> RUN <run>` simulates a took tag,
  // `ANSWERS <n>` an ending's answer.
  claim: (body) => {
    const m = /^CLAIM (\d+) RUN (\d+)/.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  answeredAsk: (body) => {
    const m = /ANSWERS (\d+)/.exec(body);
    return m ? Number(m[1]) : undefined;
  },
  // `SUPERSEDE <ask>` simulates the take-down notice's closing record (#827), read the
  // way the real reader reads `atomaton:supersede=<ask> by=... run=...` off its prose.
  supersededAsk: (body) => {
    const m = /^SUPERSEDE (\d+)/.exec(body);
    return m ? Number(m[1]) : undefined;
  },
  endingAgent: (body) => /BY (\S+)/.exec(body)?.[1] ?? "",
  // `WRAPPED <ask> RUN <run>` simulates the handover record of a run that never claimed
  // (#847): not an ending, and still the ball back with a person.
  wrappedUp: (body) => body.startsWith("WRAPPED"),
  // `HOLD` simulates the machinery's own hold on the turn (#965): a validation it
  // started, whose run has taken nothing up yet.
  isMachineryHold: (body) => body.startsWith("HOLD"),
  // `HOLD ask=<id> RUN <run>` simulates this run's own hold on the turn (#1318): the
  // marker the machinery's own validation dispatch writes from inside the run.
  machineryHold: (body) => {
    const m = /^HOLD ask=(\d+) run=(\d+)/.exec(body);
    return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
  },
  // `FULFILS <id|0|self>` simulates the request a marker records having dispatched
  // (#1299): a comment id, the node's body, or the marker itself.
  dispatches: (body) => {
    const value = /FULFILS (\S+)/.exec(body)?.[1];
    if (value === undefined) return undefined;
    return value === "self" ? { kind: "self" } : value === "0" ? { kind: "body" } : { kind: "comment", id: Number(value) };
  },
};
const readers: TurnReaders = { ...readersStubs, request: requestReaderOf(readersStubs), now: Date.now };

const events = (bodies: string[]) => turnEvents(bodies, readers);

/** A person's comment, or the machinery's, as the shaping needs them. */
const human = (body: string): ThreadEntry => ({ body, isHuman: true });
const machine = (body: string): ThreadEntry => ({ body, isHuman: false });
/**
 * The same two, with the GitHub id a comment always has on a real thread (#1230): the
 * claim a request carries is that id, so a test that asks which request won also asks
 * which comment carries it.
 */
let nextCommentId = 1;
const at = (entry: ThreadEntry): IdentifiedComment => ({ id: nextCommentId++, ...entry });
const humanAt = (body: string): IdentifiedComment => at(human(body));
const machineAt = (body: string): IdentifiedComment => at(machine(body));

describe("turnEvents", () => {
  test("a person's command is the node being handed to an agent", () => {
    expect(events(["/engineer"])).toEqual(["asked"]);
  });

  test("an agent's result that handed off is a hand-off", () => {
    expect(events(["RESULT handoff"])).toEqual(["handed-off"]);
  });

  test("an agent's result that did not is the node coming back", () => {
    expect(events(["RESULT done"])).toEqual(["returned"]);
  });

  // Ordinary discussion does not move the turn. Reading it as though it did would
  // hand the node back to a person every time somebody said anything.
  test("a comment that is neither is not an event", () => {
    expect(events(["looks good to me", "thanks"])).toEqual([]);
  });

  // A result comment may quote a command in its report. The tag is the stronger
  // claim about what the body is, so it is read first.
  test("a result that quotes a command is still a result", () => {
    expect(events(["RESULT done\n\n/engineer was the command"])).toEqual(["returned"]);
  });

  // The session-ending tools' own comment. It carries `waiting` and no result tag --
  // those runs post no result comment, so tagging theirs as one would file a hand-off
  // with the runs that reported.
  test("the machinery's own waiting comment is a waiting event", () => {
    expect(events(["WAITING\nAtomaton: Launched sub-agent(s):"])).toEqual(["waiting"]);
  });

  /**
   * #90: a failed run's notice ends the turn and is NOT a result comment.
   *
   * It used to be read from `isAgentResult` (`atomaton:agent`), which the failure notice
   * does not carry -- so the body was not an event at all, the node's last event stayed
   * the `asked` that started the run, and the guard deleted the very comment the notice
   * told the reader to post. The ending tag is what decides, so a body with an ending
   * and no result tag is still an ending.
   */
  test("an ending with no result tag is still an ending", () => {
    expect(events(["ENDED done -- run failed, session saved"])).toEqual(["returned"]);
  });

  test("the events keep their order", () => {
    expect(events(["/engineer", "RESULT handoff", "RESULT done"])).toEqual([
      "asked",
      "handed-off",
      "returned",
    ]);
  });
});

describe("whoseTurn", () => {
  test("an empty thread is a person's", () => {
    expect(whoseTurn([])).toBe("person");
  });

  test("a command with nothing after it leaves the node with the agent", () => {
    expect(whoseTurn(["asked"])).toBe("agent");
  });

  // The window this exists to close: a person asks, and before the runner starts
  // another person comments. The node is still the agent's.
  test("a hand-off leaves the node with the agent", () => {
    expect(whoseTurn(["asked", "handed-off"])).toBe("agent");
  });

  test("a result that did not hand off gives the node back", () => {
    expect(whoseTurn(["asked", "returned"])).toBe("person");
  });

  // The node's own run is over and the ball is parked on the children (#208): the
  // turn stays with the machinery until the aggregation re-invokes the node, which
  // is why a person's comment during the wait is an interruption the guard removes.
  test("waiting on a child parks the turn with the machinery", () => {
    expect(whoseTurn(["asked", "waiting"])).toBe("agent");
  });

  // The whole point of reading the last event rather than any of them.
  test("a later command takes the node back from a person", () => {
    expect(whoseTurn(["asked", "returned", "asked"])).toBe("agent");
  });

  test("a later result gives it back again", () => {
    expect(whoseTurn(["asked", "returned", "asked", "returned"])).toBe("person");
  });
});

/**
 * The question a dispatch asks before it starts a run: is there a request nobody has
 * taken up yet?
 *
 * Narrower than `whoseTurn` in one place that matters. A hand-off leaves the node with
 * the agent, so `whoseTurn` reads it as the agent's — but the dispatch that follows a
 * hand-off IS that hand-off being taken up, so it is not outstanding.
 */
describe("requestOutstanding", () => {
  test("nothing asked for, nothing outstanding", () => {
    expect(requestOutstanding([])).toBe(false);
  });

  test("a command nobody has taken up is outstanding", () => {
    expect(requestOutstanding(["asked"])).toBe(true);
  });

  // The dispatch that follows a hand-off is that hand-off being taken up.
  test("a hand-off is not outstanding", () => {
    expect(requestOutstanding(["asked", "handed-off"])).toBe(false);
  });

  test("a result that came back is not outstanding", () => {
    expect(requestOutstanding(["asked", "returned"])).toBe(false);
  });

  // The defect this fixes: a run ends inside `launch_sub_agent`, posting a `waiting`
  // comment and no result. The `asked` that started it is still in the thread, but the
  // run took it up -- so the aggregation gate may start the parent again. Reading the
  // old `asked` was what refused it with `parent-busy`.
  test("a request a waiting run took up is not outstanding", () => {
    expect(requestOutstanding(["asked", "waiting"])).toBe(false);
  });

  test("a command after a result is outstanding again", () => {
    expect(requestOutstanding(["asked", "returned", "asked"])).toBe(true);
  });
});

/**
 * The thread as the guard will leave it, and the agent it asks for.
 *
 * The guard deletes a person's comment made while the ball is with an agent, and the
 * deletion is not instant. Every reader in that window — the guard's own next turn,
 * the validation that resolves who a pull request asks for — has to see the thread the
 * guard is producing, not the one still on the page. So the shaping is one function
 * and both sides use it.
 */
describe("shapedThread", () => {
  const bodies = (entries: ThreadEntry[]) => shapedThread(entries, readers).comments.map((entry) => entry.body);

  test("a person's comment while a claim is open is removed", () => {
    expect(bodies([machine("CLAIM 5 RUN 7 /engineer"), human("wait, actually")])).toEqual([
      "CLAIM 5 RUN 7 /engineer",
    ]);
  });

  test("a person's comment while the ball is with a person is kept", () => {
    expect(bodies([human("please look at this")])).toEqual(["please look at this"]);
  });

  // #965 overturns #285's answer for this thread. A request nobody has CLAIMED is still
  // a run that is coming: the dispatch went out when the command was read, and a comment
  // landing between the two would be kept now and act as an interruption of the run that
  // then claims it. The person is told whose turn it is instead.
  test("a person's comment while a hand-off waits for an agent is removed", () => {
    const thread = [machineAt("RESULT handoff"), humanAt("wait, actually")];
    const shaped = shapedThread(thread, readers);
    expect(shaped.comments.map((entry) => entry.body)).toEqual(["RESULT handoff"]);
    expect(shaped.agentTurn).toBe(true);
  });

  // A person's own command is not a request `requestOf` reads, so it does not hold the
  // turn by itself; the dispatch that answers it is what makes a request.
  test("the machinery's hold alone is not a request, so a comment after it is kept", () => {
    const shaped = shapedThread([machine("HOLD"), human("one more thing")], readers);
    expect(shaped.comments.map((entry) => entry.body)).toEqual(["HOLD", "one more thing"]);
    expect(shaped.agentTurn).toBe(false);
  });

  // The other side of the same line: with the ball back with a person, a comment under a
  // stale hold marker is theirs. `returned` is what a verdict that dispatched an agent
  // leaves behind, and the marker it never took up is still further up the thread.
  test("a comment after the machinery's hold has been answered is kept", () => {
    expect(bodies([machine("HOLD"), machine("RESULT done ANSWERS 5"), human("/reviewer")])).toEqual([
      "HOLD",
      "RESULT done ANSWERS 5",
      "/reviewer",
    ]);
  });

  // The machinery's own comments are never removed, whatever they say: a dispatch
  // marker is the machinery taking up a request, and an agent's result is the turn
  // ending. Neither is a person racing a run.
  test("the machinery's comments are never removed", () => {
    expect(bodies([machine("CLAIM 5 RUN 7 /engineer"), machine("RESULT done ANSWERS 5")])).toEqual([
      "CLAIM 5 RUN 7 /engineer",
      "RESULT done ANSWERS 5",
    ]);
  });

  // The whole point of walking in order: the comment before the claim is kept (it
  // starts the turn), the one after is removed (the ball is now with the agent).
  test("only the comments that arrived mid-turn are removed", () => {
    expect(bodies([human("/engineer"), machine("CLAIM 5 RUN 7"), human("one more thing")])).toEqual([
      "/engineer",
      "CLAIM 5 RUN 7",
    ]);
  });

  // An ending that answers the open claim hands the ball back, so a comment after
  // it is kept again.
  test("a comment after the claim is answered is kept", () => {
    expect(
      bodies([
        human("/engineer"),
        machine("CLAIM 5 RUN 7"),
        machine("RESULT done ANSWERS 5"),
        human("/reviewer"),
      ]),
    ).toEqual(["/engineer", "CLAIM 5 RUN 7", "RESULT done ANSWERS 5", "/reviewer"]);
  });

  // An ending that answers a DIFFERENT ask does not close this claim: the walk
  // tracks the newest claim, and only its own answer moves the ball.
  test("an ending answering another ask leaves the claim open", () => {
    expect(
      bodies([machine("CLAIM 5 RUN 7"), machine("CLAIM 6 RUN 8"), machine("RESULT done ANSWERS 5"), human("still mid-turn")]),
    ).toEqual(["CLAIM 5 RUN 7", "CLAIM 6 RUN 8", "RESULT done ANSWERS 5"]);
  });

  // The holder, out of the same walk: the agent exactly while a claim is open, the
  // machinery while its own request stands unclaimed (#965), and the person after the
  // claim is answered.
  test("the holder is the agent while a claim is open and the person after its answer", () => {
    const open = shapedThread([machine("CLAIM 5 RUN 7")], readers);
    expect(open.holder).toBe("agent");
    const closed = shapedThread([machine("CLAIM 5 RUN 7"), machine("RESULT done ANSWERS 5")], readers);
    expect(closed.holder).toBe("person");
    // A person's own command is a request the machinery acts on: the run that takes it
    // up has not started, and until it does the turn is the machinery's.
    const asked = shapedThread([human("/engineer")], readers);
    expect(asked.holder).toBe("machine");
    // Reading the body does not move the turn, so an untouched node is a person's.
    expect(shapedThread([], readers).holder).toBe("person");
  });

  // #208, 案1: a `waiting` ending PARKS the turn — the claim it answers stays open
  // across the park, so a person's comment during the wait is an interruption the
  // shaping excludes (the guard deletes it), not a turn the person holds.
  test("a waiting ending parks the turn: the claim stays open through the wait", () => {
    const parked = shapedThread([machine("CLAIM 5 RUN 7"), machine("WAITING ANSWERS 5")], readers);
    expect(parked.holder).toBe("agent");
    expect(parked.openClaim).toEqual({ ask: 5, run: 7 });
    expect(
      bodies([machine("CLAIM 5 RUN 7"), machine("WAITING ANSWERS 5"), human("one more thing while you wait")]),
    ).toEqual(["CLAIM 5 RUN 7", "WAITING ANSWERS 5"]);
  });

  test("the re-invoked run's claim takes the park over, and its answer closes it", () => {
    const resumed = shapedThread(
      [
        machine("CLAIM 5 RUN 7"),
        machine("WAITING ANSWERS 5"),
        // The aggregation re-invokes the parent, and the new run claims the PARKED
        // ask -- the waiting ending's own comment id (#285's wiring).
        machine("CLAIM 12 RUN 9"),
        machine("RESULT done ANSWERS 12"),
      ],
      readers,
    );
    expect(resumed.holder).toBe("person");
    expect(resumed.openClaim).toBeUndefined();
  });

  // #1275: the close notice for a rejected pull request answers the parked claim itself.
  // Without that answer the guard reads the parent as the machinery's and removes the
  // very command the notice invites, so following the notice resumes nothing.
  test("a notice answering the park hands the turn over, and the person's next command is kept", () => {
    const thread = [
      machine("CLAIM 5 RUN 7"),
      machine("WAITING ANSWERS 5"),
      // The close notice: an ending that answers the park, written by no run (`run=0`).
      machine("ENDED done ANSWERS 5 -- the close notice"),
    ];
    const shaped = shapedThread(thread, readers);
    expect(shaped.holder).toBe("person");
    expect(shaped.openClaim).toBeUndefined();
    expect(bodies([...thread, human("/atomaton")])).toEqual([...thread.map((entry) => entry.body), "/atomaton"]);
  });

  // 判断4's exit: nothing else ends a park whose subtree died without aggregating,
  // so the person's stop receipt -- an ending with no run behind it -- is what
  // returns the turn.
  test("a stop receipt with no run behind it ends the park", () => {
    const stopped = shapedThread(
      [machine("CLAIM 5 RUN 7"), machine("WAITING ANSWERS 5"), machine("ENDED stopped ANSWERS 5")],
      readers,
    );
    expect(stopped.holder).toBe("person");
  });

  // The events come out of the same walk, so a caller never folds them a second time.
  // They are the events of the KEPT comments, which is what makes the shaping and the
  // answer agree.
  test("the events are those of the comments that survived", () => {
    const shaped = shapedThread(
      [human("/engineer"), machine("CLAIM 5 RUN 7"), human("one more thing"), machine("RESULT done ANSWERS 5")],
      readers,
    );
    expect(shaped.events).toEqual(["asked", "returned"]);
  });
});

/**
 * Who the node asks for next, from the newest request that survives the shaping.
 *
 * The body is the oldest entry in its own thread, so a person's later comment wins
 * over it — which is the whole point: the body is what the node was opened asking for,
 * and a comment is what somebody is asking for now.
 */
describe("latestRequest", () => {
  test("nothing asks for an agent", () => {
    expect(latestRequest("", [humanAt("looks good")], readers)).toBeUndefined();
  });

  test("the body's request is the answer when nobody has commented, and it says so", () => {
    // A body is not a comment: it has no id, and the claim says which of the two it is.
    // That is the whole of #1230 — the reader used to return the name and drop the
    // carrier, and an empty `ask` downstream spelled both "no request" and "the body".
    expect(latestRequest("/engineer", [], readers)).toEqual({
      agent: "engineer",
      claim: { kind: "body", agent: "engineer" },
    });
  });

  // The bug this exists to fix: a person commenting `/reviewer` on a pull request
  // whose body says `/engineer` asked for the reviewer, and reading the body would
  // dispatch the engineer instead.
  test("a person's later comment wins over the body's line, and names itself", () => {
    const command = humanAt("/reviewer");
    expect(latestRequest("/engineer", [command], readers)).toEqual({
      agent: "reviewer",
      claim: { kind: "comment", id: command.id },
    });
  });

  // Read from the SHAPED thread, so a comment the guard is removing does not get to
  // name the next agent in the window before it disappears.
  test("a comment the guard is removing does not name the next agent", () => {
    // `/reviewer` is kept (the ball was with a person when it arrived), `never mind`
    // is removed (a run has claimed the turn and is holding it).
    const command = humanAt("/reviewer");
    expect(
      latestRequest("/engineer", [command, machineAt("CLAIM 5 RUN 7"), humanAt("never mind")], readers),
    ).toEqual({ agent: "reviewer", claim: { kind: "comment", id: command.id } });
  });

  test("a request that arrived mid-turn is ignored", () => {
    // `/reviewer` starts the turn; a run claims it; `/atomaton` arrives while the
    // claim is open, so it is removed and does not become the answer.
    const command = humanAt("/reviewer");
    expect(
      latestRequest("/engineer", [command, machineAt("CLAIM 5 RUN 7"), humanAt("/atomaton")], readers),
    ).toEqual({ agent: "reviewer", claim: { kind: "comment", id: command.id } });
  });

  // The body is the fallback, not an event: a comment that moves nothing does not
  // displace it.
  test("an ordinary comment leaves the body's request standing", () => {
    expect(latestRequest("/engineer", [humanAt("looks good")], readers)).toEqual({
      agent: "engineer",
      claim: { kind: "body", agent: "engineer" },
    });
  });

  // The stub above reads a request off `/agent` prose only; a real dispatch marker
  // carries the name in its tag and IS a request (`requestedAgent` reads both). These
  // tests are about markers, so they read the marker name locally. `claim` is read the
  // same way: a marker a run claimed carries the line in its OWN body (edited in
  // place), so the stub reads it there rather than only at the start.
  const markerReaders: TurnReaders = {
    ...readers,
    requestedAgent: (body) => {
      const m = /^DISPATCH (\S+)/.exec(body);
      return m ? m[1]! : readers.requestedAgent(body);
    },
    claim: (body) => {
      const m = /CLAIM (\d+) RUN (\d+)/.exec(body);
      return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
    },
  };

  // #1299: a dispatch marker a run already took up is not a standing request. The
  // marker's run claimed it and answered it; reading it as the newest call made a
  // validation dispatch the marker's agent over, while the dispatch that verified
  // the same marker refused itself (`run-coming` on the unclaimed twin shape) —
  // nobody started and the hold came down. The scan falls past it to the older
  // request that is still standing.
  test("a dispatch marker a run claimed and answered does not name the next agent", () => {
    const command = humanAt("/reviewer");
    const marker = { id: 8, body: "DISPATCH engineer", isHuman: false };
    expect(
      latestRequest(
        "",
        [command, marker, machineAt("CLAIM 8 RUN 3"), machineAt("RESULT done ANSWERS 8")],
        markerReaders,
      ),
    ).toEqual({ agent: "reviewer", claim: { kind: "comment", id: command.id } });
  });

  // The marker itself is the ask (`CLAIM 8` names the marker's id), so the same
  // consumption record is what the scan reads — and a marker whose run has not
  // claimed it yet is untouched: a run is on its way for it.
  test("an unclaimed dispatch marker still stands", () => {
    const marker = { id: 8, body: "DISPATCH engineer", isHuman: false };
    expect(latestRequest("", [marker], markerReaders)).toEqual({
      agent: "engineer",
      claim: { kind: "comment", id: 8 },
    });
  });

  // Nothing older is standing either, so the consumed marker leaves the thread with
  // no request at all — the answer that starts nobody, rather than a dead ask.
  test("a consumed dispatch marker with no older request falls to the body", () => {
    expect(
      latestRequest(
        "/engineer",
        [{ id: 7, body: "DISPATCH reviewer", isHuman: false }, machineAt("CLAIM 7 RUN 2"), machineAt("RESULT done ANSWERS 7")],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "body", agent: "engineer" } });
  });

  // #1299: the marker records the request it was posted for, and the thread says so.
  // A hand-off is the case that matters: the run it starts claims the MARKER (the
  // non-claim path names the marker as the ask), so the hand-off comment keeps no record
  // of the run that served it. Left standing it named the successor again, and the next
  // validation dispatched work a run had already done.
  test("a marker's link spends the hand-off request it was posted for", () => {
    const command = humanAt("/reviewer");
    // The hand-off is the result comment the previous run wrote — the machinery's, so the
    // shaping keeps it, and it is the request the marker's link names.
    const handoff = machineAt("/engineer");
    const marker = machineAt(`DISPATCH engineer FULFILS ${handoff.id}`);
    expect(
      latestRequest(
        "",
        [command, handoff, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT waiting ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "reviewer", claim: { kind: "comment", id: command.id } });
  });

  // The cost the rewrite pays, and the reason it had to be a decision rather than a
  // bug: every marker written before the field existed carries no link, so the request
  // it dispatched reads as standing again. Accepted in #1299.
  test("a marker with no link spends nothing, so the hand-off stands again", () => {
    const handoff = machineAt("/engineer");
    const marker = machineAt("DISPATCH engineer");
    expect(
      latestRequest(
        "",
        [handoff, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: handoff.id } });
  });

  // `0` is the node's own body: a run with no ask comment mints its marker at claim time
  // (#636), so there is no comment to name and the body's `/<agent>` line is the request
  // that dispatch served. Serving it SPENDS it (#1402): a call is made once, so the
  // second green verdict on a pull request starts nobody unless a comment asks for
  // someone. The cost is deliberate — a fix cycle that needs another turn needs a run to
  // hand it on — and it is what stops the body's line dispatching a reviewer over a run
  // whose own report gave the turn back to a person.
  test("a marker that dispatched the node's body spends it", () => {
    const marker = machineAt("DISPATCH engineer FULFILS 0");
    expect(
      latestRequest(
        "/engineer",
        [marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toBeUndefined();
  });

  // What replaces the spent body: a comment. The other callers — a person's command, a
  // hand-off — are untouched by the rule, which is why the fix cycle still continues
  // whenever the run that pushed actually asked for the next one.
  test("a command posted after the body was spent names the next agent", () => {
    const marker = machineAt("DISPATCH reviewer FULFILS 0");
    const command = humanAt("/engineer");
    expect(
      latestRequest(
        "/reviewer",
        [marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`), command],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: command.id } });
  });

  test("the body's link is checked against the body's own agent", () => {
    const marker = machineAt("DISPATCH reviewer FULFILS 0");
    expect(
      latestRequest(
        "/engineer",
        [marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "body", agent: "engineer" } });
  });

  // `self` is the marker being its own request: the caller wrote the directive and
  // handed its id over as the marker. Nothing older was served by it, so an older
  // request for the same agent is not consumed.
  test("a marker that dispatched itself spends no older request", () => {
    const command = humanAt("/engineer");
    const marker = machineAt("DISPATCH engineer FULFILS self");
    expect(
      latestRequest(
        "",
        [command, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: command.id } });
  });

  // The patrol's shape (#986/#1207): a person's command nothing took up, the marker the
  // pass dispatched for it, and that run's claim and ending. The command is a person's
  // comment and is the target the link names; without the link it would stand again and
  // the next validation would start the agent the patrol already started.
  test("a marker that dispatched a person's command spends it", () => {
    const command = humanAt("/engineer");
    const marker = machineAt(`DISPATCH engineer FULFILS ${command.id}`);
    expect(
      latestRequest(
        "",
        [command, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toBeUndefined();
  });

  // The other half of the patrol's shape (#986/#1207): the request a pass dispatches can
  // itself be a dispatch MARKER — the dead claim `holdHealed` frees, which
  // `refuseOutstandingRequest` settles with a `wrapped-up` record and never with
  // `answers`. A marker is a request like any other here: linked, it is spent, and
  // without that the old marker stood again once the pass's run ended — the parked
  // verdict returned it and its agent ran a second time for one ask.
  test("a marker that dispatched an older marker spends it", () => {
    const older = machineAt("DISPATCH engineer");
    const dead = { ...older, body: `${older.body}\nCLAIM ${older.id} RUN 2` };
    const marker = machineAt(`DISPATCH engineer FULFILS ${older.id}`);
    expect(
      latestRequest(
        "",
        [dead, marker, machineAt(`CLAIM ${marker.id} RUN 3`), machineAt(`RESULT waiting ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toBeUndefined();
  });

  /**
   * The link is believed only where the thread bears it out: the request is older than
   * the marker and asks for the same agent, and the marker is the machinery's own. An
   * unusable link is DROPPED — never repaired from the shape of the thread, which is the
   * inference #1299 removed.
   */
  test("a link to a comment newer than the marker is ignored", () => {
    const marker = machineAt("DISPATCH engineer");
    const later = machineAt("/engineer");
    const withLink = { ...marker, body: `${marker.body} FULFILS ${later.id}` };
    expect(
      latestRequest("", [withLink, later, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)], markerReaders),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: later.id } });
  });

  test("a link to a comment asking for another agent is ignored", () => {
    const command = humanAt("/reviewer");
    const marker = machineAt(`DISPATCH engineer FULFILS ${command.id}`);
    expect(
      latestRequest(
        "",
        [command, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "reviewer", claim: { kind: "comment", id: command.id } });
  });

  test("a link to a comment that is not on the thread is ignored", () => {
    const command = humanAt("/engineer");
    const marker = machineAt("DISPATCH engineer FULFILS 9999");
    expect(
      latestRequest(
        "",
        [command, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: command.id } });
  });

  test("a link a person's comment carries is not a dispatch record", () => {
    const handoff = machineAt("/engineer");
    expect(
      latestRequest("", [handoff, humanAt(`for the record: FULFILS ${handoff.id}`)], markerReaders),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: handoff.id } });
  });

  test("a link inside a quotation is not a dispatch record", () => {
    const handoff = machineAt("/engineer");
    const marker = machineAt("DISPATCH engineer");
    const quoted = { ...machineAt(`DISPATCH engineer FULFILS ${handoff.id}`), quoted: true };
    expect(
      latestRequest(
        "",
        [handoff, quoted, marker, machineAt(`CLAIM ${marker.id} RUN 2`), machineAt(`RESULT done ANSWERS ${marker.id}`)],
        markerReaders,
      ),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: handoff.id } });
  });

  // A machinery comment that is not a dispatch marker carries no dispatch record, even
  // where it quotes the tag: a result comment, a hand-over record, a report ABOUT this
  // field. Read as one, it spent the request standing in front of it and the thread was
  // left with nothing to dispatch.
  test("a machinery comment that is not a dispatch marker carries no dispatch record", () => {
    const command = humanAt("/engineer");
    const report = machineAt(`/engineer\n\nFULFILS ${command.id}`);
    expect(
      latestRequest("", [command, report, machineAt(`RESULT done ANSWERS ${report.id}`)], markerReaders),
    ).toEqual({ agent: "engineer", claim: { kind: "comment", id: command.id } });
  });

  test("a machinery report quoting the body's link is not a dispatch record either", () => {
    const report = machineAt("/engineer\n\nFULFILS 0");
    expect(
      latestRequest("/engineer", [report, machineAt(`RESULT done ANSWERS ${report.id}`)], markerReaders),
    ).toEqual({ agent: "engineer", claim: { kind: "body", agent: "engineer" } });
  });

  // A marker a run claimed IN PLACE and never answered is the dead claim `holdHealed`
  // frees and `claim-turn` retakes: the marker is still the request the next run is
  // started for — `claim-turn` re-claims the marker it finds the dead line on (#1194,
  // #1207) — and the claim inside its own body is not consumption.
  test("a marker whose run claimed it and never ended still stands", () => {
    const marker = machineAt("DISPATCH engineer");
    const claimed = { ...marker, body: `${marker.body}\nCLAIM ${marker.id} RUN 2` };
    expect(latestRequest("", [claimed], markerReaders)).toEqual({
      agent: "engineer",
      claim: { kind: "comment", id: marker.id },
    });
  });
});

/**
 * Where the ball sits when a validation's verdict lands — the hold a green verdict's
 * dispatch gates on.
 *
 * Composed through `shapedThread` with the same stub readers the other describes use,
 * because the hold is a function of exactly the two facts the shaping produces
 * (`events`, `openClaim`): a test that fed those facts by hand would pass while the
 * shaping and the hold disagreed about what they mean.
 */
describe("threadHold", () => {
  const hold = (comments: readonly ThreadEntry[]) => {
    const shaped = shapedThread(comments, readers);
    return threadHold(shaped.events, shaped.openClaim);
  };

  // No news at all: the standing request the node was opened with is untouched, and
  // fulfilling it is what a verdict's dispatch is for.
  test("an empty thread is free", () => {
    expect(hold([])).toEqual({ kind: "free" });
  });

  // A call nobody has taken up — a person's command, or the body's own line riding
  // in as the oldest event. This is the one state besides parked where machinery may
  // start a run, because the call is what the run fulfils.
  test("an ask nobody has taken up is free", () => {
    expect(hold([human("/engineer")])).toEqual({ kind: "free" });
  });

  // The create_pr shape: a run parked the turn on work under this node, and the
  // machinery is the promised collector. The verdict IS the collection.
  test("a parked turn's collection is the machinery keeping its own promise", () => {
    expect(hold([machine("WAITING")])).toEqual({ kind: "parked" });
  });

  // #208: a park holds the turn, so the claim survives the waiting ending. The park
  // is read off the newest EVENT; the claim without a waiting event under it is a
  // run still working, which is the next test.
  test("a claim under a park is the park, not a run in flight", () => {
    expect(hold([machine("WAITING"), machine("CLAIM 9 RUN 8")])).toEqual({ kind: "parked" });
  });

  // A claimed ask with no waiting ending under it: a run holds the claim and has not
  // reported. Starting another would race it; its own report is the thread's next word.
  test("a claim the run is still working is in flight", () => {
    expect(hold([machine("/engineer"), machine("CLAIM 9 RUN 8")])).toEqual({ kind: "in-flight" });
  });

  // The node's next agent was named by the run that ended; that call is the chain's
  // to carry, and validation starting a different agent would put two runs on a node.
  test("a result that names the next agent leaves the node in flight", () => {
    expect(hold([machine("RESULT handoff BY reviewer\n/engineer")])).toEqual({ kind: "in-flight" });
  });

  // The run said its piece and gave the turn away. Reviving the standing request
  // behind that handback's back is deciding for the person.
  test("a turn the run gave back is a person's", () => {
    expect(hold([machine("RESULT done BY engineer")])).toEqual({ kind: "with-person" });
  });

  // A person's command is a real event that takes the ball back — EXCEPT during a park,
  // where it never becomes an event at all (#965): the park holds the turn, the guard
  // removes the comment with a notice saying the parent has to resume first, and what is
  // left beside the park is the removed comment's quotation. So the park stands, and the
  // request in the removed comment is one the person has to make again.
  test("a person's command during a park leaves the park standing", () => {
    expect(hold([machine("CLAIM 5 RUN 7"), machine("WAITING ANSWERS 5"), human("/reviewer")])).toEqual({ kind: "parked" });
  });

  // ...but a remark is not a command. The park stands; the collection happens as
  // promised. (A remark during a park is also the comment the guard may remove.)
  test("a person's remark during a park leaves the park standing", () => {
    expect(hold([machine("WAITING"), human("looks good")])).toEqual({ kind: "parked" });
  });

  // The dispatch marker is an event (`asked`) like a command: a marker nobody
  // answered yet reads as free, because the verifier's wait resolves before the run
  // claims. But once the run claims, the ball is in flight.
  test("a marker's claim closes the free state", () => {
    expect(hold([machine("DISPATCH engineer"), machine("CLAIM 4 RUN 3")])).toEqual({ kind: "in-flight" });
  });

  // `unreadable` is not produced here — a failed thread read never reaches this
  // function, because the caller answers `unreadable` for itself before composing
  // the facts. The hold's own world stays shaped-thread facts in, one answer out.
  test("the hold is only ever asked of a thread that could be read", () => {
    expect(Object.keys(hold([machine("RESULT done BY engineer")]))).toEqual(["kind"]);
  });
});

/**
 * The machinery's notice that preserves a removed person's comment, as a quotation.
 *
 * The guard deleted the comment so it could not name an agent or end a turn; the
 * notice quoting it verbatim must not give that back. Everything in these tests rides
 * on the quoted text being verbatim: it can carry a `/agent` line, or -- if it quoted
 * machinery output -- the tags machinery output carries.
 */
describe("quoted entries", () => {
  const quoted = (body: string): ThreadEntry => ({ body, isHuman: false, quoted: true });

  /**
   * The stubs here mirror the REAL readers' shapes, which the ones at the top of this
   * file deliberately narrow: the ending tag is read ANYWHERE in a body, and a command
   * is ANY line, not the body's start. The quoted text is verbatim, so a tag or a
   * command line sits mid-body where the top stubs cannot see it -- and neither can a
   * test written against them, which would pass for the wrong reason.
   */
  const lineStubs: Omit<TurnReaders, "request" | "now"> = {
    ending: (body) => {
      if (body.includes("atomaton:ended=handoff")) return "handed-off";
      if (body.includes("atomaton:ended=done")) return "returned";
      return "";
    },
    requestedAgent: (body) => {
      for (const raw of body.split("\n")) {
        const line = raw.trim();
        if (line.startsWith("/")) return line.slice(1).split(/\s/)[0]!;
      }
      return "";
    },
    isDispatchMarker: (body) => body.startsWith("DISPATCH"),
    claim: (body) => {
      const m = /atomaton:took=(\d+) run=(\d+)/.exec(body);
      return m ? { ask: Number(m[1]), run: Number(m[2]) } : undefined;
    },
    answeredAsk: (body) => {
      const m = /atomaton:ended=\S+ answers=(\d+)/.exec(body);
      return m ? Number(m[1]) : undefined;
    },
    supersededAsk: (body) => {
      const m = /atomaton:supersede=(\d+)/.exec(body);
      return m ? Number(m[1]) : undefined;
    },
    endingAgent: (body) => /atomaton:agent=(\S+)/.exec(body)?.[1] ?? "",
    wrappedUp: (body) => body.includes("atomaton:handover=wrapped-up"),
    isMachineryHold: (body) => body.includes("atomaton:hold=validation"),
    machineryHold: () => undefined,
    dispatches: (body) => {
      const m = /atomaton:dispatches=(\S+)/.exec(body);
      const value = m?.[1];
      if (value === undefined) return undefined;
      return value === "self" ? { kind: "self" } : value === "0" ? { kind: "body" } : { kind: "comment", id: Number(value) };
    },
  };
  const lineReaders: TurnReaders = { ...lineStubs, request: requestReaderOf(lineStubs), now: Date.now };

  // A `/agent` line inside the quoted text must not name the next agent: that would
  // make the deleted comment the request the fold acts on, handing it back the power
  // the guard removed it to take away.
  test("a quotation does not name the next agent, even when the quoted text carries a command", () => {
    const notice = quoted("A comment was removed. As it was written:\n\n/engineer");
    expect(latestRequest("/reviewer", [at(machine("RESULT handoff")), at(notice)], lineReaders)).toEqual({
      agent: "reviewer",
      claim: { kind: "body", agent: "reviewer" },
    });
  });

  // The quoted text is verbatim: if it quoted machinery output, it carries the tags
  // machinery output carries. Reading the ending before the quotation would take the
  // notice for the turn the quoted text names — which the second assertion shows is
  // what an unquoted copy of the same body does.
  test("a quotation is not an event, even when the quoted text carries an ending tag", () => {
    const notice = quoted("A comment was removed. It said:\n\n<!-- atomaton:ended=done -->");
    const shaped = shapedThread([human("/engineer"), notice], lineReaders);
    expect(shaped.events).toEqual(["asked"]);
    expect(shaped.comments).toHaveLength(2);
    expect(shapedThread([human("/engineer"), { ...notice, quoted: undefined }], lineReaders).events).toEqual([
      "asked",
      "returned",
    ]);
  });

  // The same reasoning for the machinery's hold (#965): a notice quoting a body that
  // carried `atomaton:hold=validation` must not take the hold back up, or the deleted
  // comment's text would speak for the machinery.
  test("a quotation is not a hold, even when the quoted text carries the tag", () => {
    const notice = quoted("A comment was removed. It said:\n\n<!-- atomaton:hold=validation -->");
    expect(shapedThread([notice], lineReaders).events).toEqual([]);
    expect(shapedThread([notice], lineReaders).holder).toBe("person");
    expect(shapedThread([{ ...notice, quoted: undefined }], lineReaders).events).toEqual(["asked"]);
  });
});

/**
 * The answers-request dispatch's comparison (#285): does the ask it quotes still
 * need what it delivers? The cases are the ones the old shape-and-time check got
 * from the thread's newest event; they are now read off the ask's own identity.
 */
describe("askSuperseded", () => {
  /** The comment id rides beside the body; `id` orders the asks. */
  const at = (id: number, entry: ThreadEntry): IdentifiedComment => ({ id, ...entry });

  const A = 101; // the ask the dispatch quotes
  const newer = 200; // any ask newer than A

  test("an unanswered ask with nothing newer goes", () => {
    expect(askSuperseded([at(A, human("/reviewer"))], readers, A, "reviewer")).toBeUndefined();
  });

  test("an ask answered by a hand-off is superseded (#283's hand-off ran the reviewer)", () => {
    // The quoted ask here is the one the run claimed and the hand-off closed: the
    // run's push-validation quotes the run's own ask, and by dispatch time that run
    // has handed off — the wait it was holding is over.
    const thread = [at(9, machine("DISPATCH engineer")), at(10, machine("CLAIM 9 RUN 7")), at(11, machine("RESULT handoff ANSWERS 9"))];
    expect(askSuperseded(thread, readers, 9, "reviewer")).toBe("handed-off");
  });

  test("a hand-off that answered ANOTHER ask leaves the quoted one waiting unless a newer ask is open", () => {
    // The person's command (A) is not the ask the hand-off closed — but the marker
    // ask the hand-off dispatch created (newer) is still open, and THAT supersedes.
    const thread = [
      at(A, human("/reviewer")),
      at(newer, machine("DISPATCH reviewer")),
      at(116, machine("CLAIM 9 RUN 7")),
      at(117, machine("RESULT handoff ANSWERS 9")),
    ];
    expect(askSuperseded(thread, readers, A, "reviewer")).toBe("newer-open-ask");
  });

  // #1299: a newer ask a run has CLAIMED and not answered is not an open request. The
  // older ask is refused — the thread moved past it — but its own fate is not this
  // dispatch's to settle: a claim no ending answers is the dead turn `holdHealed` frees
  // and `claim-turn` retakes (#1207), and closing the older ask there removed the one
  // request that turn could still be re-started for.
  test("a newer ask a run has claimed and not answered is refused without closing the older one", () => {
    const thread = [
      at(A, human("/engineer")),
      at(newer, machine("DISPATCH engineer")),
      at(newer + 1, machine(`CLAIM ${newer} RUN 7`)),
    ];
    expect(askSuperseded(thread, readers, A, "engineer")).toBe("newer-claimed-ask");
    // The same thread once that run ended hands the older ask's fate back to the
    // thread, the way it always did: answered is not claimed.
    const answered = [...thread, at(newer + 2, machine(`RESULT waiting ANSWERS ${newer}`))];
    expect(askSuperseded(answered, readers, A, "engineer")).toBeUndefined();
  });

  test("the dispatched agent's own verdict already on the thread is superseded (#282)", () => {
    // The reviewer claimed the quoted ask and its verdict answers it — the second
    // validation quoting the same ask would re-deliver that judgement.
    const thread = [at(A, human("/reviewer")), at(10, machine("CLAIM 9 RUN 7")), at(11, machine(`RESULT done BY reviewer ANSWERS ${A}`))];
    expect(askSuperseded(thread, readers, A, "reviewer", true)).toBe("own-verdict");
  });

  test("a red CI run refutes the standing verdict and the retry goes", () => {
    const thread = [at(A, human("/reviewer")), at(10, machine("CLAIM 9 RUN 7")), at(11, machine(`RESULT done BY reviewer ANSWERS ${A}`))];
    expect(askSuperseded(thread, readers, A, "reviewer", false)).toBeUndefined();
  });

  test("another agent's verdict on the quoted ask is the fix cycle, and goes", () => {
    const thread = [at(A, human("/engineer")), at(10, machine("CLAIM 9 RUN 7")), at(11, machine(`RESULT done BY engineer ANSWERS ${A}`))];
    expect(askSuperseded(thread, readers, A, "reviewer", true)).toBeUndefined();
  });

  test("a machinery answer with no agent on it reads as the dispatched agent's own", () => {
    const thread = [at(A, human("/reviewer")), at(10, machine("CLAIM 9 RUN 7")), at(11, machine("ENDED done ANSWERS 9"))];
    expect(askSuperseded(thread, readers, 9, "reviewer")).toBe("own-verdict");
  });

  test("a newer ask still open supersedes the quoted one", () => {
    const thread = [at(A, human("/reviewer")), at(newer, human("/engineer"))];
    expect(askSuperseded(thread, readers, A, "reviewer")).toBe("newer-open-ask");
  });

  test("a newer ask that has been answered does not supersede", () => {
    const thread = [
      at(A, human("/reviewer")),
      at(newer, machine("DISPATCH engineer")),
      at(114, machine("CLAIM 9 RUN 7")),
      at(115, machine("RESULT done ANSWERS 9")),
    ];
    expect(askSuperseded(thread, readers, A, "reviewer")).toBe("newer-open-ask");
  });

  test("a newer ask whose own run answered it does not supersede", () => {
    const thread = [
      at(A, human("/reviewer")),
      at(newer, machine("DISPATCH engineer")),
      at(newer + 1, machine(`CLAIM ${newer} RUN 7`)),
      at(newer + 2, machine(`RESULT done BY engineer ANSWERS ${newer}`)),
    ];
    // The newer ask is the marker this dispatch would be a second run FOR, and the
    // engineer's own verdict answered it — checking against THAT ask's id is the
    // form the green re-validation after a push arrives in: the verdict is the
    // engineer's, the dispatch starts the reviewer, and it goes.
    expect(askSuperseded(thread, readers, newer, "reviewer", true)).toBeUndefined();
    // The red retry names the engineer whose verdict CI refuted, and goes.
    expect(askSuperseded(thread, readers, newer, "engineer", false)).toBeUndefined();
    // Unrefuted, the engineer's own verdict stands and a second engineer is refused.
    expect(askSuperseded(thread, readers, newer, "engineer", true)).toBe("own-verdict");
  });

  test("a quotation is read as nothing", () => {
    const notice: IdentifiedComment = {
      id: newer,
      body: "A comment was removed. As it was written:\n\n/engineer",
      isHuman: false,
      quoted: true,
    };
    expect(askSuperseded([at(A, human("/reviewer")), notice], readers, A, "reviewer")).toBeUndefined();
  });
});

/**
 * What became of one ask (#822): the question the machinery asks before taking a
 * person's command off the thread. A command nothing took up and nothing answered is
 * residue — it reads as a request still waiting for its turn, and every later reader
 * treats it as one. `newest` is the arm that is not the thread's to decide: a request
 * with nothing after it may still be claimed, and only a caller that knows better (a
 * validation that concluded, a closed target) takes it down.
 */
describe("askStanding", () => {
  const at = (id: number, entry: ThreadEntry): IdentifiedComment => ({ id, ...entry });

  const A = 101;

  test("a request with nothing after it is still the newest", () => {
    expect(askStanding([at(A, human("/reviewer"))], readers, A)).toBe("newest");
  });

  test("a run that took the ask leaves it claimed — it is the record of work that started", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine(`CLAIM ${A} RUN 7`))];
    expect(askStanding(thread, readers, A)).toBe("claimed");
  });

  test("an ending that names the ask leaves it answered", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine(`RESULT done ANSWERS ${A}`))];
    expect(askStanding(thread, readers, A)).toBe("answered");
  });

  // #827: the site that closes an older command says so on the notice it posts. The
  // closing is a record, not a guess about what the thread did afterwards -- which is
  // what lets the comment stay where its author wrote it (#1289) and still read closed.
  test("a take-down notice's record supersedes the ask it closed", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine(`SUPERSEDE ${A}`))];
    expect(askStanding(thread, readers, A)).toBe("superseded");
  });

  test("the record is read even though the notice carrying it is a quotation", () => {
    // The notice is itself `quoted` (it preserves the removed command inside a fence),
    // so a reader that skipped quotations before collecting would lose the record.
    const notice: IdentifiedComment = { id: 102, body: `SUPERSEDE ${A}`, isHuman: false, quoted: true };
    expect(askStanding([at(A, human("/reviewer")), notice], readers, A)).toBe("superseded");
  });

  test("the record outranks the derived 'a newer command took the turn'", () => {
    const thread = [at(A, human("/reviewer")), at(102, human("/engineer")), at(103, machine(`SUPERSEDE ${A}`))];
    expect(askStanding(thread, readers, A)).toBe("superseded");
  });

  test("a claim on the ask is still the stronger record", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine(`SUPERSEDE ${A}`)), at(103, machine(`CLAIM ${A} RUN 8`))];
    expect(askStanding(thread, readers, A)).toBe("claimed");
  });

  test("an ending on the ask is stronger than the supersession record too", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine(`SUPERSEDE ${A}`)), at(103, machine(`RESULT done ANSWERS ${A}`))];
    expect(askStanding(thread, readers, A)).toBe("answered");
  });

  test("a record naming another ask leaves this one alone", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine("SUPERSEDE 55"))];
    expect(askStanding(thread, readers, A)).toBe("newest");
  });

  test("a newer command on the same node is the reason the older one is behind", () => {
    // #822's repro shape, at the moment the newer command's run claims: the older
    // `/reviewer` is fifteen seconds ahead of the `/engineer` nobody is waiting on.
    const thread = [at(A, human("/reviewer")), at(102, human("/engineer"))];
    expect(askStanding(thread, readers, A)).toBe("newer-ask");
  });

  test("a newer dispatch marker is a newer request too", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine("DISPATCH engineer"))];
    expect(askStanding(thread, readers, A)).toBe("newer-ask");
  });

  test("a newer command that has since been answered is still what took the turn", () => {
    const thread = [
      at(A, human("/reviewer")),
      at(102, human("/engineer")),
      at(103, machine("CLAIM 102 RUN 7")),
      at(104, machine("RESULT done ANSWERS 102")),
    ];
    expect(askStanding(thread, readers, A)).toBe("newer-ask");
  });

  test("no newer request, but the thread acted: it moved past the command", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine("RESULT done ANSWERS 9"))];
    expect(askStanding(thread, readers, A)).toBe("moved-past");
  });

  test("a claim on another ask after it is the machinery moving on", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine("CLAIM 9 RUN 7"))];
    expect(askStanding(thread, readers, A)).toBe("moved-past");
  });

  test("a quotation after it is read as nothing — the notice preserving a removed command is not a command", () => {
    const notice: IdentifiedComment = {
      id: 102,
      body: "A comment was removed. As it was written:\n\n/reviewer",
      isHuman: false,
      quoted: true,
    };
    expect(askStanding([at(A, human("/reviewer")), notice], readers, A)).toBe("newest");
  });

  test("an ask somebody else's run answered does not make this one answered", () => {
    const thread = [at(A, human("/reviewer")), at(102, machine("RESULT done ANSWERS 55"))];
    expect(askStanding(thread, readers, A)).toBe("moved-past");
  });
});

/**
 * The reads that must agree once a handover has been declared failed (#847).
 *
 * A run that stopped before claiming leaves a record saying so — not an ending, because
 * no turn was taken. The failure this pins is the one that follows from that: each of
 * these readers used to be kept honest by the `ended=done` the machinery wrote in the
 * turn's vocabulary instead, so if the new record is not read by ALL of them, one of them
 * keeps saying "a run is working or coming" on a node where nothing is running — the
 * state the guard then acts on by deleting what a person writes next.
 *
 * `WRAPPED <ask> RUN <run>` is the record, as the stubs above read it.
 */
describe("a handover that never completed", () => {
  const asked = human("/engineer");
  const record = machine("WRAPPED 5 RUN 7");
  const thread = [asked, record];

  test("it is a turn event of its own — not the turn's ending", () => {
    expect(events(["/engineer", "WRAPPED 5 RUN 7"])).toEqual(["asked", "wrapped-up"]);
  });

  test("every reader of the ball puts it with the person", () => {
    const shaped = shapedThread(thread, readers);
    expect(whoseTurn(shaped.events)).toBe("person");
    expect(requestOutstanding(shaped.events)).toBe(false);
    expect(shaped.holder).toBe("person");
    expect(shaped.openClaim).toBeUndefined();
    expect(threadHold(shaped.events, shaped.openClaim)).toEqual({ kind: "with-person" });
  });

  /**
   * And the guard stops treating the node as a live run's: a person's comment arriving
   * after the record is kept, which is exactly what the record exists for. Before it,
   * the newest word was the `asked` the dead run was dispatched for, and the guard
   * deleted what the person wrote next.
   */
  test("a person's comment after the record is the person's, not an interruption", () => {
    expect(shapedThread([...thread, human("anything happening?")], readers).comments).toHaveLength(3);
  });

  /**
   * The ask itself is untouched: nothing took it and nothing answered it, so the person's
   * request is still the live one and still theirs to reissue. Reading the machinery's
   * own record as a newer request would say somebody else had asked something.
   */
  test("the ask it failed to hand over is still the newest request, not a newer one", () => {
    const A = 101;
    const settled: IdentifiedComment[] = [
      { id: A, ...asked },
      { id: 102, ...record },
    ];
    expect(askStanding(settled, readers, A)).toBe("newest");
  });
});
