import { describe, expect, test } from "bun:test";
import { replayLinks, replayedParent, startedAtOf, MACHINERY_ACTOR, type GraphqlRead } from "./link-history.ts";
import { AGENT_TAG, DISPATCH_TAG } from "./tags.ts";

/**
 * A stand-in for GitHub's GraphQL, serving fixtures a page at a time.
 *
 * Its page size is 2 whatever `$limit` says, so a list of five is three requests and a
 * test about "more than one page" does not need fifty fixtures.
 */
const PAGE = 2;

interface Ev {
  type: "ParentIssueAddedEvent" | "ParentIssueRemovedEvent" | "SubIssueAddedEvent" | "SubIssueRemovedEvent";
  at: string;
  by?: string;
  bot?: boolean;
  other: number | null;
}
interface Cm {
  at: string;
  body: string;
  bot?: boolean;
}
interface Fixture {
  events?: Ev[];
  comments?: Cm[];
}

const asEvent = (e: Ev) => ({
  __typename: e.type,
  createdAt: e.at,
  actor: { __typename: e.bot ? "Bot" : "User", login: e.by ?? "alice" },
  ...(e.type.startsWith("Parent")
    ? { parent: e.other === null ? null : { number: e.other } }
    : { subIssue: e.other === null ? null : { number: e.other } }),
});
const asComment = (c: Cm) => ({
  createdAt: c.at,
  body: c.body,
  author: { __typename: c.bot ? "Bot" : "User", login: c.bot ? "github-actions" : "alice" },
});

function page<T>(all: T[], after: string | undefined) {
  const from = after ? Number(after) : 0;
  const to = from + PAGE;
  return { pageInfo: { hasNextPage: to < all.length, endCursor: String(to) }, nodes: all.slice(from, to) };
}

function fakeGithub(issues: Record<number, Fixture>) {
  const queries: string[] = [];
  const read: GraphqlRead = <T>(query: string, variables: Record<string, string | number>) => {
    queries.push(query);
    if (variables.after !== undefined) {
      const fixture = issues[Number(variables.number)] ?? {};
      const issue = query.includes("linkEvents")
        ? { linkEvents: page((fixture.events ?? []).map(asEvent), String(variables.after)) }
        : { comments: page((fixture.comments ?? []).map(asComment), String(variables.after)) };
      return { repository: { issue } } as T;
    }
    const repository: Record<string, unknown> = {};
    for (const m of query.matchAll(/n(\d+): issueOrPullRequest/g)) {
      const n = Number(m[1]);
      const fixture = issues[n];
      repository[`n${n}`] = fixture
        ? {
            __typename: "Issue",
            number: n,
            title: `issue ${n}`,
            state: "OPEN",
            labels: { nodes: [] },
            linkEvents: page((fixture.events ?? []).map(asEvent), undefined),
            comments: page((fixture.comments ?? []).map(asComment), undefined),
          }
        : null;
    }
    return { repository } as T;
  };
  return { read, queries };
}

const dispatch = (at: string): Cm => ({ at, body: `${DISPATCH_TAG.write("engineer")}\nstarted`, bot: true });
const added = (at: string, parent: number, extra: Partial<Ev> = {}): Ev => ({ type: "ParentIssueAddedEvent", at, other: parent, ...extra });
const removed = (at: string, parent: number, extra: Partial<Ev> = {}): Ev => ({ type: "ParentIssueRemovedEvent", at, other: parent, ...extra });
const subAdded = (at: string, child: number): Ev => ({ type: "SubIssueAddedEvent", at, other: child });

describe("replayedParent", () => {
  test("ignores a person's re-parenting made after the child's work started", () => {
    const { read } = fakeGithub({
      10: {
        events: [added("2026-01-01T00:00:00Z", 1), removed("2026-01-03T00:00:00Z", 1), added("2026-01-03T00:00:01Z", 2)],
        comments: [dispatch("2026-01-02T00:00:00Z")],
      },
      1: {},
      2: {},
    });
    expect(replayedParent("o/r", 10, read)).toBe(1);
  });

  test("follows a person's re-parenting made before anything started", () => {
    const { read } = fakeGithub({
      10: { events: [added("2026-01-01T00:00:00Z", 1), removed("2026-01-02T00:00:00Z", 1), added("2026-01-02T00:00:01Z", 2)] },
      1: {},
      2: {},
    });
    expect(replayedParent("o/r", 10, read)).toBe(2);
  });

  test("follows the machinery's own edit after work started", () => {
    const { read } = fakeGithub({
      10: {
        events: [added("2026-01-01T00:00:00Z", 1), added("2026-01-05T00:00:00Z", 2, { bot: true, by: "github-actions" })],
        comments: [dispatch("2026-01-02T00:00:00Z")],
      },
      1: {},
      2: {},
    });
    expect(replayedParent("o/r", 10, read)).toBe(2);
  });

  test("an event whose parent the reader cannot see is skipped", () => {
    const { read } = fakeGithub({ 10: { events: [added("2026-01-01T00:00:00Z", 1), added("2026-01-02T00:00:00Z", 0, { other: null })] }, 1: {} });
    expect(replayedParent("o/r", 10, read)).toBe(1);
  });

  test("answers 0 for an issue under nobody", () => {
    expect(replayedParent("o/r", 10, fakeGithub({ 10: {} }).read)).toBe(0);
  });

  test("a parent's start counts too: a person's add under a parent that had started is ignored", () => {
    const { read } = fakeGithub({
      10: { events: [added("2026-01-03T00:00:00Z", 1)] },
      1: { comments: [dispatch("2026-01-02T00:00:00Z")] },
    });
    expect(replayedParent("o/r", 10, read)).toBe(0);
  });
});

describe("paging", () => {
  test("follows the event history past one page", () => {
    // Five events, page size two: the answer is in the last page.
    const events = [
      added("2026-01-01T00:00:00Z", 1),
      removed("2026-01-01T00:00:01Z", 1),
      added("2026-01-01T00:00:02Z", 2),
      removed("2026-01-01T00:00:03Z", 2),
      added("2026-01-01T00:00:04Z", 3),
    ];
    const { read, queries } = fakeGithub({ 10: { events }, 1: {}, 2: {}, 3: {} });
    expect(replayedParent("o/r", 10, read)).toBe(3);
    expect(queries.filter((q) => q.includes("after:"))).toHaveLength(2);
  });

  test("looks through the comments, oldest first, until the machinery's first dispatch", () => {
    const person = (n: number): Cm => ({ at: `2026-01-01T00:00:0${n}Z`, body: "hello" });
    const comments = [person(1), person(2), person(3), person(4), dispatch("2026-01-01T00:00:05Z"), dispatch("2026-01-01T00:00:06Z")];
    expect(startedAtOf("o/r", 10, fakeGithub({ 10: { comments } }).read)).toBe("2026-01-01T00:00:05Z");
  });

  test("an agent comment starts work as well as a dispatch, and the earlier one wins", () => {
    const comments: Cm[] = [{ at: "2026-01-01T00:00:01Z", body: `${AGENT_TAG.write("engineer")}\ndone`, bot: true }, dispatch("2026-01-01T00:00:02Z")];
    expect(startedAtOf("o/r", 10, fakeGithub({ 10: { comments } }).read)).toBe("2026-01-01T00:00:01Z");
  });

  test("a person's comment quoting the tag, and a tag inside a fence, do not start work", () => {
    const comments: Cm[] = [
      { at: "2026-01-01T00:00:01Z", body: DISPATCH_TAG.write("engineer") },
      { at: "2026-01-01T00:00:02Z", body: `\`\`\`\n${DISPATCH_TAG.write("engineer")}\n\`\`\``, bot: true },
    ];
    expect(startedAtOf("o/r", 10, fakeGithub({ 10: { comments } }).read)).toBeUndefined();
  });
});

describe("invalid times", () => {
  test.each([["yesterday"], [""], ["2026-13-45T00:00:00Z"], ["2026-01-01 00:00:00"]])(
    "an event time of %p fails the read instead of reading as 'not started'",
    (bad) => {
      const { read } = fakeGithub({ 10: { events: [added(bad, 1)] }, 1: {} });
      expect(() => replayedParent("o/r", 10, read)).toThrow(/no valid time/);
    },
  );

  test("a starting comment with a bad time fails the read", () => {
    const { read } = fakeGithub({ 10: { comments: [dispatch("soon")] } });
    expect(() => startedAtOf("o/r", 10, read)).toThrow(/no valid time/);
  });

  test("a bad time on a sub-issue event, which only names a candidate, is not read as a time", () => {
    const { read } = fakeGithub({ 1: { events: [subAdded("garbage", 10)] }, 10: { events: [added("2026-01-01T00:00:00Z", 1)] } });
    expect(replayLinks("o/r", 1, [], read).children.map((c) => c.facts.number)).toEqual([10]);
  });
});

describe("replayLinks children", () => {
  test("a child a person removed after work started is still a child; one a person added is not", () => {
    const { read } = fakeGithub({
      1: {
        events: [subAdded("2026-01-01T00:00:00Z", 10), subAdded("2026-01-03T00:00:00Z", 11)],
        comments: [dispatch("2026-01-02T00:00:00Z")],
      },
      // Put under 1 before it started, taken out by a person after it did.
      10: { events: [added("2026-01-01T00:00:00Z", 1), removed("2026-01-03T00:00:00Z", 1)] },
      // Put under 1 by a person after it started.
      11: { events: [added("2026-01-03T00:00:00Z", 1)] },
      // A child GitHub lists now that no event ever put there.
      12: { events: [added("2026-01-01T00:00:00Z", 1, { bot: true, by: "github-actions" })] },
    });
    const { children } = replayLinks("o/r", 1, [12], read);
    expect(children.map((c) => c.facts.number).sort()).toEqual([10, 12]);
  });

  test("carries when each child started", () => {
    const { read } = fakeGithub({
      1: {},
      10: { events: [added("2026-01-01T00:00:00Z", 1)], comments: [dispatch("2026-01-02T00:00:00Z")] },
    });
    expect(replayLinks("o/r", 1, [10], read).children[0]?.startedAt).toBe("2026-01-02T00:00:00Z");
  });

  test("asks for many candidates in batches, not one request each", () => {
    const issues: Record<number, Fixture> = { 1: {} };
    const numbers = Array.from({ length: 30 }, (_, i) => 100 + i);
    for (const n of numbers) issues[n] = { events: [added("2026-01-01T00:00:00Z", 1)] };
    const { read, queries } = fakeGithub(issues);
    expect(replayLinks("o/r", 1, numbers, read).children).toHaveLength(30);
    // The issue itself, then two batches of candidates (25 + 5); parents are already read.
    expect(queries).toHaveLength(3);
  });

  test("maps machinery actors to one name no login can have", () => {
    expect(MACHINERY_ACTOR).toContain("[");
  });
});
