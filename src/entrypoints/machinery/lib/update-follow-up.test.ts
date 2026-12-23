import { afterAll, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../testing/fake-gh-env.ts";
import { hermeticEnv } from "../testing/harness.ts";
import { BASE, TARGET, overwriteHistory } from "../testing/overwrite-history.ts";
import type { FollowUpOutcome } from "./follow-up-issue.ts";

/**
 * The follow-up, filed once and once only.
 *
 * The three things this pins are the ones that cost something when they are wrong: a
 * pull request that replaced nothing opening an issue, a re-validation opening a second
 * one, and an agent being started a second time on work somebody already has. Each is
 * silent — a duplicate issue and a duplicate run both look like the feature working.
 */
const SRC = join(import.meta.dir, "update-follow-up.ts");

type Rule = { match: string[]; stdout?: string; stderr?: string; code?: number; attempt?: number };

const MADE: string[] = [];
afterAll(() => {
  for (const dir of MADE) rmSync(dir, { recursive: true, force: true });
});

function history(options: { adopter?: boolean | "definitions-only"; message?: string } = {}): string {
  const root = overwriteHistory(options);
  MADE.push(root);
  return root;
}

/** The fake release lookup, built inside the child from the fixture's own files. */
const LOOKUP = `(tag) => {
  process.stderr.write("release read " + tag + "\\n");
  const files = tag === "v0.1.0" ? data.base : data.target;
  return { manifest: { version: tag, files: Object.keys(files).sort() }, files: new Map(Object.entries(files)) };
}`;

interface Filing {
  readonly headTree: string;
}

/** Call `fileUpdateFollowUp` in a child process whose `gh` is the fake. */
function run(filing: Filing, rules: Rule[]): { answer: FollowUpOutcome; calls: string[][]; stderr: string } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-follow-up-run-"));
  MADE.push(dir);
  const logPath = join(dir, "calls.jsonl");
  // `old.md` is what the release the tree came from shipped and the new one dropped.
  const data = JSON.stringify({ base: { ...BASE, ".github/atomaton/old.md": "shipped once\n" }, target: TARGET });
  const request = {
    repo: "o/r",
    pullRequest: 12,
    branch: "atomaton/update-v0.2.0",
    headTree: filing.headTree,
  };
  const script =
    `const m = await import(${JSON.stringify(SRC)});` +
    `const data = ${data};` +
    `const release = ${LOOKUP};` +
    `process.stdout.write(JSON.stringify(m.fileUpdateFollowUp({...${JSON.stringify(request)}, release})));`;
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
  let calls: string[][] = [];
  try {
    calls = readFileSync(logPath, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as string[]);
  } catch {
    // No call reached `gh` at all, which is what the no-difference and refused cases
    // assert; the answer is still the module's.
    calls = [];
  }
  return { answer: JSON.parse(out) as FollowUpOutcome, calls, stderr: proc.stderr.toString() };
}

const openIssueList: Rule = { match: ["issue", "list"], stdout: "[]" };
const created: Rule = { match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1502\n" };
const dispatched: Rule = { match: ["workflow", "run"], stdout: "" };

describe("filing the follow-up", () => {
  test("one issue is opened, with the release and the replaced path in it, and nobody is started", () => {
    const { answer, calls } = run({ headTree: history() }, [
      openIssueList,
      created,
      dispatched,
    ]);
    expect(answer).toEqual({ done: true, number: 1502, opened: true });

    const create = calls.filter((call) => call[0] === "issue" && call[1] === "create");
    expect(create).toHaveLength(1);
    const argv = create[0] ?? [];
    const title = argv[argv.indexOf("--title") + 1] ?? "";
    const body = argv[argv.indexOf("--body") + 1] ?? "";
    expect(title).toContain("v0.2.0");
    expect(body, "the path that was replaced, and where its old content is").toContain(
      ".github/workflows/atomaton-check.yml",
    );
    expect(body).toContain("<!-- atomaton:follow-up:atomaton/update-v0.2.0@v0.2.0 -->");
    expect(body, "the branch the restoring commits go on").toContain("atomaton/update-v0.2.0");
    // `pr` and `issue` name no agent: the issue is for a person. Nothing at all is
    // started — no dispatch, and no directive comment either, which is what would have
    // been posted before one.
    expect(calls.filter((call) => call[0] === "workflow")).toEqual([]);
    expect(calls.filter((call) => call[0] === "api" && call.includes("POST"))).toEqual([]);
  });

  /**
   * The idempotency that matters: a re-validation finds the issue it would have written.
   */
  test("an issue that already stands is not opened again", () => {
    const { answer, calls } = run({ headTree: history() }, [
      {
        match: ["issue", "list"],
        stdout: JSON.stringify([
          { number: 1400, state: "OPEN", body: "<!-- atomaton:follow-up:atomaton/update-v0.2.0@v0.2.0 -->\nthe body\n" },
        ]),
      },
      created,
      dispatched,
    ]);
    expect(answer).toEqual({ done: true, number: 1400, opened: false });
    expect(calls.filter((call) => call[0] === "issue" && call[1] === "create")).toEqual([]);
    expect(calls.filter((call) => call[0] === "workflow")).toEqual([]);
  });

  /** An update that replaced nothing is complete: no issue, no run, nothing to read. */
  test("a tree whose paths were not replaced opens nothing", () => {
    const { answer, calls } = run({ headTree: history({ adopter: false }) }, [openIssueList, created, dispatched]);
    expect(answer).toEqual({ done: true, number: 0, opened: false });
    expect(calls.filter((call) => call[0] === "issue" && call[1] === "create")).toEqual([]);
  });

  /** An issue the earlier, over-broad detection opened is closed once nothing was overwritten. */
  test("an open issue for a branch that overwrote nothing is closed", () => {
    const { answer, calls } = run({ headTree: history({ adopter: "definitions-only" }) }, [
      {
        match: ["issue", "list"],
        stdout: JSON.stringify([
          { number: 1400, state: "OPEN", body: "<!-- atomaton:follow-up:atomaton/update-v0.2.0@v0.2.0 -->\nthe body\n" },
        ]),
      },
      { match: ["issue", "close"], stdout: "" },
      created,
    ]);
    expect(answer).toEqual({ done: true, number: 0, opened: false });
    const close = calls.filter((call) => call[0] === "issue" && call[1] === "close");
    expect(close).toHaveLength(1);
    expect(close[0]).toContain("1400");
    expect(calls.filter((call) => call[0] === "issue" && call[1] === "create")).toEqual([]);
  });

  /**
   * A history with no overwrite commit is not this module's to guess about: the paths
   * would be a list of paths that may never have been replaced, and an issue saying so is
   * worse than no issue.
   */
  test("a history with no overwrite to read opens nothing and says why", () => {
    const { answer, calls } = run({ headTree: history({ message: "Overwrite the delivery tree" }) }, [
      openIssueList,
      created,
    ]);
    expect(answer).toEqual({ done: false, why: expect.stringContaining("Atomaton-Overwrite") });
    expect(calls.filter((call) => call[0] === "issue")).toEqual([]);
  });

  /** A leftover on the branch the update did not delete: its content differs from the old release's copy. */
  function withLeftover(adopter: boolean, content: string, message?: string): string {
    const root = history({ adopter, ...(message ? { message } : {}) });
    const git = (...args: string[]): void => {
      const done = Bun.spawnSync({
        cmd: ["git", "-C", root, "-c", "user.name=t", "-c", "user.email=t@e.test", ...args],
        env: hermeticEnv(),
      });
      if (done.exitCode !== 0) throw new Error(done.stderr.toString());
    };
    mkdirSync(join(root, ".github/atomaton"), { recursive: true });
    writeFileSync(join(root, ".github/atomaton/old.md"), content);
    git("add", "-A");
    git("commit", "-q", "-m", "a file the old release shipped");
    return root;
  }
  test("a leftover a person edited is named in the issue even when nothing was overwritten", () => {
    const root = withLeftover(false, "edited by hand\n");
    const { answer, calls } = run({ headTree: root }, [openIssueList, created]);
    expect(answer).toMatchObject({ done: true, opened: true });
    const argv = calls.find((call) => call[0] === "issue" && call[1] === "create") ?? [];
    const body = argv[argv.indexOf("--body") + 1] ?? "";
    expect(body).toContain("ここを消してください");
    expect(body).toContain("- `.github/atomaton/old.md`");
  });

  const refusedMessage = "Overwrite\n\nAtomaton-Overwrite: v0.2.0\nAtomaton-From: v0.1.0\nAtomaton-Refused: .github/atomaton/old.md\n";

  test("a deletion the push refused is named once, with the reason, and a re-run adds nothing", () => {
    const root = withLeftover(false, "shipped once\n", refusedMessage);
    const { answer, calls } = run({ headTree: root }, [openIssueList, created]);
    expect(answer).toMatchObject({ done: true, opened: true });
    const argv = calls.find((call) => call[0] === "issue" && call[1] === "create") ?? [];
    const body = argv[argv.indexOf("--body") + 1] ?? "";
    expect(body.split("`.github/atomaton/old.md`")).toHaveLength(2);
    expect(body).toContain("権限");

    // The marker already stands on the issue, so validating again writes nothing.
    const again = run({ headTree: root }, [
      { match: ["issue", "list"], stdout: JSON.stringify([{ number: 1502, state: "OPEN", body }]) },
      created,
    ]);
    expect(again.calls.filter((call) => call[0] === "issue" && call[1] === "create")).toEqual([]);
  });

  test("a refused path a person has since deleted is no longer listed", () => {
    const root = withLeftover(false, "shipped once\n", refusedMessage);
    Bun.spawnSync({ cmd: ["git", "-C", root, "-c", "user.name=t", "-c", "user.email=t@e.test", "rm", "-q", ".github/atomaton/old.md"], env: hermeticEnv() });
    Bun.spawnSync({ cmd: ["git", "-C", root, "-c", "user.name=t", "-c", "user.email=t@e.test", "commit", "-q", "-m", "delete"], env: hermeticEnv() });
    const { answer } = run({ headTree: root }, [openIssueList, created]);
    expect(answer).toMatchObject({ done: true, opened: false });
  });

  test("a leftover that equals the old release's copy is not the issue's business", () => {
    const root = withLeftover(false, "shipped once\n");
    const { answer, calls } = run({ headTree: root }, [openIssueList, created]);
    expect(answer).toEqual({ done: true, number: 0, opened: false });
    expect(calls.filter((call) => call[0] === "issue" && call[1] !== "list")).toEqual([]);
  });

  test("each of the two releases is read once, leftovers and all", () => {
    const root = withLeftover(false, "edited by hand\n");
    const { stderr } = run({ headTree: root }, [openIssueList, created]);
    expect(stderr.match(/^release read .*$/gm)).toEqual(["release read v0.1.0", "release read v0.2.0"]);
  });

  test("re-validating finds the standing issue and writes nothing more", () => {
    const root = withLeftover(false, "edited by hand\n");
    const standing: Rule = {
      match: ["issue", "list"],
      stdout: JSON.stringify([
        { number: 1400, state: "OPEN", body: "<!-- atomaton:follow-up:atomaton/update-v0.2.0@v0.2.0 -->\nthe body\n" },
      ]),
    };
    const { answer, calls } = run({ headTree: root }, [standing, created]);
    expect(answer).toEqual({ done: true, number: 1400, opened: false });
    expect(calls.filter((call) => call[0] === "issue" && call[1] !== "list")).toEqual([]);
  });
});
