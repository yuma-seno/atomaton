import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL, rootPullReads } from "../../entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv, makeConfigDir, removeTemp } from "../../entrypoints/machinery/testing/harness.ts";

/**
 * `executeMerge` — the one place a merge is made, and the order it is made in.
 *
 * The three merge sites this replaced each had their own idea of what had to be true
 * first: `merge_pr` asked `decideMergeReadiness`, and the update machinery and the
 * release workflow waited for a check and then merged. These are the tests that pin
 * what the shared module does, in the terms that matter to them:
 *
 *   - a merge that is not ready is not made at all;
 *   - a ready one is, and an agent's merge still dispatches the deploy;
 *   - the machinery merges only a pull request it could have opened itself.
 *
 * A child process, like `merge-signals.test.ts`: the `gh` seam is an environment
 * variable read when `gh` is spawned, and this runs inside an Atomaton run whose own
 * `ATOMATON_*` variables would otherwise leak into it.
 */
const SRC = join(import.meta.dir, "merge-execution.ts");

/** The pull request an agent merges: an agent's, into the base branch. */
const PR_VIEW = {
  isDraft: false,
  author: { is_bot: true, login: "engineer" },
  state: "OPEN",
  headRefOid: "abc123",
  headRefName: "atomaton/issue-7",
  baseRefName: "main",
  title: "Deliver #7",
  labels: [],
  body: "<!-- atomaton:parent-issue=7 -->\nPart of #7\n",
};

/** Every read after the pull request view, answered for a mergeable pull request. */
const READY_READS = [
  {
    match: ["pr", "view", "7", "mergeStateStatus"],
    stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }),
  },
  // Level with its base: an unreadable compare blocks an agent's merge.
  { match: ["compare/"], stdout: "0" },
  // The head's own verdict. Every head the machinery merges has passed `atomaton-check` —
  // that is what `decideMergeReadiness` requires of a machinery merge — and the agent's
  // merge does not read it, so one answer serves both.
  {
    match: ["commits/abc123/check-runs"],
    stdout: JSON.stringify({
      check_runs: [
        {
          name: "atomaton-check",
          status: "completed",
          conclusion: "success",
          external_id: "",
          completed_at: "2026-01-01T00:00:00Z",
        },
      ],
    }),
  },
  { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
  { match: ["rules/branches/main"], stdout: "[]" },
  { match: ["pulls/7/files"], stdout: "" },
  { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { parent: null } } } }) },
  // The thread, which the judgment reads beside the pull request (#1149). Empty: nothing
  // has been said on it, so no run has handed the turn to anybody. Last, because a case
  // that overrides the merge state does so by replacing the FIRST rule.
  { match: ["api", "issues/7/comments"], stdout: "[]" },
  ...rootPullReads(7),
];

/**
 * The definitions' pull request: the machinery's own, into a work branch rather than the
 * default one.
 *
 * `baseRefName` is the whole point of the fixture. `rules/branches/<base>` answers with no
 * required contexts, which is what a base outside `~DEFAULT_BRANCH` really carries — so
 * nothing but the check on its head can refuse this merge.
 */
const CHILD_VIEW = {
  isDraft: false,
  author: { is_bot: true, login: "atomaton[bot]" },
  state: "OPEN",
  headRefOid: "abc123",
  headRefName: "atomaton/update-v0.2.0-definitions",
  baseRefName: "atomaton/update-v0.2.0",
  title: "Merge v0.2.0's definitions into this tree",
  labels: [],
  body: "<!-- atomaton:auto-merge=update -->\n",
};

/** The provenance status on either head the child's merge is asked about. */
const CHILD_STATUSES = ["abc123", "def456"].map((sha) => ({
  match: [`commits/${sha}/statuses`],
  stdout: JSON.stringify([{ context: "atomaton/auto-merge", state: "success", creator: { login: "github-actions[bot]" } }]),
}));

/** The check run a head carries once it passed, as the endpoint reports it. */
const PASSED = {
  name: "atomaton-check",
  status: "completed",
  conclusion: "success",
  external_id: "",
  completed_at: "2026-01-01T00:00:00Z",
};

/** The same, concluding a failure: the state a merge with its conflict markers in it is in. */
const FAILED = { ...PASSED, conclusion: "failure" };

/** Every read the child's merge makes, with the check on each head it is asked about. */
const CHILD_READS = [
  ...READY_READS.filter((rule) => !rule.match.includes("commits/abc123/check-runs")),
  { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [FAILED] }) },
  { match: ["commits/def456/check-runs"], stdout: JSON.stringify({ check_runs: [PASSED] }) },
  { match: ["actions/runs?head_sha=def456"], stdout: JSON.stringify({ workflow_runs: [] }) },
  { match: ["git/refs/heads/"], stdout: "" },
  ...CHILD_STATUSES,
];

/** The same reads with nothing on the head at all. */
const CHILD_READS_WITHOUT_CHECK = [
  ...READY_READS.filter((rule) => !rule.match.includes("commits/abc123/check-runs")),
  { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [] }) },
];

interface Answer {
  ok: boolean;
  error?: string;
  stage?: string;
  detail?: string;
  blockers?: string[];
  queueBlockers?: string[];
}

function run(
  rules: unknown[],
  request: { actor: "agent" | "machinery"; token?: string; expectedHead?: string; hold?: boolean },
  env: Record<string, string>,
): Answer {
  const script = `
    const { executeMerge } = await import(${JSON.stringify(SRC)});
    const request = ${JSON.stringify(request)};
    let answer;
    try {
      const r = executeMerge({
        repo: "o/r",
        number: 7,
        actor: request.actor,
        ...(request.token ? { token: request.token } : {}),
        ...(request.expectedHead ? { expectedHead: request.expectedHead } : {}),
        ...(request.hold ? { hold: () => true } : {}),
        throwOnFailure: (message) => { throw new Error(message); },
      });
      answer = { ok: true, stage: r.stage, detail: r.detail, blockers: r.readiness.blockers.map((b) => b.kind), queueBlockers: r.queueBlockers?.map((b) => b.kind) };
    } catch (error) {
      answer = { ok: false, error: String((error && error.message) || error) };
    }
    process.stdout.write(JSON.stringify(answer));
  `;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: { ...hermeticEnv(), ATOMATON_FAKE_GH: FAKE_GH_IMPL, FAKE_GH_RESPONSES: JSON.stringify(rules), ...env },
  });
  const out = proc.stdout.toString();
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString() || out}`);
  return JSON.parse(out) as Answer;
}

/** One test's own temp directories: a config to read, and a log the fake appends to. */
function fixture(config: Record<string, unknown> = {}): { configDir: string; log: string; calls: () => string[][]; cleanUp: () => void } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-execution-"));
  const configDir = makeConfigDir(config);
  const log = join(dir, "gh.log");
  return {
    configDir,
    log,
    calls: () =>
      readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as string[]),
    cleanUp: () => {
      removeTemp(dir);
      removeTemp(configDir);
    },
  };
}

const merged = (calls: string[][]): boolean => calls.some((argv) => argv.join(" ").includes("pr merge 7"));

describe("executeMerge", () => {
  /**
   * The invariant, as a test: a verdict that is not ready means the merge API is not
   * called, whatever the caller passed. Under the old shape this was a property of one
   * call site; here it is a property of the only call.
   */
  test("a pull request the gate refuses is never merged", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          // The branch conflicts with its base. Everything else about it is fine.
          {
            match: ["pr", "view", "7", "mergeStateStatus"],
            stdout: JSON.stringify({ mergeStateStatus: "DIRTY" }),
          },
          ...READY_READS.slice(1),
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "agent" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok).toBe(true);
      expect(answer.stage).toBe("not-ready");
      expect(answer.blockers).toEqual(["conflicting"]);
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });

  test("a ready pull request at another head than the expected one is not merged", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const rules = [
        { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
        ...READY_READS,
        { match: ["pr", "merge"], stdout: "" },
        { match: ["git/refs/heads/atomaton/issue-7"], stdout: "" },
      ];
      const env = { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log };
      const moved = run(rules, { actor: "agent", expectedHead: "def456" }, env);
      expect(moved.ok, moved.error).toBe(true);
      expect(moved.stage).toBe("refused");
      expect(merged(calls()), "the merge call was made anyway").toBe(false);

      // And the head that is expected is the one GitHub is held to.
      expect(run(rules, { actor: "agent", expectedHead: "abc123" }, env).stage).toBe("merged");
      expect(calls().find((argv) => argv.join(" ").includes("pr merge 7"))?.join(" ")).toContain("--match-head-commit abc123");
    } finally {
      cleanUp();
    }
  });

  test("a red required check is named to the merge queue even where `behind` hides it", () => {
    const { configDir, log, cleanUp } = fixture();
    try {
      const rules = [
        { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
        { match: ["pr", "view", "7", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "BEHIND" }) },
        { match: ["rules/branches/"], stdout: JSON.stringify([{ type: "required_status_checks", parameters: { required_status_checks: [{ context: "atomaton-check" }] } }]) },
        { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [{ name: "atomaton-check", status: "completed", conclusion: "failure" }] }) },
        ...READY_READS,
      ];
      const answer = run(rules, { actor: "agent" }, { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log });
      expect(answer.queueBlockers, answer.error).toContain("checks-failing");
      expect(answer.blockers).not.toContain("checks-failing");
    } finally {
      cleanUp();
    }
  });

  test("a pull request held for the merge queue is not merged, ready as it is", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const rules = [
        { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
        ...READY_READS,
        { match: ["pr", "merge"], stdout: "" },
      ];
      const answer = run(rules, { actor: "agent", hold: true }, { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log });
      expect(answer.stage, answer.error).toBe("held");
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });

  /**
   * #1149, as the property that matters: this path reads the thread, and a thread nobody
   * could read is a refusal rather than a merge. Before the judgment took the canonical
   * read, nothing here read the thread at all, so this case could not be written.
   */
  test("a thread that cannot be read refuses the merge, and nothing is merged", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...READY_READS.filter((rule) => !rule.match.includes("issues/7/comments")),
          { match: ["api", "issues/7/comments", "--paginate"], code: 1, stdout: "gh: server error" },
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "agent" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok).toBe(true);
      expect(answer.stage).toBe("not-ready");
      expect(answer.blockers).toEqual(["thread-unreadable"]);
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });

  test("a ready pull request is merged, the merged branch deleted, and the deploy dispatched", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...READY_READS,
          { match: ["pr", "merge"], stdout: "" },
          { match: ["git/refs/heads/atomaton/issue-7"], stdout: "" },
        ],
        { actor: "agent" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok, answer.error).toBe(true);
      expect(answer.stage).toBe("merged");
      const issued = calls();
      expect(merged(issued)).toBe(true);
      // `--merge`, never squash or rebase: the commit that ships is the one reviewed.
      expect(issued.find((argv) => argv.join(" ").includes("pr merge"))?.join(" ")).toContain("--merge");
      // The branch is gone, which is what lets the next piece of work on #7 take the
      // plain name again.
      expect(issued.some((argv) => argv.join(" ").includes("DELETE") && argv.some((a) => a.includes("atomaton/issue-7")))).toBe(true);
    } finally {
      cleanUp();
    }
  });

  /**
   * The verdict is about one head. GitHub enforces the comparison, so the fake stands in
   * for it: it refuses a merge that names the judged head, as it would after a push, and
   * accepts any other -- a call that stopped naming the head would merge and fail this.
   */
  test("a head that moved after the verdict is not merged", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...READY_READS,
          { match: ["pr", "merge", "--match-head-commit", "abc123"], code: 1, stdout: "Head branch was modified" },
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "agent" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok, answer.error).toBe(true);
      expect(answer.stage).toBe("refused");
      expect(answer.detail).toContain("Head branch was modified");
      // Nothing that follows a merge follows a refused one.
      expect(calls().some((argv) => argv.includes("DELETE"))).toBe(false);
    } finally {
      cleanUp();
    }
  });

  /**
   * The machinery's exemption, bounded by the pull request rather than by a path list: a
   * marked, bot-authored pull request whose head carries the provenance status written by
   * the Actions bot, and whose files the kind allows. The cases of the rule itself are in
   * `domain/delivery/auto-merge.test.ts`; these pin that the merge is wired through it.
   */
  const RELEASE_PR = {
    ...PR_VIEW,
    author: { is_bot: true, login: "app/github-actions" },
    body: "<!-- atomaton:auto-merge=release -->\n",
  };
  const VOUCHED = { context: "atomaton/auto-merge", state: "success", creator: { login: "github-actions[bot]" } };
  const STATUS_OK = { match: ["commits/abc123/statuses"], stdout: JSON.stringify([VOUCHED]) };
  const RELEASE_FILES = { match: ["pulls/7/files"], stdout: "[\"modified\",\"src/anything.ts\",\"\"]" };
  const withoutFiles = READY_READS.filter((rule) => !rule.match.includes("pulls/7/files"));

  test("the machinery merges a marked release pull request the Actions bot vouched for", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(RELEASE_PR) },
          RELEASE_FILES,
          ...withoutFiles,
          STATUS_OK,
          { match: ["pr", "merge"], stdout: "" },
          { match: ["git/refs/heads/"], stdout: "" },
        ],
        { actor: "machinery" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok, answer.error).toBe(true);
      expect(answer.stage, answer.detail).toBe("merged");
      expect(merged(calls())).toBe(true);
    } finally {
      cleanUp();
    }
  });

  /**
   * The deploy bridge follows the token, not the actor: a merge made with the workflow's
   * own token starts no `push` run, and a merge made with the update's personal token
   * does. A project naming its own deploy workflow is dispatched whatever it declares, so
   * the only thing these two differ in is whether the merge asked for the bridge.
   */
  const DEPLOYS = { deploy: { your_workflow: "deploy.yml" } };
  const dispatchedDeploy = (calls: string[][]): boolean =>
    calls.some((argv) => argv[0] === "workflow" && argv[1] === "run");

  test("a merge made with the workflow token dispatches the deploy, machinery's included", () => {
    const { configDir, log, calls, cleanUp } = fixture(DEPLOYS);
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(RELEASE_PR) },
          RELEASE_FILES,
          ...withoutFiles,
          STATUS_OK,
          { match: ["pr", "merge"], stdout: "" },
          { match: ["git/refs/heads/"], stdout: "" },
          { match: ["workflow"], stdout: "" },
        ],
        { actor: "machinery" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.stage, answer.detail).toBe("merged");
      expect(dispatchedDeploy(calls()), "a workflow-token merge starts no push run, so nothing else deploys").toBe(true);
    } finally {
      cleanUp();
    }
  });

  test("a merge made with the update's token does not dispatch the deploy: its merge is a push", () => {
    const { configDir, log, calls, cleanUp } = fixture(DEPLOYS);
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(CHILD_VIEW) },
          ...CHILD_READS.filter((rule) => !rule.match.includes("commits/abc123/check-runs")),
          { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [PASSED] }) },
          { match: ["pr", "merge"], stdout: "" },
          { match: ["workflow"], stdout: "" },
        ],
        { actor: "machinery", token: "update-token" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.stage, answer.detail).toBe("merged");
      expect(merged(calls())).toBe(true);
      expect(dispatchedDeploy(calls())).toBe(false);
    } finally {
      cleanUp();
    }
  });

  test("the machinery refuses a pull request with no marker, and merges nothing", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify({ ...RELEASE_PR, body: "" }) },
          RELEASE_FILES,
          ...withoutFiles,
          STATUS_OK,
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "machinery" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok, answer.error).toBe(true);
      expect(answer.stage).toBe("refused");
      expect(answer.detail).toContain("marker");
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });

  test("the machinery refuses a release merged with the update's token", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(RELEASE_PR) },
          RELEASE_FILES,
          ...withoutFiles,
          STATUS_OK,
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "machinery", token: "update-token" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.stage).toBe("refused");
      expect(answer.detail).toContain("workflow token");
      expect(merged(calls())).toBe(false);
    } finally {
      cleanUp();
    }
  });

  test("the machinery refuses when the statuses cannot be read", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(RELEASE_PR) },
          RELEASE_FILES,
          ...withoutFiles,
          { match: ["commits/abc123/statuses"], code: 1, stdout: "" },
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "machinery" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.stage).toBe("refused");
      expect(merged(calls())).toBe(false);
    } finally {
      cleanUp();
    }
  });

  /** A release merge against `statuses` as `gh api --paginate` wrote them. */
  const mergeWithStatuses = (rule: { match: string[]; stdout: string }) => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(RELEASE_PR) },
          RELEASE_FILES,
          ...withoutFiles,
          rule,
          { match: ["pr", "merge"], stdout: "" },
          { match: ["git/refs/heads/"], stdout: "" },
        ],
        { actor: "machinery" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      return { ...answer, merged: merged(calls()) };
    } finally {
      cleanUp();
    }
  };

  test("the machinery reads every page of the statuses", () => {
    const stdout = `${JSON.stringify([{ ...VOUCHED, context: "other" }])}${JSON.stringify([VOUCHED])}`;
    expect(mergeWithStatuses({ ...STATUS_OK, stdout }).merged).toBe(true);
  });

  test("a status with no creator is refused as unread, not as somebody else's", () => {
    for (const creator of [null, undefined]) {
      const answer = mergeWithStatuses({ ...STATUS_OK, stdout: JSON.stringify([{ ...VOUCHED, creator }]) });
      expect(answer.detail).toContain("who wrote");
      expect(answer.merged).toBe(false);
    }
  });

  test("statuses that are not a list are unread", () => {
    const answer = mergeWithStatuses({ ...STATUS_OK, stdout: JSON.stringify({ statuses: [VOUCHED] }) });
    expect(answer.detail).toContain("statuses could not be read");
    expect(answer.merged).toBe(false);
  });

  test("a status only an older head carries does not vouch for this one", () => {
    const answer = mergeWithStatuses({ match: ["commits/abc123/statuses"], stdout: "[]" });
    expect(answer.detail).toContain("no successful");
    expect(answer.merged).toBe(false);
  });

  /**
   * The machinery's second bound (#1436): the head has to have passed `atomaton-check`.
   *
   * On a pull request into the default branch the ruleset asks the same question, so this
   * is belt and braces there — but the definitions' half of an update is a pull request
   * into a work branch, and no ruleset covers that base. Without this, `checks: []` and a
   * clean merge state is all it takes, and the machinery would merge a tree whose
   * conflicted definitions are still carrying git's markers.
   */
  test("the machinery refuses a head no check has passed, and merges nothing", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(CHILD_VIEW) },
          ...CHILD_READS_WITHOUT_CHECK,
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "machinery", token: "update-token" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok, answer.error).toBe(true);
      expect(answer.stage).toBe("not-ready");
      // Nothing was ever started for this head, so no check is on its way: the blocker is
      // the one that says a person starts a validation, not the one that says wait.
      expect(answer.blockers).toEqual(["validation-not-started"]);
      expect(answer.detail).toContain("Atomaton Validate PR");
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });

  /**
   * A failed check is a refusal, and the same call merges the moment a later head has
   * passed — which is how a conflicted definitions merge finishes: the markers are
   * committed, the check on them is red, and a resolver's commit is what turns it green.
   * One path, two answers, and the second one is decided on the head it is asked about.
   */
  test("the machinery merges a definitions pull request once its head has passed, and the head it reads is the one it judges", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    const rules = [
      { match: ["pr", "view", "7", "isDraft,author"], attempt: 1, stdout: JSON.stringify(CHILD_VIEW) },
      {
        match: ["pr", "view", "7", "isDraft,author"],
        attempt: 2,
        stdout: JSON.stringify({ ...CHILD_VIEW, headRefOid: "def456" }),
      },
      ...CHILD_READS,
      { match: ["pr", "merge"], stdout: "" },
    ];
    try {
      const first = run(rules, { actor: "machinery", token: "update-token" }, {
        ATOMATON_MACHINERY_ROOT: configDir,
        FAKE_GH_LOG: log,
      });
      expect(first.stage, "a head whose check failed is not merged").toBe("not-ready");
      expect(first.blockers).toEqual(["checks-failing"]);
      expect(merged(calls())).toBe(false);

      const second = run(rules, { actor: "machinery", token: "update-token" }, {
        ATOMATON_MACHINERY_ROOT: configDir,
        FAKE_GH_LOG: log,
      });
      expect(second.ok, second.error).toBe(true);
      expect(second.stage, "the resolver's commit, once its check passed").toBe("merged");
      expect(merged(calls())).toBe(true);
    } finally {
      cleanUp();
    }
  });
});

describe("executeMerge on a frozen tree", () => {
  const FREEZE = { id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
  const WITH_FREEZE_ON_7 = [{ match: ["api", "issues/7/comments", "--paginate"], stdout: JSON.stringify([FREEZE]) }];

  test("a pull request whose own node is frozen is not merged, and the stage says so", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...WITH_FREEZE_ON_7,
          ...READY_READS.filter((rule) => !rule.match.includes("issues/7/comments")),
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "agent" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok).toBe(true);
      expect(answer.stage).toBe("frozen");
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });

  test("a pull request whose parent chain cannot be read is not merged", () => {
    const { configDir, log, calls, cleanUp } = fixture();
    try {
      const answer = run(
        [
          // A pull request's parent is the tag in its body, so that is the read that fails.
          { match: ["api", "issues/7", ".body"], notMatch: ["comments"], code: 1, stdout: "HTTP 403" },
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(PR_VIEW) },
          ...READY_READS,
          { match: ["pr", "merge"], stdout: "" },
        ],
        { actor: "agent" },
        { ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
      );
      expect(answer.ok).toBe(true);
      expect(merged(calls()), "the merge call was made anyway").toBe(false);
    } finally {
      cleanUp();
    }
  });
});
