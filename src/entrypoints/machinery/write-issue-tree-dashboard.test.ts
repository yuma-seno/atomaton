import { describe, expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  agentOf,
  checksOf,
  collectAll,
  commentersOf,
  issueDataOf,
  issuesForPr,
  prDataOf,
  boundedReader,
  ISSUES_PAGE,
  MAX_REQUESTS,
  PRS_PAGE,
  RECENT,
  publishDashboard,
  readAround,
  readEverything,
  repoCoordinates,
  writeDashboard,
  writeHumanComment,
  type CommentNode,
  type GraphqlReader,
  type IssueNode,
  type PrNode,
  type ThreadPage,
} from "./write-issue-tree-dashboard.ts";
import {
  assembleSnapshot,
  renderDashboardData,
  type DashboardData,
  type Snapshot,
} from "../../domain/record/issue-tree-dashboard-data.ts";
import {
  applyReading,
  emptyState,
  FULL_READ_MAX_AGE_MS,
  snapshotOf,
  type DashboardState,
} from "../../domain/record/issue-tree-dashboard-state.ts";
import { hermeticEnv, removeTemp, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { DISPATCH_TAG } from "../../adapters/github/tags.ts";
import type { FakeGhRule } from "./testing/harness.ts";

function pr(overrides: Partial<PrNode> & { number: number }): PrNode {
  return {
    title: `Pull ${overrides.number}`,
    state: "OPEN",
    isDraft: false,
    updatedAt: "2026-12-13T00:00:00Z",
    body: "",
    headRefName: `atomaton/issue-${overrides.number}`,
    labels: { nodes: [] },
    comments: { nodes: [] },
    commits: { nodes: [] },
    ...overrides,
  };
}

function node(overrides: Partial<IssueNode> & { number: number }): IssueNode {
  return {
    title: `Issue ${overrides.number}`,
    state: "OPEN",
    updatedAt: "2026-12-13T00:00:00Z",
    labels: { nodes: [] },
    comments: { nodes: [] },
    ...overrides,
  };
}

const collectIssues = (coords: { owner: string; name: string }, read: GraphqlReader) =>
  assembleSnapshot(collectAll(coords, read)).issues;

function comment(login: string, body = "", avatarUrl = `https://avatars.example/${login}`): CommentNode {
  return { author: { login, avatarUrl }, body };
}

describe("checksOf", () => {
  const rolled = (state: string) => checksOf(pr({ number: 1, commits: { nodes: [{ commit: { statusCheckRollup: { state } } }] } }));

  // Check runs that all passed, with no commit status at all, roll up to SUCCESS.
  test("GitHub's combined verdict is the pull request's", () => {
    expect(rolled("SUCCESS")).toBe("SUCCESS");
    expect(rolled("FAILURE")).toBe("FAILURE");
    expect(rolled("ERROR")).toBe("FAILURE");
    expect(rolled("PENDING")).toBe("PENDING");
    expect(rolled("EXPECTED")).toBe("PENDING");
  });

  test("a head with nothing reported is none", () => {
    expect(checksOf(pr({ number: 1 }))).toBe("NONE");
    expect(checksOf(pr({ number: 1, commits: { nodes: [{ commit: { statusCheckRollup: null } }] } }))).toBe("NONE");
  });
});

describe("issuesForPr", () => {
  test("the atomaton branch names the issue it delivers", () => {
    expect(issuesForPr(pr({ number: 1, headRefName: "atomaton/issue-1307" }))).toEqual([1307]);
  });

  test("the branch wins over the body, so a sub-issue's PR is not also its parent's", () => {
    expect(issuesForPr(pr({
      number: 1,
      headRefName: "atomaton/issue-9",
      body: "Part of #12",
    }))).toEqual([9]);
  });

  test("closing keywords in the body link the issues when the branch names none", () => {
    expect(issuesForPr(pr({
      number: 1,
      headRefName: "feature",
      body: "Closes #12 and fixes #13\nresolve #14",
    }))).toEqual([12, 13, 14]);
  });

  test("`Part of #N`, which create_pr writes, links the issue", () => {
    expect(issuesForPr(pr({ number: 1, headRefName: "feature", body: "Part of #21" }))).toEqual([21]);
  });

  test("a bare #mention without a keyword links nothing", () => {
    expect(issuesForPr(pr({ number: 1, headRefName: "main", body: "see also #12" }))).toEqual([]);
  });
});

describe("repoCoordinates", () => {
  test("OWNER/REPO splits; anything else refuses", () => {
    expect(repoCoordinates("owner/repo")).toEqual({ owner: "owner", name: "repo" });
    expect(() => repoCoordinates("just-a-name")).toThrow();
  });
});

describe("agentOf", () => {
  // The footer every run writes on its ending comment is the only place the thread
  // says which agent holds a node (see `lib/post-result/footer.ts`).
  test("the newest footer names the agent", () => {
    expect(agentOf({ comments: { nodes: [
      comment("github-actions", "Atomaton: claimed this turn."),
      comment("engineer", "done\n\n---\n_run by [engineer](https://example.com/run/1)_"),
    ] } })).toBe("engineer");
  });

  test("a claim posted after the run does not hide it", () => {
    expect(agentOf({ comments: { nodes: [
      comment("reviewer", "_run by [reviewer](https://example.com/run/1)_"),
      comment("github-actions", "Atomaton: claimed this turn."),
    ] } })).toBe("reviewer");
  });

  test("a thread with no run in it names nobody", () => {
    expect(agentOf({ comments: { nodes: [comment("yuma-seno", "/atomaton please")] } })).toBeUndefined();
    expect(agentOf({})).toBeUndefined();
  });

  // The name is spliced into paths and shell words elsewhere in this repository, so
  // the pattern is `AGENT_NAME_PATTERN`'s, not a second looser one: a footer naming
  // something that is not an agent name is not a footer.
  test("only a well-formed agent name is read out of a footer", () => {
    expect(agentOf({ comments: { nodes: [comment("x", "_run by [Engineer 2](../evil)_")] } })).toBeUndefined();
  });
});

describe("commentersOf", () => {
  test("most recent first, and the opener is not a commenter of their own thread", () => {
    expect(commentersOf({ comments: { nodes: [
      comment("yuma-seno"),
      comment("engineer"),
      comment("yuma-seno"),
      comment("reviewer"),
    ] } }, "yuma-seno").map((p) => p.login)).toEqual(["reviewer", "engineer"]);
  });

  test("two is what the row has room for, and each person once", () => {
    const people = commentersOf({ comments: { nodes: [
      comment("a"), comment("b"), comment("a"), comment("c"), comment("d"),
    ] } }, undefined);
    expect(people.map((p) => p.login)).toEqual(["d", "c"]);
  });

  test("a comment whose author is gone is skipped, avatar and all", () => {
    const people = commentersOf({ comments: { nodes: [
      { author: null, body: "" },
      comment("engineer", "", "https://avatars.example/e"),
    ] } }, undefined);
    expect(people).toEqual([{ login: "engineer", avatarUrl: "https://avatars.example/e" }]);
  });
});

describe("issueDataOf and prDataOf", () => {
  test("an issue carries its author, its commenters and the agent that last ran", () => {
    const data = issueDataOf(node({
      number: 7,
      title: "the issue",
      labels: { nodes: [{ name: "atomaton/in-progress" }] },
      author: { login: "yuma-seno", avatarUrl: "https://avatars.example/y" },
      comments: { nodes: [
        comment("engineer", "_run by [engineer](https://example.com/run/1)_"),
        comment("reviewer"),
      ] },
    }), 3);
    expect(data).toMatchObject({
      number: 7,
      title: "the issue",
      labels: ["atomaton/in-progress"],
      state: "OPEN",
      parentNumber: 3,
      author: { login: "yuma-seno" },
      agent: "engineer",
    });
    expect(data.commenters.map((p) => p.login)).toEqual(["reviewer", "engineer"]);
  });

  test("a pull request carries its title, labels, checks and agent", () => {
    const data = prDataOf(pr({
      number: 8,
      title: "the pull",
      isDraft: true,
      labels: { nodes: [{ name: "atomaton/waiting-for-person" }] },
      author: { login: "engineer", avatarUrl: "https://avatars.example/e" },
      comments: { nodes: [comment("reviewer", "_run by [reviewer](https://example.com/run/2)_")] },
      commits: { nodes: [{ commit: { statusCheckRollup: { state: "SUCCESS" } } }] },
    }));
    expect(data).toMatchObject({
      number: 8,
      title: "the pull",
      draft: true,
      checks: "SUCCESS",
      labels: ["atomaton/waiting-for-person"],
      author: { login: "engineer" },
      agent: "reviewer",
    });
  });

  test("a deleted account's author is nobody, not an empty login", () => {
    expect(issueDataOf(node({ number: 1, author: null })).author).toBeUndefined();
  });
});

/** Comments oldest first, each `[login, user.type, day]`, as the page of a thread holds them. */
function thread(comments: [string, string, number][], earlier: string | null = null): ThreadPage {
  return {
    pageInfo: { hasPreviousPage: earlier !== null, startCursor: earlier },
    nodes: comments.map(([login, __typename, day]) => ({ author: { login, __typename }, createdAt: `2026-12-0${day}T00:00:00Z` })),
  };
}

const BOTS: [string, string, number][] = [["github-actions", "Bot", 5], ["github-actions", "Bot", 6], ["atomaton", "Bot", 7]];

describe.each(["issue", "pull request"] as const)("lastHumanComment of an %s", (kind) => {
  const nodesOf = (page: ThreadPage) =>
    kind === "issue" ? repository([node({ number: 1, thread: page })], []) : repository([], [pr({ number: 1, thread: page })]);
  const collected = (read: GraphqlReader) => {
    const data = renderDashboardData(collectAll(COORDS, read), { repo: "o/r" }, "2026-12-09T00:00:00Z");
    return (kind === "issue" ? data.issues : data.unlinkedPrs)[0]!.lastHumanComment;
  };
  const written = (page: ThreadPage) => collected(nodesOf(page).read);

  test("a person's comment behind three bot comments is found", () => {
    expect(written(thread([["yuma-seno", "User", 1], ...BOTS]))).toEqual({ login: "yuma-seno", at: "2026-12-01T00:00:00Z" });
  });

  test("a thread of the machinery's and bots' comments has none", () => {
    expect(written(thread(BOTS))).toBeNull();
  });

  test("of several people's comments the newest is taken", () => {
    expect(written(thread([["a", "User", 1], ["b", "User", 2], ...BOTS]))).toEqual({ login: "b", at: "2026-12-02T00:00:00Z" });
  });

  test("a read of everything pages back past a window of bots", () => {
    const { read } = nodesOf(thread(BOTS, "c1"));
    const paging: GraphqlReader = <T,>(query: string, variables: Record<string, string | number>): T =>
      variables.cursor === "c1"
        ? ({ repository: { issueOrPullRequest: { comments: thread([["yuma-seno", "User", 1]]) } } } as T)
        : read<T>(query, variables);
    expect(collected(paging)?.login).toBe("yuma-seno");
  });

  test("a write around a node that cannot see far enough keeps what the state had", () => {
    const land = (state: DashboardState, page: ThreadPage, at: string) =>
      applyReading(state, {
        readAt: at,
        issues: kind === "issue" ? [issueDataOf(node({ number: 1, thread: page }))] : [],
        prs: kind === "issue" ? [] : [{ ...prDataOf(pr({ number: 1, thread: page })), issues: [] }],
        parents: new Map(),
      });
    const first = land(emptyState("o/r"), thread([["yuma-seno", "User", 1]]), "2026-12-08T00:00:00Z");
    const next = land(first, thread(BOTS, "c1"), "2026-12-09T00:00:00Z");
    expect((kind === "issue" ? next.issues : next.prs)[0]!.lastHumanComment?.login).toBe("yuma-seno");
  });
});

const NO_MORE = { hasNextPage: false, endCursor: null };

/** A person's `parent` link, put there before any work started. */
function addedUnder(parent: number, at = "2026-01-01T00:00:00Z"): unknown {
  return { __typename: "ParentIssueAddedEvent", createdAt: at, actor: { __typename: "User", login: "someone" }, parent: { number: parent } };
}

/** One issue as `link-history.ts` reads it: its link events and its comments, one page each. */
function historyOf(number: number, events: unknown[], comments: unknown[] = []): unknown {
  return {
    __typename: "Issue",
    number,
    title: `Issue ${number}`,
    state: "OPEN",
    stateReason: null,
    labels: { nodes: [] },
    linkEvents: { pageInfo: NO_MORE, nodes: events },
    comments: { pageInfo: NO_MORE, nodes: comments },
  };
}

describe("collectIssues", () => {
  /**
   * A reader that answers from two fixed lists: one page each, and no cursor. A history query
   * (`issueOrPullRequest`) is answered from `histories`, the events of each issue by number.
   */
  function reader(
    issues: IssueNode[],
    prs: PrNode[],
    histories: Record<number, unknown[]> = {},
    comments: Record<number, unknown[]> = {},
  ): GraphqlReader {
    return <T>(query: string): T => {
      if (query.includes("issueOrPullRequest")) {
        const repository: Record<string, unknown> = {};
        for (const n of [...query.matchAll(/n(\d+): issueOrPullRequest/g)].map((m) => Number(m[1]))) {
          repository[`n${n}`] = historyOf(n, histories[n] ?? [], comments[n] ?? []);
        }
        return { repository } as T;
      }
      const pulls = query.includes("pullRequests");
      const connection = { pageInfo: { hasNextPage: false, endCursor: null }, nodes: pulls ? prs : issues };
      return { repository: { [pulls ? "pullRequests" : "issues"]: connection } } as T;
    };
  }

  test("a pull request lands on the issue its branch names, with its own row's facts", () => {
    const issues = collectIssues(
      { owner: "owner", name: "repo" },
      reader(
        [
          node({ number: 1, title: "parent" }),
          node({ number: 2, title: "child" }),
        ],
        [
          pr({ number: 9, title: "delivers the child", headRefName: "atomaton/issue-2" }),
          pr({ number: 10, headRefName: "main", body: "Closes #1" }),
        ],
        { 2: [addedUnder(1)] },
      ),
    );
    const parent = issues.find((i) => i.number === 1);
    const child = issues.find((i) => i.number === 2);
    expect(child?.parentNumber).toBe(1);
    expect(child?.prs.map((p) => p.title)).toEqual(["delivers the child"]);
    expect(parent?.prs.map((p) => p.number)).toEqual([10]);
  });

  test("a pull request naming an issue the walk did not fetch is not on the page", () => {
    const issues = collectIssues(
      { owner: "owner", name: "repo" },
      reader([node({ number: 1 })], [pr({ number: 9, headRefName: "atomaton/issue-404" })]),
    );
    expect(issues.map((i) => i.prs)).toEqual([[]]);
  });

  test("a person's re-parenting after work started does not move the issue on the page", () => {
    // #2 was put under #1 before work started, then under #3 by a person afterwards.
    const started = {
      createdAt: "2026-02-01T00:00:00Z",
      author: { __typename: "Bot", login: "github-actions" },
      body: `${DISPATCH_TAG.write("engineer")}\nstarted`,
    };
    const issues = collectIssues(
      { owner: "owner", name: "repo" },
      reader(
        [node({ number: 1 }), node({ number: 2 }), node({ number: 3 })],
        [],
        { 2: [addedUnder(1), addedUnder(3, "2026-03-01T00:00:00Z")] },
        { 2: [started] },
      ),
    );
    expect(issues.find((i) => i.number === 2)?.parentNumber).toBe(1);
  });

  test("an issue's own state comes through as the page's machine state", () => {
    const issues = collectIssues(
      { owner: "owner", name: "repo" },
      reader([node({ number: 1, state: "CLOSED" })], []),
    );
    expect(issues[0]?.state).toBe("CLOSED");
  });
});

/**
 * The page as the close workflow writes it.
 *
 * That step passes no `--run-number`, because no run wrote this page — and the
 * interesting case is the one the page exists for: a node closed while it still carries
 * `atomaton/waiting-for-person`, which the page must read as `done`. The close's own
 * label strip cannot be relied on here, so the render must not depend on it.
 *
 * `--stdout` prints the page instead of pushing it, and the working directory is a temp
 * directory, so a change that lost the flag would fail rather than reach a branch.
 */
describe("the page a close writes", () => {
  const OPEN_PARENT = {
    number: 3,
    title: "the parent",
    state: "OPEN",
    updatedAt: "2026-12-13T10:00:00Z",
    labels: { nodes: [] },
  };
  const CLOSED_AND_LABELLED = {
    number: 7,
    title: "closed between two runs",
    state: "CLOSED",
    updatedAt: "2026-12-13T11:00:00Z",
    labels: { nodes: [{ name: "atomaton/waiting-for-person" }] },
  };
  /** One page of each connection, so the walk ends after its first round. */
  const PAGE_INFO = { hasNextPage: false, endCursor: null };
  const RULES: FakeGhRule[] = [
    {
      match: ["graphql", `issues(first: ${ISSUES_PAGE}, after`],
      stdout: JSON.stringify({
        data: { repository: { issues: { pageInfo: PAGE_INFO, nodes: [OPEN_PARENT, CLOSED_AND_LABELLED] } } },
      }),
    },
    {
      // The link histories, one alias per issue asked: #7 was put under #3 by a person.
      match: ["graphql", "issueOrPullRequest(number:"],
      stdout: JSON.stringify({
        data: {
          repository: {
            n3: historyOf(3, []),
            n7: historyOf(7, [addedUnder(3)]),
          },
        },
      }),
    },
    {
      match: ["graphql", `pullRequests(first: ${PRS_PAGE}, after`],
      stdout: JSON.stringify({ data: { repository: { pullRequests: { pageInfo: PAGE_INFO, nodes: [] } } } }),
    },
  ];

  function page(args: string[], env: Record<string, string> = {}) {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-dashboard-"));
    try {
      return runWithFakeGh(scriptPath("write-issue-tree-dashboard.ts"), args, {
        cwd: dir,
        env: { GITHUB_REPOSITORY: "owner/repo", ...env },
        rules: RULES,
      });
    } finally {
      removeTemp(dir);
    }
  }

  test("with no --run-number the data names no run", () => {
    // The runner's own environment always carries a run number; borrowing it would put
    // the workflow's number where a reader expects the run of the issue.
    const result = page(["--stdout", "--json"], { GITHUB_RUN_NUMBER: "9999" });
    expect(result.stderr).not.toContain("::warning::");
    expect(result.status).toBe(0);
    expect(JSON.parse(result.stdout).runNumber).toBeUndefined();
    expect(result.stdout).not.toContain("9999");
  });

  test("--stdout prints the page, with the data in it", () => {
    const result = page(["--stdout"]);
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("<!doctype html>");
    expect(result.stdout).toContain("closed between two runs");
  });

  test("--stdout --json prints data.json, with the closed node done", () => {
    const result = page(["--stdout", "--json", "--run-number", "42"]);
    expect(result.status).toBe(0);
    const data = JSON.parse(result.stdout);
    expect(data.schemaVersion).toBe(2);
    expect(data.runNumber).toBe("42");
    const numbers: Record<number, string> = {};
    const walk = (nodes: { number: number; state: string; children: unknown[] }[]): void => {
      for (const n of nodes) {
        numbers[n.number] = n.state;
        walk(n.children as typeof nodes);
      }
    };
    walk(data.issues);
    expect(numbers[7]).toBe("done");
  });
});

/**
 * A repository the queries are answered from, paged and ordered as GitHub does it. Its lists
 * are fields, so a test can change the repository between two writes. `longThreads` are issues
 * whose history has more comment pages than any bound: reading their parent never ends.
 */
function repository(issues: IssueNode[], prs: PrNode[], parents: Record<number, number> = {}) {
  const repo = { issues, prs, parents, longThreads: new Set<number>(), calls: [] as string[], read: undefined as unknown as GraphqlReader };
  const newest = <T extends { updatedAt: string }>(nodes: T[]) =>
    [...nodes].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  const paged = <T extends { updatedAt: string }>(nodes: T[], cursor: string | number | undefined, size: number) => {
    const sorted = newest(nodes);
    const from = Number(cursor || 0);
    const more = from + size < sorted.length;
    return { pageInfo: { hasNextPage: more, endCursor: more ? String(from + size) : null }, nodes: sorted.slice(from, from + size) };
  };
  const history = (n: number) => {
    const shaped = historyOf(n, repo.parents[n] ? [addedUnder(repo.parents[n])] : []) as Record<string, unknown>;
    if (repo.longThreads.has(n)) shaped.comments = { pageInfo: { hasNextPage: true, endCursor: "more" }, nodes: [] };
    return shaped;
  };
  repo.read = (<T,>(query: string, variables: Record<string, string | number>): T => {
    repo.calls.push(query);
    if (query.includes(`issues(first: ${ISSUES_PAGE}, after`)) return { repository: { issues: paged(repo.issues, variables.cursor, ISSUES_PAGE) } } as T;
    if (query.includes(`pullRequests(first: ${PRS_PAGE}, after`)) return { repository: { pullRequests: paged(repo.prs, variables.cursor, PRS_PAGE) } } as T;
    if (query.includes(`issues(first: ${RECENT}, orderBy`)) {
      return { repository: { issues: { nodes: newest(repo.issues).slice(0, RECENT) }, pullRequests: { nodes: newest(repo.prs).slice(0, RECENT) } } } as T;
    }
    if (query.includes("issue(number:$number)")) {
      return { repository: { issue: { comments: { pageInfo: { hasNextPage: true, endCursor: "more" }, nodes: [] } } } } as T;
    }
    const byNumber = [...query.matchAll(/k(\d+): issueOrPullRequest/g)].map((m) => Number(m[1]));
    if (byNumber.length > 0) {
      return {
        repository: Object.fromEntries(
          byNumber.map((n) => {
            const issue = repo.issues.find((i) => i.number === n);
            const pull = repo.prs.find((p) => p.number === n);
            return [`k${n}`, issue ? { __typename: "Issue", ...issue } : pull ? { __typename: "PullRequest", ...pull } : null];
          }),
        ),
      } as T;
    }
    const aliases = [...query.matchAll(/n(\d+): issueOrPullRequest/g)].map((m) => Number(m[1]));
    return { repository: Object.fromEntries(aliases.map((n) => [`n${n}`, history(n)])) } as T;
  }) as GraphqlReader;
  return repo;
}

const COORDS = { owner: "owner", name: "repo" };
const old = "2026-01-01T00:00:00Z";
const later = "2026-12-13T13:00:00Z";
const latest = "2026-12-13T14:00:00Z";
const green = { nodes: [{ commit: { statusCheckRollup: { state: "SUCCESS" } } }] };

const dataOf = (snapshot: Snapshot) =>
  renderDashboardData(snapshot, { repo: "owner/repo" }, "2026-12-13T12:00:00.000Z");

describe("collecting everything", () => {
  test("each page asks for no more than costs one point, and the recent page two", () => {
    // Connection requests / 100, rounded (see `RECENT`): 49 issues or 37 pull requests a page
    // cost 1 point (50 and 38 cost 2); the recent page costs 2 at 35 each (3 at 36). The literals are
    // the point: raising a constant must fail here.
    const b = { issues: [node({ number: 1 })], prs: [pr({ number: 5 })] };
    const repo = repository(b.issues, b.prs);
    readEverything(COORDS, T0, repo.read);
    readAround(COORDS, 1, emptyState("owner/repo"), T1, repo.read);
    expect(repo.calls.some((q) => q.includes("issues(first: 49, after"))).toBe(true);
    expect(repo.calls.some((q) => q.includes("pullRequests(first: 37, after"))).toBe(true);
    expect(repo.calls.some((q) => q.includes("issues(first: 35, orderBy") && q.includes("pullRequests(first: 35, orderBy"))).toBe(true);
  });

  test("more than 400 closed issues lose no parent, child or pull request", () => {
    const closed = Array.from({ length: 450 }, (_, i) => node({ number: i + 10, state: "CLOSED" }));
    const issues = [node({ number: 1, state: "CLOSED", updatedAt: old }), node({ number: 2, state: "CLOSED", updatedAt: old }), ...closed];
    const { read } = repository(issues, [pr({ number: 900, state: "MERGED", headRefName: "atomaton/issue-1" })], { 2: 1 });
    const data = dataOf(collectAll(COORDS, read));
    const parent = data.issues.find((i) => i.number === 1)!;
    expect(parent.children.map((c) => c.number)).toEqual([2]);
    expect(parent.prs.map((p) => p.number)).toEqual([900]);
    expect(data.truncated).toEqual([]);
  });

  test("a walk that hits its bound says so", () => {
    const endless = (<T,>(query: string): T => {
      const conn = { pageInfo: { hasNextPage: true, endCursor: "x" }, nodes: [] };
      return { repository: query.includes("issues(first") ? { issues: conn } : { pullRequests: conn } } as T;
    }) as GraphqlReader;
    expect(collectAll(COORDS, endless).truncated).toEqual(["issues", "pullRequests"]);
  });

  test("a pull request naming no known issue is listed apart", () => {
    const { read } = repository([node({ number: 1 })], [
      pr({ number: 5, headRefName: "release/1.0" }),
      pr({ number: 6, headRefName: "x", body: "Closes #404" }),
      pr({ number: 7, headRefName: "atomaton/issue-1" }),
    ]);
    const data = dataOf(collectAll(COORDS, read));
    expect(data.unlinkedPrs.map((p) => p.number)).toEqual([6, 5]);
    expect(data.issues[0]!.prs.map((p) => p.number)).toEqual([7]);
  });

  test("a pull request that needs a person shows on its issue's and the parent's row", () => {
    const { read } = repository(
      [node({ number: 1 }), node({ number: 2 })],
      [pr({ number: 5, headRefName: "atomaton/issue-2", labels: { nodes: [{ name: "atomaton/waiting-for-person" }] } })],
      { 2: 1 },
    );
    const root = dataOf(collectAll(COORDS, read)).issues[0]!;
    expect([root.state, root.subtreeState]).toEqual(["open", "needs"]);
    expect([root.children[0]!.state, root.children[0]!.subtreeState]).toEqual(["open", "needs"]);
  });
});

const T0 = "2026-12-13T12:00:00.000Z";
const T1 = "2026-12-13T12:10:00.000Z";
const T2 = "2026-12-13T12:20:00.000Z";

/** Sixty issues updated after everything else, so the recent page is all theirs. */
const NOISE = Array.from({ length: 60 }, (_, i) => node({ number: 1000 + i, state: "CLOSED", updatedAt: latest }));

describe("a write around one node", () => {
  /** #1 with #2 under it and #3, #4 under #2; #2's pull request #5; #8 elsewhere. */
  const before = () => ({
    issues: [
      node({ number: 1, updatedAt: old }),
      node({ number: 2, updatedAt: old }),
      node({ number: 3, updatedAt: old }),
      node({ number: 4, updatedAt: old }),
      node({ number: 8, updatedAt: old }),
      ...NOISE,
    ],
    prs: [pr({ number: 5, updatedAt: old, headRefName: "atomaton/issue-2" })],
    parents: { 2: 1, 3: 2, 4: 2 } as Record<number, number>,
  });
  const baseState = () => {
    const b = before();
    return applyReading(emptyState("owner/repo"), readEverything(COORDS, T0, repository(b.issues, b.prs, b.parents).read));
  };

  test("reads the node, its pull requests, parent and children by number when the recent page does not bring them", () => {
    const b = before();
    // What changed around #2 without moving `updatedAt`: CI on its pull request, a label.
    b.prs[0] = { ...b.prs[0]!, commits: green };
    b.issues[1] = { ...b.issues[1]!, labels: { nodes: [{ name: "atomaton/in-progress" }] } };
    const repo = repository(b.issues, b.prs, b.parents);
    const state = applyReading(baseState(), readAround(COORDS, 2, baseState(), T1, repo.read));
    expect(state.prs.find((p) => p.number === 5)!.checks).toBe("SUCCESS");
    expect(state.issues.find((i) => i.number === 2)!.labels).toEqual(["atomaton/in-progress"]);
    expect(state.issues.find((i) => i.number === 3)!.readAt).toBe(T1);
    expect(state.issues.find((i) => i.number === 8)!.readAt).toBe(T0);
    // The recent page, one read by number, and the histories: #2's, then its parent's.
    expect(repo.calls).toHaveLength(4);
  });

  test("an issue the run just made comes with its parent", () => {
    const b = before();
    const repo = repository([...b.issues, node({ number: 70, updatedAt: "2026-12-14T00:00:00Z" })], b.prs, { ...b.parents, 70: 2 });
    const state = applyReading(baseState(), readAround(COORDS, 2, baseState(), T1, repo.read));
    expect(state.issues.find((i) => i.number === 70)!.parentNumber).toBe(2);
  });

  test("never sends more than MAX_REQUESTS, and a parent it could not read stays as it was", () => {
    const b = before();
    const children = Array.from({ length: 80 }, (_, i) => node({ number: 100 + i, updatedAt: old }));
    const parents = { ...b.parents, ...Object.fromEntries(children.map((c) => [c.number, 2])) };
    const seed = applyReading(emptyState("owner/repo"), readEverything(COORDS, T0, repository([...b.issues, ...children], b.prs, parents).read));
    const repo = repository([...b.issues, ...children], b.prs, { ...parents, 2: 8 });
    // #2's thread runs to more comment pages than the bound allows.
    repo.longThreads.add(2);
    const warned: string[] = [];
    const log = console.log;
    console.log = (line: string) => void warned.push(line);
    let state: DashboardState;
    try {
      state = applyReading(seed, readAround(COORDS, 2, seed, T1, repo.read));
    } finally {
      console.log = log;
    }
    expect(repo.calls.length).toBeLessThanOrEqual(MAX_REQUESTS);
    expect(state.issues.find((i) => i.number === 2)!.parentNumber).toBe(1);
    expect(warned.join("\n")).toContain("the parents were not read");
    // The facts were read all the same.
    expect(state.issues.find((i) => i.number === 2)!.readAt).toBe(T1);
  });

  test("a reader past the bound refuses", () => {
    const bounded = boundedReader((() => ({})) as GraphqlReader, 2);
    bounded("q", {});
    bounded("q", {});
    expect(() => bounded("q", {})).toThrow("2 requests");
  });
});

describe("a write around a node, and the patrol's read of everything", () => {
  const before = {
    issues: [
      node({ number: 1, updatedAt: old }),
      node({ number: 2, updatedAt: old }),
      node({ number: 3, updatedAt: old }),
      ...Array.from({ length: 100 }, (_, i) => node({ number: i + 100, state: "CLOSED", updatedAt: old })),
    ],
    prs: [
      pr({ number: 5, updatedAt: old, headRefName: "atomaton/issue-2" }),
      pr({ number: 6, updatedAt: old, headRefName: "release/1.0" }),
      pr({ number: 7, updatedAt: old, headRefName: "atomaton/issue-3" }),
      pr({ number: 8, updatedAt: old, headRefName: "feature", body: "Part of #50" }),
    ],
  };
  /** A run on #2: it closed #1, opened #50 under it, merged #7; CI went green on #5 without moving `updatedAt`. */
  const after = {
    issues: [
      ...before.issues.map((i) => (i.number === 1 ? node({ number: 1, state: "CLOSED", updatedAt: later }) : i)),
      node({ number: 50, updatedAt: later }),
    ],
    prs: before.prs.map((p) => {
      if (p.number === 5) return { ...p, commits: green };
      if (p.number === 7) return { ...p, state: "MERGED" as const, updatedAt: later };
      return p;
    }),
  };
  const first = () =>
    applyReading(emptyState("owner/repo"), readEverything(COORDS, T0, repository(before.issues, before.prs, { 2: 1 }).read));

  test("a write around the node gives the data.json a read of everything gives", () => {
    const incremental = applyReading(first(), readAround(COORDS, 2, first(), T1, repository(after.issues, after.prs, { 2: 1, 50: 1 }).read));
    const full = collectAll(COORDS, repository(after.issues, after.prs, { 2: 1, 50: 1 }).read);
    expect(dataOf(snapshotOf(incremental))).toEqual(dataOf(full));
    // And a read of everything landed on it is a read of everything landed on nothing.
    const fresh = readEverything(COORDS, T2, repository(after.issues, after.prs, { 2: 1, 50: 1 }).read);
    expect(snapshotOf(applyReading(incremental, fresh))).toEqual(snapshotOf(applyReading(emptyState("owner/repo"), fresh)));
  });

  test("what no run looked at is put right by the patrol's read of everything", () => {
    // A person, between runs: closed #3 among sixty newer changes, moved #2 under #3, deleted #100.
    const issues = [
      ...before.issues.filter((i) => i.number !== 100).map((i) => (i.number === 3 ? node({ number: 3, state: "CLOSED", updatedAt: later }) : i)),
      ...NOISE,
    ];
    const parents = { 2: 3 };
    const aroundOne = applyReading(first(), readAround(COORDS, 1, first(), T1, repository(issues, before.prs, parents).read));
    const full = collectAll(COORDS, repository(issues, before.prs, parents).read);
    expect(dataOf(snapshotOf(aroundOne))).not.toEqual(dataOf(full));
    const repaired = applyReading(aroundOne, readEverything(COORDS, T2, repository(issues, before.prs, parents).read));
    expect(dataOf(snapshotOf(repaired))).toEqual(dataOf(full));
    expect(repaired.issues.some((i) => i.number === 100)).toBe(false);
  });
});

/** A bare origin and two clones of it, in a temp dir, with no inherited `GIT_` variable. */
/** These build real repositories and push between them: seconds each on a busy Windows machine. */
const GIT_TIMEOUT = 30_000;

function withRepos(body: (root: string, git: (dir: string, ...args: string[]) => string) => void): void {
  const root = mkdtempSync(join(tmpdir(), "atomaton-publish-"));
  const git = (dir: string, ...args: string[]) => {
    const result = Bun.spawnSync(["git", "-C", dir, ...args], { env: hermeticEnv() });
    expect(result.exitCode, result.stderr.toString()).toBe(0);
    return result.stdout.toString();
  };
  // `publishDashboard` runs git in this process, where an inherited `GIT_DIR` would
  // beat its `-C` and write the caller's repository.
  const before = { ...process.env };
  for (const key of Object.keys(before)) if (key.startsWith("GIT_")) delete process.env[key];
  try {
    git(root, "init", "--bare", "origin.git");
    for (const name of ["ours", "theirs"]) {
      git(root, "clone", "origin.git", name);
      git(join(root, name), "config", "user.email", "t@example.com");
      git(join(root, name), "config", "user.name", "t");
    }
    // Where the writer pushes: the repository the job names, not a clone's `origin`.
    process.env.GITHUB_SERVER_URL = root;
    process.env.GITHUB_REPOSITORY = "origin.git";
    body(root, git);
  } finally {
    // Later test files share this process: what was set here must not reach them.
    for (const key of ["GITHUB_SERVER_URL", "GITHUB_REPOSITORY"]) if (!(key in before)) delete process.env[key];
    Object.assign(process.env, before);
    removeTemp(root);
  }
}

const quiet = () => {};

describe("publishing", () => {
  test("a refused push is rebuilt on the new tip, never written over it", () => {
    withRepos((root, git) => {
      const write = (content: string) => ({ files: { "data.json": content }, message: content });
      expect(publishDashboard(() => write("first"), quiet)).toBeUndefined();

      const seen: (string | undefined)[] = [];
      const why = publishDashboard((published) => {
        seen.push(published("data.json"));
        // Somebody else publishes while our first collection is under way.
        if (seen.length === 1) publishDashboard(() => write("newer"), quiet);
        return write(`ours on ${published("data.json")}`);
      }, quiet);

      expect(why).toBeUndefined();
      expect(seen).toEqual(["first", "newer"]);
      expect(git(join(root, "origin.git"), "show", "atomaton-dashboard:data.json")).toBe("ours on newer");
    });
  }, GIT_TIMEOUT);

  test("a branch that cannot be asked about is not created", () => {
    withRepos((root, git) => {
      process.env.GITHUB_REPOSITORY = "nowhere.git";
      const why = publishDashboard(() => ({ files: { "data.json": "x" }, message: "x" }), quiet);
      expect(why).toContain("could not ask");
    });
  }, GIT_TIMEOUT);
});

describe("writing the branch", () => {
  const at = (iso: string) => () => Date.parse(iso);
  const issues = [node({ number: 1, updatedAt: old }), node({ number: 2, updatedAt: old }), node({ number: 3, updatedAt: old })];

  test("a run never reads everything, even with no state.json; the patrol reads everything at once, then once in 45 minutes", () => {
    withRepos((root, git) => {
      const repo = repository(issues, [pr({ number: 5, headRefName: "atomaton/issue-2" })], { 2: 1 });
      const ours = join(root, "ours");
      const write = (options: { node?: number; rebuildIfStale?: boolean }, clock: () => number) =>
        writeDashboard({ repo: "owner/repo", read: repo.read, clock, pause: quiet, ...options });
      const show = (path: string) => git(join(root, "origin.git"), "show", `atomaton-dashboard:${path}`);

      // No state.json yet: the run reads around its node, and the page holds what it read.
      expect(write({ node: 2 }, at(T0))).toBeUndefined();
      expect(repo.calls.some((q) => q.includes(`issues(first: ${ISSUES_PAGE}, after`))).toBe(false);
      expect((JSON.parse(show("state.json")) as DashboardState).fullReadAt).toBeUndefined();
      const carried = () => JSON.parse(show("index.html").match(/id="data">([\s\S]*?)<\/script>/)![1]!);
      expect(carried()).toEqual(JSON.parse(show("data.json")));

      // No read of everything yet is as old as one can be: the patrol reads everything now.
      repo.calls.length = 0;
      expect(write({ rebuildIfStale: true }, at(T0))).toBeUndefined();
      expect(repo.calls.some((q) => q.includes(`issues(first: ${ISSUES_PAGE}, after`))).toBe(true);
      expect((JSON.parse(show("state.json")) as DashboardState).fullReadAt).toBe(T0);
      expect((JSON.parse(show("data.json")) as DashboardData).fullReadAt).toBe(T0);
      const rootOf = () => (JSON.parse(show("data.json")).issues as { number: number; children: { number: number; title: string }[] }[]).find((i) => i.number === 1)!;
      expect(rootOf().children[0]!.number).toBe(2);

      repo.calls.length = 0;
      repo.issues = [...issues.filter((i) => i.number !== 2), node({ number: 2, title: "renamed", updatedAt: later })];
      expect(write({ node: 2 }, at(T1))).toBeUndefined();
      expect(repo.calls.some((q) => q.includes(`issues(first: ${ISSUES_PAGE}, after`))).toBe(false);
      expect(rootOf().children[0]!.title).toBe("renamed");

      // Ten minutes after the last read of everything: the patrol reads nothing and writes nothing.
      repo.calls.length = 0;
      const tip = git(join(root, "origin.git"), "rev-parse", "atomaton-dashboard");
      expect(write({ rebuildIfStale: true }, at(T1))).toBeUndefined();
      expect(repo.calls).toEqual([]);
      expect(git(join(root, "origin.git"), "rev-parse", "atomaton-dashboard")).toBe(tip);

      // Forty-five minutes after it: everything again.
      expect(write({ rebuildIfStale: true }, () => Date.parse(T0) + FULL_READ_MAX_AGE_MS)).toBeUndefined();
      expect(repo.calls.some((q) => q.includes(`issues(first: ${ISSUES_PAGE}, after`))).toBe(true);
      expect((JSON.parse(show("state.json")) as DashboardState).fullReadAt).toBe(new Date(Date.parse(T0) + FULL_READ_MAX_AGE_MS).toISOString());
    });
  }, GIT_TIMEOUT);

  test("a tree closed a while ago leaves data.json and stays in state.json", () => {
    withRepos((root, git) => {
      const closed = [1, 2].map((number) => node({ number, state: "CLOSED", updatedAt: old }));
      const repo = repository([...closed, node({ number: 3 })], [], { 2: 1 });
      expect(writeDashboard({ repo: "owner/repo", rebuildIfStale: true, read: repo.read, clock: at(T0), pause: quiet })).toBeUndefined();
      const show = (path: string) => git(join(root, "origin.git"), "show", `atomaton-dashboard:${path}`);
      expect((JSON.parse(show("data.json")) as DashboardData).issues.map((i) => i.number)).toEqual([3]);
      expect((JSON.parse(show("state.json")) as DashboardState).issues.map((i) => i.number)).toEqual([1, 2, 3]);
    });
  }, GIT_TIMEOUT);

  test("a branch written before state.json is not read back: data.json is built from what the run read", () => {
    withRepos((root, git) => {
      const ours = join(root, "ours");
      const gone = node({ number: 99, title: "only on the old page", updatedAt: old });
      const published = `${JSON.stringify(dataOf(collectAll(COORDS, repository([...issues, gone], [], { 2: 1 }).read)))}\n`;
      expect(publishDashboard(() => ({ files: { "data.json": published }, message: "old" }), quiet)).toBeUndefined();
      const repo = repository(issues, [], { 2: 1 });
      expect(writeDashboard({ repo: "owner/repo", node: 3, read: repo.read, clock: at(T1), pause: quiet })).toBeUndefined();
      expect(repo.calls.some((q) => q.includes(`issues(first: ${ISSUES_PAGE}, after`))).toBe(false);
      const data = git(join(root, "origin.git"), "show", "atomaton-dashboard:data.json");
      expect(data).not.toContain("only on the old page");
      const state = JSON.parse(git(join(root, "origin.git"), "show", "atomaton-dashboard:state.json")) as DashboardState;
      expect(state.issues.map((i) => i.number)).not.toContain(99);
      expect(state.fullReadAt).toBeUndefined();
    });
  }, GIT_TIMEOUT);

  test("a refused push lands the same reading on the new tip, without reading GitHub again", () => {
    withRepos((root, git) => {
      const seed = repository(issues, [], { 2: 1 });
      expect(writeDashboard({ repo: "owner/repo", node: 1, read: seed.read, clock: at(T0), pause: quiet })).toBeUndefined();

      const ours = repository([...issues, node({ number: 20, updatedAt: later })], [], { 2: 1, 20: 1 });
      const theirs = repository([...issues, node({ number: 30, updatedAt: later })], [], { 2: 1, 30: 2 });
      let interrupted = false;
      const read = (<T,>(query: string, variables: Record<string, string | number>): T => {
        // Another run writes the branch while ours is reading.
        if (!interrupted) {
          interrupted = true;
          expect(writeDashboard({ repo: "owner/repo", node: 2, read: theirs.read, clock: at(T2), pause: quiet })).toBeUndefined();
        }
        return ours.read<T>(query, variables);
      }) as GraphqlReader;
      expect(writeDashboard({ repo: "owner/repo", node: 1, read, clock: at(T1), pause: quiet })).toBeUndefined();

      // Read once, though built twice.
      expect(ours.calls.filter((q) => q.includes(`issues(first: ${RECENT}, orderBy`))).toHaveLength(1);
      const state = JSON.parse(git(join(root, "origin.git"), "show", "atomaton-dashboard:state.json")) as DashboardState;
      expect(state.issues.map((i) => i.number)).toEqual([1, 2, 3, 20, 30]);
      expect(state.issues.find((i) => i.number === 30)!.parentNumber).toBe(2);
      // #1 was read by both: theirs was read later and stays.
      expect(state.issues.find((i) => i.number === 1)!.readAt).toBe(T2);
      expect(git(join(root, "origin.git"), "log", "--format=%s", "atomaton-dashboard").trim().split("\n")).toHaveLength(4);
    });
  }, GIT_TIMEOUT);

  test("ten writers at once all land, and the item read last wins", async () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-ten-writers-"));
    const env = {
      ...Object.fromEntries(Object.entries(hermeticEnv()).filter(([key]) => !key.startsWith("GIT_"))),
      GITHUB_SERVER_URL: root,
      GITHUB_REPOSITORY: "origin.git",
    };
    const git = (dir: string, ...args: string[]) => {
      const result = Bun.spawnSync(["git", "-C", dir, ...args], { env });
      expect(result.exitCode, result.stderr.toString()).toBe(0);
      return result.stdout.toString();
    };
    try {
      git(root, "init", "--bare", "origin.git");
      const writers = Array.from({ length: 10 }, (_, i) => i);
      for (const i of ["seed", ...writers]) git(root, "clone", "origin.git", `w${i}`);
      const fixture = join(import.meta.dir, "testing", "dashboard-writer.ts");
      const seeded = Bun.spawnSync(["bun", "run", fixture, join(root, "wseed"), "full", T0], { env });
      expect(seeded.exitCode, seeded.stderr.toString()).toBe(0);
      // Started in reverse of their read times, so the last to land is not the last read.
      const runs = writers.map((i) =>
        Bun.spawn(["bun", "run", fixture, join(root, `w${i}`), String(100 + i), new Date(Date.parse(T1) - i * 60_000).toISOString()], {
          env,
          stdout: "pipe",
          stderr: "pipe",
        }),
      );
      const codes = await Promise.all(runs.map((run) => run.exited));
      const errors = await Promise.all(runs.map((run) => new Response(run.stdout).text()));
      expect(codes, errors.join("\n")).toEqual(writers.map(() => 0));
      const state = JSON.parse(git(join(root, "origin.git"), "show", "atomaton-dashboard:state.json")) as DashboardState;
      expect(state.issues.map((i) => i.number)).toEqual([1, ...writers.map((i) => 100 + i)]);
      // Writer 0 read #1 last (at T1), whichever order the pushes landed in.
      expect(state.issues[0]!.title).toBe("read by 100");
    } finally {
      removeTemp(root);
    }
  }, 120_000);
});

describe("writing a person's comment from its event", () => {
  const issues = [node({ number: 1, updatedAt: old }), node({ number: 2, updatedAt: old })];
  const AT = "2026-12-20T00:00:00Z";
  const BRANCH = "atomaton-dashboard";

  const shown = <T,>(root: string, git: (dir: string, ...args: string[]) => string, path: string): T =>
    JSON.parse(git(join(root, "origin.git"), "show", `${BRANCH}:${path}`)) as T;
  const tipOf = (root: string, git: (dir: string, ...args: string[]) => string) => git(join(root, "origin.git"), "rev-parse", BRANCH);
  const seed = (root: string, numbers: IssueNode[] = issues) => {
    const repo = repository(numbers, [pr({ number: 5, headRefName: "atomaton/issue-2" })], {});
    expect(writeDashboard({ repo: "owner/repo", rebuildIfStale: true, read: repo.read, clock: () => Date.parse(T0), pause: quiet })).toBeUndefined();
  };
  const comment = (root: string, number: number, at = AT, login = "yuma-seno") =>
    writeHumanComment({ repo: "owner/repo", node: number, comment: { login, at }, clock: () => Date.parse(T1), pause: quiet });
  const onIssue = (data: DashboardData, number: number) => data.issues.find((i) => i.number === number)!.lastHumanComment;

  test("the time lands in all three files, on an issue or a pull request, and no item counts as read again", () => {
    withRepos((root, git) => {
      seed(root);
      const before = shown<DashboardState>(root, git, "state.json");

      expect(comment(root, 1)).toBeUndefined();
      expect(comment(root, 5)).toBeUndefined();

      const data = shown<DashboardData>(root, git, "data.json");
      expect(onIssue(data, 1)).toEqual({ login: "yuma-seno", at: AT });
      expect(data.issues.find((i) => i.number === 2)!.prs[0]!.lastHumanComment).toEqual({ login: "yuma-seno", at: AT });
      expect(data.generatedAt).toBe(T1);
      const page = git(join(root, "origin.git"), "show", `${BRANCH}:index.html`);
      expect(JSON.parse(page.match(/id="data">([\s\S]*?)<\/script>/)![1]!)).toEqual(data);
      const after = shown<DashboardState>(root, git, "state.json");
      expect(after.issues.map((i) => i.readAt)).toEqual(before.issues.map((i) => i.readAt));
      expect(after.prs.map((p) => p.readAt)).toEqual(before.prs.map((p) => p.readAt));
      expect(after.fullReadAt).toBe(before.fullReadAt);
      // The branch holds the page and its data only: nothing on it for a push to start.
      expect(git(join(root, "origin.git"), "ls-tree", "-r", "--name-only", BRANCH).trim().split("\n")).toEqual(["data.json", "index.html", "state.json"]);
    });
  }, GIT_TIMEOUT);

  test("an older comment, or one on a node the state does not hold, writes nothing", () => {
    withRepos((root, git) => {
      seed(root);
      expect(comment(root, 1)).toBeUndefined();
      expect(onIssue(shown<DashboardData>(root, git, "data.json"), 1)?.at).toBe(AT);
      const tip = tipOf(root, git);

      expect(comment(root, 1, "2026-12-19T00:00:00Z", "earlier")).toBeUndefined();
      expect(comment(root, 404)).toBeUndefined();
      expect(tipOf(root, git)).toBe(tip);
    });
  }, GIT_TIMEOUT);

  test("with no branch, or a state.json that cannot be read, nothing is written; the next one over a good state is", () => {
    withRepos((root, git) => {
      expect(comment(root, 1)).toBeUndefined();
      expect(git(join(root, "origin.git"), "branch", "--list", BRANCH)).toBe("");

      expect(publishDashboard(() => ({ files: { "state.json": "not json" }, message: "broken" }), quiet)).toBeUndefined();
      const tip = tipOf(root, git);
      expect(comment(root, 1)).toBeUndefined();
      expect(tipOf(root, git)).toBe(tip);

      seed(root);
      expect(comment(root, 1)).toBeUndefined();
      expect(onIssue(shown<DashboardData>(root, git, "data.json"), 1)?.at).toBe(AT);
    });
  }, GIT_TIMEOUT);

  test("a run's write that began reading before the comment and lands after it keeps the comment", () => {
    withRepos((root, git) => {
      seed(root);
      const repo = repository(issues, [], {});
      let posted = false;
      const read = (<T,>(query: string, variables: Record<string, string | number>): T => {
        if (!posted) {
          posted = true;
          expect(comment(root, 1, "2026-12-20T00:00:00Z")).toBeUndefined();
        }
        return repo.read<T>(query, variables);
      }) as GraphqlReader;
      const began = Date.parse("2026-12-19T23:59:00Z");
      expect(writeDashboard({ repo: "owner/repo", node: 1, read, clock: () => began, pause: quiet })).toBeUndefined();

      expect(onIssue(shown<DashboardData>(root, git, "data.json"), 1)).toEqual({ login: "yuma-seno", at: "2026-12-20T00:00:00Z" });
    });
  }, GIT_TIMEOUT);

  const script = join(import.meta.dir, "write-issue-tree-dashboard.ts");
  const args = (number: number) => ["--repo", "owner/repo", "--node", String(number), "--comment-by", "yuma-seno", "--comment-at", AT];

  test("the command writes it without calling gh, so no GraphQL and no REST", () => {
    withRepos((root, git) => {
      seed(root);
      const run = runWithFakeGh(script, args(1), { cwd: join(root, "ours") });
      expect(run.status, run.stderr).toBe(0);
      expect(run.ghCalls).toEqual([]);
      expect(onIssue(shown<DashboardData>(root, git, "data.json"), 1)).toEqual({ login: "yuma-seno", at: AT });
    });
  }, GIT_TIMEOUT);

  // As many as `publishDashboard` tries: a push is refused only because another landed, so
  // none of ten can be refused more than nine times.
  test("ten comments posted at once all land", async () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-ten-comments-"));
    const env = {
      ...Object.fromEntries(Object.entries(hermeticEnv()).filter(([key]) => !key.startsWith("GIT_"))),
      GITHUB_SERVER_URL: root,
      GITHUB_REPOSITORY: "origin.git",
    };
    const git = (dir: string, ...gitArgs: string[]) => {
      const result = Bun.spawnSync(["git", "-C", dir, ...gitArgs], { env });
      expect(result.exitCode, result.stderr.toString()).toBe(0);
      return result.stdout.toString();
    };
    try {
      git(root, "init", "--bare", "origin.git");
      const numbers = Array.from({ length: 10 }, (_, i) => 100 + i);
      for (const name of ["seed", ...numbers]) git(root, "clone", "origin.git", `w${name}`);
      const seeded = Bun.spawnSync(["bun", "run", join(import.meta.dir, "testing", "dashboard-writer.ts"), join(root, "wseed"), "full", T0], { env });
      expect(seeded.exitCode, seeded.stderr.toString()).toBe(0);
      // The seed holds #1 alone; the ten nodes are added to it as a run would.
      for (const number of numbers) {
        const added = Bun.spawnSync(["bun", "run", join(import.meta.dir, "testing", "dashboard-writer.ts"), join(root, "wseed"), String(number), T1], { env });
        expect(added.exitCode, added.stderr.toString()).toBe(0);
      }

      const runs = numbers.map((number) =>
        Bun.spawn(["bun", "run", script, ...args(number)], { cwd: join(root, `w${number}`), env, stdout: "pipe", stderr: "pipe" }));
      const codes = await Promise.all(runs.map((run) => run.exited));
      const outputs = await Promise.all(runs.map((run) => new Response(run.stdout).text()));
      expect(codes).toEqual(numbers.map(() => 0));
      // A write that gave up exits 0 with a warning, by design: the warnings are what tell.
      expect(outputs.join("")).toBe("");

      const state = JSON.parse(git(join(root, "origin.git"), "show", `${BRANCH}:state.json`)) as DashboardState;
      expect(numbers.map((n) => state.issues.find((i) => i.number === n)!.lastHumanComment?.at)).toEqual(numbers.map(() => AT));
    } finally {
      removeTemp(root);
    }
  }, 120_000);
});
