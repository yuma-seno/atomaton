import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../../entrypoints/machinery/testing/fake-gh-env.ts";
import { importable, runWithFakeGh } from "../../entrypoints/machinery/testing/harness.ts";
import type { RunHolding } from "../../domain/work/work-tree.ts";
import { STOP_TAG } from "./tags.ts";

/**
 * `lastEnding`, as the subtree resume asks it of the real adapter with a fake `gh`
 * answering. The fold over the tag is one line; what this pins is the READ: the
 * comments arrive as whole objects from the shared `listComments` (so a body's end is
 * known), the walk is newest first, the guard's notice quoting a removed comment is
 * stepped over -- the removed text is verbatim, so an `atomaton:ended` tag inside it is
 * the DELETED author's words -- and a read that failed is not a thread that said nothing.
 */
const SRC = join(import.meta.dir, "work-tree.ts");

/** A page of comments in the shape the API returns: whole objects, bodies inside. */
function asComments(bodies: string[]): { id: number; body: string }[] {
  return bodies.map((body, i) => ({ id: i + 1, body }));
}

/**
 * What the read answered, as JSON carries it: `{readable: true, ending?}` or
 * `{readable: false, problem}`. `ending` is absent past JSON rather than `undefined`,
 * which is why these assertions say `{readable: true}` and not `ending: undefined`.
 */
interface ReadAnswer {
  readable: boolean;
  ending?: string;
  problem?: string;
}

/** How the last run on #9 ended, through the real adapter with the fake `gh` answering. */
function lastEnding(bodies: string[]): ReadAnswer {
  return lastEndingStdout(JSON.stringify(asComments(bodies)));
}

/** The same, from raw stdout and an exit code -- the shapes `gh` itself writes. */
function lastEndingStdout(stdout: string, code = 0): ReadAnswer {
  const script = `
    const { lastEnding } = await import(${JSON.stringify(SRC)});
    process.stdout.write(JSON.stringify(lastEnding("o/r", 9)));
  `;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify([
        { match: ["repos/o/r/issues/9/comments"], stdout, code },
      ]),
      // Nothing here may reach the real CLI; see `fake-gh-env.ts`.
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
    },
  });
  const out = proc.stdout.toString();
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || out}`);
  return JSON.parse(out) as ReadAnswer;
}

describe("lastEnding", () => {
  test("returns the most recent ending", () => {
    expect(
      lastEnding(["<!-- atomaton:ended=stopped answers=0 run=0 -->", "<!-- atomaton:ended=waiting answers=0 run=0 -->"]),
    ).toEqual({ readable: true, ending: "waiting" });
  });

  test("finds nothing when no comment ends a run", () => {
    expect(lastEnding([])).toEqual({ readable: true });
    expect(lastEnding(["just a remark"])).toEqual({ readable: true });
  });

  // The two answers that used to be one `undefined` (#1047). A read that failed used to
  // be "nothing interrupted here", so a node a stop held was left stopped with the log
  // saying nothing held it. The caller now warns; this is where the distinction exists.
  test("a thread that could not be read is not a thread with no ending", () => {
    const answer = lastEndingStdout('{"message":"Not Found"}', 1);
    expect(answer.readable).toBe(false);
    expect(answer.problem).toContain("could not read the thread on #9");
  });

  // A person quoting the ending format in a fenced sample is writing ABOUT endings,
  // not ending anything (#304) -- the same fence rule the quotation skip applies to
  // the guard's notice, and the reason the walk reads prose.
  test("an ending quoted in a fenced sample is not the node's ending", () => {
    const quoted = [
      "Someone documenting the endings:",
      "```html",
      "<!-- atomaton:ended=waiting answers=0 run=0 -->",
      "```",
    ].join("\n");
    expect(lastEnding([quoted])).toEqual({ readable: true });
    expect(lastEnding([quoted, "<!-- atomaton:ended=stopped answers=0 run=0 -->"])).toEqual({
      readable: true,
      ending: "stopped",
    });
  });

  // The notice's own line says the comment it replaced will not be acted on; the
  // quoted text inside it must not act either. The walk steps over the notice and
  // finds the ending underneath.
  test("the notice quoting a removed comment is not the node's ending", () => {
    const notice = [
      "<!-- atomaton:llm-context=exclude -->",
      "<!-- atomaton:quotes=5 -->",
      "@octocat Your comment was removed because the ball is with an agent on this issue/PR.",
      "<details><summary>Your comment, as you wrote it</summary>",
      "",
      "```",
      "<!-- atomaton:ended=waiting answers=0 run=0 -->",
      "```",
      "",
      "</details>",
    ].join("\n");
    expect(lastEnding(["<!-- atomaton:ended=stopped answers=0 run=0 -->", notice])).toEqual({
      readable: true,
      ending: "stopped",
    });
  });

  // With `--paginate`, `gh` writes one response body per page back to back: past one
  // page the stdout is TWO arrays, not one document, and a whole-output `JSON.parse`
  // throws. A read that parsed it as one document returned `undefined` for a thread
  // past 100 comments -- which `/resume` reads as "nothing was interrupted here",
  // silently skipping a stopped node. `listComments` splits the pages, so the answer
  // survives the boundary; this is the only test whose fake emits it.
  test("a thread past one page still names its ending", () => {
    const firstPage = JSON.stringify(asComments(["just a remark", "<!-- atomaton:ended=stopped answers=0 run=0 -->"]));
    const secondPage = JSON.stringify(asComments(["<!-- atomaton:ended=waiting answers=0 run=0 -->"]));
    expect(lastEndingStdout(firstPage + secondPage)).toEqual({ readable: true, ending: "waiting" });
  });

  test("a response with no JSON in it is a thread with no comments", () => {
    // Exit 0 with something that is not JSON: `listComments` finds no page in it and
    // answers "no comments", so this function was handed an empty thread and has nothing
    // to say. That fold is the READER's -- the reader cannot tell an empty listing from
    // one it could not parse -- and it is the one place this distinction does not reach.
    // A read that FAILS is the case above.
    expect(lastEndingStdout("not json at all")).toEqual({ readable: true });
  });
});

/**
 * The receipt gate, through the real adapter: who a subtree-wide stop posts its prose
 * to, and the three-state answer its caller reads.
 *
 * The sentinel receipt is a word no other line would produce, so "the prose was posted"
 * and "the tags went out instead" are one assertion each rather than a search for a
 * sentence that might have been reworded.
 */
describe("requestStopAcross", () => {
  const RECEIPT = "RECEIPT-PROSE";
  const TAGS = join(import.meta.dir, "tags.ts");

  /** A thread whose newest word is a request for an agent: a run is in flight. */
  const RUNNING = JSON.stringify([{ id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]);
  /** Nothing asked for: no run is in flight. */
  const IDLE = "[]";

  /** A node whose requester resolves to `login` — the same chain a run's report uses. */
  const node = (login: string) => JSON.stringify({ state: "open", body: `<!-- atomaton:notify=${login} -->` });

  /** The sub-issues GitHub's own links report under #9. */
  const subIssues = (...numbers: number[]) => ({
    match: ["api", "graphql"],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            parent: null,
            subIssues: {
              nodes: numbers.map((number) => ({
                number,
                title: `#${number}`,
                state: "OPEN",
                labels: { nodes: [] },
              })),
            },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  });
  const NO_PRS = { match: ["pr", "list", "parent-issue="], stdout: "[]" };
  const POST = { match: ["issue", "comment"] };

  interface StopRun {
    result: { stopped: number[]; suppressed: number[]; root: string; problems: string[] };
    posts: string[];
  }

  /** `requestStopAcross("o/r", 9, ...)`, in a child process with the fake `gh` answering. */
  function stop(actor: string, rules: { match: string[]; stdout?: string; code?: number }[], holding: RunHolding = "run"): StopRun {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stoptree-"));
    try {
      const script = join(dir, "call.ts");
      writeFileSync(
        script,
        `const { requestStopAcross } = await import(${JSON.stringify(importable(SRC))});
const result = requestStopAcross("o/r", 9, {
  receipt: () => ${JSON.stringify(RECEIPT)},
  actor: ${JSON.stringify(actor)},
  runHoldingRoot: () => ${JSON.stringify(holding)},
});
process.stdout.write(JSON.stringify(result));
`,
      );
      const r = runWithFakeGh(script, [], { env: { GITHUB_REPOSITORY: "o/r" }, rules: [...rules, POST] });
      if (r.status !== 0) throw new Error(`the adapter failed: ${r.stderr || r.stdout}`);
      return {
        result: JSON.parse(r.stdout) as StopRun["result"],
        posts: r.ghCalls
          .filter((call) => call[0] === "issue" && call[1] === "comment")
          .map((call) => call[call.indexOf("--body") + 1] ?? ""),
      };
    } finally {
      rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
    }
  }

  test("the person who acted is sent the tag, not a receipt the run will repeat", () => {
    const { result, posts } = stop("octocat", [
      { match: ["api", "issues/9/comments"], stdout: RUNNING },
      { match: ["api", "issues/9"], stdout: node("octocat") },
      NO_PRS,
      subIssues(),
    ]);
    // The state the caller's fatal check reads: not a failure, and not a receipt either.
    expect(result.root).toBe("suppressed");
    expect(result.suppressed).toEqual([9]);
    expect(result.stopped).toEqual([9]);
    // One comment, and it is the channel: the tag the running job polls for.
    expect(posts).toHaveLength(1);
    expect(posts[0]).toContain(STOP_TAG.write("requested"));
    expect(posts[0]).not.toContain(RECEIPT);
    expect(posts[0]).not.toContain("Atomaton:");
  });

  test("anybody else is told, exactly as before", () => {
    const { result, posts } = stop("hubot", [
      { match: ["api", "issues/9/comments"], stdout: RUNNING },
      { match: ["api", "issues/9"], stdout: node("octocat") },
      NO_PRS,
      subIssues(),
    ]);
    expect(result.root).toBe("posted");
    expect(result.suppressed).toEqual([]);
    expect(posts).toEqual([RECEIPT]);
  });

  // The issue's premise is "the run's report says it again". With nothing running there
  // is no such report, and the receipt is the only word the requester gets.
  test("with nothing running, the receipt is kept even for the person who acted", () => {
    const { result, posts } = stop(
      "octocat",
      [
        { match: ["api", "issues/9/comments"], stdout: IDLE },
        { match: ["api", "issues/9"], stdout: node("octocat") },
        NO_PRS,
        subIssues(),
      ],
      "idle",
    );
    expect(result.root).toBe("posted");
    expect(result.suppressed).toEqual([]);
    expect(posts).toEqual([RECEIPT]);
  });

  /**
   * The root is idle and two of its descendants run: one for the person who acted, one
   * for somebody else. The root's receipt would only repeat what the first descendant's
   * report will say, and with no run holding the root there is no tag for a tags-only
   * comment to carry (#1051) — so nothing is posted there at all; each descendant is
   * decided by its own requester.
   */
  test("a subtree is decided per node, by that node's own requester", () => {
    const { result, posts } = stop(
      "octocat",
      [
        { match: ["api", "issues/9/comments"], stdout: IDLE },
        { match: ["api", "issues/9"], stdout: node("octocat") },
        { match: ["api", "issues/10/comments"], stdout: RUNNING },
        { match: ["api", "issues/10"], stdout: node("octocat") },
        { match: ["api", "issues/11/comments"], stdout: RUNNING },
        { match: ["api", "issues/11"], stdout: node("hubot") },
        NO_PRS,
        subIssues(10, 11),
      ],
      "idle",
    );
    expect(result.root).toBe("suppressed");
    expect(result.suppressed).toEqual([9, 10]);
    expect(result.stopped).toEqual([10, 11]);
    expect(posts).toHaveLength(2);
    expect(posts[0]).toContain(STOP_TAG.write("requested"));
    expect(posts[0]).not.toContain("reached this work");
    // Somebody else asked for #11 and did not act: the notice is what tells them why a
    // stop arrived on an issue nobody typed on.
    expect(posts[1]).toContain("reached this work");
  });

  /**
   * What the receipt is allowed to say, from the two things only the post can know
   * (#1051): the read taken at the moment of the write, and what the walk did.
   *
   * The sentinel receipt is the JSON of its own facts, so this is the adapter's answer
   * and not a sentence that happened to be worded one way.
   */
  test("the receipt is built from the read at the write and the walk's own results", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stoptree-"));
    try {
      const script = join(dir, "call.ts");
      writeFileSync(
        script,
        `const { requestStopAcross } = await import(${JSON.stringify(importable(SRC))});
const result = requestStopAcross("o/r", 9, {
  receipt: (facts) => JSON.stringify(facts),
  actor: "hubot",
  runHoldingRoot: () => "unknown",
});
process.stdout.write(JSON.stringify(result));
`,
      );
      const r = runWithFakeGh(script, [], {
        env: { GITHUB_REPOSITORY: "o/r" },
        rules: [
          { match: ["api", "issues/9/comments"], stdout: IDLE },
          { match: ["api", "issues/9"], stdout: node("octocat") },
          { match: ["api", "issues/10/comments"], stdout: RUNNING },
          { match: ["api", "issues/10"], stdout: node("hubot") },
          NO_PRS,
          subIssues(10),
          POST,
        ],
      });
      expect(r.status).toBe(0);
      const call = r.ghCalls.find((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "9");
      const body = call?.[call.indexOf("--body") + 1] ?? "";
      expect(JSON.parse(body)).toEqual({ holding: "unknown", stopped: [10], closed: [], failed: [] });
    } finally {
      rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
    }
  });

  // #297's shape: a `/stop` that also carried other commands. The deleted comment's text
  // and the list of commands nobody acted on exist only on the receipt, so it is posted
  // however it reads.
  test("a receipt that says something the run will not is never left off", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stoptree-"));
    try {
      const script = join(dir, "call.ts");
      writeFileSync(
        script,
        `const { requestStopAcross } = await import(${JSON.stringify(importable(SRC))});
const result = requestStopAcross("o/r", 9, {
  receipt: () => ${JSON.stringify(RECEIPT)},
  actor: "octocat",
  rootReceiptOnlyRepeats: false,
  runHoldingRoot: () => "run",
});
process.stdout.write(JSON.stringify(result));
`,
      );
      const r = runWithFakeGh(script, [], {
        env: { GITHUB_REPOSITORY: "o/r" },
        rules: [
          { match: ["api", "issues/9/comments"], stdout: RUNNING },
          { match: ["api", "issues/9"], stdout: node("octocat") },
          NO_PRS,
          subIssues(),
          POST,
        ],
      });
      expect(r.status).toBe(0);
      const result = JSON.parse(r.stdout) as StopRun["result"];
      expect(result.root).toBe("posted");
      expect(result.suppressed).toEqual([]);
      expect(r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "comment")).toHaveLength(1);
    } finally {
      rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
    }
  });
});
