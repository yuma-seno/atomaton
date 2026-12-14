import { describe, expect, test } from "bun:test";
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

  test("closing keywords in the body link the issues too", () => {
    expect(issuesForPr(pr({
      number: 1,
      headRefName: "atomaton/issue-9",
      body: "Closes #12 and fixes #13\nresolve #14",
    }))).toEqual([9, 12, 13, 14]);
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
      parent: { number: 3 },
      author: { login: "yuma-seno", avatarUrl: "https://avatars.example/y" },
      comments: { nodes: [
        comment("engineer", "_run by [engineer](https://example.com/run/1)_"),
        comment("reviewer"),
      ] },
    }));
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

describe("collectIssues", () => {
  /** A reader that answers from two fixed lists: one page each, and no cursor. */
  function reader(issues: IssueNode[], prs: PrNode[]): GraphqlReader {
    return <T>(query: string): T => {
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
          node({ number: 2, title: "child", parent: { number: 1 } }),
        ],
        [
          pr({ number: 9, title: "delivers the child", headRefName: "atomaton/issue-2" }),
          pr({ number: 10, headRefName: "main", body: "Closes #1" }),
        ],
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

  test("an issue's own state comes through as the page's machine state", () => {
    const issues = collectIssues(
      { owner: "owner", name: "repo" },
      reader([node({ number: 1, state: "CLOSED" })], []),
    );
    expect(issues[0]?.state).toBe("CLOSED");
  });
});
