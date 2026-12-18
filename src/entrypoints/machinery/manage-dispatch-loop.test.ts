import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";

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
