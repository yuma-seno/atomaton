import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { DISPATCHED_BY_TAG, DISPATCHES_TAG, DISPATCH_TAG, withLLMContext } from "../../adapters/github/tags.ts";
import { claimCommentBody, claimOnMarkerBody, markerBody } from "./claim-turn.ts";

/**
 * What this script HANDS the domain, which is the only half that is this file's.
 *
 * `domain/work/progress.ts` decides the counts and is tested there. What it is given is
 * here: the shaped body (`thread.ts`'s `shapeComment`), so a person's prose is prose. A
 * tag typed into somebody's own comment is not a run's record (#1192), and counted as
 * one it would withhold the next automatic dispatch with a message about a chain that
 * was not happening.
 */
interface ApiComment {
  id: number;
  body: string;
  user: { type: string };
  author_association?: string;
}

/** The script's answer, as it writes it to $GITHUB_OUTPUT, with the fake `gh` answering one thread. */
function run(comments: ApiComment[]): Map<string, string> {
  const configDir = makeConfigDir({});
  const out = join(configDir, "out");
  writeFileSync(out, "");
  try {
    runWithFakeGh(scriptPath("manage-dispatch-loop.ts"), ["--number", "5", "--repo", "o/r"], {
      cwd: configDir,
      env: { GITHUB_OUTPUT: out },
      rules: [{ match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify(comments) }],
    });
    const written = readFileSync(out, "utf8");
    return new Map(
      written
        .split("\n")
        .filter((line) => line.includes("="))
        .map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]),
    );
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

/** A run of `agent` that named `next` as its successor; `changed` is left off unless given. */
function handoff(id: number, next: string, changed?: "yes" | "no", ended = "handoff", agent = "atomaton"): ApiComment {
  const tags = `<!-- atomaton:agent=${agent} -->\n<!-- atomaton:ended=${ended} answers=1 run=${id} -->\n<!-- atomaton:next=${next} -->`;
  const body = `${tags}\n${changed ? `<!-- atomaton:changed=${changed} -->\n` : ""}Handing over.`;
  return { id, body, user: { type: "Bot" } };
}

const HUMAN: ApiComment = { id: 50, body: "go on", user: { type: "User" }, author_association: "MEMBER" };

describe("manage-dispatch-loop.ts and a run that keeps handing the node to itself", () => {
  test("one self hand-off is allowed, the second makes the third refused", () => {
    expect(run([handoff(1, "atomaton")]).get("loop_limit_reached")).toBe("false");
    const two = run([handoff(1, "atomaton"), handoff(2, "atomaton")]);
    expect(two.get("loop_limit_reached")).toBe("true");
    expect(two.get("stop_reason")).toContain("handed this node back to the same agent");
  });

  test("a hand-off to another agent is not a self hand-off", () => {
    expect(run([handoff(1, "atomaton"), handoff(2, "engineer")]).get("loop_limit_reached")).toBe("false");
  });

  test("a person's comment between them ends the count", () => {
    expect(run([handoff(1, "atomaton"), HUMAN, handoff(2, "atomaton")]).get("loop_limit_reached")).toBe("false");
  });

  test("a run that pushed a commit ends the count", () => {
    expect(run([handoff(1, "atomaton", "yes"), handoff(2, "atomaton")]).get("loop_limit_reached")).toBe("false");
  });
});

/** A comment the machinery posted: what sits between two results on a real thread. */
function machinery(id: number, body: string): ApiComment {
  return { id, body, user: { type: "Bot" } };
}

/** The marker a closing-line hand-off leaves (`dispatch.ts`): it names the result comment it serves. */
function handoffMarker(id: number, startedBy?: string): ApiComment {
  const lines = [
    DISPATCH_TAG.write("atomaton"),
    ...(startedBy ? [DISPATCHED_BY_TAG.write(startedBy)] : []),
    DISPATCHES_TAG.write({ kind: "comment", id: 1 }),
    "Atomaton: `atomaton` starting on this issue.",
  ];
  return machinery(id, withLLMContext("exclude", lines.join("\n")));
}

const CLAIM = machinery(11, claimCommentBody({ ask: 1, run: 2 }));
const CLAIMED_MARKER = machinery(12, claimOnMarkerBody(markerBody("atomaton", "issue"), { ask: 12, run: 2 }));

describe("manage-dispatch-loop.ts and the records of a run being started", () => {
  test.each<[string, ApiComment[]]>([
    ["a start marker and a claim", [handoff(1, "atomaton"), handoffMarker(10), CLAIM, handoff(20, "atomaton")]],
    ["a claimed marker", [handoff(1, "atomaton"), CLAIMED_MARKER, handoff(20, "atomaton")]],
    ["a claim after a wait for CI", [handoff(1, "atomaton", "no", "waiting"), CLAIM, handoff(20, "atomaton", "no", "waiting")]],
  ])("%s between two self hand-offs does not end the count", (_, comments) => {
    expect(run(comments).get("loop_limit_reached")).toBe("true");
  });

  test.each<[string, ApiComment]>([
    ["a person's comment", HUMAN],
    ["a marker another agent wrote", handoffMarker(30, "engineer")],
    ["a directive the run is meant to read", machinery(31, withLLMContext("include", DISPATCH_TAG.write("atomaton")))],
  ])("%s among them ends it", (_, between) => {
    const comments = [handoff(1, "atomaton"), handoffMarker(10), between, CLAIM, handoff(40, "atomaton")];
    expect(run(comments).get("loop_limit_reached")).toBe("false");
  });
});

/** A thread of results, each `[agent, the agent it named]`, with a start record before each successor. */
function chain(...hops: [string, string][]): ApiComment[] {
  return hops.flatMap(([from, to], i) => [
    ...(i === 0 ? [] : [i % 2 ? CLAIMED_MARKER : CLAIM]),
    handoff(100 + i, to, "no", "handoff", from),
  ]);
}

const PING: [string, string] = ["atomaton", "architect"];
const PONG: [string, string] = ["architect", "atomaton"];
const stopped = (comments: ApiComment[]) => run(comments).get("loop_limit_reached");

describe("manage-dispatch-loop.ts and two agents calling each other", () => {
  test("the fourth hand-off between them is refused, and the reason says why", () => {
    const answer = run(chain(PING, PONG, PING, PONG));
    expect(answer.get("loop_limit_reached")).toBe("true");
    expect(answer.get("stop_reason")).toContain("`atomaton` and `architect` handed this node back and forth 4 times");
  });

  test.each<[string, [string, string][]]>([
    ["three hand-offs between two agents", [PING, PONG, PING]],
    ["a consultation, then the work handed on", [PING, PONG, ["atomaton", "engineer"]]],
    ["a finding, its rebuttal and the decision", [["reviewer", "engineer"], ["engineer", "reviewer"], ["reviewer", "engineer"]]],
    ["a third agent joining", [PING, PONG, PING, ["architect", "engineer"]]],
    ["a loop through three agents", [["a", "b"], ["b", "c"], ["c", "a"], ["a", "b"], ["b", "c"], ["c", "a"]]],
  ])("%s goes on", (_, hops) => {
    expect(stopped(chain(...hops))).toBe("false");
  });

  test.each<[string, ApiComment]>([
    ["a person's comment", HUMAN],
    ["a marker another agent wrote", handoffMarker(30, "engineer")],
  ])("%s among them starts the count again", (_, between) => {
    const thread = chain(PING, PONG, PING, PONG);
    expect(stopped([...thread.slice(0, -1), between, ...thread.slice(-1)])).toBe("false");
  });

  test("a run that pushed a commit starts the count again", () => {
    const thread = chain(PING, PONG, PING, PONG);
    thread[2] = handoff(101, "atomaton", "yes", "handoff", "architect");
    expect(stopped(thread)).toBe("false");
  });

  test("a run that names nobody is not refused, whatever came before it", () => {
    const silent = machinery(200, "<!-- atomaton:agent=atomaton -->\n<!-- atomaton:changed=no -->\nWaiting for CI.");
    expect(stopped([...chain(PING, PONG, PING, PONG), silent])).toBe("false");
    expect(stopped([silent, silent, silent])).toBe("false");
  });

  // The shaping drops a person's tags, and with them the record: read raw, somebody
  // explaining the format would be counted as a run.
  test("result tags in a person's comments are not hand-offs", () => {
    const quoted = chain(PING, PONG, PING, PONG).map((c) => ({ ...c, user: { type: "User" }, author_association: "MEMBER" }));
    expect(stopped(quoted)).toBe("false");
  });
});

describe("manage-dispatch-loop.ts when the comments cannot be read", () => {
  test("the warning carries the error and says the chain's count started again", () => {
    const configDir = makeConfigDir({});
    const out = join(configDir, "out");
    writeFileSync(out, "");
    try {
      const r = runWithFakeGh(scriptPath("manage-dispatch-loop.ts"), ["--number", "5", "--repo", "o/r"], {
        cwd: configDir,
        env: { GITHUB_OUTPUT: out },
        rules: [{ match: ["api", "issues/5/comments", "--paginate"], code: 1, stdout: "HTTP 502: Bad Gateway" }],
      });
      expect(r.stderr).toContain("::warning::could not read comments on o/r#5");
      expect(r.stderr).toContain("502");
      expect(r.stderr).toContain("started again from zero");
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
    // The read retries with backoff before giving up, which outlasts the default timeout.
  }, 30_000);
});

/** A wait for checks naming who follows green and who follows red, as `hand_off_after_ci` writes it. */
function split(id: number, agent: string, onGreen: string, onRed: string): ApiComment {
  const comment = handoff(id, onGreen, "no", "waiting", agent);
  return { ...comment, body: `<!-- atomaton:next-on-red=${onRed} -->\n${comment.body}` };
}

// Which of the two names ran is known only from the hand-off that followed, so a red that
// keeps coming back has to reach the same ceiling as a ping-pong by closing lines.
describe("manage-dispatch-loop.ts and a red check going back and forth", () => {
  test("is refused at the fourth hand-off between the two", () => {
    const round = (id: number): ApiComment[] => [
      split(id, "engineer", "atomaton", "reviewer"),
      CLAIM,
      handoff(id + 1, "engineer", "no", "handoff", "reviewer"),
      CLAIMED_MARKER,
    ];
    const answer = run([...round(100), ...round(200)]);
    expect(answer.get("loop_limit_reached")).toBe("true");
    expect(answer.get("stop_reason")).toContain("back and forth 4 times");
  });
});
