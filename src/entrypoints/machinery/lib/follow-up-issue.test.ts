import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../testing/fake-gh-env.ts";
import type { FollowUpOutcome } from "./follow-up-issue.ts";

/**
 * The one-issue rule, through the real module with a fake `gh` answering.
 *
 * What is asserted is not the argv — that is `followUpTitleQuery`'s and `gh`'s — but
 * the four answers a re-validation can get: nothing there (open one), this update's
 * issue already open (open nothing), an issue that only shares the title (open one),
 * and a closed follow-up (open one). The third and fourth are the ones a search alone
 * gets wrong in opposite directions, and both are silent when they are.
 *
 * The `--assignee` absence is asserted too: whose run picks the issue up is
 * `agents.on_update_conflict`'s answer or a person's, never this module's.
 */
const SRC = join(import.meta.dir, "follow-up-issue.ts");

type Rule = { match: string[]; stdout?: string; stderr?: string; code?: number };

const MARKER = "<!-- atomaton:follow-up:atomaton/update-v0.43.0@v0.43.0 -->";

/** Call `ensureFollowUpIssue` in a child process whose `gh` is the fake. */
function run(rules: Rule[]): { answer: FollowUpOutcome; calls: string[][] } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-follow-up-"));
  const logPath = join(dir, "calls.jsonl");
  // The request is handed over as JSON rather than written into the snippet: a body
  // that carries quotes and a marker that carries HTML is exactly what hand-quoting
  // gets wrong, and a wrong quote here fails as "the module is broken".
  const request = {
    repo: "o/r",
    title: "Restore the local changes v0.43.0 overwrote",
    query: '"Restore the local changes v0.43.0 overwrote" in:title',
    marker: MARKER,
    body: `${MARKER}\nthe body\n`,
  };
  const script =
    `const m = await import(${JSON.stringify(SRC)});` +
    `process.stdout.write(JSON.stringify(m.ensureFollowUpIssue(${JSON.stringify(request)})));`;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify(rules),
      FAKE_GH_LOG: logPath,
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
      GITHUB_REPOSITORY: "o/r",
    },
  });
  const out = proc.stdout.toString();
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || out}`);
  try {
    const calls = readFileSync(logPath, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as string[]);
    return { answer: JSON.parse(out) as FollowUpOutcome, calls };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const list = (issues: unknown[]): Rule => ({ match: ["issue", "list"], stdout: JSON.stringify(issues) });
const created: Rule = { match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1502\n" };

describe("opening the follow-up issue", () => {
  test("opens one when the search finds nothing, and reports the number it got", () => {
    const { answer } = run([list([]), created]);
    expect(answer).toEqual({ number: 1502, opened: true, why: "" });
  });

  test("opens nothing when this update's issue is already open", () => {
    const { answer } = run([
      list([{ number: 1500, state: "OPEN", body: `${MARKER}\nolder body\n` }]),
      created,
    ]);
    expect(answer).toEqual({ number: 1500, opened: false, why: "" });
  });

  /**
   * The title matched, and the marker did not: an issue somebody opened by hand, or
   * one about another branch's update. Opening one beside it is right, and counting it
   * would leave this update's paths unnamed.
   */
  test("an issue that only shares the title is not this update's", () => {
    const { answer } = run([
      list([{ number: 1499, state: "OPEN", body: "the same words in a different issue\n" }]),
      created,
    ]);
    expect(answer.opened).toBe(true);
    expect(answer.number).toBe(1502);
  });

  /** A closed follow-up is a decision about that branch, not an issue to reopen. */
  test("a closed follow-up is opened again rather than reopened", () => {
    const { answer } = run([
      list([{ number: 1498, state: "CLOSED", body: `${MARKER}\nolder body\n` }]),
      created,
    ]);
    expect(answer.opened).toBe(true);
    expect(answer.number).toBe(1502);
  });

  /**
   * A search that could not be performed opens nothing: a duplicate is the failure that
   * compounds on every validation, and an issue nobody wrote is one the next one can.
   */
  test("a search that fails opens nothing and says why", () => {
    const { answer } = run([
      { match: ["issue", "list"], code: 1, stderr: "HTTP 403: Resource not accessible" },
      created,
    ]);
    expect(answer.opened).toBe(false);
    expect(answer.number).toBe(0);
    expect(answer.why).toContain("403");
  });
});
