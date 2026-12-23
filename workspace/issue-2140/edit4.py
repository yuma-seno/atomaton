p='src/entrypoints/machinery/patrol-turns.test.ts'
s=open(p).read()
def sub(old,new):
    global s
    assert s.count(old)==1,(old,s.count(old)); s=s.replace(old,new)

sub('''  test("for a validation says no CI run started for the head commit", () => {''','''  test("for a validation says no validation result arrived", () => {''')
sub('''expect(body).toContain("no CI run started for the head commit");''','''expect(body).toContain("no validation result arrived for the head commit");''')

sub('''    ["escalated", escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice" })],
''','')
a=s.index('''    // The escalation a pass writes when it could not record its attempt (#1185)''')
b=s.index('''  ] as const;''',a)
s=s[:a]+s[b:]

sub('''describe("patrolRecords", () => {''','''describe("the patrol's notice to a person gives the turn back", () => {
  const request: IdentifiedComment = { id: 900, body: "<!-- atomaton:dispatch=reviewer -->", isHuman: false };

  for (const [name, recordFailed] of [["after the attempts ran out", false], ["after an unrecorded attempt", true]] as const) {
    test(`${name}, nothing is left asking for a run`, () => {
      const body = escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice", recordFailed, answers: 900 });
      const shaped = shapedThread([request, { id: 1001, body, isHuman: false }], readers);
      expect(shaped.holder).toBe("person");
      expect(requestOutstanding(shaped.events)).toBe(false);
      expect(body).toContain("atomaton:ended=done answers=900 run=0");
      expect(body).toContain("atomaton:llm-context=exclude");
      expect(commandLinesIn(body)).toEqual([]);
    });
  }
});

describe("patrolRecords", () => {''')

sub('''  test("an escalation stands until something moves the thread on", () => {''','''  test("the notice's own ending does not give the chain a fresh budget", () => {
    const notice = entry(5, escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice", answers: 900 }));
    expect(patrolRecords([redispatch(2), redispatch(3), redispatch(4), notice])).toEqual({ attempts: 3, escalated: true });
  });

  test("an escalation stands until something moves the thread on", () => {''')

sub('''    const FAILED = [{ name: "check",''','''    const FAILED = [{ name: "atomaton-check",''')

a=s.index('''    test("whose head already has a check run is left alone", () => {''')
b=s.index('''    // A person's Re-run changes CI's run''',a)
s=s[:a]+'''    const PASSED = [{ name: "atomaton-check", status: "completed", conclusion: "success" }];

    test("whose hold outlived a result on the head is validated again", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { checkRuns: PASSED }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
    });

    test("with no hold and a concluded required check is left alone", () => {
      const r = run(
        PASS,
        pullRequestRules([], { listed: { body: AGENT_BODY, created_at: hoursAgo(3) }, headCommittedAt: hoursAgo(3), checkRuns: PASSED }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    /** A CI run for the head, as the workflow's run listing names it. */
    const ciRun = (status: string) => [
      { name: "Atomaton Check", status, conclusion: status === "completed" ? "success" : null, display_title: `Atomaton Check on ${HEAD}` },
    ];

    for (const [name, comments] of [
      ["a stale hold", [validationHold(902, 2), record(910, "redispatched", 1)]],
      ["no hold", [record(910, "redispatched", 1)]],
    ] as const) {
      test(`with ${name}, a finished CI run and no check on the head gets attempt 2`, () => {
        const r = run(
          PASS,
          pullRequestRules([...comments], {
            listed: { body: AGENT_BODY, created_at: hoursAgo(3) },
            headCommittedAt: hoursAgo(3),
            ciRuns: ciRun("completed"),
          }),
        );
        expect(r.status).toBe(0);
        expect(dispatched(r.ghCalls)).toContain("number=5");
        const recorded = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
        expect(recorded).toContain(`attempt 2 of ${PATROL_ATTEMPT_LIMIT}`);
      });
    }

    test("whose CI is still running on the head is waited for", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { ciRuns: ciRun("in_progress") }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
      expect(posted(r.ghCalls)).toEqual([]);
    });

    test("whose CI has run past six hours is handed to a person", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 7)], { ciRuns: ciRun("in_progress") }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
      const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
      expect(notice).toContain("still unfinished after 6 hours");
      expect(notice).toContain("@alice");
    });

    test("is told to a person once, and the next pass leaves the turn there", () => {
      const spent = [validationHold(902, 3), record(910, "redispatched", 2.5), record(911, "redispatched", 2), record(912, "redispatched", 1.5)];
      const first = run(PASS, pullRequestRules(spent));
      const notice = posted(first.ghCalls).find((body) => body.includes("atomaton:patrol=escalated")) ?? "";
      expect(notice).toContain("atomaton:ended=done answers=902 run=0");

      const thread = [...spent, { id: 1002, body: notice, user: { type: "Bot" }, created_at: hoursAgo(0.5) }];
      const next = run(PASS, pullRequestRules(thread, { listed: { labels: [{ name: "atomaton/in-progress" }] } as never }));
      expect(next.status).toBe(0);
      expect(dispatched(next.ghCalls)).toBeUndefined();
      expect(posted(next.ghCalls)).toEqual([]);
      expect(addedLabels(next.ghCalls)).toContain("atomaton/waiting-for-person");
      expect(addedLabels(next.ghCalls)).not.toContain("atomaton/in-progress");
      // What the comment guard reads: no request is waiting for a run.
      expect(requestOutstanding(shape(thread).events)).toBe(false);
    });

'''+s[b:]

sub('''    test("whose mirror agrees with CI's run is left alone", () => {
      const r = run(
        PASS,
        pullRequestRules([validationHold(902, 2)], { checkRuns: MIRROR_FAILED, ciRuns: CI_RUN_NOW("failure") }),
      );''','''    test("with no hold, whose mirror agrees with CI's run, is left alone", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(3) },
          headCommittedAt: hoursAgo(3),
          checkRuns: MIRROR_FAILED,
          ciRuns: CI_RUN_NOW("failure"),
        }),
      );''')

sub('''  /**
   * The listing the pass walked is one read, and a node can close after it (#1208)''','''  test("an agent's request the patrol gave up on stays with the person on the next pass", () => {
    const spent = afterAttempts(PATROL_ATTEMPT_LIMIT);
    const first = run(PASS, rules(spent));
    const notice = posted(first.ghCalls).find((body) => body.includes("atomaton:patrol=escalated")) ?? "";
    const thread = [...spent, { id: 1002, body: notice, user: { type: "Bot" }, created_at: hoursAgo(0.5) }];
    expect(shape(thread).holder).toBe("person");

    const next = run(PASS, rulesWearing(thread, ["atomaton/in-progress"]));
    expect(dispatched(next.ghCalls)).toBeUndefined();
    expect(posted(next.ghCalls)).toEqual([]);
    expect(addedLabels(next.ghCalls)).not.toContain("atomaton/in-progress");
    expect(requestOutstanding(shape(thread).events)).toBe(false);
  });

  /**
   * The listing the pass walked is one read, and a node can close after it (#1208)''')
open(p,'w').write(s)
