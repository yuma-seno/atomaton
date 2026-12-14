import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../testing/fake-gh-env.ts";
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

function history(options: { adopter?: boolean; message?: string } = {}): string {
  const root = overwriteHistory(options);
  MADE.push(root);
  return root;
}

/** The fake release lookup, built inside the child from the fixture's own files. */
const LOOKUP = `(tag) => {
  const files = tag === "v0.1.0" ? data.base : data.target;
  return { manifest: { version: tag, files: Object.keys(files).sort() }, files: new Map(Object.entries(files)) };
}`;

interface Filing {
  readonly headTree: string;
  readonly policy?: { agent: string; readable: boolean };
}

/** Call `fileUpdateFollowUp` in a child process whose `gh` is the fake. */
function run(filing: Filing, rules: Rule[]): { answer: FollowUpOutcome; calls: string[][]; stderr: string } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-follow-up-run-"));
  MADE.push(dir);
  const logPath = join(dir, "calls.jsonl");
  const data = JSON.stringify({ base: BASE, target: TARGET });
  const request = {
    repo: "o/r",
    pullRequest: 12,
    branch: "atomaton/update-v0.2.0",
    headTree: filing.headTree,
    ...(filing.policy ? { policy: filing.policy } : {}),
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
    // The policy is passed rather than read: `fileUpdateFollowUp`'s default reads this
    // repository's own config.yaml, which ships `pr-agent` and a name, so a run without
    // it starts somebody and this test would be measuring that instead of `pr`.
    const { answer, calls } = run({ headTree: history(), policy: { agent: "", readable: true } }, [
      openIssueList,
      created,
      dispatched,
    ]);
    expect(answer).toEqual({ number: 1502, opened: true, why: "" });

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
   * `pr-agent` is the one mode that starts somebody, and it starts them on the pull
   * request: the restoring commits have to land on that branch, not on one cut from the
   * base.
   */
  test("`pr-agent` starts the agent it names, on the pull request rather than the issue", () => {
    const { answer, calls, stderr } = run({ headTree: history(), policy: { agent: "engineer", readable: true } }, [
      // `dispatchRunner` posts its directive as a comment (`--jq .id`), reads the thread
      // back to confirm the marker is there — the freshness probe, which refuses a read
      // that does not show it — and then dispatches.
      { match: ["api", "issues/12/comments", "POST"], stdout: "555" },
      {
        match: ["api", "issues/12/comments", "--paginate"],
        stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" } }]),
      },
      // The dispatch also asks whether its target is open — a run started on a closed
      // pull request is a run whose commits land nowhere.
      { match: ["api", "repos/o/r/issues/12"], stdout: JSON.stringify({ state: "open", number: 12 }) },
      openIssueList,
      created,
      dispatched,
    ]);
    expect(answer.opened).toBe(true);
    const started = calls.filter((call) => call[0] === "workflow" && call[1] === "run");
    expect(started, stderr).toHaveLength(1);
    const posted = calls.filter((call) => call[0] === "api" && call.includes("POST"));
    expect(posted.length, "the directive is the run's ask").toBeGreaterThan(0);
    expect(posted.some((call) => call.some((arg) => arg.includes("/issues/12/"))), "on pull request 12").toBe(true);
  });

  /**
   * The idempotency that matters: a re-validation finds the issue it would have written,
   * and starts nobody on work that is already somebody's.
   */
  test("an issue that already stands is neither opened again nor staffed again", () => {
    const { answer, calls } = run({ headTree: history(), policy: { agent: "engineer", readable: true } }, [
      {
        match: ["issue", "list"],
        stdout: JSON.stringify([
          { number: 1400, state: "OPEN", body: "<!-- atomaton:follow-up:atomaton/update-v0.2.0@v0.2.0 -->\nthe body\n" },
        ]),
      },
      created,
      dispatched,
    ]);
    expect(answer).toEqual({ number: 1400, opened: false, why: "" });
    expect(calls.filter((call) => call[0] === "issue" && call[1] === "create")).toEqual([]);
    expect(calls.filter((call) => call[0] === "workflow")).toEqual([]);
  });

  /** An update that replaced nothing is complete: no issue, no run, nothing to read. */
  test("a tree whose paths were not replaced opens nothing", () => {
    const { answer, calls } = run({ headTree: history({ adopter: false }) }, [openIssueList, created, dispatched]);
    expect(answer).toEqual({ number: 0, opened: false, why: "" });
    expect(calls.filter((call) => call[0] === "issue")).toEqual([]);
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
    expect(answer.opened).toBe(false);
    expect(answer.why).toContain("Atomaton-Overwrite");
    expect(calls.filter((call) => call[0] === "issue")).toEqual([]);
  });
});
