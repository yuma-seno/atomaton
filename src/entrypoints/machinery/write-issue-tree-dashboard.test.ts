import { describe, expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  agentOf,
  checksOf,
  collectIssues,
  commentersOf,
  issueDataOf,
  issuesForPr,
  prDataOf,
  repoCoordinates,
  type CommentNode,
  type GraphqlReader,
  type IssueNode,
  type PrNode,
} from "./write-issue-tree-dashboard.ts";
import { removeTemp, runWithFakeGh, scriptPath } from "./testing/harness.ts";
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

function comment(login: string, body = "", avatarUrl = `https://avatars.example/${login}`): CommentNode {
  return { author: { login, avatarUrl }, body };
}

describe("checksOf", () => {
  test("no commit reported yet is pending, not success", () => {
    expect(checksOf(pr({ number: 1 }))).toBe("PENDING");
  });

  test("a failed check run or commit status is failing", () => {
    expect(checksOf(pr({
      number: 1,
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" }, checkSuites: { nodes: [{ conclusion: "FAILURE" }] } } }] },
    }))).toBe("FAILURE");
    expect(checksOf(pr({
      number: 2,
      commits: { nodes: [{ commit: { status: { state: "ERROR" } } }] },
    }))).toBe("FAILURE");
  });

  test("success, with skipped suites still success", () => {
    expect(checksOf(pr({
      number: 1,
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" }, checkSuites: { nodes: [{ conclusion: "SUCCESS" }, { conclusion: "SKIPPED" }] } } }] },
    }))).toBe("SUCCESS");
  });

  test("a failure anywhere among the suites is failing", () => {
    expect(checksOf(pr({
      number: 1,
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" }, checkSuites: { nodes: [{ conclusion: "TIMED_OUT" }] } } }] },
    }))).toBe("FAILURE");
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
      commits: { nodes: [{ commit: { status: { state: "SUCCESS" } } }] },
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
    expect(data.schemaVersion).toBe(1);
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
