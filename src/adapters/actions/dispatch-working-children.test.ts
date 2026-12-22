import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { importable, linkHistoryRule, parentChain, runWithFakeGh, type FakeGhRule } from "../../entrypoints/machinery/testing/harness.ts";
import { writeBaseSyncHold } from "../github/base-sync-hold.ts";
import { DISPATCHED_BY_TAG, DISPATCH_TAG, LLM_CONTEXT_TAG, PARENT_ISSUE_TAG } from "../github/tags.ts";

/**
 * `refuseWhileChildrenWork`: nothing but a person (or the run on its own node) wakes an
 * issue whose sub-issues are still working. Run through a subprocess, like `dispatch.test.ts`.
 */

const LIB_DIR = import.meta.dir;

/** #300 has one open child, #301. */
const links: FakeGhRule = {
  match: ["graphql", "number=300"],
  stdout: JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: {
          __typename: "Issue",
          subIssues: { nodes: [{ number: 301 }] },
          closedByPullRequestsReferences: { nodes: [] },
          timelineItems: { nodes: [] },
        },
      },
    },
  }),
};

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
    ...(opts.childrenUnreadable ? [{ match: ["graphql", "number=300"], code: 1, stdout: "boom" }] : [links]),
    linkHistoryRule(301, 300, { state: opts.childState ?? "OPEN" }),
    { match: ["graphql", "number=301"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: {
      __typename: "Issue", subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: [] }, timelineItems: { nodes: [] },
    } } } }) },
    ...parentChain(300),
    { match: ["api", `repos/owner/repo/issues/${number}/comments`, "POST"], stdout: "555" },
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

  test("a child held because this issue's branch would not take the base holds nothing", () => {
    const hold = { id: 720, user: { type: "Bot" }, body: writeBaseSyncHold({ on: 300, agent: "engineer", by: "atomaton" }) };
    expectDispatched(dispatch({ childThread: [LAUNCHED, hold] }));
  });

  test("children that could not be read are not taken for none", () => {
    const r = dispatch({ childrenUnreadable: true });
    expect(r.outcome, r.stderr).not.toBe("dispatched");
    expect(started(r.ghCalls)).toBe(false);
  });
});
