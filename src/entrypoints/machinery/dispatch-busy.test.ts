import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { subIssueReportBody } from "../../adapters/github/sub-issue-report.ts";
import { DISPATCH_TAG, DISPATCHES_TAG, ENDED_TAG, STOP_TAG, TOOK_TAG } from "../../adapters/github/tags.ts";
import { commentWrites, linkHistoryRule, makeConfigDir, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

/**
 * #2083: a parent's agent is not started while anything under it is running or asked for.
 * #12 is the parent, #13 its child and #14 the child's child.
 */

const at = "2026-01-01T00:00:00Z";
const bot = (id: number, body: string) => ({ id, body, user: { type: "Bot" }, created_at: at });
const person = (id: number, body: string) => ({ id, body, user: { type: "User", login: "octocat" }, created_at: at });

const asked = bot(100, DISPATCH_TAG.write("engineer"));
const claimed = bot(101, TOOK_TAG.write({ ask: 100, run: 77 }));
const stopped = bot(102, STOP_TAG.write("requested"));
const ended = bot(103, ENDED_TAG.write({ verb: "stopped", answers: 100, run: 77 }));

const links = (number: number, children: number[]): FakeGhRule => ({
  match: ["graphql", "subIssues", `number=${number}`],
  stdout: JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: {
          __typename: "Issue",
          subIssues: { nodes: children.map((child) => ({ number: child })) },
          closedByPullRequestsReferences: { nodes: [] },
          timelineItems: { nodes: [] },
        },
      },
    },
  }),
});

const thread = (number: number, comments: unknown[]): FakeGhRule => ({
  match: ["api", `issues/${number}/comments`, "--paginate"],
  stdout: JSON.stringify(comments),
});

const runStatus = (status: string): FakeGhRule => ({
  match: ["api", "actions/runs/77"],
  stdout: JSON.stringify({ status, created_at: at }),
});

/** #12 with a person's `/atomaton`, already served by the marker 555. */
const parentThread = (...extra: unknown[]) =>
  thread(12, [
    person(900, "/atomaton"),
    bot(555, `${DISPATCH_TAG.write("atomaton")}\n${DISPATCHES_TAG.write({ kind: "comment", id: 900 })}`),
    ...extra,
  ]);

const family = (child: unknown[], grandchild?: unknown[]): FakeGhRule[] => [
  links(12, [13]),
  links(13, grandchild === undefined ? [] : [14]),
  links(14, []),
  linkHistoryRule(12, null),
  linkHistoryRule(13, 12),
  linkHistoryRule(14, 13),
  thread(13, child),
  thread(14, grandchild ?? []),
];

const rest: FakeGhRule[] = [
  { match: ["run", "list"], stdout: "[]" },
  { match: ["api", "issues/12/comments", "POST"], stdout: "555" },
  { match: ["api", "issues/comments/900"], stdout: JSON.stringify({ body: "/atomaton", login: "octocat", type: "User" }) },
  { match: ["issue", "comment"] },
  { match: ["workflow", "run"] },
  { match: ["api", "repos/o/r/issues/"], stdout: JSON.stringify({ state: "open", labels: [] }) },
];

function dispatch(rules: FakeGhRule[]) {
  const cwd = makeConfigDir({});
  try {
    const r = runWithFakeGh(
      scriptPath("dispatch-agent.ts"),
      ["--agent", "atomaton", "--number", "12", "--type", "issue", "--fulfils", "900", "--context", "a person asked"],
      { cwd, rules: [...rules, ...rest], env: { GITHUB_REPOSITORY: "o/r" } },
    );
    return {
      ...r,
      started: r.ghCalls.some((call) => call[0] === "workflow"),
      said: commentWrites(r.ghCalls).map((write) => write.body).join("\n"),
    };
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

describe("a person's command on a node with work under it", () => {
  for (const [name, child] of [
    ["running", [asked, claimed]],
    ["stopped but still finishing its step", [asked, claimed, stopped]],
    ["asked for and not yet claimed", [bot(100, DISPATCH_TAG.write("engineer"))]],
  ] as const) {
    test(`is refused while the child is ${name}, and says which and how to stop it`, () => {
      const asking = name === "asked for and not yet claimed" ? [{ ...child[0]!, created_at: new Date().toISOString() }] : [...child];
      const r = dispatch([parentThread(), ...family(asking), runStatus("in_progress")]);
      expect(r.status).toBe(0);
      expect(r.started).toBe(false);
      expect(r.said).toContain("#13");
      expect(r.said).toContain("!stop");
    });
  }

  test("is refused while only a grandchild is running", () => {
    const r = dispatch([parentThread(), ...family([], [asked, claimed]), runStatus("in_progress")]);
    expect(r.started).toBe(false);
    expect(r.said).toContain("still running: #14");
  });

  test("starts once the child has stopped and finished", () => {
    const r = dispatch([parentThread(), ...family([asked, claimed, stopped, ended]), runStatus("in_progress")]);
    expect(r.started).toBe(true);
  });

  test("starts over a claim whose run is over", () => {
    const r = dispatch([parentThread(), ...family([asked, claimed]), runStatus("completed")]);
    expect(r.started).toBe(true);
  });

  test("starts when the child reported, though its run is still finishing", () => {
    const report = bot(600, subIssueReportBody({ child: 13, report: "done" }));
    const r = dispatch([parentThread(report), ...family([asked, claimed]), runStatus("in_progress")]);
    expect(r.started).toBe(true);
  });

  test("is refused when the child's thread cannot be read", () => {
    const unreadable: FakeGhRule = { match: ["api", "issues/13/comments"], code: 1, stdout: "" };
    const r = dispatch([parentThread(), unreadable, ...family([])]);
    expect(r.started).toBe(false);
    expect(r.said).toContain("could not tell");
  });
});

test("claim-turn gives the claim back when a child was asked for after the dispatch", () => {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-busy-"));
  const output = join(dir, "out");
  const marker = bot(555, DISPATCH_TAG.write("atomaton"));
  const taken = bot(555, `${DISPATCH_TAG.write("atomaton")}\n${TOOK_TAG.write({ ask: 555, run: 7 })}`);
  try {
    const r = runWithFakeGh(
      scriptPath("claim-turn.ts"),
      ["--number", "12", "--ask", "555", "--run-id", "7", "--agent", "atomaton", "--type", "issue"],
      {
        rules: [
          { match: ["api", "issues/12/comments", "--paginate"], attempt: 1, stdout: JSON.stringify([marker]) },
          thread(12, [taken]),
          { match: ["api", "issues/comments/555", "--method", "PATCH"] },
          { match: ["api", "issues/comments/555"], stdout: JSON.stringify({ body: taken.body, type: "Bot" }) },
          ...family([asked, claimed]),
          runStatus("in_progress"),
          ...rest,
        ],
        env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output },
      },
    );
    expect(r.status).toBe(0);
    expect(readFileSync(output, "utf8")).toContain("claimed=false");
    expect(commentWrites(r.ghCalls).map((write) => write.body).join("\n")).toContain("#13");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
