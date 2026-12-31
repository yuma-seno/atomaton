import { describe, expect, test } from "bun:test";
import { linkDrift } from "./issue-links.ts";
import { tidyLinks, type CleanupIo } from "./link-cleanup.ts";
import type { GraphqlRead } from "./link-history.ts";
import { DISPATCH_TAG, LINK_INVALIDATED_TAG } from "./tags.ts";

interface Ev {
  type: "ParentIssueAddedEvent" | "ParentIssueRemovedEvent";
  at: string;
  parent: number;
  bot?: boolean;
}

/** One child (#10) whose parent events, shown parent and comments are state; the two parents #1 and #2 are bare. */
function fakeGithub(init: { events: Ev[]; shown?: number; childStarted?: string }) {
  const state = {
    events: [...init.events],
    shown: init.shown,
    comments: [] as string[],
    mutations: [] as string[],
    clock: 0,
  };
  const history = (n: number) => ({
    __typename: "Issue",
    number: n,
    title: `issue ${n}`,
    state: "OPEN",
    labels: { nodes: [] },
    linkEvents: {
      pageInfo: { hasNextPage: false },
      nodes:
        n === 10
          ? state.events.map((e, i) => ({
              __typename: e.type,
              id: `EV${i}`,
              createdAt: e.at,
              actor: { __typename: e.bot ? "Bot" : "User", login: "someone" },
              parent: { number: e.parent },
            }))
          : [],
    },
    comments: {
      pageInfo: { hasNextPage: false },
      nodes:
        n === 10 && init.childStarted
          ? [{ createdAt: init.childStarted, body: DISPATCH_TAG.write("engineer"), author: { __typename: "Bot", login: "bot" } }]
          : [],
    },
  });
  const read: GraphqlRead = <T>(query: string, variables: Record<string, string | number>): T => {
    if (query.includes("issue(number:$number) { parent")) {
      return { repository: { issue: { parent: state.shown === undefined ? null : { number: state.shown } } } } as T;
    }
    if (query.includes("child: issue")) {
      return { repository: { child: { id: "C10" }, parent: { id: `P${variables.parent}` } } } as T;
    }
    const repository: Record<string, unknown> = {};
    for (const m of query.matchAll(/n(\d+): issueOrPullRequest/g)) repository[`n${m[1]}`] = history(Number(m[1]));
    return { repository } as T;
  };
  const stamp = () => `2027-01-01T00:00:${String(++state.clock).padStart(2, "0")}Z`;
  const io: CleanupIo = {
    read,
    mutate: (_view, query, variables) => {
      const target = Number(String(variables.parent).slice(1));
      if (query.includes("addSubIssue")) {
        if (state.shown !== undefined && state.shown !== target) {
          state.events.push({ type: "ParentIssueRemovedEvent", at: stamp(), parent: state.shown, bot: true });
        }
        state.events.push({ type: "ParentIssueAddedEvent", at: stamp(), parent: target, bot: true });
        state.shown = target;
        state.mutations.push(`relink:${target}`);
      } else {
        state.events.push({ type: "ParentIssueRemovedEvent", at: stamp(), parent: target, bot: true });
        state.shown = undefined;
        state.mutations.push(`unlink:${target}`);
      }
    },
    thread: (repo, number) => ({
      repo,
      number: String(number),
      comments: state.comments.map((body, id) => ({ id, body })),
      fresh: true,
    }),
    comment: (_view, body) => void state.comments.push(body),
  };
  return { state, read, io };
}

const T1 = "2026-01-01T00:00:00Z";
const START = "2026-01-02T00:00:00Z";
const AFTER = "2026-01-03T00:00:00Z";

const run = (github: ReturnType<typeof fakeGithub>) => tidyLinks("o/r", 10, github.io);

describe("linkDrift", () => {
  test("an add after the child started is shown but not replayed: take it out", () => {
    const g = fakeGithub({
      events: [{ type: "ParentIssueAddedEvent", at: AFTER, parent: 2 }],
      shown: 2,
      childStarted: START,
    });
    expect(linkDrift("o/r", 10, g.read)).toEqual({ invalidAdd: { parent: 2, eventId: "EV0" }, invalidRemove: undefined });
  });

  test("a removal after the child started is replayed away but shown: put it back", () => {
    const g = fakeGithub({
      events: [
        { type: "ParentIssueAddedEvent", at: T1, parent: 1 },
        { type: "ParentIssueRemovedEvent", at: AFTER, parent: 1 },
      ],
      childStarted: START,
    });
    expect(linkDrift("o/r", 10, g.read)).toEqual({ invalidAdd: undefined, invalidRemove: { parent: 1, eventId: "EV1" } });
  });

  test("a page that agrees with the replay has no drift", () => {
    const g = fakeGithub({ events: [{ type: "ParentIssueAddedEvent", at: T1, parent: 1 }], shown: 1, childStarted: START });
    expect(linkDrift("o/r", 10, g.read)).toEqual({});
  });

  test("the machinery's own edit is never drift", () => {
    const g = fakeGithub({
      events: [
        { type: "ParentIssueAddedEvent", at: T1, parent: 1 },
        { type: "ParentIssueRemovedEvent", at: AFTER, parent: 1, bot: true },
        { type: "ParentIssueAddedEvent", at: AFTER, parent: 2, bot: true },
      ],
      shown: 2,
      childStarted: START,
    });
    expect(linkDrift("o/r", 10, g.read)).toEqual({});
  });
});

describe("tidyLinks", () => {
  test("takes an invalid add out, says so once, and a second run does nothing", () => {
    const g = fakeGithub({ events: [{ type: "ParentIssueAddedEvent", at: AFTER, parent: 2 }], shown: 2, childStarted: START });
    run(g);
    expect(g.state.mutations).toEqual(["unlink:2"]);
    expect(g.state.comments).toHaveLength(1);
    expect(LINK_INVALIDATED_TAG.readProse(g.state.comments[0]!)).toBe("EV0");
    expect(g.state.comments[0]).toContain("親が始まったあとの紐づけ（または外し）なので無効にしました");

    expect(run(g)).toEqual([]);
    expect(g.state.mutations).toEqual(["unlink:2"]);
    expect(g.state.comments).toHaveLength(1);
    // The unlink is the bot's own event, and the replay still has the child under nobody.
    expect(linkDrift("o/r", 10, g.read)).toEqual({});
  });

  test("puts an invalid removal back, and the bot's re-add is not undone by the next replay", () => {
    const g = fakeGithub({
      events: [
        { type: "ParentIssueAddedEvent", at: T1, parent: 1 },
        { type: "ParentIssueRemovedEvent", at: AFTER, parent: 1 },
      ],
      childStarted: START,
    });
    run(g);
    expect(g.state.mutations).toEqual(["relink:1"]);
    expect(g.state.comments).toHaveLength(1);

    expect(run(g)).toEqual([]);
    expect(g.state.mutations).toEqual(["relink:1"]);
    expect(g.state.comments).toHaveLength(1);
  });

  test("does not comment again for an event already explained, but still repairs", () => {
    const g = fakeGithub({ events: [{ type: "ParentIssueAddedEvent", at: AFTER, parent: 2 }], shown: 2, childStarted: START });
    g.state.comments.push(`${LINK_INVALIDATED_TAG.write("EV0")}\nearlier`);
    run(g);
    expect(g.state.comments).toHaveLength(1);
    expect(g.state.mutations).toEqual(["unlink:2"]);
  });

  test("does nothing when there is no drift", () => {
    const g = fakeGithub({ events: [{ type: "ParentIssueAddedEvent", at: T1, parent: 1 }], shown: 1 });
    expect(run(g)).toEqual([]);
    expect(g.state.mutations).toEqual([]);
    expect(g.state.comments).toEqual([]);
  });
});
