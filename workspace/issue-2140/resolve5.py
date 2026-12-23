import re
p="src/entrypoints/machinery/patrol-turns.test.ts"
s=open(p).read()
pat=re.compile(r"<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> refs/remotes/origin/main\n",re.S)
assert len(pat.findall(s))==4
s=pat.sub(lambda m:m[2],s)
mine='''    const PASSED = [{ name: "atomaton-check", status: "completed", conclusion: "success", external_id: "atomaton-mirror", completed_at: hoursAgo(1) }];

    test("whose hold outlived a verdict on the head is validated again", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { checkRuns: PASSED }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
    });

    test("with no hold and a verdict on the head is left alone", () => {
      const r = run(
        PASS,
        pullRequestRules([], { listed: { body: AGENT_BODY, created_at: hoursAgo(3) }, headCommittedAt: hoursAgo(3), checkRuns: PASSED }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

'''
a="    /** A CI run for the head, as the workflow's run listing names it. */\n"
assert s.count(a)==1
s=s.replace(a,mine+a)
open(p,"w").write(s)
p="src/entrypoints/machinery/validate-pull-request.ts"
