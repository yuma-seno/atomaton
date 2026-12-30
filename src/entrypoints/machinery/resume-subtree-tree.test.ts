/**
 * resume-subtree-tree.test.ts — `!resume` keeps the shape of the tree (#2084): only a node
 * with nothing unfinished under it gets an agent, and the others go back to waiting.
 */
import { PERSON_ASKED_TAG } from "../../adapters/github/tags.ts";
import { describe, expect, test } from "bun:test";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commentWrites, linkHistoryRule, makeConfigDir, parseGithubOutput, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";
import { addedLabels } from "./testing/label-writes.ts";
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import { holdReads } from "../../adapters/github/hold-reads.ts";
import { strandedAskNotice } from "./request-stop.ts";
import { readers } from "../../adapters/github/thread.ts";

const bot = (id: number, body: string, createdAt = "2026-01-01T00:00:00Z") => ({ id, body, created_at: createdAt, user: { type: "Bot" } });

/**
 * A node an agent started and a stop ended. The dispatch marker's id is the one the fake
 * answers a new marker with, so the dispatch's own read-back finds it.
 */
const stoppedThread = [
  bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"),
  bot(556, "<!-- atomaton:took=555 run=1 -->"),
  bot(557, "<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=stopped answers=555 run=1 -->"),
];

/** A stop on a node with no run: the request stands, and nothing has taken the turn since. */
const standingStopThread = [bot(10, "<!-- atomaton:stop=requested -->", "2026-01-02T00:00:00Z")];

/** A node an agent launched, where the stop arrived before the run did: what `!stop` leaves. */
const stoppedBeforeStart = [
  bot(555, "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->"),
  bot(558, "<!-- atomaton:stop=requested -->"),
  bot(559, strandedAskNotice({ state: "wrapped-up", ask: 555, run: 0 })),
];

/** The question a start asks of an ancestor's thread. */
function standsStopped(thread: ReturnType<typeof bot>[]): boolean {
  const standing = readThreadStanding({
    readers,
    thread: () => thread.map((c) => ({ id: c.id, body: c.body, createdAt: c.created_at, authorType: c.user.type, author: "", isHuman: false })),
    hold: { reads: holdReads, number: 1, above: () => [] },
  });
  if (!standing.readable) throw new Error("unreadable thread");
  return standing.standingStop !== undefined;
}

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
    const parked = commentWrites(r.ghCalls).filter((write) => write.body.includes("ended=waiting"));
    const dispatched = r.ghCalls
      .filter((call) => call[0] === "workflow" && call[1] === "run")
      .map((call) => Number(call.find((arg) => arg.startsWith("number="))?.slice("number=".length)));
    const written = commentWrites(r.ghCalls);
    return { ...r, written, parked, dispatched, hold: parseGithubOutput(readFileSync(output, "utf8")).hold };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("resume-subtree.ts over a stopped tree", () => {
  test("three levels: only the grandchild gets an agent, and the two above wait again", () => {
    const r = resume({
      threads: { 900: stoppedThread, 901: stoppedThread, 902: stoppedThread },
      children: { 900: [901], 901: [902] },
    });

    expect(r.dispatched).toEqual([902]);
    expect(r.hold).toBe("true");
    expect(r.parked.map((write) => Number(write.number))).toEqual([900, 901]);
    // A waiting ending, naming who the aggregation re-invokes.
    for (const { body } of r.parked) {
      expect(body).toContain("atomaton:ended=waiting answers=7000 run=42");
      expect(body).toContain("atomaton:agent=engineer");
    }
    expect(addedLabels(r.ghCalls)).toContain("atomaton/in-progress");
  });

  test("a stop left standing on a root that had no run does not refuse the descendants", () => {
    // The child was started by a person, so the root does not wait for it.
    const byPerson = [bot(555, "<!-- atomaton:dispatch=engineer -->"), ...stoppedThread.slice(1)];
    const r = resume({ threads: { 900: standingStopThread, 901: byPerson }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([901]);
    expect(r.hold).toBe("false");
    expect(r.parked).toEqual([]);
    // A later start (a reviewer on the child's pull request) has no `!resume` time, so
    // the stop must no longer stand on the root.
    const onRoot = r.written.filter((write) => Number(write.number) === 900);
    expect(standsStopped(standingStopThread)).toBe(true);
    expect(standsStopped([...standingStopThread, ...onRoot.map((write, i) => bot(600 + i, write.body, "2026-01-03T00:00:01Z"))])).toBe(false);
  });

  test("a root that had no run waits again for the child it launched, which is resumed", () => {
    const r = resume({ threads: { 900: standingStopThread, 901: stoppedThread }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([901]);
    expect(r.hold).toBe("true");
    expect(r.parked.map((write) => Number(write.number))).toEqual([900]);
  });

  test("a node with nothing under it is left to the ordinary dispatch", () => {
    const r = resume({ threads: { 900: stoppedThread }, children: {} });

    expect(r.hold).toBe("false");
    expect(r.parked).toEqual([]);
    expect(r.dispatched).toEqual([]);
  });

  test("a child stopped before its run began is started", () => {
    const r = resume({ threads: { 900: stoppedThread, 901: stoppedBeforeStart }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([901]);
    expect(r.hold).toBe("true");
    // The run claims this marker, which the machinery wrote: without the person's time on
    // it, the stop would release the claim.
    const marker = r.written.find((write) => Number(write.number) === 901);
    expect(PERSON_ASKED_TAG.readProse(marker?.body ?? "")).toBe(Date.parse("2026-01-03T00:00:00Z"));
  });

  test("a child stopped before its run began is started even after an earlier run finished there", () => {
    const earlier = [bot(100, "<!-- atomaton:ended=done answers=0 run=1 -->"), ...stoppedBeforeStart];
    const r = resume({ threads: { 900: stoppedThread, 901: earlier }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([901]);
  });

  test("a child that was never dispatched is not started", () => {
    const r = resume({ threads: { 900: stoppedThread, 901: [] }, children: { 900: [901] } });

    expect(r.dispatched).toEqual([]);
  });

  test("a node stopped before its run began, with unfinished work under it, waits instead", () => {
    const r = resume({ threads: { 900: stoppedThread, 901: stoppedBeforeStart, 902: stoppedBeforeStart }, children: { 900: [901], 901: [902] } });

    expect(r.dispatched).toEqual([902]);
    expect(r.parked.map((write) => Number(write.number))).toEqual([900, 901]);
  });
});
