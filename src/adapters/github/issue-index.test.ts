import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import {
  INDEX_PATH,
  INDEX_VERSION,
  SWEEP_INTERVAL_MS,
  indexFiles,
  planIndexLoad,
  readIndexFiles,
  sweepDue,
  withDerived,
  type IndexedIssue,
} from "./issue-index.ts";
import { hermeticEnv } from "../../entrypoints/machinery/testing/harness.ts";
import { FAKE_GH_IMPL } from "../../entrypoints/machinery/testing/fake-gh-env.ts";

/**
 * The sweep is the backstop for the `?since=` cursor, which can skip an issue
 * GitHub's listing had not caught up with. What matters here is only WHEN it runs:
 * too often and every search pays for a full listing, never and a skipped issue is
 * never found.
 */
describe("sweepDue", () => {
  const now = new Date("2026-10-02T12:00:00Z");

  test("a sweep that has never run is due", () => {
    expect(sweepDue(undefined, now)).toBe(true);
  });

  test("a sweep whose record is unreadable is due", () => {
    expect(sweepDue("not a date", now)).toBe(true);
  });

  test("a sweep inside the interval is not due", () => {
    const anHourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    expect(sweepDue(anHourAgo, now)).toBe(false);
  });

  test("a sweep past the interval is due", () => {
    const twoDaysAgo = new Date(now.getTime() - 2 * SWEEP_INTERVAL_MS).toISOString();
    expect(sweepDue(twoDaysAgo, now)).toBe(true);
  });

  test("exactly at the interval it is due", () => {
    const exactly = new Date(now.getTime() - SWEEP_INTERVAL_MS).toISOString();
    expect(sweepDue(exactly, now)).toBe(true);
  });
});

const INDEX = join(import.meta.dir, "issue-index.ts");
const LISTING = "repos/o/r/issues?state=all&per_page=100";

/** An issue as the issues endpoint returns it. */
function apiIssue(number: number, updatedAt = "2026-09-06T00:00:00Z") {
  return { number, title: `issue ${number}`, body: `body ${number}`, state: "open", updated_at: updatedAt };
}

/** An issue as this module stores it. */
function storedIssue(number: number, comments: string[]): IndexedIssue {
  return {
    number,
    title: `issue ${number}`,
    body: `body ${number}`,
    state: "open",
    updatedAt: "2026-09-01T00:00:00Z",
    comments,
  };
}

/**
 * Answer one question from the real module, in a child process, with the fake `gh`
 * answering `rules`.
 *
 * A child process because the `gh` seam is an environment variable read out of the
 * environment the runtime started with — and because the module's own reads are what
 * this is about, so the `gh` argv has to be real.
 */
function inChild<T>(rules: unknown[], script: string): T {
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...hermeticEnv(),
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify(rules),
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
    },
  });
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || proc.stdout.toString()}`);
  return JSON.parse(proc.stdout.toString()) as T;
}

/**
 * The failure these exist for: a comment read that failed was stored as an empty
 * conversation, so the issue answered nothing in a comment search — and kept answering
 * nothing, because its `updated_at` matched the index's and nothing asked for it again.
 */
describe("an issue whose comments cannot be read", () => {
  const failure = { match: ["repos/o/r/issues/8/comments"], code: 1, stderr: "HTTP 403: Resource not accessible by integration" };

  test("is left out of a refresh rather than indexed with no comments", () => {
    const refreshed = inChild<IndexedIssue[]>(
      [
        { match: [LISTING], stdout: JSON.stringify([apiIssue(7), apiIssue(8)]) },
        { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify([{ body: "seven's comment" }]) },
        failure,
      ],
      `
        const { fetchIssues } = await import(${JSON.stringify(INDEX)});
        process.stdout.write(JSON.stringify(fetchIssues("o/r", "2026-09-01T00:00:00Z")));
      `,
    );

    expect(refreshed.map((issue) => issue.number)).toEqual([7]);
    expect(refreshed[0]?.comments).toEqual(["seven's comment"]);
  });

  test("keeps the entry the index already had when the sweep reaches it", () => {
    const swept = inChild<IndexedIssue[]>(
      [
        { match: [LISTING], stdout: JSON.stringify([apiIssue(7), apiIssue(8)]) },
        { match: ["repos/o/r/issues/7/comments"], stdout: JSON.stringify([{ body: "seven's new comment" }]) },
        failure,
      ],
      `
        const { sweepIssues } = await import(${JSON.stringify(INDEX)});
        const stored = [
          ${JSON.stringify(storedIssue(7, ["seven's old comment"]))},
          ${JSON.stringify(storedIssue(8, ["eight's old comment"]))},
        ];
        process.stdout.write(JSON.stringify(sweepIssues("o/r", stored)));
      `,
    );

    // Both issues are stale, so both are re-read; #7's read answers and #8's does not.
    const seven = swept.find((issue) => issue.number === 7);
    const eight = swept.find((issue) => issue.number === 8);
    expect(seven?.comments).toEqual(["seven's new comment"]);
    expect(seven?.updatedAt).toBe("2026-09-06T00:00:00Z");
    // Kept whole, including the old `updatedAt` that makes the next sweep ask again.
    expect(eight).toEqual(storedIssue(8, ["eight's old comment"]));
  });
});

/**
 * The published file is read by strict JSON parsers (`jq`, Python), which refuse a
 * lone surrogate half: JSON.stringify writes one as a bare `\udXXX` escape. Every
 * string stored here is cut at a fixed length, so a cut landing between the halves
 * of a pair would strand one — the writer's job, not only the tokenizer's.
 */
describe("a body or comment cut at the limit", () => {
  // One code unit short of the limit, so the emoji's high half sits at the cut.
  const longBody = "a".repeat(5999) + "🎉" + "b";
  const longComment = "a".repeat(2999) + "🎉";

  test("the stored body never ends between the halves of a pair", () => {
    const refreshed = inChild<IndexedIssue[]>(
      [{ match: [LISTING], stdout: JSON.stringify([{ ...apiIssue(7), body: longBody }]) },
       { match: ["repos/o/r/issues/7/comments"], stdout: "[]" }],
      `
        const { fetchIssues } = await import(${JSON.stringify(INDEX)});
        process.stdout.write(JSON.stringify(fetchIssues("o/r", "2026-09-01T00:00:00Z")));
      `,
    );
    expect(refreshed[0]?.body.length).toBeLessThanOrEqual(6000);
    expect(refreshed[0]?.body.endsWith("🎉")).toBe(false);
    for (const ch of refreshed[0]?.body ?? "") {
      const unit = ch.codePointAt(0)!;
      expect(unit < 0xd800 || unit > 0xdfff, "stored body holds a lone surrogate").toBe(true);
    }
  });

  test("a stored comment never holds a lone surrogate, through a full build", () => {
    const built = inChild<{ issues: IndexedIssue[] }>(
      [
        { match: [LISTING], stdout: JSON.stringify([apiIssue(7)]) },
        { match: ["repos/o/r/issues/comments?per_page=100"], stdout: JSON.stringify([{ body: longComment, issue_url: "https://api.github.com/repos/o/r/issues/7" }]) },
      ],
      `
        const { withDerived, fetchIssues } = await import(${JSON.stringify(INDEX)});
        const index = withDerived({
          version: 0,
          updatedThrough: "2026-09-06T00:00:00Z",
          issues: fetchIssues("o/r"),
        });
        process.stdout.write(JSON.stringify(index));
      `,
    );
    const comment = built.issues[0]?.comments[0] ?? "";
    expect(comment.length).toBeLessThanOrEqual(3000);
    for (const ch of comment) {
      const unit = ch.codePointAt(0)!;
      expect(unit < 0xd800 || unit > 0xdfff, "stored comment holds a lone surrogate").toBe(true);
    }
    // And the published form parses under a strict reader: JSON.parse accepts lone
    // surrogate escapes, so the string itself is what has to be checked.
    expect(JSON.stringify(built).includes("\\ud83c") || JSON.stringify(built).includes("\\udc00")).toBe(false);
  });
});

/**
 * A low API quota defers the two expensive readings: the full build and the daily
 * sweep. What matters is what is skipped, that the reason is handed on to be logged,
 * and that nothing changes while the quota is fine.
 */
describe("planIndexLoad", () => {
  const now = new Date("2026-10-02T12:00:00Z");
  const staleSweep = new Date(now.getTime() - 2 * SWEEP_INTERVAL_MS).toISOString();
  const freshSweep = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
  const low = (what: string) => `${what} skipped: core.remaining=150 is below api_quota.defer_below=200`;
  const fine = () => undefined;

  test("a due sweep with a low quota is skipped, the reason kept, and the refresh still runs", () => {
    expect(planIndexLoad({ lastSweep: staleSweep }, now, low)).toEqual({
      kind: "refresh",
      sweep: false,
      deferred: "the index sweep skipped: core.remaining=150 is below api_quota.defer_below=200",
    });
  });

  test("with no stored index and a low quota the full build is skipped and the reason kept", () => {
    expect(planIndexLoad(undefined, now, low)).toEqual({
      kind: "empty",
      deferred: "the full index build skipped: core.remaining=150 is below api_quota.defer_below=200",
    });
  });

  test("with enough quota a due sweep runs and a missing index is built, as before", () => {
    expect(planIndexLoad({ lastSweep: staleSweep }, now, fine)).toEqual({ kind: "refresh", sweep: true });
    expect(planIndexLoad(undefined, now, fine)).toEqual({ kind: "refresh", sweep: false });
  });

  test("a sweep that is not due does not read the quota at all", () => {
    let asked = 0;
    const plan = planIndexLoad({ lastSweep: freshSweep }, now, () => (asked++, "low"));
    expect(plan).toEqual({ kind: "refresh", sweep: false });
    expect(asked).toBe(0);
  });
});

describe("the stored index", () => {
  const meta = { version: INDEX_VERSION, updatedThrough: "2026-09-06T00:00:00Z", lastSweep: "2026-09-05T00:00:00Z" };
  const issues = [2000, 1001, 1000, 999, 1].map((number) => storedIssue(number, ["a comment"]));
  const saved = () => indexFiles(withDerived({ ...meta, issues }));

  test("is split every thousand numbers and reads back whole", () => {
    const files = saved();
    expect([...files.keys()].sort()).toEqual(["issue-index-0.json", "issue-index-1.json", "issue-index-2.json", INDEX_PATH]);
    expect(readIndexFiles((path) => files.get(path))).toEqual({ ...meta, issues });
  });

  test("holds nothing that is derived from the issues", () => {
    for (const [path, text] of saved()) {
      const keys = Object.keys(JSON.parse(text));
      expect(keys, path).not.toContain("bm25");
      expect(keys, path).not.toContain("chunks");
    }
  });

  test.each([
    ["missing", undefined, "could not be read"],
    ["cut short", '{"issues":[', "was not valid JSON"],
    ["holding no issues", "{}", "holds no issue list"],
  ])("is not used in part when one file is %s", (_, text, why) => {
    const files = saved();
    expect(readIndexFiles((path) => (path === "issue-index-1.json" ? text : files.get(path)))).toEqual({
      unusable: `issue-index-1.json ${why}`,
    });
  });
});
