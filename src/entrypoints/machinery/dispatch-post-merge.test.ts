import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { commentWrites, makeConfigDir, runWithFakeGh, scriptPath, linkHistoryRule, unlinkedIssue } from "./testing/harness.ts";
import { LLM_CONTEXT_TAG, STOP_TAG } from "../../adapters/github/tags.ts";
import { readers } from "../../adapters/github/thread.ts";
import { stopOnPrCloseBody } from "./stop-on-pr-close.ts";
import { wasLaunched } from "../../domain/work/thread.ts";

const subIssuesOf = (children: number[]): string =>
  JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: {
          __typename: "Issue",
          subIssues: { nodes: children.map((number) => ({ number })) },
          closedByPullRequestsReferences: { nodes: [] },
          timelineItems: { nodes: [] },
        },
      },
    },
  });

/**
 * `dispatch-post-merge.ts` is the workflow half of the post-merge judgement: it reads
 * the same two body tags `merge_pr` reads, applies the same
 * `decidePostMergeHandoff`, and dispatches the same `dispatchPostMergeAgent`. The
 * tests here pin that it decides the same way the tool does — a person's merge used to
 * skip the judgement entirely, aggregating the parent with the sub-issue still open.
 *
 * Its answer is written to `$GITHUB_OUTPUT` as `reinvoked=`, which is what the
 * aggregate job's `if:` reads, so that is what these assert.
 */
function run(
  body: string,
  rules: { match: string[]; notMatch?: string[]; stdout?: string; code?: number }[],
  options: { thread?: (string | { body: string; type: string })[]; payload?: string } = {},
) {
  const configDir = makeConfigDir({});
  const outDir = mkdtempSync(join(tmpdir(), "atomaton-post-merge-"));
  const outputFile = join(outDir, "github_output");
  try {
    // The merged node, as the script reads it (#1149): its own statement, and its thread
    // newest first. `payload` is what the closed event carried — no longer read, and the
    // test below that puts the tags there proves it.
    const node = [
      { match: ["pr", "view", "20", "body"], stdout: JSON.stringify({ body }) },
      {
        match: ["api", "issues/20/comments", "--paginate"],
        stdout: JSON.stringify(
          (options.thread ?? []).map((entry, index) => ({
            id: 900 + index,
            body: typeof entry === "string" ? entry : entry.body,
            user: { type: typeof entry === "string" ? "Bot" : entry.type },
          })),
        ),
      },
    ];
    const result = runWithFakeGh(scriptPath("dispatch-post-merge.ts"), [], {
      cwd: configDir,
      rules: [...node, ...rules],
      env: {
        PR_NUMBER: "20",
        OWNER: "owner",
        REPO: "repo",
        GITHUB_OUTPUT: outputFile,
        ...(options.payload === undefined ? {} : { PR_BODY: options.payload }),
      },
    });
    const output = readFileSync(outputFile, "utf8");
    return { ...result, output };
  } finally {
    rmSync(configDir, { recursive: true, force: true });
    rmSync(outDir, { recursive: true, force: true });
  }
}

const open = { match: ["api", "issues/"], stdout: JSON.stringify({ state: "open" }) };
const closed = { match: ["api", "issues/"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) };

/** Pull request 20 as GitHub reads it once merged. */
const MERGED_PR = [
  {
    match: ["api", "repos/owner/repo/issues/20"],
    notMatch: ["comments"],
    stdout: JSON.stringify({ state: "closed", pull_request: { merged_at: "2026-01-01T00:00:00Z" } }),
  },
];

/** A PR body from an issue run: the two tags `create_pr` injects. */
const PARENT = "<!-- atomaton:parent-issue=17 -->";
const ORIGIN = "<!-- atomaton:origin-agent=engineer -->";

const BODY = [
  "<!-- atomaton:parent-issue=17 -->",
  "<!-- atomaton:origin-agent=engineer -->",
  "Closes #17",
].join("\n");

describe("dispatch-post-merge.ts", () => {
  // #2073: held, so neither the agent is started nor the aggregate job runs in its place.
  test("a parent with a working sub-issue is left alone", () => {
    const links = (number: number, children: number[]) => ({
      match: ["graphql", `number=${number}`],
      stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: {
        __typename: "Issue", subIssues: { nodes: children.map((n) => ({ number: n })) }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] },
      } } } }),
    });
    const launched = { id: 700, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->" };
    const r = run(BODY, [
      links(17, [18]),
      linkHistoryRule(18, 17),
      linkHistoryRule(17, null),
      links(18, []),
      { match: ["api", "issues/18/comments"], stdout: JSON.stringify([launched]) },
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      { match: ["api", "issues/17/comments", "--paginate"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]) },
      { match: ["workflow", "run"] },
      open,
    ]);
    expect(r.status, r.stderr).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(false);
  });

  test("re-invokes the origin agent when the parent is open", () => {
    const r = run(BODY, [
      ...unlinkedIssue(17),
      // The trigger comment, then the dispatch. `dispatchRunner` posts its marker
      // (`--jq .id`), reads the thread to confirm it (`--paginate`), then dispatches.
      // The thread read must SHOW the marker id 555: that is the freshness probe, and
      // a read that omits it is refused as `unconfirmed`.
      //
      // The specific comment rules come BEFORE the state rule: the fake takes the
      // first match, and the state rule's `["api", "issues/"]` is a substring of every
      // comment path here.
      linkHistoryRule(17, null),
      { match: ["graphql", "number=17"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { __typename: "Issue", subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] } } } } }) },
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      { match: ["api", "issues/17/comments", "--paginate"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]) },
      { match: ["issue", "comment"] },
      { match: ["workflow", "run"] },
      open,
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    const dispatch = r.ghCalls.find((c) => c[0] === "workflow" && c[1] === "run") ?? [];
    expect(dispatch.join(" ")).toContain("agent=engineer");
    expect(dispatch.join(" ")).toContain("number=17");
    // One comment, two roles: the directive the re-invoked run reads is also the
    // dispatch marker, and its id is the ask the run claims. No second marker was
    // posted beside it, and the directive stays `include`.
    const comments = r.ghCalls.filter((c) => c.some((a) => a.includes("issues/17/comments")) && c.includes("POST"));
    expect(comments).toHaveLength(1);
    const body = comments[0]?.[comments[0].indexOf("-f") + 1] ?? "";
    expect(body).toContain("atomaton:llm-context=include");
    expect(body).toContain("atomaton:dispatch=engineer");
    expect(body).toContain("merged");
    expect(dispatch.join(" ")).toContain("ask=555");

    // The same body through the readers a restarting run meets it with, rather than
    // through the assertion above alone. Both halves of the one comment have to hold
    // at once: the machinery has to see a dispatch marker (that is what makes the
    // restart recorded -- `wasLaunched`, the fact `/resume` and the aggregation gate
    // read), and the context reader has to see `include` (that is what makes it the
    // run's first user message).
    const entry = [{ body, isHuman: false }];
    expect(readers.isDispatchMarker(body)).toBe(true);
    expect(wasLaunched(entry, readers)).toBe(true);
    expect(LLM_CONTEXT_TAG.readProse(body)).toBe("include");
    // The marker names the agent, so `requestedAgent` answers "engineer" for this
    // body -- the standing request the restart took up, one comment carrying ask,
    // marker, and directive at once.
    expect(readers.requestedAgent(body)).toBe("engineer");
  });

  /**
   * The payload's copy is not the record (#1149).
   *
   * A workflow event carries the pull request's body as it was when the event fired. The
   * tags are read from the node now — its thread, then the statement it was opened with —
   * so a body that only the PAYLOAD has names nobody, and a tag on the thread is found
   * even though the body it was written to says nothing.
   */
  test("does not decide on the payload's copy of the body", () => {
    const r = run("just a body with no tags", [{ match: ["api", "issues/"] }], { payload: BODY });
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=false");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  });

  test("an issue waiting for an environment issue is not re-invoked, and is not aggregated", () => {
    const awaiting = "<!-- atomaton:ended=waiting answers=0 run=0 -->\n<!-- atomaton:awaits=40 -->";
    const r = run(BODY, [
      { match: ["api", "issues/17/comments", "--paginate"], stdout: JSON.stringify([{ id: 3, body: awaiting, user: { type: "Bot" } }]) },
      { match: ["workflow", "run"] },
      open,
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  });

  test("with work under the issue running, says so on the thread and keeps the aggregate job down", () => {
    const r = run(BODY, [
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      { match: ["api", "issues/comments/555", "--method", "PATCH"] },
      // #18, the child, was asked for a moment ago.
      {
        match: ["api", "issues/18/comments", "--paginate"],
        stdout: JSON.stringify([{ id: 700, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" }, created_at: new Date().toISOString() }]),
      },
      { match: ["run", "list"], stdout: "[]" },
      { match: ["graphql", "subIssues", "number=17"], stdout: subIssuesOf([18]) },
      { match: ["graphql", "subIssues", "number=18"], stdout: subIssuesOf([]) },
      linkHistoryRule(17, null),
      linkHistoryRule(18, 17),
      { match: ["workflow", "run"] },
      open,
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
    const rewrite = r.ghCalls.find((c) => c.includes("PATCH")) ?? [];
    const body = rewrite[rewrite.indexOf("-f") + 1] ?? "";
    expect(body).toContain("still running: #18");
    expect(body).toContain("!stop");
    expect(body).not.toContain("atomaton:dispatch=");
  });

  // #2106: an unread state is not a finished issue.
  test("with the issue's state unreadable, says so on the thread and keeps the aggregate job down", () => {
    const r = run(BODY, [
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      { match: ["api", "issues/comments/555", "--method", "PATCH"] },
      { match: ["workflow", "run"] },
      { match: ["api", "issues/"], code: 1, stdout: "HTTP 403: API rate limit exceeded" },
    ]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
    const rewrite = r.ghCalls.find((c) => c.includes("PATCH")) ?? [];
    const body = rewrite[rewrite.indexOf("-f") + 1] ?? "";
    expect(body).toContain("could not be read");
    expect(body).toContain("comment `/engineer`");
    expect(body).not.toContain("atomaton:dispatch=");
  }, 30_000);

  // #2198: aggregating would report upward an issue nothing judged. The red step is the
  // trace that survives when the notice cannot be written either.
  test("when the request comment cannot be posted, fails and keeps the aggregate job down", () => {
    const r = run(BODY, [
      ...unlinkedIssue(17),
      { match: ["api", "issues/17/comments", "POST"], code: 1, stdout: "HTTP 403: API rate limit exceeded" },
      { match: ["issue", "comment"] },
      open,
    ]);
    expect(r.status).toBe(1);
    expect(r.output).toContain("reinvoked=true");
    const notice = r.ghCalls.find((c) => c[0] === "issue" && c[1] === "comment") ?? [];
    expect(notice.join(" ")).toContain("comment `/engineer`");
  }, 30_000);

  // The request lands and the ordering check's read (the fourth of this thread: the wait
  // check reads it first) fails: the dispatch takes the comment back and answers
  // `refused-outstanding`, so the notice is all that is left.
  test("when the thread cannot be read after the request, says so there and fails", () => {
    const r = run(BODY, [
      ...unlinkedIssue(17),
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      { match: ["api", "issues/17/comments", "--paginate"], attempt: 4, code: 1, stderr: "HTTP 422: no" },
      { match: ["api", "issues/17/comments", "--paginate"], stdout: JSON.stringify([{ id: 555, body: "x", user: { type: "Bot" } }]) },
      { match: ["api", "issues/comments/555", "--method", "DELETE"] },
      { match: ["issue", "comment"] },
      { match: ["workflow", "run"] },
      open,
    ]);
    expect(r.status).toBe(1);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
    expect(r.ghCalls.some((c) => c.includes("DELETE"))).toBe(true);
    const notice = r.ghCalls.find((c) => c[0] === "issue" && c[1] === "comment") ?? [];
    expect(notice.join(" ")).toContain("comment `/engineer`");
  }, 30_000);

  test("re-invokes the agent a tag on the thread names, when the body names none", () => {
    const r = run("just a body with no tags", [
      ...unlinkedIssue(17),
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      {
        match: ["api", "issues/17/comments", "--paginate"],
        stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]),
      },
      { match: ["issue", "comment"] },
      { match: ["workflow", "run"] },
      open,
    ], {
      thread: [
        "<!-- atomaton:parent-issue=17 -->",
        "<!-- atomaton:origin-agent=engineer -->",
      ],
    });
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    const dispatch = r.ghCalls.find((c) => c[0] === "workflow" && c[1] === "run") ?? [];
    expect(dispatch.join(" ")).toContain("agent=engineer");
  });

  /**
   * Whose word the handoff reads. A person with comment access can write any tag into a
   * comment; this word closes an issue and starts an agent on it, so it is the machinery's
   * and the pull request author's, never a stranger's.
   */
  test("a person's comment does not decide the handoff", () => {
    const r = run("just a body with no tags", [{ match: ["api", "issues/"] }], {
      thread: [{ body: `${PARENT}\n${ORIGIN}`, type: "User" }],
    });
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=false");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  });

  test("does not re-invoke anyone when the pull request has no parent", () => {
    const r = run("just a body with no tags", [{ match: ["api", "issues/"] }]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=false");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  });

  // The parent already closed (native "Closes #N" beat us to it). Re-invoking an agent
  // to close an already-closed issue is a pointless extra call.
  test("does not re-invoke anyone when the parent is already closed", () => {
    const r = run(BODY, [closed]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=false");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  });

  // #2071: a stopped parent gets no run, and no request is left on its thread.
  test("does not write a request on a parent a person stopped", () => {
    const r = run(BODY, [
      {
        match: ["api", "issues/17/comments", "--paginate"],
        stdout: JSON.stringify([
          { id: 70, body: "<!-- atomaton:stop=requested -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
          { id: 71, body: "<!-- atomaton:ended=stopped answers=1 run=9 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:01:00Z" },
        ]),
      },
      ...unlinkedIssue(17),
      { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
      { match: ["workflow", "run"] },
      open,
    ]);
    expect(r.ghCalls.some((c) => c.includes("POST") && c.join(" ").includes("issues/17/comments"))).toBe(false);
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  }, 30_000);

  // Reopened and merged by a person after a `!stop` closed it, or stopped and then merged.
  test("says the work is stopped, and stands the aggregation down, for a `!stop` on the merged pull request", () => {
    const r = run(BODY, [...MERGED_PR, { match: ["issue", "comment"] }, { match: ["workflow", "run"] }, open], {
      thread: [STOP_TAG.write("requested")],
    });
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
    expect(commentWrites(r.ghCalls).map((write) => write.body).join("\n")).toContain("the work is stopped");
  }, 30_000);

  // The merge itself asks a run on the pull request to stop; that is not a `!stop`.
  test("does not read the stop a merge posts as holding the work", () => {
    const r = run(BODY, [...MERGED_PR, { match: ["issue", "comment"] }, { match: ["workflow", "run"] }, open], {
      thread: [stopOnPrCloseBody({ number: 20, merged: true, receipt: false })],
    });
    expect(commentWrites(r.ghCalls).map((write) => write.body).join("\n")).not.toContain("the work is stopped");
  }, 30_000);

  // No origin agent tagged: the aggregate job is the fallback, so this stands down and
  // lets it run -- the same fallback `mergePr`'s `close-directly` case is.
  test("stands down so the aggregate job runs when no origin agent is tagged", () => {
    const r = run("<!-- atomaton:parent-issue=17 -->\nCloses #17", [open]);
    expect(r.status).toBe(0);
    expect(r.output).toContain("reinvoked=false");
    expect(r.ghCalls.some((c) => c[0] === "workflow")).toBe(false);
  });
});

// A person's merge runs none of `merge_pr`'s cleanup, and a branch left on the remote holds
// the issue open as unmerged work.
describe("dispatch-post-merge.ts: the merged pull request's branch", () => {
  const BRANCH = "atomaton/issue-17";

  const pull = (head: { ref?: string; repo?: string } = {}) => ({
    match: ["api", "repos/owner/repo/pulls/20"],
    stdout: JSON.stringify({
      merged_at: "2026-01-01T00:00:00Z",
      head: { ref: head.ref ?? BRANCH, sha: "merged-sha", repo: { full_name: head.repo ?? "owner/repo" } },
    }),
  });
  const refs = (tip: string | undefined, name = BRANCH) => ({
    match: ["matching-refs"],
    stdout: JSON.stringify(tip === undefined ? [] : [{ ref: `refs/heads/${name}`, object: { sha: tip } }]),
  });
  const into = (numbers: number[]) => ({ match: ["pulls?state=open&base="], stdout: JSON.stringify(numbers.map((number) => ({ number }))) });
  const remove = { match: ["DELETE"] };
  const cleanup = [pull(), refs("merged-sha"), into([]), remove];

  const reinvoke = [
    linkHistoryRule(17, null),
    { match: ["graphql", "number=17"], stdout: subIssuesOf([]) },
    { match: ["api", "issues/17/comments", "POST"], stdout: "555" },
    { match: ["api", "issues/17/comments", "--paginate"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]) },
    { match: ["issue", "comment"] },
    { match: ["workflow", "run"] },
    open,
  ];

  const deletes = (calls: string[][]) => calls.filter((call) => call.includes("DELETE")).map((call) => call.join(" "));

  test("is deleted before the agent that judges the merge is started", () => {
    const r = run(BODY, [...cleanup, ...reinvoke]);
    expect(r.status, r.stderr).toBe(0);
    expect(deletes(r.ghCalls)).toEqual([expect.stringContaining(`repos/owner/repo/git/refs/heads/${BRANCH}`)]);
    const started = r.ghCalls.findIndex((call) => call[0] === "workflow" && call[1] === "run");
    expect(started).toBeGreaterThan(r.ghCalls.findIndex((call) => call.includes("DELETE")));
  });

  test.each<[string, string, string[], Parameters<typeof run>[1]]>([
    ["no parent issue", "", [], [open]],
    ["no origin agent", PARENT, [], [open]],
    ["a parent already closed", BODY, [], [closed]],
    ["a `!stop` on the pull request", BODY, [STOP_TAG.write("requested")], [{ match: ["issue", "comment"] }, open]],
  ])("is deleted with %s", (_name, body, thread, rules) => {
    const r = run(body, [...cleanup, ...rules], { thread });
    expect(deletes(r.ghCalls)).toHaveLength(1);
  });

  test("of a second round is deleted", () => {
    const r = run("", [pull({ ref: `${BRANCH}-2` }), refs("merged-sha", `${BRANCH}-2`), into([]), remove]);
    expect(deletes(r.ghCalls)).toEqual([expect.stringContaining(`git/refs/heads/${BRANCH}-2`)]);
  });

  test.each([
    ["the head is in a fork", [pull({ repo: "someone/repo" }), refs("merged-sha"), into([])], "not a branch of this repository"],
    ["the head is not an issue branch", [pull({ ref: "release/next" }), into([])], "not an issue branch"],
    ["commits were added after the merge", [pull(), refs("later-sha"), into([])], "moved since the merge"],
    ["an open pull request is based on it", [pull(), refs("merged-sha"), into([31])], "#31"],
    ["the pull requests based on it cannot be read", [pull(), refs("merged-sha"), { match: ["pulls?state=open&base="], code: 1 }], "could not be listed"],
    ["it is already gone", [pull(), refs(undefined), into([])], "already gone"],
  ])("is not deleted when %s", (_name, rules, why) => {
    const r = run("", [...rules, remove]);
    expect(r.status, r.stderr).toBe(0);
    expect(deletes(r.ghCalls)).toEqual([]);
    expect(r.stderr).toContain(why);
  });

  test("that GitHub refuses to delete is warned about, and the merge is still judged", () => {
    const r = run(BODY, [pull(), refs("merged-sha"), into([]), { match: ["DELETE"], code: 1 }, ...reinvoke]);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stderr).toContain(`could not delete the branch ${BRANCH}`);
    expect(r.output).toContain("reinvoked=true");
    expect(r.ghCalls.some((call) => call[0] === "workflow" && call[1] === "run")).toBe(true);
  });
});
