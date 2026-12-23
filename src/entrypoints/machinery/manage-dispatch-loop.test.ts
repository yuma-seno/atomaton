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

/** The body a run that changed nothing posts: the result tag, and `changed=no` beside it. */
const NO_CHANGE = "<!-- atomaton:agent=engineer -->\n<!-- atomaton:changed=no -->\nNothing to do here.";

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

describe("manage-dispatch-loop.ts reads shaped bodies", () => {
  test("the machinery's own no-change result is counted", () => {
    const answer = run([{ id: 1, body: NO_CHANGE, user: { type: "Bot" } }]);
    expect(answer.get("runs_without_change")).toBe("1");
  });

  // The same text in a person's comment is somebody explaining the format, not a run:
  // the shaping drops a person's tags, and with them the record. Read raw, this counted
  // as a stalled run -- and enough of them withhold the next dispatch.
  test("the same text in a person's comment is not", () => {
    const answer = run([{ id: 1, body: NO_CHANGE, user: { type: "User" }, author_association: "MEMBER" }]);
    expect(answer.get("runs_without_change")).toBe("0");
  });
});

/** A run of `agent` that named `next` as its successor; `changed` is left off unless given. */
function handoff(id: number, next: string, changed?: "yes" | "no", ended = "handoff"): ApiComment {
  const tags = `<!-- atomaton:agent=atomaton -->\n<!-- atomaton:ended=${ended} answers=1 run=${id} -->\n<!-- atomaton:next=${next} -->`;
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

  test("the count of runs that changed nothing still ends on them", () => {
    const unchanged = (id: number): ApiComment => ({ id, body: NO_CHANGE, user: { type: "Bot" } });
    expect(run([unchanged(1), CLAIM, unchanged(20)]).get("runs_without_change")).toBe("1");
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
