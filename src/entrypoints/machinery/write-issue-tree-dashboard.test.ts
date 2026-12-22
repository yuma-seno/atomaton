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
  publishDashboard,
  updateSnapshot,
  repoCoordinates,
  type CommentNode,
  type GraphqlReader,
  type IssueNode,
  type PrNode,
} from "./write-issue-tree-dashboard.ts";
import {
  assembleSnapshot,
  renderDashboardData,
  snapshotFromData,
  type Snapshot,
} from "../../domain/record/issue-tree-dashboard-data.ts";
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
      match: ["graphql", "issues(first: 80"],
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
      match: ["graphql", "pullRequests(first: 80"],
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

  test("with no --run-number the page is written and names no run", () => {
    // The runner's own environment always carries a run number; borrowing it would put
    // the workflow's number where a reader expects the run of the issue.
    const result = page(["--stdout"], { GITHUB_RUN_NUMBER: "9999" });
    expect(result.stderr).not.toContain("::warning::");
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("<!doctype html>");
    expect(result.stdout).toContain("Updated ");
    expect(result.stdout).not.toContain("run #");
    expect(result.stdout).not.toContain("9999");
  });

  test("the closed node reads done even while its label still says needs you", () => {
    const result = page(["--stdout"]);
    expect(result.stdout).toContain('data-num="7" data-state="done"');
    expect(result.stdout).not.toContain('<span class="state needs">');
  });

  test("--run-number is still what a run's own step puts on the page", () => {
    const result = page(["--stdout", "--run-number", "42"]);
    expect(result.stdout).toContain("run #42");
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

/** A repository the queries are answered from, paged and ordered as GitHub does it. */
function repository(issues: IssueNode[], prs: PrNode[], parents: Record<number, number> = {}) {
  const calls: string[] = [];
  const paged = <T extends { updatedAt: string }>(nodes: T[], cursor: string | number | undefined) => {
    const sorted = [...nodes].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
    const from = Number(cursor || 0);
    const more = from + 80 < sorted.length;
    return { pageInfo: { hasNextPage: more, endCursor: more ? String(from + 80) : null }, nodes: sorted.slice(from, from + 80) };
  };
  const read = (<T,>(query: string, variables: Record<string, string | number>): T => {
    calls.push(query);
    if (query.includes("issues(first: 80")) return { repository: { issues: paged(issues, variables.cursor) } } as T;
    if (query.includes("pullRequests(first: 80")) {
      const list = query.includes("states: [OPEN]") ? prs.filter((p) => p.state === "OPEN") : prs;
      return { repository: { pullRequests: paged(list, variables.cursor) } } as T;
    }
    const aliases = [...query.matchAll(/n(\d+): issueOrPullRequest/g)].map((m) => Number(m[1]));
    return {
      repository: Object.fromEntries(aliases.map((n) => [`n${n}`, historyOf(n, parents[n] ? [addedUnder(parents[n])] : [])])),
    } as T;
  }) as GraphqlReader;
  return { read, calls };
}

const COORDS = { owner: "owner", name: "repo" };
const old = "2026-01-01T00:00:00Z";
const later = "2026-12-13T13:00:00Z";
const green = { nodes: [{ commit: { statusCheckRollup: { state: "SUCCESS" } } }] };

const dataOf = (snapshot: Snapshot) =>
  renderDashboardData(snapshot, { repo: "owner/repo" }, "2026-12-13T12:00:00.000Z");

describe("collecting everything", () => {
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

describe("updating the published data", () => {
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
  const after = {
    issues: [
      ...before.issues.map((i) => (i.number === 1 ? node({ number: 1, state: "CLOSED", updatedAt: later }) : i)),
      // New, and the issue PR 8 has been naming all along.
      node({ number: 50, updatedAt: later }),
    ],
    prs: before.prs.map((p) => {
      // CI finished: `updatedAt` did not move.
      if (p.number === 5) return { ...p, commits: green };
      if (p.number === 7) return { ...p, state: "MERGED" as const, updatedAt: later };
      return p;
    }),
  };

  test("an update of the published data.json equals a full rebuild, at a few calls", () => {
    const first = collectAll(COORDS, repository(before.issues, before.prs, { 2: 1 }).read);
    const published = JSON.stringify(dataOf(first));
    const base = snapshotFromData(published, "owner/repo")!;
    const incremental = repository(after.issues, after.prs, { 2: 1, 50: 1 });
    const full = repository(after.issues, after.prs, { 2: 1, 50: 1 });
    const updated = dataOf(updateSnapshot(base, COORDS, incremental.read));
    expect(updated).toEqual(dataOf(collectAll(COORDS, full.read)));
    expect(updated.issues.find((i) => i.number === 1)!.children.map((c) => c.number).sort()).toEqual([2, 50]);
    // Changed issues, changed pull requests, open pull requests, one history batch.
    expect(incremental.calls).toHaveLength(4);
  });

  test("a base that is absent, unreadable, of another schema or another repository is not built on", () => {
    const good = dataOf(collectAll(COORDS, repository([node({ number: 1 })], []).read));
    expect(snapshotFromData(JSON.stringify(good), "owner/repo")).toBeDefined();
    expect(snapshotFromData("{", "owner/repo")).toBeUndefined();
    expect(snapshotFromData(JSON.stringify({ ...good, schemaVersion: 1 }), "owner/repo")).toBeUndefined();
    expect(snapshotFromData(JSON.stringify(good), "owner/other")).toBeUndefined();
  });
});

describe("publishing", () => {
  test("a refused push is rebuilt on the new tip, never written over it", () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-publish-"));
    const git = (dir: string, ...args: string[]) => {
      const result = Bun.spawnSync(["git", "-C", dir, ...args], { env: hermeticEnv() });
      expect(result.exitCode, result.stderr.toString()).toBe(0);
      return result.stdout.toString();
    };
    // `publishDashboard` runs git in this process, where an inherited `GIT_DIR` would
    // beat its `-C` and write the caller's repository.
    const inherited = Object.fromEntries(Object.entries(process.env).filter(([key]) => !(key in hermeticEnv())));
    for (const key of Object.keys(inherited)) if (key.startsWith("GIT_")) delete process.env[key];
    try {
      git(root, "init", "--bare", "origin.git");
      for (const name of ["ours", "theirs"]) {
        git(root, "clone", "origin.git", name);
        git(join(root, name), "config", "user.email", "t@example.com");
        git(join(root, name), "config", "user.name", "t");
      }
      const write = (content: string) => ({ files: { "data.json": content }, message: content });
      expect(publishDashboard(() => write("first"), join(root, "theirs"))).toBeUndefined();

      const seen: (string | undefined)[] = [];
      const why = publishDashboard((published) => {
        seen.push(published);
        // Somebody else publishes while our first collection is under way.
        if (seen.length === 1) publishDashboard(() => write("newer"), join(root, "theirs"));
        return write(`ours on ${published}`);
      }, join(root, "ours"));

      expect(why).toBeUndefined();
      expect(seen).toEqual(["first", "newer"]);
      expect(git(join(root, "origin.git"), "show", "atomaton-dashboard:data.json")).toBe("ours on newer");
    } finally {
      for (const [key, value] of Object.entries(inherited)) process.env[key] = value;
      removeTemp(root);
    }
  });
});
