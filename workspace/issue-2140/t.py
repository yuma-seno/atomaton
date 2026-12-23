p="src/entrypoints/machinery/patrol-turns.test.ts"
s=open(p).read()
a=s.index('    /** A CI run for the head, as the workflow\'s run listing names it. */')
b=s.index('    // A person\'s Re-run changes CI\'s run',a)
seg=s[a:b].replace("const ciRun = ","const listedCiRun = ").replace("ciRuns: ciRun(","ciRuns: listedCiRun(")
s=s[:a]+seg+s[b:]
anchor='    test("is validated again for its head commit, and the attempt is recorded", () => {'
assert s.count(anchor)==1
s=s.replace(anchor,'''    // The pending check a died validation leaves on the head is not work in progress: the
    // patrol does not sit out the six hours on it.
    test("a waiting check left on the head does not hold back the next attempt", () => {
      const r = run(
        PASS,
        pullRequestRules([validationHold(902, 2), record(910, "redispatched", 1)], {
          checkRuns: [waiting(0.2)],
          ciRuns: [ciRun("completed", "success")],
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("ci_run=4242");
      const recorded = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(recorded).toContain(`attempt 2 of ${PATROL_ATTEMPT_LIMIT}`);
    });

    test("a waiting check is handed to a person after the last attempt, and left there", () => {
      const spent = [validationHold(902, 3), record(910, "redispatched", 2.5), record(911, "redispatched", 2), record(912, "redispatched", 1.5)];
      const options = { checkRuns: [waiting(2)], ciRuns: [ciRun("completed", "success")] };
      const first = run(PASS, pullRequestRules(spent, options));
      expect(dispatched(first.ghCalls)).toBeUndefined();
      const notice = posted(first.ghCalls).find((body) => body.includes("atomaton:patrol=escalated")) ?? "";
      expect(notice).toContain("atomaton:ended=done answers=902 run=0");

      const thread = [...spent, { id: 1002, body: notice, user: { type: "Bot" }, created_at: hoursAgo(0.5) }];
      const next = run(PASS, pullRequestRules(thread, { ...options, listed: { labels: [{ name: "atomaton/in-progress" }] } as never }));
      expect(next.status).toBe(0);
      expect(dispatched(next.ghCalls)).toBeUndefined();
      expect(posted(next.ghCalls)).toEqual([]);
      expect(addedLabels(next.ghCalls)).toContain("atomaton/waiting-for-person");
      expect(addedLabels(next.ghCalls)).not.toContain("atomaton/in-progress");
    });

'''+anchor)
open(p,"w").write(s)
