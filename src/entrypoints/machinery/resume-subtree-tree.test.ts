/**
 * resume-subtree-tree.test.ts — `!resume` wakes only the node it was typed on (#2084). A node
 * with unfinished work under it waits again; a node with nothing under it goes to ordinary
 * dispatch; no descendant is commented on or dispatched.
 */
import { PERSON_ASKED_TAG } from "../../adapters/github/tags.ts";
import { describe, expect, test } from "bun:test";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commentWrites, linkHistoryRule, makeConfigDir, parseGithubOutput, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
import { addedLabels } from "./testing/label-writes.ts";
import { strandedAskNotice } from "./request-stop.ts";

const bot = (id: number, body: string, createdAt = "2026-01-01T00:00:00Z") => ({ id, body, created_at: createdAt, user: { type: "Bot" } });

/** A node an agent started and a stop ended. */
const stoppedThread = [
  bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"),
  bot(556, "<!-- atomaton:took=555 run=1 -->"),
  bot(557, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=stopped answers=555 run=1 -->"),
];

/** A node an agent launched, where the stop arrived before the run did: what `!stop` leaves. */
const stoppedBeforeStart = [
  bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"),
  bot(558, "<!-- atomaton:stop=requested -->"),
  bot(559, strandedAskNotice({ state: "wrapped-up", ask: 555, run: 0 })),
];

/** A stop on a node with no run, standing until `!resume` lifts it. */
const standingStopThread = [bot(10, "<!-- atomaton:stop=requested -->", "2026-01-02T00:00:00Z")];

interface Tree {
  readonly threads: Record<number, unknown[]>;
  readonly children: Record<number, number[]>;
}

function rules({ threads, children }: Tree): FakeGhRule[] {
  const numbers = Object.keys(threads).map(Number);
  const parentOf = (n: number) => numbers.find((p) => children[p]?.includes(n)) ?? null;
  const history = numbers.map((n) => linkHistoryRule(n, parentOf(n)));
  // The reader batches issues into one query, answered whole by the first rule naming them.
  const together = numbers.flatMap((a) =>
    numbers.filter((b) => b !== a).map((b) => ({
      match: ["graphql", `n${a}: issueOrPullRequest`, `n${b}: issueOrPullRequest`],
      stdout: JSON.stringify({
        data: {
          repository: Object.assign(
            {},
            ...history.map((rule) => (JSON.parse(rule.stdout ?? "{}") as { data: { repository: object } }).data.repository),
          ),
        },
      }),
    })),
  );
  return [
    ...together,
    ...history,
    ...numbers.map((n) => ({
      match: ["graphql", `number=${n}`],
      stdout: JSON.stringify({
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "Issue",
              parent: parentOf(n) === null ? null : { number: parentOf(n) },
              subIssues: { nodes: (children[n] ?? []).map((number) => ({ number, title: `#${number}`, state: "OPEN", labels: { nodes: [] } })) },
              closedByPullRequestsReferences: { nodes: [] },
              timelineItems: { nodes: [] },
            },
          },
        },
      }),
    })),
    ...numbers.flatMap((n) => [
      { match: ["api", `issues/${n}/comments`, "POST"], stdout: "555" },
      { match: ["api", `issues/${n}/comments`], stdout: JSON.stringify(threads[n]) },
      { match: ["api", `repos/o/r/issues/${n}`], stdout: '{"state":"open","body":"","labels":[]}' },
    ]),
    { match: ["pr", "list"], stdout: "[]" },
    { match: ["issue", "comment"], stdout: "" },
    { match: ["workflow", "run"], stdout: "" },
  ];
}

function resume(tree: Tree) {
  const dir = makeConfigDir({});
  const output = join(dir, "out");
  writeFileSync(output, "");
  try {
    const r = runWithFakeGh(
      scriptPath("resume-subtree.ts"),
      ["--number", "900", "--ask", "7000", "--asked-at", "2026-01-03T00:00:00Z"],
      { cwd: dir, env: { GITHUB_REPOSITORY: "o/r", GITHUB_OUTPUT: output, GITHUB_RUN_ID: "42" }, rules: rules(tree) },
    );
    const parked = commentWrites(r.ghCalls).filter((write) => write.body.includes("ended=launched"));
    const dispatched = r.ghCalls.filter((call) => call[0] === "workflow" && call[1] === "run");
    const written = commentWrites(r.ghCalls);
    return { ...r, written, parked, dispatched, hold: parseGithubOutput(readFileSync(output, "utf8")).hold };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("resume-subtree.ts over a stopped tree", () => {
  test("a root with no run waits again for its child, and the child is not woken", () => {
    const r = resume({ threads: { 900: stoppedThread, 901: stoppedBeforeStart }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([]);
    expect(r.hold).toBe("true");
    expect(r.parked.map((write) => Number(write.number))).toEqual([900]);
    // A `launched` ending, naming who the aggregation re-invokes.
    expect(r.parked[0]?.body).toContain("atomaton:ended=launched answers=7000 run=42");
    expect(r.parked[0]?.body).toContain("atomaton:agent=engineer");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/in-progress");
  });

  test("the stop is lifted on the typed node, recorded with the person's time", () => {
    const r = resume({ threads: { 900: standingStopThread }, children: {} });

    const lift = r.written.find((write) => Number(write.number) === 900);
    expect(PERSON_ASKED_TAG.readProse(lift?.body ?? "")).toBe(Date.parse("2026-01-03T00:00:00Z"));
  });

  test("a node with nothing under it is left to the ordinary dispatch", () => {
    const r = resume({ threads: { 900: stoppedThread }, children: {} });

    expect(r.hold).toBeUndefined();
    expect(r.parked).toEqual([]);
    expect(r.dispatched).toEqual([]);
  });

  test("nothing is written on a descendant, and none is dispatched", () => {
    const r = resume({
      threads: { 900: stoppedThread, 901: stoppedBeforeStart, 902: stoppedBeforeStart },
      children: { 900: [901], 901: [902] },
    });

    expect(r.written.filter((write) => Number(write.number) !== 900)).toEqual([]);
    expect(r.dispatched).toEqual([]);
  });
});
