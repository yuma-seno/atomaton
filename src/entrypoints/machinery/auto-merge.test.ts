import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "./testing/fake-gh-env.ts";
import { hermeticEnv, makeConfigDir, removeTemp } from "./testing/harness.ts";

/**
 * `auto-merge.ts` as the job runs it: the pull request the machinery would merge is
 * merged, and every other one — a person's, or one touching other files — ends labelled
 * `waiting-for-person` with the refusing condition in a comment, and is never merged.
 * Whether a pull request is eligible is `domain/delivery/auto-merge.test.ts`'s; these
 * pin what the job does with each answer.
 */
const SCRIPT = join(import.meta.dir, "auto-merge.ts");

const MARKED = "<!-- atomaton:auto-merge=release -->\n";
const VIEW = {
  isDraft: false,
  author: { is_bot: true, login: "app/github-actions" },
  state: "OPEN",
  headRefOid: "abc123",
  headRefName: "atomaton/release-1.2.3",
  baseRefName: "main",
  title: "Release 1.2.3",
  labels: [],
  body: MARKED,
};

/** Every read the merge makes, answered for a green, mergeable pull request. */
const reads = (files: string[]): unknown[] => [
  { match: ["pr", "view", "7", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
  { match: ["compare/"], stdout: "0" },
  {
    match: ["commits/abc123/check-runs"],
    stdout: JSON.stringify({
      check_runs: [
        { name: "atomaton-check", status: "completed", conclusion: "success", external_id: "", completed_at: "2026-01-01T00:00:00Z" },
      ],
    }),
  },
  { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
  { match: ["rules/branches/main"], stdout: "[]" },
  { match: ["pulls/7/files"], stdout: files.map((file) => JSON.stringify(["modified", file, ""])).join("\n") },
  { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { parent: null } } } }) },
  {
    match: ["commits/abc123/statuses"],
    stdout: JSON.stringify([{ context: "atomaton/auto-merge", state: "success", creator: { login: "github-actions[bot]" } }]),
  },
  { match: ["api", "issues/7/comments"], stdout: "[]" },
  { match: ["git/refs/heads/"], stdout: "" },
  { match: ["workflow"], stdout: "" },
];

function runScript(view: unknown, files: string[], env: Record<string, string> = {}): string[] {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-auto-merge-"));
  const configDir = makeConfigDir({ release: { bump: { command: "true", paths: ["package.json"] } } });
  const log = join(dir, "gh.log");
  try {
    const proc = Bun.spawnSync({
      cmd: [process.execPath, SCRIPT, "--repo", "o/r", "--number", "7"],
      stdout: "pipe",
      stderr: "pipe",
      env: {
        ...hermeticEnv(),
        ...env,
        ATOMATON_MACHINERY_ROOT: configDir,
        ATOMATON_FAKE_GH: FAKE_GH_IMPL,
        FAKE_GH_LOG: log,
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(view) },
          { match: ["pr", "view", "7", "body"], stdout: JSON.stringify({ body: (view as { body: string }).body }) },
          ...reads(files),
          { match: ["pr", "merge"], stdout: "" },
          // The turn-label move reads the node before it writes and again to confirm: the
          // label is not worn at first, and is once the write has been made. The first rule
          // leaves the thread read (`issues/7/comments`) out: that read comes first, and
          // counting it as attempt 1 would answer the node's own first read with the label
          // already worn — a move that looks done and writes nothing.
          {
            match: ["api", "repos/o/r/issues/7"],
            notMatch: ["/comments"],
            attempt: 1,
            stdout: JSON.stringify({ state: "open", pull_request: {}, labels: [] }),
          },
          {
            match: ["api", "repos/o/r/issues/7"],
            stdout: JSON.stringify({ state: "open", pull_request: {}, labels: [{ name: "atomaton/waiting-for-person" }] }),
          },
          // The label and the comment: whatever else the script writes is answered too.
          { match: ["POST"], stdout: "{}" },
          { match: ["DELETE"], stdout: "{}" },
          { match: ["issue", "comment"], stdout: "" },
        ]),
      },
    });
    expect(proc.exitCode, proc.stderr.toString()).toBe(0);
    return readFileSync(log, "utf8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => (JSON.parse(line) as string[]).join(" "));
  } finally {
    removeTemp(dir);
    removeTemp(configDir);
  }
}

const merged = (calls: string[]): boolean => calls.some((call) => call.includes("pr merge 7"));
const labelled = (calls: string[]): boolean => calls.some((call) => call.includes("labels") && call.includes("waiting-for-person"));
const commented = (calls: string[]): string | undefined => calls.find((call) => call.includes("issue comment 7"));

describe("auto-merge", () => {
  test("a marked release pull request the machinery opened, touching only the bump's files, is merged", () => {
    const calls = runScript(VIEW, ["package.json"]);
    expect(merged(calls)).toBe(true);
    expect(labelled(calls), "a merged pull request is not handed to anybody").toBe(false);
  });

  test("a marked pull request a person opened is labelled waiting-for-person with the condition, and not merged", () => {
    const calls = runScript({ ...VIEW, author: { is_bot: false, login: "someone" } }, ["package.json"]);
    expect(merged(calls)).toBe(false);
    expect(labelled(calls)).toBe(true);
    expect(commented(calls)).toContain("not opened by a bot");
  });

  test("a marked pull request touching other files is labelled waiting-for-person with the files, and not merged", () => {
    const calls = runScript(VIEW, ["package.json", "src/evil.ts"]);
    expect(merged(calls)).toBe(false);
    expect(labelled(calls)).toBe(true);
    expect(commented(calls)).toContain("src/evil.ts");
  });

  test("a marked update pull request the update workflow vouched for is merged with the update token, whatever files it carries", () => {
    const view = { ...VIEW, body: "<!-- atomaton:auto-merge=update -->\n" };
    const calls = runScript(view, [".github/workflows/x.yml", "src/a.ts"], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(merged(calls)).toBe(true);
    expect(labelled(calls)).toBe(false);
  });
});
