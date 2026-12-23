import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { importable, linkHistoryRule, parentChain, runWithFakeGh, type FakeGhRule } from "../../entrypoints/machinery/testing/harness.ts";
import { writeBaseSyncHold } from "../github/base-sync-hold.ts";
import { DISPATCHED_BY_TAG, DISPATCH_TAG, LLM_CONTEXT_TAG, PARENT_ISSUE_TAG, TOOK_TAG } from "../github/tags.ts";
import { turnCommentBody } from "../github/turn-comment.ts";

/**
 * `refuseWhileChildrenWork`: nothing but a person (or the run on its own node) wakes an
 * issue whose sub-issues are still working. Run through a subprocess, like `dispatch.test.ts`.
 */

const LIB_DIR = import.meta.dir;

/** The link query of issue `number`: its sub-issues, and the pull requests that deliver it. */
function links(number: number, children: number[], pullRequests: { number: number; state: "OPEN" | "MERGED" }[] = []): FakeGhRule {
  return {
    match: ["graphql", `number=${number}`],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: children.map((n) => ({ number: n })) },
            closedByPullRequestsReferences: {
              nodes: pullRequests.map((pr) => ({ ...pr, merged: pr.state === "MERGED", title: "t", body: "" })),
            },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  };
}

const LAUNCHED = {
  id: 700,
  user: { type: "Bot" },
  body: `${DISPATCH_TAG.write("engineer")}\n${DISPATCHED_BY_TAG.write("atomaton")}`,
};

interface Opts {
  type?: "issue" | "pr";
  number?: number;
  markerCommentId?: number;
  ask?: number;
  resumedByPerson?: boolean;
  env?: Record<string, string>;
  childState?: "OPEN" | "CLOSED";
  /** Extra comments on #300, ahead of the dispatch's own marker. */
  thread?: unknown[];
  childThread?: unknown[];
  childrenUnreadable?: boolean;
  /** Rules ahead of the defaults, for a deeper or differently linked tree. */
  extra?: FakeGhRule[];
}

function dispatch(opts: Opts = {}): { outcome: string; stderr: string; ghCalls: string[][] } {
  const type = opts.type ?? "issue";
  const number = opts.number ?? 300;
  const dir = mkdtempSync(join(tmpdir(), "atomaton-dispatch-children-"));
  const shim = join(dir, "shim.ts");
  writeFileSync(
    shim,
    `import { dispatchRunner } from "${importable(join(LIB_DIR, "dispatch.ts"))}";
console.log(dispatchRunner({
  context: "dispatch-working-children.test.ts",
  agent: "reviewer",
  type: "${type}",
  number: ${number},
  repo: "owner/repo",
  ${opts.markerCommentId === undefined ? "" : `markerCommentId: ${opts.markerCommentId},`}
  ${opts.ask === undefined ? "" : `ask: ${opts.ask},`}
  ${opts.resumedByPerson ? "resumedByPerson: true," : ""}
}));
`,
  );
  const marker = { id: 555, body: DISPATCH_TAG.write("reviewer"), user: { type: "Bot" } };
  const rules: FakeGhRule[] = [
    ...(opts.extra ?? []),
    ...(opts.childrenUnreadable ? [{ match: ["graphql", "number=300"], code: 1, stdout: "boom" }] : [links(300, [301])]),
    linkHistoryRule(301, 300, { state: opts.childState ?? "OPEN" }),
    links(301, []),
    ...parentChain(300),
    // What the running-descendants gate (#2083) reads once this one lets a start through:
    // no live run, and the run that claimed a child's turn has ended.
    { match: ["run", "list"], stdout: "[]" },
    { match: ["api", "actions/runs/2"], stdout: JSON.stringify({ status: "completed", created_at: "2026-01-01T00:00:00Z" }) },
    { match: ["api", `repos/owner/repo/issues/${number}/comments`, "POST"], stdout: "555" },
    // A child's body, which reading its outstanding requests asks for.
    { match: ["api", "repos/owner/repo/issues/301", ".body"], stdout: "" },
    { match: ["api", "repos/owner/repo/issues/302", ".body"], stdout: "" },
    { match: ["api", "repos/owner/repo/issues/301/comments"], stdout: JSON.stringify(opts.childThread ?? [LAUNCHED]) },
    ...(type === "pr"
      ? [
          { match: ["api", `repos/owner/repo/issues/${number}/comments`], stdout: JSON.stringify([marker]) },
          { match: ["api", `repos/owner/repo/issues/${number}`, ".body"], stdout: PARENT_ISSUE_TAG.write(300) },
          { match: ["api", `repos/owner/repo/issues/${number}`], stdout: JSON.stringify({ state: "open", pull_request: { merged_at: null } }) },
        ]
      : []),
    { match: ["api", "repos/owner/repo/issues/300/comments"], stdout: JSON.stringify([...(opts.thread ?? []), marker]) },
    { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "open" }) },
    { match: ["workflow", "run"], stdout: "" },
  ];
  try {
    const r = runWithFakeGh(shim, [], { rules, env: { TYPE: "issue", NUMBER: "999", ...opts.env } });
    return { outcome: r.stdout.trim(), stderr: r.stderr, ghCalls: r.ghCalls };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const started = (calls: string[][]) => calls.some((c) => c[0] === "workflow" && c[1] === "run");
const deleted = (calls: string[][], id: number) =>
  calls.some((c) => c.includes("DELETE") && c.some((a) => a.endsWith(`issues/comments/${id}`)));

function expectDispatched(r: ReturnType<typeof dispatch>): void {
  expect(r.outcome, r.stderr).toBe("dispatched");
  expect(started(r.ghCalls)).toBe(true);
}

describe("dispatchRunner while sub-issues are still working", () => {
  test("a machinery start with its own directive comment is refused and the comment removed", () => {
    const r = dispatch({ markerCommentId: 800 });
    expect(r.outcome, r.stderr).toBe("refused-working-children");
    expect(started(r.ghCalls)).toBe(false);
    expect(deleted(r.ghCalls, 800)).toBe(true);
  });

  test("a machinery start with no directive comment is refused with nothing posted", () => {
    const r = dispatch();
    expect(r.outcome, r.stderr).toBe("refused-working-children");
    expect(started(r.ghCalls)).toBe(false);
    expect(r.ghCalls.some((c) => c.includes("POST") || c.includes("DELETE"))).toBe(false);
  });

  test("a child that is closed holds nothing", () => {
    expectDispatched(dispatch({ childState: "CLOSED" }));
  });

  test("a child that reported its completion holds nothing", () => {
    const report = { id: 710, user: { type: "Bot" }, body: `${LLM_CONTEXT_TAG.write("include")}\n<details><summary>Report</summary>\n\n**Sub-issue #301** done.` };
    expectDispatched(dispatch({ thread: [report] }));
  });

  test("a person's command runs", () => {
    const command = { id: 600, body: "/reviewer", user: { type: "User" }, created_at: "2026-12-18T10:00:00Z" };
    expectDispatched(dispatch({ ask: 600, thread: [command] }));
  });

  test("a resume a person asked for runs", () => {
    expectDispatched(dispatch({ resumedByPerson: true }));
  });

  test("the run on the issue itself is not refused", () => {
    expectDispatched(dispatch({ env: { TYPE: "issue", NUMBER: "300" } }));
  });

  test("a pull request delivering an issue with a working child is refused", () => {
    const r = dispatch({ type: "pr", number: 400 });
    expect(r.outcome, r.stderr).toBe("refused-working-children");
    expect(started(r.ghCalls)).toBe(false);
  });

  const note = (id: number, body: string) => ({ id, user: { type: "Bot" }, body });
  /** What `base-sync-gate` leaves on a held child: the record, and a `waiting` ending that answers its ask. */
  const held = note(
    720,
    `${writeBaseSyncHold({ on: 300, agent: "engineer", by: "atomaton" })}\n` +
      turnCommentBody({ ended: "waiting", audience: "person", agent: "engineer", answers: 700, run: 1, body: "on hold" }),
  );
  const claim = (id: number) => note(id, TOOK_TAG.write({ ask: 700, run: 2 }));

  const parked = note(750, turnCommentBody({ ended: "waiting", audience: "person", agent: "engineer", answers: 700, run: 1, body: "pr" }));

  test("a child held because this issue's branch would not take the base holds nothing", () => {
    expectDispatched(dispatch({ childThread: [LAUNCHED, held] }));
  });

  test("a child that claimed a run after its hold is working", () => {
    const r = dispatch({ childThread: [LAUNCHED, held, claim(740)] });
    expect(r.outcome, r.stderr).toBe("refused-working-children");
  });

  /** #300 -> #301 -> #302, with #302 held on #300's branch. */
  const grandchild = (middle: unknown[], leaf: unknown[]): Opts => ({
    childThread: middle,
    extra: [
      links(301, [302]),
      links(302, []),
      linkHistoryRule(302, 301),
      { match: ["api", "repos/owner/repo/issues/302/comments"], stdout: JSON.stringify(leaf) },
    ],
  });

  test("a child whose own sub-issues all wait for this branch holds nothing", () => {
    // The middle child is parked on the one below it, as `launch_sub_agent` leaves it.
    expectDispatched(dispatch(grandchild([LAUNCHED, claim(740), parked], [LAUNCHED, held])));
  });

  test("a grandchild that is working keeps its parent counted", () => {
    const r = dispatch(grandchild([LAUNCHED], [LAUNCHED]));
    expect(r.outcome, r.stderr).toBe("refused-working-children");
  });

  test("a child with its own run is working, whatever waits under it", () => {
    const r = dispatch(grandchild([LAUNCHED, claim(740), parked, claim(770)], [LAUNCHED, held]));
    expect(r.outcome, r.stderr).toBe("refused-working-children");
  });

  const merged = links(301, [], [{ number: 400, state: "MERGED" }]);

  // The count the aggregation gate wakes on calls this child finished, so this must too.
  test("a merged child with nothing left running holds nothing", () => {
    expectDispatched(dispatch({ childThread: [LAUNCHED, claim(740), parked], extra: [merged] }));
  });

  test.each([
    ["a run judging the merge", [merged], [LAUNCHED, parked, { ...LAUNCHED, id: 760 }]],
    ["a second pull request open", [links(301, [], [{ number: 400, state: "MERGED" }, { number: 401, state: "OPEN" }])], [LAUNCHED, parked]],
  ])("a merged child with %s is working", (_, extra, childThread) => {
    const r = dispatch({ childThread, extra });
    expect(r.outcome, r.stderr).toBe("refused-working-children");
  });

  test("children that could not be read are not taken for none", () => {
    const r = dispatch({ childrenUnreadable: true });
    expect(r.outcome, r.stderr).not.toBe("dispatched");
    expect(started(r.ghCalls)).toBe(false);
  });
});
