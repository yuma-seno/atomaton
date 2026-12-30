import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pollUntilStopped, stopRequested, type StopComment, type StopReading } from "./watch-for-stop.ts";
import { FREEZE_STOP_TAG, STOP_TAG, LLM_CONTEXT_TAG, QUOTES_TAG } from "../../adapters/github/tags.ts";
import { hermeticEnv } from "./testing/harness.ts";
import { FAKE_GH_IMPL } from "./testing/fake-gh-env.ts";

const REQUEST = `${STOP_TAG.write("requested")}\n@someone Atomaton: stop requested.`;

describe("watch-for-stop.ts", () => {
  const since = new Date("2026-09-06T12:00:00Z");

  test("finds a stop request posted after the run started", () => {
    const comments: StopComment[] = [{ body: REQUEST, created_at: "2026-09-06T12:00:30Z" }];
    expect(stopRequested(comments, since)).toBe(true);
  });

  test("finds a freeze that stops the run", () => {
    const body = FREEZE_STOP_TAG.write({ freeze: 9, agent: "engineer" });
    expect(stopRequested([{ body, created_at: "2026-09-06T12:00:30Z" }], since)).toBe(true);
  });

  // Without the cutoff an issue that was ever stopped could never be worked on
  // again: every later run would find the old request on its first poll.
  test("ignores a stop request from an earlier run", () => {
    const comments: StopComment[] = [{ body: REQUEST, created_at: "2026-09-01T09:00:00Z" }];
    expect(stopRequested(comments, since)).toBe(false);
  });

  test("ignores ordinary comments", () => {
    const comments: StopComment[] = [
      { body: "please stop", created_at: "2026-09-06T12:00:30Z" },
      { body: "/stop", created_at: "2026-09-06T12:00:31Z" },
    ];
    expect(stopRequested(comments, since)).toBe(false);
  });

  // A stop somebody asked for must not be dropped because a timestamp was
  // unreadable. Stopping one run early is recoverable with a comment; the other
  // direction is a run nobody can interrupt.
  test("acts on a request whose timestamp cannot be read", () => {
    expect(stopRequested([{ body: REQUEST, created_at: "not a date" }], since)).toBe(true);
    expect(stopRequested([{ body: REQUEST }], since)).toBe(true);
  });

  // A tag is a record only where the machinery wrote it (#1192). The way to stop a run
  // is `/stop`, whose receipt the machinery posts and this poller reads; the wire form
  // typed into somebody's own comment is prose about the format.
  test("a stop tag a person wrote is not a request", () => {
    expect(
      stopRequested([{ body: REQUEST, created_at: "2026-09-06T12:00:30Z", user: { type: "User" } }], since),
    ).toBe(false);
  });

  test("the machinery's receipt is a request", () => {
    expect(
      stopRequested([{ body: REQUEST, created_at: "2026-09-06T12:00:30Z", user: { type: "Bot" } }], since),
    ).toBe(true);
  });

  test("nothing at all is not a stop", () => {
    expect(stopRequested([], since)).toBe(false);
  });

  // The guard's notice preserving a removed comment carries that comment verbatim, and
  // machinery text quotes machinery text: a stop tag inside the quoted text is the
  // DELETED author's words, on a notice whose own line says the comment will not be
  // acted on. Reading it would stop a run that nobody asked to stop.
  test("a stop tag inside a quoted notice is not a stop request", () => {
    const notice = [
      "<!-- atomaton:llm-context=exclude -->",
      "<!-- atomaton:quotes=7 -->",
      "@octocat Your comment was removed because the ball is with an agent on this issue/PR.",
      "<details><summary>Your comment, as you wrote it</summary>",
      "",
      "```",
      REQUEST,
      "```",
      "",
      "</details>",
    ].join("\n");
    expect(stopRequested([{ body: notice, created_at: "2026-09-06T12:00:30Z" }], since)).toBe(false);
  });

  // The rule is about whose words the tag is in, not about the body quoting anybody: a
  // stop receipt quotes the removed comment AND carries the stop tag in its own prose,
  // and it is a stop (#297). `proseOnly` is what separates them -- preserved text is
  // fenced, the notice's own speech is not.
  test("a stop tag in a notice's own prose is a request, even when it quotes", () => {
    const receipt = [
      LLM_CONTEXT_TAG.write("exclude"),
      QUOTES_TAG.write(77),
      STOP_TAG.write("requested"),
      "Atomaton: stop requested.",
      "```",
      "/stop",
      "/reviewer",
      "```",
    ].join("\n");
    expect(stopRequested([{ body: receipt, created_at: "2026-09-06T12:00:30Z" }], since)).toBe(true);
  });
});

const WATCH = join(import.meta.dir, "watch-for-stop.ts");

/** One comment as GitHub returns it, with the fields this watcher reads. */
function comment(body: string): StopComment {
  return { body, created_at: "2026-09-06T12:00:10Z" };
}

/**
 * Ask the real module, in a child process, with the fake `gh` answering `rules`.
 *
 * A child process because the `gh` seam is an environment variable read out of the
 * environment the runtime started with: setting it here would not reach a module this
 * process has already imported.
 */
function stopRequestedSince(
  rules: unknown[],
  polls = 1,
): { found: boolean; calls: string[][] } {
  const dir = mkdtempSync(join(tmpdir(), "watch-for-stop-"));
  const log = join(dir, "gh-calls.jsonl");
  try {
    const script = `
      const { stopRequestedSince } = await import(${JSON.stringify(WATCH)});
      const memory = {};
      let found = false;
      for (let i = 0; i < ${polls}; i++) {
        found = stopRequestedSince("o/r", "7", new Date("2026-09-06T12:00:00Z"), memory).state === "stop";
      }
      process.stdout.write(JSON.stringify(found));
    `;
    const proc = Bun.spawnSync({
      cmd: [process.execPath, "-e", script],
      stdout: "pipe",
      stderr: "pipe",
      env: {
        ...hermeticEnv(),
        ATOMATON_FAKE_GH: FAKE_GH_IMPL,
        FAKE_GH_RESPONSES: JSON.stringify(rules),
        FAKE_GH_LOG: log,
        GH_TOKEN: "fake-gh-must-be-used",
        GITHUB_TOKEN: "fake-gh-must-be-used",
      },
    });
    if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || proc.stdout.toString()}`);
    const calls = readFileSync(log, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as string[]);
    return { found: JSON.parse(proc.stdout.toString()) as boolean, calls };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("stopRequestedSince", () => {
  const DELTA = "repos/o/r/issues/7/comments";

  /**
   * The failure this exists for: `?since=` narrows the read to the delta but does not
   * shrink it to one page, and a run was open to a stop only on page one. An issue that
   * gained a hundred-plus comments during a run — which is the issue a person is most
   * likely to want stopped — took `/stop` and kept going to its time limit.
   */
  const http = (status: string, headers: string[], body = "") =>
    `HTTP/2.0 ${status}\r\n${headers.join("\r\n")}\r\n\r\n${body}`;

  /**
   * The failure this exists for: `?since=` narrows the read to the delta but does not
   * shrink it to one page, and a run was open to a stop only on page one. An issue that
   * gained a hundred-plus comments during a run — which is the issue a person is most
   * likely to want stopped — took `/stop` and kept going to its time limit.
   */
  test("finds a stop written on the second page of the delta", () => {
    const firstPage = Array.from({ length: 100 }, (_, i) => comment(`comment ${i}`));
    const secondPage = [{ body: REQUEST, created_at: "2026-09-06T12:00:30Z" }];
    const { found, calls } = stopRequestedSince([
      { match: [DELTA, "--paginate"], stdout: JSON.stringify(firstPage) + JSON.stringify(secondPage) },
      { match: [DELTA], stdout: http("200 OK", ['Etag: W/"p1"'], JSON.stringify(firstPage)) },
    ]);

    expect(found).toBe(true);
    // A full first page falls back to reading every page, a hundred at a time.
    const paginated = calls.find((c) => c.includes("--paginate"));
    expect(paginated?.some((arg) => arg.includes("per_page=100") && arg.includes("since="))).toBe(true);
  });

  test("a second page with no stop on it is not a stop", () => {
    const firstPage = Array.from({ length: 100 }, (_, i) => comment(`comment ${i}`));
    const secondPage = [comment("still working on it")];
    const { found } = stopRequestedSince([
      { match: [DELTA, "--paginate"], stdout: JSON.stringify(firstPage) + JSON.stringify(secondPage) },
      { match: [DELTA], stdout: http("200 OK", ['Etag: W/"p1"'], JSON.stringify(firstPage)) },
    ]);

    expect(found).toBe(false);
  });

  test("a stop on a short first page is found from one request", () => {
    const { found, calls } = stopRequestedSince([
      { match: [DELTA], stdout: http("200 OK", ['Etag: W/"a"'], JSON.stringify([{ body: REQUEST, created_at: "2026-09-06T12:00:30Z" }])) },
    ]);

    expect(found).toBe(true);
    expect(calls).toHaveLength(1);
  });

  // An unchanged thread is the common poll. It must send the last ETag back and treat
  // the 304 as "no stop" without reading a body.
  test("the second poll sends the ETag and a 304 is not a stop", () => {
    const { found, calls } = stopRequestedSince(
      [
        { match: [DELTA, 'If-None-Match: W/"a"'], code: 1, stdout: http("304 Not Modified", ['Etag: W/"a"']) },
        { match: [DELTA], stdout: http("200 OK", ['Etag: W/"a"'], JSON.stringify([comment("working")])) },
      ],
      2,
    );

    expect(found).toBe(false);
    expect(calls).toHaveLength(2);
    expect(calls[0]).not.toContain('If-None-Match: W/"a"');
    expect(calls[1]).toContain('If-None-Match: W/"a"');
  });

  // The watcher never fails the step: a poll that cannot answer is "no stop yet", and
  // the next poll asks again.
  test("a failed read is not a stop", () => {
    const { found } = stopRequestedSince([
      { match: [DELTA], code: 1, stderr: "HTTP 403: Resource not accessible by integration" },
    ]);

    expect(found).toBe(false);
  });
});

describe("a watcher that cannot read the thread", () => {
  test("logs the run of failures with its reason, then still finds the stop", async () => {
    const answers: StopReading[] = [
      { state: "unreadable", reason: "HTTP 502" },
      { state: "unreadable", reason: "HTTP 502" },
      { state: "unreadable", reason: "HTTP 403" },
      { state: "none" },
      { state: "stop" },
    ];
    const lines: string[] = [];

    await pollUntilStopped(() => answers.shift()!, async () => {}, (line) => lines.push(line));

    expect(answers).toEqual([]);
    expect(lines).toEqual([
      "could not read the thread 2 times in a row: HTTP 502",
      "could not read the thread 3 times in a row: HTTP 403",
      "reading the thread again after 3 failures",
    ]);
  });
});
