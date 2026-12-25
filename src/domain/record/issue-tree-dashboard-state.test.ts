import { describe, expect, test } from "bun:test";
import {
  AROUND_MAX,
  DASHBOARD_STATE_SCHEMA_VERSION,
  FULL_READ_MAX_AGE_MS,
  applyHumanComment,
  applyReading,
  emptyState,
  fullReadIsDue,
  numbersAround,
  parseState,
  snapshotOf,
  type DashboardState,
  type Reading,
} from "./issue-tree-dashboard-state.ts";
import type { IssueRecord, LinkedPr } from "./issue-tree-dashboard-data.ts";

const REPO = "owner/repo";
const T1 = "2026-12-23T01:00:00.000Z";
const T2 = "2026-12-23T02:00:00.000Z";
const T3 = "2026-12-23T03:00:00.000Z";

const issue = (number: number, over: Partial<IssueRecord> = {}): IssueRecord => ({
  number,
  title: `Issue ${number}`,
  labels: [],
  updatedAt: T1,
  state: "OPEN",
  commenters: [],
  ...over,
});

const pr = (number: number, issues: number[], over: Partial<LinkedPr> = {}): LinkedPr => ({
  number,
  title: `Pull ${number}`,
  state: "OPEN",
  draft: false,
  checks: "NONE",
  labels: [],
  updatedAt: T1,
  commenters: [],
  issues,
  ...over,
});

const reading = (readAt: string, over: Partial<Reading> = {}): Reading => ({
  readAt,
  issues: [],
  prs: [],
  parents: new Map(),
  ...over,
});

const titles = (state: DashboardState) => state.issues.map((i) => [i.number, i.title]);

describe("applyReading", () => {
  test("the later read wins, whichever lands first", () => {
    const early = reading(T1, { issues: [issue(1, { title: "early" })], prs: [pr(5, [1], { checks: "PENDING" })] });
    const late = reading(T2, { issues: [issue(1, { title: "late" })], prs: [pr(5, [1], { checks: "SUCCESS" })] });
    const inOrder = applyReading(applyReading(emptyState(REPO), early), late);
    const outOfOrder = applyReading(applyReading(emptyState(REPO), late), early);
    expect(titles(inOrder)).toEqual([[1, "late"]]);
    expect(outOfOrder).toEqual(inOrder);
    expect(outOfOrder.prs[0]!.checks).toBe("SUCCESS");
  });

  test("an issue read again keeps its parent; a parent read later replaces it, an older one does not", () => {
    let state = applyReading(emptyState(REPO), reading(T1, { issues: [issue(2)], parents: new Map([[2, 1]]) }));
    // Read without its parent (`parentNumber` on a read issue is not the parent).
    state = applyReading(state, reading(T2, { issues: [issue(2, { parentNumber: 9 })] }));
    expect(state.issues[0]!.parentNumber).toBe(1);
    expect(state.issues[0]!.parentReadAt).toBe(T1);
    state = applyReading(state, reading(T3, { parents: new Map([[2, 3]]) }));
    expect(state.issues[0]!.parentNumber).toBe(3);
    // A parent read before that one lands late: it does not undo it.
    state = applyReading(state, reading(T2, { parents: new Map([[2, 1]]) }));
    expect(state.issues[0]!.parentNumber).toBe(3);
    // Under nobody, read later.
    state = applyReading(state, reading("2026-12-23T04:00:00.000Z", { parents: new Map([[2, undefined]]) }));
    expect(state.issues[0]!.parentNumber).toBeUndefined();
  });

  test("a reading of a few removes nothing", () => {
    const state = applyReading(emptyState(REPO), reading(T1, { issues: [issue(1), issue(2)], prs: [pr(5, [1])] }));
    const next = applyReading(state, reading(T2, { issues: [issue(1)] }));
    expect(next.issues.map((i) => i.number)).toEqual([1, 2]);
    expect(next.prs.map((p) => p.number)).toEqual([5]);
  });

  test("a read of everything removes what it did not see, unless it was landed after the read began", () => {
    let state = applyReading(emptyState(REPO), reading(T1, { issues: [issue(1), issue(2)], prs: [pr(5, [1]), pr(6, [2])] }));
    // A run lands #3 after the full read began.
    state = applyReading(state, reading(T3, { issues: [issue(3)] }));
    const full = applyReading(state, reading(T2, { issues: [issue(1)], prs: [pr(5, [1])], full: { truncated: [] } }));
    expect(full.issues.map((i) => i.number)).toEqual([1, 3]);
    expect(full.prs.map((p) => p.number)).toEqual([5]);
    expect(full.fullReadAt).toBe(T2);
  });

  test("a list the full read could not finish loses nothing, and says so", () => {
    const state = applyReading(emptyState(REPO), reading(T1, { issues: [issue(1), issue(2)], prs: [pr(5, [1])] }));
    const full = applyReading(state, reading(T2, { issues: [issue(1)], full: { truncated: ["issues"] } }));
    expect(full.issues.map((i) => i.number)).toEqual([1, 2]);
    expect(full.prs).toEqual([]);
    expect(full.truncated).toEqual(["issues"]);
    // A later reading of a few keeps what the full read said.
    expect(applyReading(full, reading(T3, { issues: [issue(1)] })).truncated).toEqual(["issues"]);
  });

  test("the time of the last full read only moves forward", () => {
    const later = applyReading(emptyState(REPO), reading(T3, { full: { truncated: [] } }));
    expect(applyReading(later, reading(T2, { full: { truncated: [] } })).fullReadAt).toBe(T3);
  });
});

describe("snapshotOf", () => {
  test("the read times stay in the state, out of the snapshot", () => {
    const state = applyReading(emptyState(REPO), reading(T1, { issues: [issue(2)], prs: [pr(5, [2])], parents: new Map([[2, 1]]) }));
    const snapshot = snapshotOf(state);
    expect(snapshot.issues[0]).toEqual({ ...issue(2), parentNumber: 1 });
    expect(JSON.stringify(snapshot)).not.toContain("readAt");
  });
});

describe("parseState", () => {
  const good = applyReading(emptyState(REPO), reading(T1, { issues: [issue(1)], prs: [pr(5, [1])], full: { truncated: [] } }));

  test("a state written is read back", () => {
    expect(parseState(JSON.stringify(good), REPO)).toEqual(good);
  });

  test("absent, not JSON, another version or repository, or another shape is not built on", () => {
    expect(parseState(undefined, REPO)).toBeUndefined();
    expect(parseState("{", REPO)).toBeUndefined();
    expect(parseState(JSON.stringify({ ...good, schemaVersion: DASHBOARD_STATE_SCHEMA_VERSION + 1 }), REPO)).toBeUndefined();
    expect(parseState(JSON.stringify(good), "owner/other")).toBeUndefined();
    expect(parseState(JSON.stringify({ ...good, issues: {} }), REPO)).toBeUndefined();
    expect(parseState(JSON.stringify({ ...good, fullReadAt: "yesterday" }), REPO)).toBeUndefined();
    expect(parseState(JSON.stringify({ ...good, prs: [{ ...good.prs[0], readAt: undefined }] }), REPO)).toBeUndefined();
  });
});

describe("fullReadIsDue", () => {
  test("no state, or a full read 45 minutes old, is due; a newer one is not", () => {
    const state = applyReading(emptyState(REPO), reading(T1, { full: { truncated: [] } }));
    const at = Date.parse(T1);
    expect(fullReadIsDue(undefined, at)).toBe(true);
    expect(fullReadIsDue(state, at + FULL_READ_MAX_AGE_MS - 1)).toBe(false);
    expect(fullReadIsDue(state, at + FULL_READ_MAX_AGE_MS)).toBe(true);
  });
});

describe("numbersAround", () => {
  const state = applyReading(
    emptyState(REPO),
    reading(T1, {
      issues: [issue(1), issue(2), issue(3), issue(4, { state: "CLOSED" }), issue(9)],
      prs: [pr(5, [2]), pr(6, [2], { state: "MERGED" }), pr(7, [9])],
      parents: new Map([
        [2, 1],
        [3, 2],
        [4, 2],
      ]),
    }),
  );

  test("the node, its open pull requests, its parent and its open children", () => {
    expect(numbersAround(state, 2)).toEqual([2, 5, 1, 3]);
  });

  test("a pull request brings the issues it names", () => {
    expect(numbersAround(state, 7)).toEqual([7, 9]);
  });

  test("a node the state does not know is read alone", () => {
    expect(numbersAround(state, 404)).toEqual([404]);
  });

  test("at most AROUND_MAX, the node first", () => {
    const many = applyReading(
      emptyState(REPO),
      reading(T1, {
        issues: [issue(1), ...Array.from({ length: 80 }, (_, i) => issue(100 + i))],
        parents: new Map(Array.from({ length: 80 }, (_, i) => [100 + i, 1] as [number, number])),
      }),
    );
    const around = numbersAround(many, 1);
    expect(around).toHaveLength(AROUND_MAX);
    expect(around[0]).toBe(1);
  });
});

describe("a person's comment", () => {
  const seeded = applyReading(emptyState(REPO), reading(T1, { issues: [issue(1)], prs: [pr(5, [1])] }));
  const comment = (at: string, login = "yuma-seno") => ({ login, at });

  test("lands on the issue or the pull request of that number, and no read time moves", () => {
    const onIssue = applyHumanComment(seeded, 1, comment(T2));
    expect(onIssue?.issues[0]).toEqual(expect.objectContaining({ lastHumanComment: comment(T2), readAt: T1 }));
    const onPr = applyHumanComment(seeded, 5, comment(T2));
    expect(onPr?.prs[0]).toEqual(expect.objectContaining({ lastHumanComment: comment(T2), readAt: T1 }));
  });

  test("only a newer one replaces what is kept", () => {
    const kept = applyHumanComment(seeded, 1, comment(T2));
    expect(kept?.issues[0]!.lastHumanComment).toEqual(comment(T2));
    expect(applyHumanComment(kept!, 1, comment(T1, "earlier"))).toBeUndefined();
    expect(applyHumanComment(kept!, 1, comment(T3, "later"))?.issues[0]!.lastHumanComment).toEqual(comment(T3, "later"));
  });

  // The order of arrival is not the order of events: a write may have begun reading before the
  // comment was posted and land after it.
  test.each(["issue", "pull request"] as const)("on an %s outlasts a reading begun before it, not one begun after", (kind) => {
    const read = (at: string, lastHumanComment: { login: string; at: string } | null) =>
      reading(at, kind === "issue" ? { issues: [issue(1, { lastHumanComment })] } : { prs: [pr(1, [], { lastHumanComment })] });
    const of = (state: DashboardState) => (kind === "issue" ? state.issues : state.prs)[0]!.lastHumanComment;
    // The comment is already on the item, whose own read is older than both readings below.
    const state = applyReading(emptyState(REPO), read(T1, comment(T3)));

    expect(of(applyReading(state, read(T2, null)))).toEqual(comment(T3));
    expect(of(applyReading(state, read(T2, comment(T1, "older"))))).toEqual(comment(T3));
    // The reading saw a comment posted after the kept one: keeping by the time it began would lose it.
    const newer = comment("2026-12-23T03:30:00.000Z", "later");
    expect(of(applyReading(state, read(T2, newer)))).toEqual(newer);
    // GitHub dates a comment to the second, so one posted within the second a reading began may be later than it.
    expect(of(applyReading(state, read("2026-12-23T03:00:00.500Z", null)))).toEqual(comment(T3));
    // Read afterwards and not there: it was deleted.
    expect(of(applyReading(state, read("2026-12-23T03:00:01.000Z", null)))).toBeNull();
  });
});
