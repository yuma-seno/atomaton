import { describe, expect, test } from "bun:test";
import { eventOf, requestOutstanding, shapedThread, type IdentifiedComment } from "../../domain/work/thread.ts";
import { commandLinesIn } from "../../domain/work/comment-command.ts";
import { readers } from "../../adapters/github/thread.ts";
import {
  escalationBody,
  patrolRecords,
  PATROL_ATTEMPT_LIMIT,
  redispatchRecordBody,
} from "./patrol-turns.ts";
import { makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const REPO = "acme/repo";

/** A GitHub timestamp `hours` before now, as `created_at` carries it. */
function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 3_600_000).toISOString();
}

/** The machinery's dispatch marker: the request shape a failed dispatch leaves behind. */
function marker(id: number, agent: string, hours: number) {
  return {
    id,
    body: `<!-- atomaton:dispatch=${agent} -->\nAtomaton: \`${agent}\` starting on this issue.`,
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/** One of the patrol's own records, as a previous pass wrote it. */
function record(id: number, value: "redispatched" | "escalated", hours: number) {
  return {
    id,
    body: `<!-- atomaton:patrol=${value} -->\n\nAtomaton: the patrol did something. <!-- atomaton:llm-context=exclude -->`,
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/** A person's comment. */
function comment(id: number, body: string, hours: number) {
  return { id, body, user: { type: "User" }, created_at: hoursAgo(hours) };
}

/** An ending: the turn given back to a person, or moved on. */
function ending(id: number, verb: string, answers: number, hours: number) {
  return {
    id,
    body: `<!-- atomaton:ended=${verb} answers=${answers} run=42 -->\n\nAtomaton: the run finished.`,
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/**
 * The fake `gh` for one pass over an issue whose thread is `comments`.
 *
 * The order is the rule the fake applies: the first match wins, so the comments read has
 * to be answered before the node read, which the same path is a prefix of. `extra` sits
 * between them because it is where a test overrides `run list` — the one answer the pass
 * asks three times, once per turn workflow.
 */
function rules(comments: unknown[], extra: FakeGhRule[] = []): FakeGhRule[] {
  return [
    { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5 }]) },
    { match: ["api", "issues/5/comments", "POST"], stdout: "1001" },
    { match: ["api", "issues/5/comments"], stdout: JSON.stringify(comments) },
    // The writes that are not reads of the thread: `comments.ts` posts with
    // `gh issue comment`, and the label writes are `gh label create` / `gh issue edit`.
    { match: ["issue", "comment"], stdout: "" },
    { match: ["label", "create"], stdout: "" },
    { match: ["issue", "edit"], stdout: "" },
    ...extra,
    { match: ["run", "list"], stdout: "[]" },
    // One answer for both readings of the node: `readTargetState` wants `state`, and
    // `resolveNotify` wants the requester, and neither is disturbed by the other's field.
    {
      match: ["api", "issues/5"],
      stdout: JSON.stringify({ state: "open", login: "alice", type: "User", labels: [] }),
    },
    { match: ["workflow", "run"] },
  ];
}

function run(args: string[], ghRules: FakeGhRule[], config: Record<string, unknown> = { patrol: { mode: "on" } }) {
  const configDir = makeConfigDir(config);
  try {
    return runWithFakeGh(scriptPath("patrol-turns.ts"), args, { cwd: configDir, rules: ghRules });
  } finally {
    removeTemp(configDir);
  }
}

const PASS = ["--repo", REPO];

/** The dispatch, if one was made: the `gh workflow run` argv. */
function dispatched(calls: readonly (readonly string[])[]): string | undefined {
  const call = calls.find((candidate) => candidate[0] === "workflow");
  return call === undefined ? undefined : call.join(" ");
}

/** The comments the pass posted, as bodies — `--body` is the one spelling `comments.ts` writes. */
function posted(calls: readonly (readonly string[])[]): string[] {
  return calls.flatMap((call) => {
    const at = call.indexOf("--body");
    return at === -1 ? [] : [call[at + 1] ?? ""];
  });
}

describe("the patrol's record is not a turn event", () => {
  /**
   * The patrol writes into the thread it judges, so its own comment must be invisible to
   * the fold. A record that read as a request would be an ask the next pass found
   * stranded and re-dispatched; one that read as an ending would move the turn. Both
   * failures are silent, and both are answered by the body's shape.
   */
  const markerEntry: IdentifiedComment = {
    id: 900,
    body: "<!-- atomaton:dispatch=reviewer -->",
    isHuman: false,
  };

  const bodies = [
    ["redispatched", redispatchRecordBody("reviewer", 1)],
    ["escalated", escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice" })],
  ] as const;

  for (const [name, body] of bodies) {
    test(`the ${name} record is no turn event, and leaves the thread where it was`, () => {
      const entry: IdentifiedComment = { id: 1001, body, isHuman: false };
      expect(eventOf(entry, readers)).toBeUndefined();

      const shaped = shapedThread([markerEntry, entry], readers);
      // The marker is still the newest word, the ball is still the machinery's, and the
      // request is still outstanding: nothing about the thread moved.
      expect(shaped.comments.map((comment) => comment.id)).toEqual([900, 1001]);
      expect(shaped.holder).toBe("machine");
      expect(requestOutstanding(shaped.events)).toBe(true);
    });

    test(`the ${name} record carries no command line`, () => {
      // A line of the record that a reader would take for `/agent` is a request the pass
      // posted at itself. Checked through the parser every thread reader uses.
      expect(commandLinesIn(body)).toEqual([]);
      expect(body).toContain("atomaton:llm-context=exclude");
    });
  }
});

describe("patrolRecords", () => {
  const entry = (id: number, body: string, isHuman = false): IdentifiedComment => ({ id, body, isHuman });
  const redispatch = (id: number) => entry(id, "<!-- atomaton:patrol=redispatched -->");
  const escalate = (id: number) => entry(id, "<!-- atomaton:patrol=escalated -->");

  test("counts the re-dispatches since the last thing that made progress", () => {
    const records = patrolRecords([entry(1, "/engineer", true), redispatch(2), redispatch(3)]);
    expect(records).toEqual({ attempts: 2, escalated: false });
  });

  test("a person speaking again gives the node a fresh budget", () => {
    const records = patrolRecords([redispatch(2), redispatch(3), entry(4, "/engineer", true)]);
    expect(records.attempts).toBe(0);
  });

  test("a run that took the turn up, or finished, is progress", () => {
    const claimed = entry(4, "<!-- atomaton:took=900 run=42 -->");
    expect(patrolRecords([redispatch(2), redispatch(3), claimed]).attempts).toBe(0);
    // And an ending, which is how a run that did something reports it.
    const ended = entry(5, "<!-- atomaton:ended=done answers=900 run=42 -->");
    expect(patrolRecords([redispatch(2), redispatch(3), ended]).attempts).toBe(0);
  });

  test("an escalation stands until something moves the thread on", () => {
    expect(patrolRecords([redispatch(2), redispatch(3), escalate(4)])).toEqual({
      attempts: 2,
      escalated: true,
    });
    expect(patrolRecords([escalate(4), entry(5, "/engineer", true)])).toEqual({ attempts: 0, escalated: false });
  });

  test("a quotation of a record is somebody else's words, not the patrol's", () => {
    const quoted: IdentifiedComment = {
      id: 9,
      body: "<!-- atomaton:patrol=redispatched -->",
      isHuman: false,
      quoted: true,
    };
    expect(patrolRecords([quoted]).attempts).toBe(0);
  });
});

describe("patrol-turns.ts", () => {
  /**
   * The state the whole pass exists for: an agent was asked for, the dispatch never took,
   * no run is queued or running, and nothing would ever look again.
   */
  test("a stranded ask is re-dispatched, and the attempt is recorded after it", () => {
    // A comment with the id the fake gives the dispatch's own marker, already in the
    // listing. The fake holds no state, so this is how the marker is "visible" to the
    // freshness probe `dispatchRunner` makes after posting it — the same read a real
    // dispatch gets back. Its body is a plain notice, so it is no request of its own.
    const existing = {
      id: 1001,
      body: "Atomaton: a notice that is not a request.",
      user: { type: "Bot" },
      created_at: hoursAgo(4),
    };
    const r = run(PASS, rules([existing, marker(900, "reviewer", 3)]));
    expect(r.status).toBe(0);

    const dispatch = dispatched(r.ghCalls);
    expect(dispatch, "the agent the ask names is started").toBeDefined();
    expect(dispatch).toContain("agent=reviewer");
    expect(dispatch).toContain("number=5");
    expect(dispatch).toContain("type=issue");

    const bodies = posted(r.ghCalls);
    const recordBody = bodies.find((body) => body.includes("atomaton:patrol=redispatched"));
    expect(recordBody, "the attempt is on the thread, where the next pass counts it").toBeDefined();
    // Posted AFTER the dispatch: a record written before a dispatch that then failed would
    // count an attempt nobody made.
    const recordAt = r.ghCalls.findIndex((call) => call.join(" ").includes("patrol=redispatched"));
    const dispatchAt = r.ghCalls.findIndex((call) => call[0] === "workflow");
    expect(recordAt).toBeGreaterThan(dispatchAt);
    expect(r.stderr).not.toContain("could not record");
  });

  /**
   * The grace is the dispatch hold's own (`ASK_RUN_GRACE_MINUTES`), measured from the
   * ask's `created_at`. A pass that acted sooner would dispatch and be refused by its own
   * dispatch, and a pull request's command legitimately shows no run for the whole of a
   * validation.
   */
  test("an ask younger than the grace is left as it is", () => {
    const r = run(PASS, rules([marker(900, "reviewer", 0.1)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  /**
   * The pass after a re-dispatch. The marker that dispatch posted is a new ask with a new
   * clock, so the next pass finds a fresh request at the top of the thread and stops —
   * which is what keeps one stranded turn from being dispatched twice in a row, and what
   * the patrol's own record must not disturb.
   */
  test("a node the last pass re-dispatched is left alone until that dispatch's own clock runs out", () => {
    const r = run(
      PASS,
      rules([marker(900, "reviewer", 3), record(910, "redispatched", 2.9), marker(1002, "reviewer", 0.05)]),
    );
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  test("a run that is queued or running is a run that may still come", () => {
    const live: FakeGhRule = {
      match: ["run", "list"],
      stdout: JSON.stringify([{ databaseId: 7, displayTitle: "reviewer on #5", status: "in_progress" }]),
    };
    const r = run(PASS, rules([marker(900, "reviewer", 3)], [live]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  /**
   * The one rule the dispatch hold's judgement cannot give on its own: a node whose last
   * word gave the turn back to a person is nobody's to start, however stale the request
   * behind that word is. `standingAskVerdict` answers `release` here — the older ask
   * nothing answered looks exactly like a stranded one — so the holder is what stops it.
   */
  test("a node whose turn a run gave back to a person is not started", () => {
    const r = run(PASS, rules([marker(900, "reviewer", 3), ending(901, "done", 890, 2)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    // And not even a run listing was asked for: the pass stopped at the holder.
    expect(r.ghCalls.some((call) => call[0] === "run")).toBe(false);
  });

  /**
   * A validation holds the node while its verdict decides what happens next, and the
   * verdict flow owns the turn. Inherited from `standingAskOn`, which answers no standing
   * ask at all when the newest event is the machinery's hold.
   */
  test("a node a validation holds is left to the verdict", () => {
    const hold = {
      id: 902,
      body: "<!-- atomaton:hold=validation -->\n\nAtomaton: validating this pull request.",
      user: { type: "Bot" },
      created_at: hoursAgo(2),
    };
    const r = run(PASS, rules([marker(900, "reviewer", 3), hold]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  /**
   * Three attempts and no progress is the point at which the machinery stops guessing and
   * says so. The notice mentions the person `notify` resolves, and the labels move the
   * turn onto them, so the state a reader finds is "a person has this" rather than "a
   * request nobody is working on".
   */
  test("after the third re-dispatch a person is told, and the turn moves to them", () => {
    const r = run(
      PASS,
      rules([
        marker(900, "reviewer", 3),
        record(910, "redispatched", 2.5),
        record(911, "redispatched", 2),
        record(912, "redispatched", 1.5),
      ]),
    );
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();

    const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
    expect(notice, "one notice, carrying the record that stops the next one").toBeDefined();
    expect(notice).toContain("@alice");
    expect(notice).toContain(`${PATROL_ATTEMPT_LIMIT} times`);
    expect(r.stderr).not.toContain("could not record");
    const labels = r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "edit").map((call) => call.join(" "));
    expect(labels.some((call) => call.includes("--add-label atomaton/waiting-for-person"))).toBe(true);
  });

  test("a node a person has already been told about is not told again", () => {
    const r = run(
      PASS,
      rules([
        marker(900, "reviewer", 3),
        record(910, "redispatched", 2.5),
        record(911, "redispatched", 2),
        record(912, "redispatched", 1.5),
        record(913, "escalated", 1),
      ]),
    );
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  /**
   * A person's turn is nobody's: the ball is theirs and the pass must not see it at all.
   */
  test("a node with no request and a person's last word is left alone", () => {
    const r = run(PASS, rules([comment(900, "I will look at this tomorrow.", 3)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(r.ghCalls.some((call) => call[0] === "run")).toBe(false);
  });

  /**
   * The switch a project turns the pass off with. Not by deleting the workflow — that
   * file belongs to the release — so the run has to read it and stop before it lists
   * anything.
   */
  test("`patrol.mode: off` lists nothing and starts nothing", () => {
    const r = run(PASS, rules([marker(900, "reviewer", 3)]), { patrol: { mode: "off" } });
    expect(r.status).toBe(0);
    expect(r.ghCalls).toEqual([]);
  });
});
