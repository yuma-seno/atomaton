p='src/entrypoints/machinery/decide-turn-ending.test.ts'
s=open(p).read()
a='import { linkHistoryRule, parseGithubOutput, runWithFakeGh,'
assert a in s
s=s.replace(a,'import { linkHistoryRule, parseGithubOutput, postedBody, runWithFakeGh,')
s+='''
/**
 * #2211: an answer handing work to an agent over a red required check, carried through one
 * thread — the result comment, then the ending and dispatch read off what it posted, then
 * the step that reports a run which left no ending.
 */
describe("a hand-off over a red check, from the result comment to the dispatch", () => {
  const claimedAsk = {
    id: 810,
    body:
      "<!-- atomaton:llm-context=exclude -->\\n<!-- atomaton:dispatch=reviewer -->\\n" +
      `Atomaton: \\`reviewer\\` starting on this pull request.\\n<!-- atomaton:took=810 run=${RUN_ID} -->`,
    created_at: "2024-01-01T00:00:00Z",
    user: { type: "Bot" },
  };
  const activeRun: FakeGhRule = {
    match: ["actions/runs?head_sha=abc1234"],
    stdout: JSON.stringify({ workflow_runs: [{ name: "Validate", status: "in_progress" }] }),
  };
  const rulesRefused: FakeGhRule = { match: ["rules/branches/main"], code: 1, stdout: "boom" };
  const post: FakeGhRule = { match: ["comments", "POST"], stdout: "900" };
  const red = checkRuns("completed", "failure");

  function postAnswer(rules: FakeGhRule[]): string {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-handoff-"));
    try {
      const answer = join(dir, "answer.txt");
      const output = join(dir, "out");
      writeFileSync(answer, "/engineer\\nBring the base in and push.");
      writeFileSync(output, "");
      const r = runWithFakeGh(
        scriptPath("post-result-comment.ts"),
        ["--number", NODE, "--type", "pr", "--agent", "reviewer", "--ask", "810", "--run-id", RUN_ID,
          "--reported", "true", "--run-url", "http://example.com/run/1", "--output", answer],
        { env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output }, rules },
      );
      expect(r.status, r.stderr).toBe(0);
      const posted = r.ghCalls.filter((call) => call.includes("--method") && call.includes("POST"));
      expect(posted, r.stderr).toHaveLength(1);
      return postedBody(posted[0]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("is posted and dispatched while another run is on the head, with no missing-ending notice", () => {
    const head = [PR_VIEW, BRANCH_RULES, red, activeRun];
    const body = postAnswer([thread(claimedAsk), ...head, post]);
    expect(body).toContain(`<!-- atomaton:ended=handoff answers=810 run=${RUN_ID} -->`);

    const after = thread(claimedAsk, { id: 900, body, created_at: "2024-01-01T00:00:01Z", user: { type: "Bot" } });
    const decided = run(["--outcome", "success", "--reported", "true"], [after, ...head], "pr");
    expect(decided.out.ended, decided.stderr).toBe("handed-off");
    expect(decided.out.dispatch_to).toBe("engineer");

    const closing = runWithFakeGh(
      scriptPath("report-cancelled-run.ts"),
      ["--number", NODE, "--agent", "reviewer", "--ask", "810", "--run-id", RUN_ID],
      { env: { GITHUB_REPOSITORY: "owner/repo" }, rules: [after, ...head, post] },
    );
    expect(closing.status, closing.stderr).toBe(0);
    expect(closing.ghCalls.filter((call) => call.includes("POST"))).toHaveLength(0);
  });

  test("is posted when the merge signals cannot be read and the check has concluded", () => {
    expect(postAnswer([thread(claimedAsk), PR_VIEW, rulesRefused, red, post])).toContain("/engineer");
  });
});
'''
open(p,'w').write(s)

p='src/domain/work/turn-standing.test.ts'
anchor='    test("a pull request nobody could read waits for a validation to read it again", () => {'
s=open(p).read()
assert s.count(anchor)==1
s=s.replace(anchor,'''    test("a hand-off over a red check goes now, even with a run on the head", () => {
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

'''+anchor)
open(p,'w').write(s)
