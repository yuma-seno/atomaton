import io, sys

P = "src/entrypoints/machinery/validate-pull-request.test.ts"
src = io.open(P, encoding="utf-8").read()

def rep(old, new):
    global src
    n = src.count(old)
    if n != 1:
        sys.exit(f"FAIL count={n} for:\n{old}")
    src = src.replace(old, new)

# The shared red fixture, next to the run fixture it is made of.
rep('''  interface Validation {''',
'''  /**
   * The red-verdict fixture: a commit whose CI already concluded failure, and whose
   * re-dispatch concludes failure again.
   *
   * Both halves matter since #811. A failure is no longer adopted, so a red conclusion
   * can only arrive from a run the validation itself dispatched -- and the failed run
   * already on the commit is the shape the reported incident had.
   */
  const redVerdict = { existing: ciActionRun("completed", "failure"), poll: ciActionRun("completed", "failure") };

  interface Validation {''')

rep('''    const v = runValidation(ciActionRun("completed", "success"), true);''',
    '''    const v = runValidation({ existing: ciActionRun("completed", "success") });''')

rep('''    const v = runValidation(ciActionRun("completed", "success", "pull_request"), true);''',
    '''    const v = runValidation({ existing: ciActionRun("completed", "success", "pull_request") });''')

rep('''    const v = runValidation(ciActionRun("completed", "action_required", "pull_request"), true);''',
    '''    const v = runValidation({ existing: ciActionRun("completed", "action_required", "pull_request") });''')

rep('''    const v = runValidation(undefined, true);''',
    '''    const v = runValidation();''')

rep('''    const v = runValidation(ciActionRun("in_progress", null), true);''',
    '''    const v = runValidation({ existing: ciActionRun("in_progress", null) });''')

rep('''    const v = runValidation(undefined, false);''',
    '''    const v = runValidation({ asked: false });''')

rep('''    const v = runValidation(ciActionRun("completed", "success"), true, [
      { id: 1, body: "<!-- atomaton:dispatch=engineer -->\\nAtomaton: `engineer` starting.", user: { type: "Bot" } },
      { id: 2, body: "<!-- atomaton:took=1 run=4 -->", user: { type: "Bot" } },
    ]);''',
'''    const v = runValidation({
      existing: ciActionRun("completed", "success"),
      thread: [
        { id: 1, body: "<!-- atomaton:dispatch=engineer -->\\nAtomaton: `engineer` starting.", user: { type: "Bot" } },
        { id: 2, body: "<!-- atomaton:took=1 run=4 -->", user: { type: "Bot" } },
      ],
    });''')

rep('''  test("a red verdict posts its brief and nothing else", () => {
    const v = runValidation(ciActionRun("completed", "failure"), true);''',
'''  test("a red verdict posts its brief and nothing else", () => {
    const v = runValidation({ ...redVerdict });''')

rep('''    const v = runValidation(
      ciActionRun("completed", "failure"),
      true,
      [{ id: 1, body: "/engineer", user: { type: "User" } }],
      ["engineer"],
    );''',
'''    const v = runValidation({
      ...redVerdict,
      thread: [{ id: 1, body: "/engineer", user: { type: "User" } }],
      agents: ["engineer"],
    });''')

# A script-level test for #811 goes beside the red-verdict tests.
rep('''  /**
   * Red meets the same gate as green, through the whole script (#616).''',
'''  /**
   * #811, through the whole script: the failure a commit already carries is not the
   * answer. Reusing it is what left a pull request red after the default branch it
   * depends on was fixed, because the head does not move when the default branch does --
   * a person re-ran the old job by hand to get past it. So CI is dispatched again.
   */
  test("a failed run on the head is re-asked instead of reused", () => {
    const v = runValidation({ ...redVerdict });
    expect(dispatchedCi(v.ghCalls), "the old failure is not reused").toBe(true);
    expect(v.stderr).not.toContain("reusing CI run");
    expect(v.stderr).toContain("concluded failure");
    expect(v.out.conclusion).toBe("failure");
  }, WAIT);

  /**
   * Red meets the same gate as green, through the whole script (#616).''')

rep('''      const v = runValidation(ciActionRun("completed", "failure"), true, [], [], [], {
        "src/marked.ts": `const a = 1;\\n${MARKED}`,
      });''',
'''      const v = runValidation({
        ...redVerdict,
        headTree: { "src/marked.ts": `const a = 1;\\n${MARKED}` },
      });''')

rep('''      const v = runValidation(undefined, true, [], [], [], { "src/marked.ts": MARKED });''',
    '''      const v = runValidation({ headTree: { "src/marked.ts": MARKED } });''')

rep('''      const v = runValidation(
        ciActionRun("completed", "failure"),
        true,
        [],
        [],
        [required, { match: ["POST", "check-runs"], stdout: "{}" }],
        { "src/marked.ts": MARKED },
      );''',
'''      const v = runValidation({
        ...redVerdict,
        extraRules: [required, { match: ["POST", "check-runs"], stdout: "{}" }],
        headTree: { "src/marked.ts": MARKED },
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), true, [], [], [], {
        "docs/guide.md": MARKED,
      });''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        headTree: { "docs/guide.md": MARKED },
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "failure"), true, [], [], [], {
        "README.md": "Resolve the `<<<<<<< ours` lines first.\\n",
      });''',
'''      const v = runValidation({
        ...redVerdict,
        headTree: { "README.md": "Resolve the `<<<<<<< ours` lines first.\\n" },
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 502", attempt: 1 },
        { match: ["POST", "check-runs"], stdout: "{}" },
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 502", attempt: 1 },
          { match: ["POST", "check-runs"], stdout: "{}" },
        ],
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        listed([listedRun(11, "failure")]),
        { match: ["--method", "PATCH"], stdout: "{}" },
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          listed([listedRun(11, "failure")]),
          { match: ["--method", "PATCH"], stdout: "{}" },
        ],
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        listed([
          listedRun(11, "failure"),
          listedRun(12, "failure", "atomaton-mirror"),
          listedRun(13, "success", "atomaton-mirror"),
          // A job's own run: `external_id` is its UUID, and it is not this script's to write.
          listedRun(99, "success", "b6b1f2d4-0000-4000-8000-000000000000"),
        ]),
        { match: ["--method", "PATCH"], stdout: "{}" },
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          listed([
            listedRun(11, "failure"),
            listedRun(12, "failure", "atomaton-mirror"),
            listedRun(13, "success", "atomaton-mirror"),
            // A job's own run: `external_id` is its UUID, and it is not this script's to write.
            listedRun(99, "success", "b6b1f2d4-0000-4000-8000-000000000000"),
          ]),
          { match: ["--method", "PATCH"], stdout: "{}" },
        ],
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        listed([listedRun(11, "success")]),
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [required, listed([listedRun(11, "success")])],
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        listed([]),
        { match: ["POST", "check-runs"], stdout: "{}" },
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [required, listed([]), { match: ["POST", "check-runs"], stdout: "{}" }],
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        { match: ["repos/o/r/commits/", "filter=all"], code: 1, stdout: "HTTP 404: Not Found" },
        { match: ["POST", "check-runs"], stdout: "{}" },
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [
          required,
          { match: ["repos/o/r/commits/", "filter=all"], code: 1, stdout: "HTTP 404: Not Found" },
          { match: ["POST", "check-runs"], stdout: "{}" },
        ],
      });''')

rep('''      const v = runValidation(ciActionRun("completed", "success"), false, [], [], [
        required,
        { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 500" },
      ]);''',
'''      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        asked: false,
        extraRules: [required, { match: ["POST", "check-runs"], code: 1, stdout: "HTTP 500" }],
      });''')

io.open(P, "w", encoding="utf-8").write(src)
print("ok")
