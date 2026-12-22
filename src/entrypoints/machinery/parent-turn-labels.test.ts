import { describe, expect, test } from "bun:test";
import { labelWrites } from "./testing/label-writes.ts";
import { linkHistoryRule, makeConfigDir, removeTemp, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

/**
 * An issue waits on the pull request it opened (#2060): `in-progress` while that pull
 * request is not yet a person's, `waiting-for-person` once it is or is gone — moved by the
 * pull request's own label writes and by the patrol pass.
 */

const REPO = "o/r";
const ISSUE = 7;
const PR = 9;

const IN_PROGRESS = "atomaton/in-progress";
const WAITING = "atomaton/waiting-for-person";

/** A run ended and left the turn: nothing on the thread is holding it. */
const issueThread = [
  { id: 55, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" }, created_at: "2026-12-03T04:00:00Z" },
  { id: 56, body: "<!-- atomaton:took=55 run=1 -->", user: { type: "Bot" }, created_at: "2026-12-03T04:01:00Z" },
  { id: 57, body: "<!-- atomaton:ended=waiting answers=55 run=1 -->", user: { type: "Bot" }, created_at: "2026-12-03T04:02:00Z" },
];

interface Pr {
  state: "OPEN" | "MERGED" | "CLOSED";
  labels: string[];
  /** Absent is a pull request the issue's own run opened. */
  body?: string;
}

function rules(pr: Pr, issueWears: string, patrolled = false): FakeGhRule[] {
  const body = pr.body ?? `<!-- atomaton:parent-issue=${ISSUE} -->`;
  const open = pr.state === "OPEN";
  const node = (number: number, labels: string[], extra: object = {}) => ({
    match: ["api", `issues/${number}`],
    notMatch: ["/comments", "/labels"],
    stdout: JSON.stringify({ state: "open", labels: labels.map((name) => ({ name })), ...extra }),
  });
  return [
    ...(patrolled
      ? [{ match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: ISSUE, comments: 3, labels: [{ name: issueWears }] }]) }]
      : []),
    { match: ["pr", "view", String(PR)], stdout: JSON.stringify({ state: pr.state, body, labels: pr.labels.map((name) => ({ name })) }) },
    { match: ["api", `issues/${ISSUE}/comments`], stdout: JSON.stringify(issueThread) },
    { match: ["api", `issues/${PR}/comments`], stdout: "[]" },
    node(ISSUE, [issueWears]),
    node(PR, pr.labels, { state: open ? "open" : "closed", pull_request: { merged_at: pr.state === "MERGED" ? "2026-12-03T05:00:00Z" : null } }),
    linkHistoryRule(ISSUE, null),
    {
      match: ["graphql"],
      stdout: JSON.stringify({
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "Issue",
              parent: null,
              subIssues: { nodes: [] },
              closedByPullRequestsReferences: { nodes: [{ number: PR, title: "the work", state: open ? "OPEN" : "CLOSED", merged: pr.state === "MERGED", body }] },
              timelineItems: { nodes: [] },
            },
          },
        },
      }),
    },
    { match: ["api", "actions/runs/1"], stdout: JSON.stringify({ status: "completed", conclusion: "success" }) },
    { match: ["run", "list"], stdout: "[]" },
    { match: ["label", "create"], stdout: "" },
    { match: ["api", "labels"], stdout: "" },
  ];
}

/** The labels put on the issue by one script run. */
function addedToIssue(script: string, args: string[], fake: FakeGhRule[]): string[] {
  const dir = makeConfigDir({ patrol: { mode: "on" } });
  try {
    const r = runWithFakeGh(scriptPath(script), args, { rules: fake, env: { GITHUB_REPOSITORY: REPO }, cwd: dir });
    expect(r.status).toBe(0);
    return r.ghCalls
      .flatMap(labelWrites)
      .filter((write) => write.add && write.number === String(ISSUE))
      .map((write) => write.label);
  } finally {
    removeTemp(dir);
  }
}

const move = (act: string, number: number) => ["--act", act, "--number", String(number), "--repo", REPO];

describe("an issue and the pull request it opened", () => {
  test("the run's end leaves the issue in progress while the pull request is moving", () => {
    for (const labels of [[], [IN_PROGRESS], ["atomaton/waiting-for-retry"]]) {
      const added = addedToIssue("manage-turn-labels.ts", move("reconciling", ISSUE), rules({ state: "OPEN", labels }, IN_PROGRESS));
      expect(added).toEqual([IN_PROGRESS]);
    }
  });

  test("a pull request that is a person's, closed, or somebody else's does not hold the issue", () => {
    const released: Pr[] = [
      { state: "OPEN", labels: [WAITING] },
      { state: "CLOSED", labels: [] },
      { state: "OPEN", labels: [], body: "Closes #7" },
    ];
    for (const pr of released) {
      expect(addedToIssue("manage-turn-labels.ts", move("reconciling", ISSUE), rules(pr, IN_PROGRESS))).toEqual([WAITING]);
    }
  });

  test("the pull request's close moves the issue", () => {
    for (const state of ["MERGED", "CLOSED"] as const) {
      expect(addedToIssue("manage-turn-labels.ts", move("closing", PR), rules({ state, labels: [] }, IN_PROGRESS))).toEqual([WAITING]);
    }
  });

  test("the pull request reaching a person moves the issue", () => {
    const added = addedToIssue("manage-turn-labels.ts", move("giving-back", PR), rules({ state: "OPEN", labels: [WAITING] }, IN_PROGRESS));
    expect(added).toEqual([WAITING]);
  });

  test("a run taking the pull request up again moves the issue back", () => {
    const added = addedToIssue("manage-turn-labels.ts", [...move("taking", PR), "--ask", "1"], rules({ state: "OPEN", labels: [IN_PROGRESS] }, WAITING));
    expect(added).toEqual([IN_PROGRESS]);
  });

  test("the patrol repairs an issue already labelled wrong", () => {
    const added = addedToIssue("patrol-turns.ts", ["--repo", REPO], rules({ state: "OPEN", labels: [] }, WAITING, true));
    expect(added).toEqual([IN_PROGRESS]);
  });
});
