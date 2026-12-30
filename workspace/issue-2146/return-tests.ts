
/**
 * A sub-issue returned unfinished (#2434): #5, under #3, needs #20. The parent learns of
 * it and cannot be concluded over it.
 */
describe("return_to_parent", () => {
  const launched = {
    id: 1,
    user: { type: "Bot" },
    body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->",
  };
  const unfinishedMark = { id: 2, user: { type: "Bot" }, body: "Returned.\n<!-- atomaton:unfinished=20 -->" };
  const comments = (number: number, list: unknown[]): FakeGhRule => ({
    match: ["api", `issues/${number}/comments`, "--paginate"],
    stdout: JSON.stringify(list),
  });
  const issueState = (number: number, extra: Record<string, unknown> = { state: "open" }): FakeGhRule => ({
    match: ["api", `repos/owner/repo/issues/${number}`],
    notMatch: ["comments"],
    stdout: JSON.stringify({ body: "", ...extra }),
  });
  /** #3's sub-issues as they read once #5 is closed. */
  const closedUnder3 = () =>
    issueLinksGraphql(3, { children: [{ number: 5, state: "CLOSED", stateReason: "NOT_PLANNED" }] });
  /** #5 with one open pull request. */
  const linksOf5: FakeGhRule = {
    match: ["graphql", "number=5"],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: [] },
            closedByPullRequestsReferences: { nodes: [{ number: 8, title: "work", state: "OPEN", merged: false, body: "" }] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  };

  async function call(
    name: string,
    args: Record<string, unknown>,
    rules: FakeGhRule[],
    env: Record<string, string> = {},
    prepare: (work: string) => void = () => {},
  ) {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-return-"));
    const log = join(dir, "gh.log");
    const configDir = machineryRootWithAgents(["engineer", "atomaton"]);
    try {
      prepare(work);
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 90, method: "tools/call", params: { name, arguments: args } },
        {
          TYPE: "issue",
          NUMBER: "5",
          ...fakeGhSeam(),
          ATOMATON_RUN_DIR: dir,
          ATOMATON_MACHINERY_ROOT: configDir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify(rules),
          ...env,
        },
        work,
      );
      const calls = existsSync(log)
        ? readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[])
        : [];
      const closes = calls.filter((c) => (c[0] === "issue" || c[0] === "pr") && c[1] === "close");
      return { result: r.result, text: r.result.content[0].text as string, calls, closes, writes: commentWrites(calls) };
    } finally {
      removeTemp(dir);
      removeTemp(root);
      rmSync(configDir, { recursive: true, force: true });
    }
  }

  const returnRules = (needs: Record<string, unknown> = { state: "open" }): FakeGhRule[] => [
    ...closedUnder3(),
    linksOf5,
    linkHistoryRule(20, null),
    comments(5, [launched, unfinishedMark]),
    { match: ["issues/3/comments", "POST"], stdout: "999" },
    comments(3, [{ id: 999, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=atomaton -->" }]),
    issueState(3),
    issueState(20, needs),
    { match: ["issue", "comment", "--repo"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
    { match: ["pr", "close"], stdout: "" },
    { match: ["issue", "close"], stdout: "" },
    { match: ["workflow", "run"], stdout: "" },
  ];
  const returning = { needs: 20, summary: "Half is done; the rest needs the fix." };

  for (const [what, needs] of [
    ["open", { state: "open" }],
    ["already completed", { state: "closed", state_reason: "completed" }],
  ] as const) {
    test(`closes the sub-issue with its branch kept and wakes the parent, naming it unfinished (needed issue ${what})`, async () => {
      const r = await call("return_to_parent", returning, returnRules(needs));
      expect(r.result.isError, r.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });

      expect(r.closes.map((c) => c.slice(0, 3).join(" "))).toEqual(["pr close 8", "issue close 5"]);
      expect(r.closes[1]).toContain("not planned");
      expect(r.calls.some((c) => c.includes("--delete-branch") || c.includes("DELETE"))).toBe(false);

      expect(r.writes[0]).toMatchObject({ number: "5" });
      expect(r.writes[0]!.body).toContain("<!-- atomaton:unfinished=20 -->");
      const onParent = r.writes.filter((w) => w.number === "3").map((w) => w.body).join("\n");
      expect(onParent).toContain("**Unfinished sub-issue #5** (needs #20)");
      expect(onParent).toContain("#5 (needs #20)");
      expect(onParent).toContain(returning.summary);
      expect(r.calls.some((c) => c.includes("workflow") && c.includes("number=3"))).toBe(true);
    }, 30_000);
  }

  test("from a pull request's run it returns the issue the pull request delivers", async () => {
    const prLinks: FakeGhRule = {
      match: ["graphql", "number=8"],
      stdout: JSON.stringify({
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "PullRequest",
              closingIssuesReferences: { nodes: [{ number: 5, title: "the task", state: "OPEN" }] },
            },
          },
        },
      }),
    };
    const r = await call("return_to_parent", returning, [prLinks, ...returnRules()], { TYPE: "pr", NUMBER: "8" });
    expect(r.result.isError, r.text).toBeFalsy();
    expect(r.result._meta).toEqual({ session_ends: true });
    expect(r.closes.map((c) => c.slice(0, 3).join(" "))).toEqual(["pr close 8", "issue close 5"]);
    expect(r.writes.map((w) => w.number)).toContain("8");
  }, 30_000);

  const refusals: {
    when: string;
    says: string;
    needs?: number;
    rules?: FakeGhRule[];
    prepare?: (work: string) => void;
  }[] = [
    { when: "the issue is a root", says: "wait_for_issue", rules: [linkHistoryRule(5, null)] },
    { when: "no agent launched the sub-issue", says: "No agent launched #5", rules: [comments(5, [])] },
    {
      when: "there are uncommitted changes",
      says: "uncommitted",
      prepare: (work) => writeFileSync(join(work, "value.txt"), "edited\n"),
    },
    {
      when: "there are unpushed commits",
      says: "not pushed",
      prepare: (work) => {
        writeFileSync(join(work, "value.txt"), "edited\n");
        git(work, "-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-am", "local");
      },
    },
    {
      when: "a launched sub-issue below is open",
      says: "still open",
      rules: [...issueLinksGraphql(5, { parent: 3, children: [{ number: 6 }] }), comments(6, [launched])],
    },
    { when: "the needed number is a pull request", says: "is a pull request", rules: [issueState(20, { state: "open", is_pr: true })] },
    { when: "the needed issue is a sub-issue", says: "is a sub-issue of #19", rules: [linkHistoryRule(20, 19), linkHistoryRule(19, null)] },
    { when: "the needed issue is the root of its own tree", says: "own tree", needs: 3 },
    {
      when: "the needed issue was closed without being completed",
      says: "without being completed",
      rules: [issueState(20, { state: "closed", state_reason: "not_planned" })],
    },
  ];
  for (const refusal of refusals) {
    test(`refuses, writing nothing, when ${refusal.when}`, async () => {
      const r = await call(
        "return_to_parent",
        { ...returning, needs: refusal.needs ?? 20 },
        [...(refusal.rules ?? []), ...returnRules()],
        {},
        refusal.prepare,
      );
      expect(r.result.isError).toBe(true);
      expect(r.text).toContain(refusal.says);
      expect(r.writes).toEqual([]);
      expect(r.closes).toEqual([]);
    });
  }

  /** #3, opened by a person, with #5 closed under it. */
  const parentRules = (onFive: unknown[]): FakeGhRule[] => [
    ...closedUnder3(),
    comments(5, onFive),
    comments(3, []),
    { match: ["matching-refs"], stdout: "[]" },
    { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: false, login: "alice" } }) },
    issueState(3),
    { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/3#issuecomment-1" },
  ];
  const onParent = { NUMBER: "3" };

  for (const force of [false, true]) {
    test(`a person-opened parent is not concluded over an unfinished sub-issue (force: ${force})`, async () => {
      const r = await call("request_close_issue", { summary: "Done.", force }, parentRules([launched, unfinishedMark]), onParent);
      expect(r.result.isError).toBe(true);
      expect(r.text).toContain("#5 (needs #20)");
      expect(r.text).toContain("close_sub_issue");
      expect(r.writes).toEqual([]);
    });
  }

  test("a parent with an unfinished sub-issue opens no pull request", async () => {
    const r = await call("create_pr", { title: "Deliver", reviewer: "" }, parentRules([unfinishedMark]), onParent);
    expect(r.result.isError).toBe(true);
    expect(r.text).toContain("#5 (needs #20)");
    expect(r.calls.some((c) => c[0] === "pr" && c[1] === "create")).toBe(false);
  });

  test("close_sub_issue withdraws an unfinished sub-issue, leaving the reason and the record", async () => {
    const r = await call(
      "close_sub_issue",
      { issue: 5, reason: "Not wanted any more." },
      [...parentRules([launched, unfinishedMark]), issueState(5, { state: "closed", state_reason: "not_planned" })],
      onParent,
    );
    expect(r.result.isError, r.text).toBeFalsy();
    expect(r.writes).toHaveLength(1);
    expect(r.writes[0]).toMatchObject({ number: "5" });
    expect(r.writes[0]!.body).toContain("Not wanted any more.");
    expect(r.writes[0]!.body).toContain("<!-- atomaton:unfinished-lifted=withdrawn -->");
  });

  test("a withdrawn sub-issue does not hold its parent", async () => {
    const withdrawn = { id: 3, user: { type: "Bot" }, body: "Not wanted.\n\n<!-- atomaton:unfinished-lifted=withdrawn -->" };
    const r = await call("request_close_issue", { summary: "Done." }, parentRules([launched, unfinishedMark, withdrawn]), onParent);
    expect(r.result.isError, r.text).toBeFalsy();
    expect(r.writes.map((w) => w.number)).toEqual(["3"]);
  });
});
