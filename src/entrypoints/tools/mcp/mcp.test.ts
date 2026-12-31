import { describe, expect, test } from "bun:test";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
// The servers are spawned with the ambient environment, and inside an Atomaton run that
// includes the run's own `TYPE` and `NUMBER`. See `hermeticEnv`.
import { commentWrites, hermeticEnv, type FakeGhRule, linkHistoryRule, makeConfigDir, parentChain, removeTemp, runWithFakeGh, scriptPath } from "../../../entrypoints/machinery/testing/harness.ts";
import { WORKSPACE_PATH } from "../../../domain/work/workspace.ts";
import { DEFAULTS_FILE } from "../../../domain/machinery/machinery-layout.ts";
import { FETCH_BODY_FILE_BUDGET, fetchBodyPath } from "./lib/fetch-body.ts";

const SCRIPTS_DIR = join(process.cwd(), "src/entrypoints/tools/mcp");
import { FAKE_GH_IMPL } from "../../../entrypoints/machinery/testing/fake-gh-env.ts";
import { fakeGhEnv, rootPullReads } from "../../../entrypoints/machinery/testing/fake-gh-env.ts";
import { readers } from "../../../adapters/github/thread.ts";
import { turnEvents, runComing } from "../../../domain/work/thread.ts";
import { parseCommentCommand } from "../../../domain/work/comment-command.ts";
import { AWAITS_TAG, DISPATCH_TAG, HOLD_TAG, LAUNCH_GATE_TAG, ORIGIN_AGENT_TAG, TOOK_TAG, UNFINISHED_LIFTED_TAG, UNFINISHED_TAG, WAITING_ISSUE_TAG, proseOnly } from "../../../adapters/github/tags.ts";
import { requestEntryOfBody } from "../../../adapters/github/request-thread.ts";
import { requestOf, waitingForChecks } from "../../../domain/work/request.ts";

/**
 * Point this server's `gh` at the fake, and leave the real one unusable.
 *
 * PATH cannot carry this on Windows -- see `ghCommand` in `adapters/github/gh.ts`. It was tried
 * here too, and the way it failed was to reach the real CLI with the developer's own
 * credentials: a GraphQL fixture in this file was answered by GitHub itself.
 */
function fakeGhSeam(): Record<string, string> {
  return {
    ATOMATON_FAKE_GH: FAKE_GH_IMPL,
    GH_TOKEN: "fake-gh-must-be-used",
    GITHUB_TOKEN: "fake-gh-must-be-used",
  };
}

/**
 * The two answers the fake has to give a write that is VERIFIED (#1127).
 *
 * `create_pr` and `check_merge_readiness` write the validation hold and the "nobody is
 * scheduled" notice through `commentOnVerified`, which posts with `gh api` — the id the
 * POST answers with is what makes a read-back possible — then fetches that comment and
 * compares the body with the one it wrote. So a fixture for either needs the POST
 * answered with an id, and the read answered with what the write just carried:
 * `echoLastBody`, the fake's spelling of "GitHub kept what you posted" — the body is
 * composed per run, so nothing else could answer it.
 *
 * Two posts on one pull request share `echoLastBody` safely: each read follows its own
 * write, so the most recent write in the log at that moment is the one being checked.
 *
 * Spread these BEFORE a broader `api issues/<n>` rule: the fake takes the first match,
 * and the POST path contains that needle.
 */
function confirmedComment(number: number, id = 9001): { match: string[]; stdout?: string; echoLastBody?: boolean }[] {
  return [
    { match: ["api", `issues/${number}/comments`, "--method", "POST"], stdout: String(id) },
    { match: ["api", `issues/comments/${id}`, ".body"], echoLastBody: true },
  ];
}

/**
 * The two reads `launch_sub_agent` makes about its own issue before it dispatches
 * anything (#1283): whether the parent is still open, and what its thread says.
 *
 * Answers "open, and nothing has concluded" — the shape every ordinary launch is
 * tested against. A test that wants one of these to refuse replaces it.
 *
 * List these BEFORE a broader `["api", "issues"]` rule: the state read is
 * `repos/<owner>/<repo>/issues/<n>` and the thread read is the same path plus
 * `/comments`, and both needles appear in both paths. The `notMatch` is what keeps the
 * state rule from answering the thread read with an object no comment list can be made
 * of.
 */
function launchableParent(number: number): FakeGhRule[] {
  return [
    { match: ["api", `issues/${number}`], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
    { match: ["api", `issues/${number}/comments`], stdout: "[]" },
    // The parent has no branch on origin, so the launch is not held for CI and dispatches as it always did.
    { match: ["api", `git/ref/heads/atomaton/issue-${number}`], code: 1, stderr: "gh: Not Found (HTTP 404)" },
  ];
}

/**
 * The bodies of the comments the server POSTED with `gh api`, which is how a confirmed
 * write goes out: `-f body=<text>`.
 */
function postedBodies(calls: string[][]): string[] {
  return calls
    .filter((argv) => argv[0] === "api" && argv.includes("POST"))
    .map((argv) => (argv[argv.indexOf("-f") + 1] ?? "").replace(/^body=/, ""));
}

/**
 * What `issueLinks` reads for one issue: its sub-issues, and its pull requests (#1283).
 *
 * A close asks this now, beside the branch and the destination, because an issue that
 * still holds an open child nobody started is not complete. The needle is
 * `number=<n>`, which only `issueLinks` sends — `parentIssueOf`'s query is
 * `num=<n>`, so a fixture that wants one of them to fail and not the other can still
 * say so.
 *
 * List these BEFORE a bare `["graphql"]` rule: the fake takes the first rule whose
 * needles all appear in the argv, and both reads are `gh api graphql`.
 */
function issueLinksGraphql(
  number: number,
  opts: {
    children?: { number: number; state?: string; stateReason?: string; labels?: string[] }[];
    /** Who the issue is under (its history replays to it); `"unread"` leaves its own history unanswered. */
    parent?: number | null | "unread";
  } = {},
): FakeGhRule[] {
  const children = opts.children ?? [];
  const parent = opts.parent ?? null;
  // The query names the candidates; each one's state, labels and place are its own
  // history's answer, and a batched read is answered by ONE rule, so merge them.
  const rules: FakeGhRule[] =
    parent === "unread" ? [] : parent === null ? [linkHistoryRule(number, null)] : parentChain(number, parent);
  if (children.length > 0) {
    const repository: Record<string, unknown> = {};
    for (const child of children) {
      const rule = linkHistoryRule(child.number, number, {
        title: `sub-issue ${child.number}`,
        state: child.state ?? "OPEN",
        stateReason: child.stateReason ?? null,
        labels: child.labels ?? [],
      });
      Object.assign(repository, JSON.parse(rule.stdout ?? "{}").data.repository);
    }
    rules.push({
      match: ["graphql", `n${children[0]!.number}: issueOrPullRequest(number: ${children[0]!.number})`],
      stdout: JSON.stringify({ data: { repository } }),
    });
  }
  rules.push({
    match: ["graphql", `number=${number}`],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: children.map((child) => ({ number: child.number })) },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  });
  return rules;
}

/**
 * No sub-issue and no pull request under `number`. A dispatch onto an issue reads this first
 * and starts nobody when it cannot (#2083), so a test that expects a start has to answer it.
 * The links query only: for the history of `number` itself, the test's own rules answer, and
 * a test with none lists all of `issueLinksGraphql(number)` instead.
 */
function nothingUnder(number: number): FakeGhRule {
  return issueLinksGraphql(number).at(-1)!;
}

/**
 * The `gh` calls a tool call made, counted by what each one reads or writes, from a
 * `FAKE_GH_LOG`. `pr view` costs GraphQL points and so do the `graphql` ones.
 */
function ghCallsIn(ghLog: string): Record<string, number> {
  const kinds: [string, (argv: string[]) => boolean][] = [
    ["pr view", (argv) => argv[0] === "pr" && argv[1] === "view"],
    ["graphql", (argv) => argv.includes("graphql")],
    ["comments", (argv) => argv.some((a) => /\/comments(\/\d+)?$/.test(a))],
  ];
  const counts: Record<string, number> = { total: 0, "pr view": 0, graphql: 0, comments: 0 };
  for (const line of readFileSync(ghLog, "utf8").trim().split("\n")) {
    const argv = JSON.parse(line) as string[];
    counts.total! += 1;
    const kind = kinds.find(([, is]) => is(argv));
    if (kind) counts[kind[0]]! += 1;
  }
  return counts;
}

/**
 * Send one JSON-RPC request to a server and resolve its first response line.
 *
 * `timeoutMs` is a parameter rather than a fixed five seconds because how long a
 * server takes to answer `initialize` is a property of that server, not of this
 * harness. Every server answers well inside the default now, including `search.ts`,
 * which used to answer in minutes and had no test for that reason.
 */
function sendRequest(
  script: string,
  request: Record<string, unknown>,
  env: Record<string, string> = {},
  cwd = process.cwd(),
  extraArgs: string[] = [],
  timeoutMs = 5000,
): Promise<any> {
  return new Promise((resolve, reject) => {
    // An absolute path is a script the test wrote rather than one under `src/` —
    // the entry that deliberately does NOT harden itself, which no shipped program is.
    const path = isAbsolute(script) ? script : `${SCRIPTS_DIR}/${script}`;
    const child = spawn("bun", ["run", path, ...extraArgs], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ...env },
      cwd,
    });
    let out = "";
    child.stdout.on("data", (d) => (out += d.toString()));
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`timed out waiting for response from ${script}`));
    }, timeoutMs);
    child.stdout.on("data", () => {
      const line = out.split("\n").find((l) => l.trim());
      if (line) {
        clearTimeout(timer);
        child.kill();
        try {
          resolve(JSON.parse(line));
        } catch (e) {
          reject(e);
        }
      }
    });
    child.stdin.write(JSON.stringify(request) + "\n");
  });
}

const INIT_PARAMS = {
  protocolVersion: "2024-11-05",
  capabilities: {},
  clientInfo: { name: "test-client", version: "1.0.0" },
};

const INIT_REQUEST = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: INIT_PARAMS,
};

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

/**
 * Git's answer as the bytes git wrote.
 *
 * `git()` decodes as UTF-8 and trims, which is exactly what must not happen to a binary
 * file: a round trip through a string is how a test ends up asserting the mangled bytes
 * it caused rather than the ones git held.
 */
function gitBytes(cwd: string, ...args: string[]): Buffer {
  return execFileSync("git", args, { cwd });
}

function makeRemoteBranchFixture(): { root: string; seed: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-sync-branch-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--bare", "--initial-branch=atomaton/issue-1", remote);
  git(root, "init", "--initial-branch=atomaton/issue-1", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "atomaton/issue-1");
  git(root, "clone", "--branch", "atomaton/issue-1", remote, work);
  return { root, seed, work };
}

function advanceRemote(seed: string): string {
  writeFileSync(join(seed, "value.txt"), "two\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "remote update");
  git(seed, "push", "origin", "atomaton/issue-1");
  return git(seed, "rev-parse", "HEAD");
}

/**
 * A machinery root whose agent definitions are exactly `names`.
 *
 * The tool servers resolve the definitions through `ATOMATON_MACHINERY_ROOT`, which the
 * runner sets to the moved machinery tree. The tests that check a name point it at one
 * of these instead, so the roster is the test's rather than whatever this checkout holds
 * — a name accepted because the repository happens to define it proves nothing.
 *
 * The root carries a `config.yaml` too: a dispatch reads its labels and its base branch
 * from it, and that read is not what these tests are about.
 */
function machineryRootWithAgents(names: string[]): string {
  const root = makeConfigDir({});
  const dir = join(root, ".github/atomaton/agent-definitions");
  mkdirSync(dir, { recursive: true });
  for (const name of names) writeFileSync(join(dir, `${name}.md`), `---\nname: ${name}\n---\n`);
  return root;
}

/** GitHub's own answer to a credential without `workflows` permission (#799). */
const GITHUB_WORKFLOWS_REFUSAL =
  "refusing to allow a GitHub App to create or update workflow '.github/workflows/x.yml' without 'workflows' permission";

/**
 * A bare remote that refuses every push, in GitHub's own words for a credential that may
 * not write the path the commit touches.
 *
 * A `pre-receive` hook rather than a stand-in for `git push`: what the classification in
 * `lib/github/git.ts` reads is the remote's own answer, and a fake would answer with
 * whatever the test expected, proving only that it did.
 */
function refusePushesAsGitHub(root: string): void {
  const hooks = join(root, "remote.git", "hooks");
  mkdirSync(hooks, { recursive: true });
  const hook = join(hooks, "pre-receive");
  writeFileSync(hook, `#!/bin/sh\necho "${GITHUB_WORKFLOWS_REFUSAL}" >&2\nexit 1\n`);
  chmodSync(hook, 0o755);
}

/**
 * A repository with a base branch and a work branch cut from it, which is the shape
 * `merge_base_into_branch` exists for: `main` moves, and `atomaton/issue-1` has to take
 * it in.
 */
function makeMergeBaseFixture(): { root: string; seed: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-merge-base-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--bare", "--initial-branch=main", remote);
  git(root, "init", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "shared.txt"), "one\n");
  writeFileSync(join(seed, "README.md"), "readme\n");
  git(seed, "add", ".");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "main");
  git(root, "clone", remote, work);
  git(work, "config", "user.name", "Atomaton Test");
  git(work, "config", "user.email", "atomaton@example.com");
  git(work, "checkout", "-b", "atomaton/issue-1");
  writeFileSync(join(work, "work.txt"), "the work\n");
  git(work, "add", "work.txt");
  git(work, "commit", "-m", "the work");
  git(work, "push", "-u", "origin", "atomaton/issue-1");
  return { root, seed, work };
}

/** A commit on `main` in the seed clone, pushed. Returns its sha. */
function commitOnMain(seed: string, file: string, content: string): string {
  git(seed, "checkout", "main");
  writeFileSync(join(seed, file), content);
  git(seed, "add", file);
  git(seed, "commit", "-m", `base change to ${file}`);
  git(seed, "push", "origin", "main");
  return git(seed, "rev-parse", "HEAD");
}

/** A commit on the work branch in the work clone, pushed. Returns its sha. */
function commitOnWork(work: string, file: string, content: string): string {
  writeFileSync(join(work, file), content);
  git(work, "add", file);
  git(work, "commit", "-m", `work change to ${file}`);
  git(work, "push", "origin", "atomaton/issue-1");
  return git(work, "rev-parse", "HEAD");
}

/**
 * The same shape, checked out the way a run's own checkout leaves it: depth 1.
 *
 * `file://` rather than a plain path, because `git clone` ignores `--depth` for a local
 * path and hardlinks the objects instead — a fixture that came out complete would be
 * testing nothing (#372). The work branch is made and pushed in the seed first, because
 * a depth-1 clone has to be told which branch to fetch.
 */
function makeShallowMergeBaseFixture(): { root: string; seed: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-shallow-merge-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--bare", "--initial-branch=main", remote);
  git(root, "init", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "shared.txt"), "one\n");
  writeFileSync(join(seed, "README.md"), "readme\n");
  git(seed, "add", ".");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "main");
  git(seed, "checkout", "-b", "atomaton/issue-1");
  writeFileSync(join(seed, "work.txt"), "the work\n");
  git(seed, "add", "work.txt");
  git(seed, "commit", "-m", "the work");
  git(seed, "push", "-u", "origin", "atomaton/issue-1");
  git(root, "clone", "--depth=1", "--branch", "atomaton/issue-1", `file://${remote}`, work);
  git(work, "config", "user.name", "Atomaton Test");
  git(work, "config", "user.email", "atomaton@example.com");
  return { root, seed, work };
}

/** The three byte strings `logo.bin` takes: base, the parent's, and this run's. A NUL
 * byte in each, so git and every tool here agree the file is binary. */
const BASE_LOGO = Buffer.from([0, 1, 2, 3]);
const PARENT_LOGO = Buffer.from([0, 1, 2, 3, 1]);
const RUN_LOGO = Buffer.from([0, 9, 9, 9]);

/**
 * The shape of #360: a sub-issue's run is checked out on the base branch, and the
 * branch its work has to land on — its parent's — has moved since.
 *
 * `main` and `atomaton/issue-149` disagree about `diverged.ts`, which is the file that
 * made the checkout refuse; `parent-only.ts` is the parent's work, which the run has
 * never seen and must not lose. The run's clone is depth 1, the way the runner leaves
 * it.
 *
 * `logo.bin` is #381: a file that cannot hold git's markers, so the run's version of it
 * is reachable only through the index once both sides have changed it. The parent's
 * bytes are here and `main`'s are not touched again, which leaves the run's edit and the
 * parent's edit as the two sides of the conflict.
 */
function makeStackedRunFixture(): { root: string; seed: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-stacked-run-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--bare", "--initial-branch=main", remote);
  git(root, "init", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "diverged.ts"), "base\n");
  writeFileSync(join(seed, "touched.ts"), "one\n");
  writeFileSync(join(seed, "logo.bin"), BASE_LOGO);
  git(seed, "add", ".");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "main");

  // The parent's branch, carrying work `main` has not got.
  git(seed, "checkout", "-b", "atomaton/issue-149");
  writeFileSync(join(seed, "diverged.ts"), "parent\n");
  writeFileSync(join(seed, "parent-only.ts"), "the parent's work\n");
  writeFileSync(join(seed, "logo.bin"), PARENT_LOGO);
  git(seed, "add", ".");
  git(seed, "commit", "-m", "the parent's work");
  git(seed, "push", "-u", "origin", "atomaton/issue-149");

  // And `main` moves on in the same file, which is what makes the two bases disagree.
  // `logo.bin` is left alone here, so the two sides of it are the parent's and the run's.
  git(seed, "checkout", "main");
  writeFileSync(join(seed, "diverged.ts"), "main\n");
  git(seed, "commit", "-am", "main moves on");
  git(seed, "push", "origin", "main");

  git(root, "clone", "--depth=1", "--branch", "main", `file://${remote}`, work);
  git(work, "config", "user.name", "Atomaton Test");
  git(work, "config", "user.email", "atomaton@example.com");
  return { root, seed, work };
}

/** The environment those runs have: issue #1, whose parent is #149, on no branch yet. */
function stackedRunEnv(dir: string): Record<string, string> {
  return {
    TYPE: "issue",
    NUMBER: "1",
    BRANCH: "",
    ATOMATON_OPS_LOG: join(dir, "ops.log"),
    FAKE_GH_LOG: join(dir, "gh.log"),
    ...fakeGhSeam(),
    FAKE_GH_RESPONSES: JSON.stringify([
      ...parentChain(1, 149),
      { match: ["matching-refs"], stdout: "[]" },
      // #149's branch has no landing of its own: the branch #149 owns is the cut point itself.
      { match: ["head=owner:atomaton/issue-149"], stdout: "[]" },
      { match: ["pr", "list"], stdout: "[]" },
      { match: ["workflow", "run"], stdout: "" },
    ]),
  };
}

/**
 * The environment a merge needs on an issue run with no `config.yaml` beside it.
 *
 * `parentIssueOf` is asked whether #1 is a sub-issue (it is not, so the base is the
 * configured base branch, which is empty) and the default branch then has to be named,
 * because `merge_base_into_branch` has to have something to fetch from.
 */
function mergeBaseEnv(dir: string, extra: Record<string, string> = {}): Record<string, string> {
  return {
    TYPE: "issue",
    NUMBER: "1",
    BRANCH: "atomaton/issue-1",
    ATOMATON_OPS_LOG: join(dir, "ops.log"),
    FAKE_GH_LOG: join(dir, "gh.log"),
    ...fakeGhSeam(),
    FAKE_GH_RESPONSES: JSON.stringify([
      linkHistoryRule(1, null),
      { match: ["repo", "view"], stdout: JSON.stringify({ defaultBranchRef: { name: "main" } }) },
      { match: ["pr", "list"], stdout: "[]" },
    ]),
    ...extra,
  };
}

/** Every `logOp` entry this run wrote, in order. */
function opsLog(dir: string): Record<string, unknown>[] {
  const path = join(dir, "ops.log");
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

describe("the serve boundary and the hardening record", () => {
  /**
   * A server whose source the test wrote, because every program under `src/` calls
   * `hardenCredentialHolder` at startup — the one that does not is `shell`, and it is
   * exempt at its serve call rather than an entry that forgot.
   *
   * `hardens: false` is therefore the case the record exists for, and `hardens: true`
   * is the control that makes the refusal a statement about the missing call rather
   * than about the fixture.
   */
  function fixtureServer(hardens: boolean): string {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-serve-"));
    const url = (from: string) => pathToFileURL(join(process.cwd(), from)).href;
    writeFileSync(
      join(dir, "server.ts"),
      `import { buildMcpTools, defineMcpTool, serveMcpServer, z } from ${JSON.stringify(url("src/adapters/mcp/mcp-tool.ts"))};
import { hardenCredentialHolder } from ${JSON.stringify(url("src/entrypoints/tools/lib/harden.ts"))};

function log(message: string): void {
  console.error(\`[fixture] \${message}\`);
}

${hardens ? "hardenCredentialHolder(log);" : "// Deliberately not hardened: this fixture is the entry that forgot."}

const { tools, dispatch } = buildMcpTools([
  defineMcpTool({
    name: "echo",
    description: "Return the text it was given.",
    schema: z.object({ text: z.string() }),
    handler: (args) => args.text,
  }),
]);

await serveMcpServer({ name: "fixture-mcp", version: "1.0.0", tools, dispatch, log });
`,
    );
    return dir;
  }

  function call(dir: string): Promise<any> {
    return sendRequest(join(dir, "server.ts"), {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "echo", arguments: { text: "hello" } },
    });
  }

  test("a server that never hardened itself answers nothing, and names the call it owes", async () => {
    const dir = fixtureServer(false);
    try {
      const response = await call(dir);
      expect(response.result.isError).toBe(true);
      const text = response.result.content[0].text as string;
      expect(text).toContain("tools/lib/harden.ts");
      expect(text, "and when it should have been called").toContain("at startup");
    } finally {
      removeTemp(dir);
    }
  });

  test("the same server answers once it has hardened itself", async () => {
    const dir = fixtureServer(true);
    try {
      const response = await call(dir);
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(response.result.content[0].text).toBe("hello");
    } finally {
      removeTemp(dir);
    }
  });
});

describe("mcp/github.ts", () => {
  test("initialize returns server info", async () => {
    const r = await sendRequest("github.ts", {
      jsonrpc: "2.0", id: 1, method: "initialize", params: INIT_PARAMS,
    });
    expect(r.result.serverInfo.name).toBe("atomaton-github-mcp");
  });

  test("tools/list exposes the expected tool set", async () => {
    const r = await sendRequest("github.ts", {
      jsonrpc: "2.0", id: 2, method: "tools/list", params: {},
    });
    const names = r.result.tools.map((t: { name: string }) => t.name);
    for (const tool of ["create_sub_issue", "create_root_issue", "create_pr", "update_pr", "get_issue", "search_remote_code", "get_pr_diff", "sync_branch", "merge_base_into_branch", "list_workflow_runs", "get_workflow_run", "get_job_log"]) {
      expect(names).toContain(tool);
    }
  });

  /**
   * `get_pr_diff` answers with where the diff was saved and what it comes to, not with the
   * diff: a result is resent on every later turn of a session, and the caller reads a few
   * files of a diff rather than all of it. Driven through the real server against the
   * per-file fallback — the shape a diff past GitHub's 20,000-line ceiling arrives in —
   * because that reassembly is what a summary could silently count wrongly.
   */
  describe("get_pr_diff saves the diff and answers with its path", () => {
    const PR = 771923;
    const SAVED = join(WORKSPACE_PATH, "pr-diffs", `owner-repo-pr-${PR}.diff`);

    /** The 406 for the diff read, then the per-file patches it is assembled from. */
    const ASSEMBLED = [
      {
        match: ["api", "pulls/771923", "Accept: application/vnd.github.v3.diff"],
        code: 1,
        stdout: "gh: Sorry, the diff exceeded the maximum number of lines (20000) (HTTP 406)",
      },
      {
        match: ["api", "pulls/771923/files"],
        stdout: [
          JSON.stringify({ filename: "src/a.ts", patch: "@@ -1 +1 @@\n-old\n+new" }),
          // A rename: `a/` is the path the file had, `b/` the one it has.
          JSON.stringify({ filename: "src/b.ts", previous_filename: "src/old-b.ts", patch: "@@ -1 +1 @@\n-x\n+y" }),
        ].join("\n"),
      },
    ];

    function callDiff(rules: unknown[], id = 900): Promise<any> {
      return sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id, method: "tools/call", params: { name: "get_pr_diff", arguments: { pull_number: PR } } },
        { ...fakeGhSeam(), FAKE_GH_RESPONSES: JSON.stringify(rules) },
      );
    }

    test("the result is the path and the counts, and the diff is on disk", async () => {
      try {
        const response = await callDiff(ASSEMBLED);
        expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
        const text = response.result.content[0].text as string;
        expect(JSON.parse(text)).toEqual({
          saved_to: SAVED,
          files_changed: 2,
          insertions: 2,
          deletions: 2,
          truncated: false,
          dropped: 0,
        });
        // Neither the diff nor a truncation marker is in the result: what used to fill the
        // session is gone from it, and the file is where the whole of it lives.
        expect(text).not.toContain("@@ -1 +1 @@");
        expect(text).not.toContain("+new");
        expect(text).not.toContain("dropped from the end");
        const file = readFileSync(SAVED, "utf8");
        expect(file).toContain("diff --git a/src/a.ts b/src/a.ts");
        expect(file).toContain("diff --git a/src/old-b.ts b/src/b.ts");

        // And the premise of saving it there: `read` — the tool the caller does have —
        // opens the workspace, so what this wrote is a file its own reader can open.
        const read = await sendRequest(
          "files.ts",
          { jsonrpc: "2.0", id: 905, method: "tools/call", params: { name: "read", arguments: { path: SAVED } } },
          {},
          process.cwd(),
          ["--mode", "readonly"],
        );
        expect(read.result.isError, read.result.content?.[0]?.text).toBeFalsy();
        expect(read.result.content[0].text).toContain("diff --git a/src/a.ts b/src/a.ts");
      } finally {
        rmSync(SAVED, { force: true });
      }
    }, 30_000);

    test("a second call overwrites the file with the diff as it is then", async () => {
      try {
        await callDiff(ASSEMBLED, 901);
        const later = [{ match: ["api", "pulls/771923"], stdout: "diff --git a/only.ts b/only.ts\n+one" }];
        const second = await callDiff(later, 902);
        expect(JSON.parse(second.result.content[0].text).files_changed).toBe(1);
        expect(readFileSync(SAVED, "utf8")).toBe("diff --git a/only.ts b/only.ts\n+one");
      } finally {
        rmSync(SAVED, { force: true });
      }
    }, 30_000);

    test("a pull request with no change is an empty file and zeroes", async () => {
      try {
        const response = await callDiff([{ match: ["api", "pulls/771923"], stdout: "" }], 903);
        expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(response.result.content[0].text)).toEqual({
          saved_to: SAVED,
          files_changed: 0,
          insertions: 0,
          deletions: 0,
          truncated: false,
          dropped: 0,
        });
        expect(readFileSync(SAVED, "utf8")).toBe("");
      } finally {
        rmSync(SAVED, { force: true });
      }
    }, 30_000);

    test("a refusal that is not the size ceiling is the tool error it always was", async () => {
      const refusal = [
        { match: ["api", "pulls/771923", "Accept: application/vnd.github.v3.diff"], code: 1, stdout: "gh: Not Found (HTTP 404)" },
      ];
      const response = await callDiff(refusal, 904);
      expect(response.result.isError).toBe(true);
      const why = response.result.content[0].text as string;
      // The read named, then GitHub's own words — the same `mcpFail(read.why)` as before.
      expect(why).toContain("gh api repos/owner/repo/pulls/771923 (diff)");
      expect(why).toContain("HTTP 404");
      // And a read that did not happen leaves no file behind it.
      expect(existsSync(SAVED)).toBe(false);
    }, 30_000);
  });

  test("sync_branch fast-forwards a clean branch from origin", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();

    try {
      const remoteHead = advanceRemote(seed);

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "sync_branch", arguments: {} } },
        { BRANCH: "atomaton/issue-1" },
        work,
      );
      const result = JSON.parse(response.result.content[0].text) as { status: string; behind: number };
      expect(result).toMatchObject({ status: "fast_forwarded", behind: 1 });
      expect(git(work, "rev-parse", "HEAD")).toBe(remoteHead);
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  /**
   * #1065: a branch that was never published has no remote tip to be compared against,
   * and the counts used to come back 0/0 — which reads as "in sync" and left a branch
   * with nothing on origin looking synchronized.
   */
  test("sync_branch reports a missing remote branch without counts it did not measure", async () => {
    const { root, work } = makeRemoteBranchFixture();
    try {
      // Local, and never pushed: the remote has no `atomaton/issue-2` at all.
      git(work, "checkout", "-b", "atomaton/issue-2");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "sync_branch", arguments: {} } },
        { BRANCH: "atomaton/issue-2" },
        work,
      );
      const result = JSON.parse(response.result.content[0].text) as { status: string; ahead: unknown; behind: unknown };
      expect(result.status).toBe("remote_missing");
      expect(result.ahead, "0 is a measurement, and this branch took none").not.toBe(0);
      expect(result.behind, "0 is a measurement, and this branch took none").not.toBe(0);
      expect(result.ahead).toBeNull();
      expect(result.behind).toBeNull();
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  test("create_pr rejects an unsynchronized HEAD without pushing", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    try {
      advanceRemote(seed);
      const localHead = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 4,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        { BRANCH: "atomaton/issue-1" },
        work,
      );
      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("Call sync_branch");
      expect(git(work, "rev-parse", "HEAD")).toBe(localHead);
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  /**
   * The base is the tree's, not the caller's. A sub-issue's pull request targets its
   * parent's branch so the parent's work accumulates in one place; the branch is read
   * from GitHub's own sub-issue link, and the resolved value comes back as `base`.
   */
  test("create_pr aims a sub-issue's pull request at its parent's branch", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-pr-"));
    const log = join(dir, "gh.log");
    try {
      // The parent branch has to exist on the remote: `stackedPrBase` checks with
      // `ls-remote` and falls back to the base branch when it is not there.
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 5,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // #1 is a sub-issue of #12, and #12's branch is the base.
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text).base).toBe("atomaton/issue-12");
      const created = readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as string[])
        .find((argv) => argv.includes("pr") && argv.includes("create"));
      expect(created, "the parent's branch is the base, and nothing else is").toContain("atomaton/issue-12");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * Who opened the pull request, said in the body where a reader can see it. The
   * hidden `atomaton:origin-agent` tag was the only copy, and a tag is invisible
   * in every place a person reads the thread — and it is the routing input when a
   * review sends the pull request back: the agent `Opened by` names is the one
   * that fixes the findings.
   */
  test("create_pr writes the agent that opened it into the pull request body", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-opened-by-"));
    const log = join(dir, "gh.log");
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 21, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_URL: "https://github.com/owner/repo/actions/runs/42",
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const created = readFileSync(log, "utf8").trim().split("\n")
        .map((line) => JSON.parse(line) as string[])
        .find((argv) => argv.includes("pr") && argv.includes("create"));
      const body = created?.[created.indexOf("--body") + 1] ?? "";
      expect(body).toContain("_Opened by [`engineer`](https://github.com/owner/repo/actions/runs/42)_");
      // The hidden tag stays; the visible line is beside it, not instead of it.
      expect(body).toContain("<!-- atomaton:origin-agent=engineer -->");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The comment this run ends on is recorded, so the machinery's footer goes onto
   * it instead of onto a second, content-free comment beside it — and the run's
   * tokens reach the metrics report, which counts token lines off comment bodies
   * and never saw them from these runs before. Recorded only when the session
   * actually ends here: a failed validation dispatch keeps it open, and the record
   * must not outlive the run it is about.
   */
  test("create_pr records the comment it ends the run on, and only when the session ends", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-ending-comment-"));
    const log = join(dir, "gh.log");
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 22, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_RUN_URL: "https://github.com/owner/repo/actions/runs/42",
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1#issuecomment-777" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const recorded = JSON.parse(readFileSync(join(dir, "ending-comment.json"), "utf8"));
      expect(recorded).toEqual({ commentId: "777", node: "1" });
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * A failed validation dispatch keeps the session open — the model gets another
   * turn and may still write prose of its own. Nothing is recorded, so the footer
   * cannot land on the confirmation comment while the run goes on.
   */
  test("create_pr records nothing when validation did not dispatch", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-ending-comment-"));
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 23, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ...fakeGhSeam(),
          // The read-back answers with the body just written, which the fake finds in its
          // own log -- so a fixture that verifies a write needs one.
          FAKE_GH_LOG: join(dir, "gh.log"),
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], code: 1 },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text) as { validation_dispatched: boolean; note?: string };
      expect(answer.validation_dispatched).toBe(false);
      // No tool in the run can recover this: this branch holds its final commit, so
      // `commit_and_push` dispatches nothing (#1229), and readiness only reads. The note
      // says so and names the person's route instead.
      expect(answer.note).toContain("check_merge_readiness only reads");
      expect(answer.note).toContain("validation-not-started");
      expect(answer.note).toContain("Atomaton Validate PR");
      expect(answer.note).not.toContain("Retry with commit_and_push");
      const recorded = existsSync(join(dir, "ending-comment.json"));
      expect(recorded, "a run that continues leaves no record behind").toBe(false);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The dispatch that failed on #1229 was landing in a window where the calls around it
   * were failing too — three consecutive `gh pr create` calls answered
   * `GraphQL: Something went wrong`, and the fourth, about twenty seconds later, worked.
   * A refusal of the dispatch is the one failure `create_pr` cannot leave to the caller's
   * next call: the pull request exists, so the honest answer would be a success with no
   * CI and no agent behind it. So it asks again, and here the second ask is the one that
   * lands.
   */
  test("create_pr's validation dispatch is retried by dispatchPrValidation before it gives up", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-pr-dispatch-retry-"));
    const log = join(dir, "gh.log");
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 25, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          ATOMATON_RUN_URL: "https://github.com/owner/repo/actions/runs/42",
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            // The first ask is refused, the way the GitHub window refused it; the second
            // is accepted.
            { match: ["workflow", "run"], attempt: 1, code: 1, stdout: "gh: Something went wrong (HTTP 502)" },
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1#issuecomment-777" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text).validation_dispatched).toBe(true);
      const dispatched = readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as string[])
        .filter((argv) => argv[0] === "workflow" && argv[1] === "run");
      expect(dispatched, "the refusal, then the attempt that landed").toHaveLength(2);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * `create_pr` PARKS the turn (#351). The session ends inside the call and the work
   * it started runs on the pull request, so the node keeps its `atomaton/in-progress`
   * label until the merge route re-invokes it — the same treatment `launch_sub_agent`'s
   * children get. The park itself is read from the thread now (the pull request is open
   * under the node, #1118); this entry is the record of what the run did, and it is
   * what the log's two dispatch names are for.
   *
   * The parked entry is NOT a `"op":"dispatch"` entry either: the trail says whether the
   * dispatch was work started under the node or this node's chain carried on, and a run
   * that wrote both would be both at once.
   */
  test("create_pr parks the turn on the validation it dispatched", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-parked-pr-"));
    const log = join(dir, "gh.log");
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 24, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          ATOMATON_RUN_URL: "https://github.com/owner/repo/actions/runs/42",
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1#issuecomment-777" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text).validation_dispatched).toBe(true);

      // What the thread says from here: a request for the named reviewer, waiting on the
      // head's checks, which the hold alone would not say.
      const posted = readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as string[])
        .flatMap((argv) => argv.filter((arg) => arg.startsWith("body=") && arg.includes("atomaton:hold=validation")));
      expect(posted).toHaveLength(1);
      const comment = { id: 9, body: posted[0]!.slice("body=".length) };
      const head = HOLD_TAG.readProse(comment.body)?.head;
      expect(head).toBeDefined();
      expect(waitingForChecks(requestOf([requestEntryOfBody(comment.id, comment.body, false)]), head!)).toMatchObject({
        ask: comment.id,
        to: "agent",
        addressee: "reviewer",
        sender: "engineer",
      });
      const entries = opsLog(dir);
      const parked = entries.filter((entry) => entry.op === "dispatch-elsewhere");
      expect(parked).toHaveLength(1);
      // The pull request is the node the work runs on, and the reviewer the caller
      // named is the agent it routes toward.
      expect(parked[0]).toMatchObject({ target: "pr", agent: "reviewer", number: 123 });
      expect(
        entries.filter((entry) => entry.op === "dispatch"),
        "a parked run is not also a hand-off on its own node",
      ).toHaveLength(0);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #1127: a hold that is not ON the pull request is a failed call, not a log line.
   *
   * The hold is the only record that the machinery holds this node while CI runs, and
   * the guard reads it to keep a comment a person writes during that window from being
   * taken for the start of a new turn. It used to be posted, and when the post failed
   * the tool wrote a line to the run log and answered success — so the one place a
   * reader could see the hold was missing was a log nobody reads, over a thread that
   * read as a person's for the whole check.
   *
   * The state the run is in still gets recorded: the park entry and the waiting comment
   * are written before this answer, so what fails is the answer and not the hand-off.
   * That is why the message carries the pull request and says CI is running.
   */
  test("create_pr answers red when the validation hold cannot be posted", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-hold-postfail-"));
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 27, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            // The hold, and only the hold: the ask the validation claims is a different
            // comment, on a different node, and it still lands.
            {
              match: ["api", "issues/123/comments", "--method", "POST", "atomaton:hold=validation"],
              code: 1,
              stdout: "HTTP 403: Resource not accessible by integration",
            },
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1#issuecomment-777" },
          ]),
        },
        work,
      );
      expect(response.result.isError, "a hold that is not there is not a success").toBe(true);
      const why = response.result.content[0].text as string;
      expect(why).toContain("the validation hold could not be confirmed on PR #123");
      expect(why, "GitHub's own words, so the cause is not guessed at").toContain("HTTP 403");
      expect(why, "the facts the result would have carried are in the failure").toContain(
        "https://github.com/owner/repo/pull/123",
      );
      // The hand-off itself was recorded: this failed the ANSWER, not the run's state.
      expect(opsLog(dir).filter((entry) => entry.op === "dispatch-elsewhere")).toHaveLength(1);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #1127, the other half: the notice a person reads is a write that has to land.
   *
   * A pull request with no reviewer and nobody mentioned goes green and waits for
   * somebody who was never told, and this comment is the whole of "nobody is coming".
   * It was posted with no check at all — the exit code was thrown away — so a rejected
   * post left the tool reporting a hand-over to a person who had no way to know.
   */
  test("create_pr answers red when the unattended notice cannot be posted", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-notice-postfail-"));
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 28, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: JSON.stringify([
            linkHistoryRule(1, null),
            ...issueLinksGraphql(1),
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            // The notice only — the hold posted after the dispatch still lands, which is
            // why this rule is matched on the notice's own words rather than the path.
            { match: ["api", "--method", "POST", "This pull request was opened by"], code: 1, stdout: "HTTP 422: Validation Failed" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1#issuecomment-777" },
          ]),
        },
        work,
      );
      expect(response.result.isError, "a notice that is not there is not a success").toBe(true);
      const why = response.result.content[0].text as string;
      expect(why).toContain("the notice saying PR #123 has no reviewer and mentions nobody could not be confirmed");
      expect(why).toContain("HTTP 422");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * A failed validation dispatch keeps the session open — the agent gets another turn
   * and can retry — so the turn is not parked and no entry is written. An entry here
   * would hold the node's `atomaton/in-progress` guard on a run whose only live thing
   * is the agent still typing.
   */
  test("create_pr writes no park when validation was not dispatched", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-parked-pr-"));
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 25, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], code: 1 },
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text).validation_dispatched).toBe(false);
      expect(
        opsLog(dir).filter((entry) => entry.op === "dispatch-elsewhere"),
        "a run that continues is not parked",
      ).toHaveLength(0);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #1065: the waiting comment IS the ask the validation run claims.
   *
   * A post that failed used to be dispatched behind anyway — empty `ask`, a dispatch the
   * validation run refuses downstream, and `validation_dispatched: true` telling the
   * calling agent CI was on its way while nothing was.
   */
  test("create_pr dispatches no validation when its waiting comment could not be posted", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-pr-ask-postfail-"));
    const log = join(dir, "gh.log");
    try {
      git(seed, "branch", "atomaton/issue-12");
      git(seed, "push", "origin", "atomaton/issue-12");
      git(work, "fetch", "origin");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 26, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ATOMATON_RUN_DIR: dir,
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(1, { parent: 12 }),
            ...parentChain(1, 12),
            // The parent owns one branch, which is where `workBranchOf` starts.
            {
              match: ["matching-refs/heads/atomaton/issue-12"],
              stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: "" } }]),
            },
            // `stackedPrBase` follows #12's branch to where its work went; nothing has
            // landed from it, so it is still the cut point and the base.
            { match: ["head=owner:atomaton/issue-12"], stdout: "[]" },
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            // The waiting comment, and the notice the failure path posts after it.
            { match: ["issue", "comment", "--body"], code: 1, stdout: "gh: Validation Failed (HTTP 422)" },
            { match: ["workflow", "run"], stdout: "" },
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.validation_dispatched).toBe(false);
      expect(answer.note).toContain("could not be posted");
      expect(answer.note).toContain("HTTP 422");
      // No dispatch was ATTEMPTED here, and the note says that rather than claiming the
      // retries this branch never made (#1229's review). What it does claim is the
      // recovery, which is the same call the retried branch names.
      expect(answer.note).toContain("was NOT attempted");
      expect(answer.note).not.toContain("after 3 attempts");
      expect(answer.note).toContain("check_merge_readiness only reads");
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(
        calls.some((argv) => argv[0] === "workflow" && argv[1] === "run"),
        "a dispatch with no ask to name is refused downstream, so it is not sent",
      ).toBe(false);
      expect(opsLog(dir).filter((entry) => entry.op === "dispatch-elsewhere")).toHaveLength(0);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * `base` is not an argument any more. The base is resolved from the tree, so a
   * caller that names one is refused rather than obeyed -- a schema that strips it
   * would open the pull request somewhere else and report success.
   */
  test("create_pr refuses a base argument", async () => {
    const response = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: { name: "create_pr", arguments: { title: "Test PR", base: "main", reviewer: "" } },
      },
      { ...fakeGhSeam() },
    );
    expect(response.result.isError).toBe(true);
    expect(response.result.content[0].text).toContain("base");
  });

  /**
   * `reviewer` is required, and there is no third answer (#1107).
   *
   * A pull request always has a next holder, and the caller names it in one value: an
   * agent's name, or `""` for a person. Left optional, an omitted argument read as
   * `""`, so a caller that forgot and one that chose a person opened the same pull
   * request and neither the thread nor the tool result told them apart. This pins the
   * refusal, and the message, because Zod's own (`reviewer: Required`) says neither
   * what to pass nor that `""` is a value at all.
   */
  test("create_pr refuses a call that leaves the reviewer out", async () => {
    const response = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 39, method: "tools/call",
        params: { name: "create_pr", arguments: { title: "Test PR" } },
      },
      { ...fakeGhSeam() },
    );
    expect(response.result.isError).toBe(true);
    const text = response.result.content[0].text;
    expect(text, "the refusal names the argument").toContain("reviewer");
    expect(text, "and both values it accepts, including the empty one").toContain('""');
    expect(text, "and the agent case").toContain("agent");
  });

  /**
   * `""` is the answer that names nobody, and it is a real one: nobody reviews, CI
   * still runs, and the pull request is left for a person who is told so on the pull
   * request itself.
   *
   * The label half of that hand-over is the validation workflow's (it needs CI's
   * verdict first, #821); this is the half that exists at creation time.
   */
  test('create_pr accepts reviewer: "" as the deliberate hand-over to a person', async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-no-reviewer-"));
    const log = join(dir, "gh.log");
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 40, method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "atomaton/issue-1",
          TYPE: "issue",
          NUMBER: "1",
          AGENT: "engineer",
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            linkHistoryRule(1, null),
            ...issueLinksGraphql(1),
            { match: ["pr", "list"], stdout: "[]" },
            { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(123),
            { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1#issuecomment-777" },
            { match: ["pr", "comment"], stdout: "" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text).validation_dispatched, "CI still runs").toBe(true);

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const created = calls.find((argv) => argv.includes("pr") && argv.includes("create"));
      const body = created?.[created.indexOf("--body") + 1] ?? "";
      // No name, so no `/<agent>` line: an empty reviewer is not an agent called "".
      expect(body, "no reviewer line is written").not.toMatch(/^\//m);
      // Two comments on the pull request now (#965): the hold the validation runs
      // under, and the notice a person reads. The hold is what makes a comment posted
      // while CI runs an interruption of a run that is starting rather than a person's
      // turn, so both are asserted here, where `create_pr` writes them. Both are
      // CONFIRMED writes since #1127 — posted with `gh api`, read back by the id the
      // POST answered with — so the fake answered a POST and a read for each, and a
      // write that did not confirm would have turned this call red.
      const comments = postedBodies(calls);
      expect(
        comments.find((text) => text.includes("no reviewer named and nobody mentioned")),
        "the person is told nothing is scheduled to look at it",
      ).toBeTruthy();
      expect(
        comments.find((text) => text.includes("atomaton:hold=validation")),
        "the pull request is held for the validation this dispatch started",
      ).toBeTruthy();
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * A `pr` run's worktree: checked out at `refs/pull/<n>/head` with no local branch,
   * which is what #803 hit. `git branch --points-at HEAD` prints git's own
   * description of the detached HEAD, and that description used to be handed to
   * `git push -u origin <that>` as a refspec.
   *
   * Two things have to hold, and the second is the one that matters: the refusal
   * says what the run cannot do, and NO COMMIT IS MADE -- `commitAndPush` resolves
   * the branch before `git add -A` and `git commit` for exactly this reason, so the
   * work stays in the worktree where the agent can still report it. A commit that
   * cannot be pushed is work the run loses.
   */
  test("commit_and_push on a detached HEAD refuses before committing", async () => {
    const { root, work } = makeRemoteBranchFixture();
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      git(work, "checkout", "--detach", "HEAD");
      git(work, "branch", "-D", "atomaton/issue-1");
      writeFileSync(join(work, "fix.txt"), "the fix\n");
      const before = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 6,
          method: "tools/call",
          params: { name: "commit_and_push", arguments: { message: "fix the findings" } },
        },
        // What the runner sets on a `pr` run: the branch env is the literal HEAD.
        {
          BRANCH: "HEAD",
          TYPE: "pr",
          NUMBER: "802",
          ...fakeGhSeam(),
          FAKE_GH_LOG: join(root, "gh.log"),
          // Number 802 is a pull request, so the run has no issue to cut a branch for.
          FAKE_GH_RESPONSES: JSON.stringify([{ match: ["api", "repos/owner/repo/issues/802"], stdout: JSON.stringify({ pull_request: {} }) }]),
        },
        work,
      );

      expect(response.result.isError).toBe(true);
      const message = response.result.content[0].text as string;
      expect(message, "the refusal names the state, not a git refspec").toContain("no branch to push");
      expect(message).not.toContain("refspec");
      // The part that matters: no commit was created, and the change is still there.
      expect(git(work, "rev-parse", "HEAD"), "a commit was stranded").toBe(before);
      expect(git(work, "status", "--porcelain")).toContain("fix.txt");
    } finally {
      removeTemp(root);
    }
  });

  test("create_pr on an issue run with a detached HEAD says to commit first", async () => {
    const { root, work } = makeRemoteBranchFixture();
    try {
      git(work, "checkout", "--detach", "HEAD");
      git(work, "branch", "-D", "atomaton/issue-1");

      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 7,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        {
          BRANCH: "HEAD",
          // An ISSUE run, not a pull request run: `create_sub_issue`/`launch_sub_agent`
          // and now `create_pr` itself refuse on a pull request run (a pull request is
          // a leaf and opens nothing below it), so the detached-checkout refusal is
          // reached by the one run type that legitimately opens a pull request. The
          // detached case a pull request run hits is covered by
          // `commit_and_push`, which a pull request run may still call.
          TYPE: "issue",
          NUMBER: "802",
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: JSON.stringify([
            // `stackedPrBase` asks GitHub whether #802 is a sub-issue before
            // `resolveBranch` is reached, so the read has to answer -- `parent: null`
            // is "not a sub-issue", which falls through to the base branch.
            linkHistoryRule(802, null),
          ]),
        },
        work,
      );

      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("no branch to push yet. Call commit_and_push first");
    } finally {
      removeTemp(root);
    }
  });

  /**
   * A pull request body is read for the agent to dispatch by `entrypoints/machinery/lib/directive.ts`,
   * so an agent writing `/reviewer` into it would be asking for a run in the one place
   * a reader takes for a request. The route it meant is the `reviewer` argument, which
   * the machinery writes as that same line.
   */
  test("create_pr refuses a body carrying a command on its own line", async () => {
    const { root, work } = makeRemoteBranchFixture();
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 8,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", body: "The change.\n\n/reviewer", reviewer: "" } },
        },
        { BRANCH: "atomaton/issue-1", ...fakeGhSeam(), FAKE_GH_RESPONSES: "[]" },
        work,
      );
      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("/reviewer");
      expect(response.result.content[0].text).toContain("reviewer` argument");
    } finally {
      removeTemp(root);
    }
  });

  /**
   * A reviewer name is not a comment: it is written into the pull request body as
   * `/<name>`, and validation reads that line to decide who reviews. A name with no
   * agent definition is a handoff nobody can start — the checks finish, validation
   * finds no agent to dispatch, and the pull request stops with nothing said (#820).
   * Refused at the argument, before `gh` runs, with the roster in the error so the
   * caller's next turn can name one.
   */
  test("create_pr refuses a reviewer with no agent definition", async () => {
    const machinery = machineryRootWithAgents(["engineer", "reviewer"]);
    const dir = mkdtempSync(join(tmpdir(), "atomaton-unknown-reviewer-"));
    const log = join(dir, "gh.log");
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 47,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "yuma-seno" } },
        },
        { ATOMATON_MACHINERY_ROOT: machinery, ...fakeGhSeam(), FAKE_GH_LOG: log },
        machinery,
      );
      expect(response.result.isError).toBe(true);
      const text = response.result.content[0].text as string;
      expect(text).toContain("`yuma-seno`");
      expect(text).toContain("engineer, reviewer");
      expect(existsSync(log) ? readFileSync(log, "utf8") : "", "gh is never reached").toBe("");
    } finally {
      removeTemp(machinery);
      removeTemp(dir);
    }
  });

  /**
   * The other half: a name that does have a definition goes through. The call then stops
   * on the detached checkout this test runs it in, which is the NEXT refusal — reaching
   * it is what says the reviewer name was not the reason.
   */
  test("create_pr accepts a reviewer that has an agent definition", async () => {
    const machinery = machineryRootWithAgents(["engineer", "reviewer"]);
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 48,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "reviewer" } },
        },
        { ATOMATON_MACHINERY_ROOT: machinery, ...fakeGhSeam() },
        machinery,
      );
      expect(response.result.content[0].text).not.toContain("agent definition");
      expect(response.result.content[0].text).toContain("detached checkout");
    } finally {
      removeTemp(machinery);
    }
  });

  /**
   * The same refusal for the other tool that writes a `/<name>` reviewer line. This one
   * defaults to `reviewer`, so a run amending the machinery has a defined name unless it
   * says otherwise — and a name it does say has to be one the machinery can start (#820).
   */
  test("open_base_edit_pr refuses a reviewer with no agent definition", async () => {
    const machinery = machineryRootWithAgents(["engineer", "reviewer"]);
    const dir = mkdtempSync(join(tmpdir(), "atomaton-unknown-amend-reviewer-"));
    const log = join(dir, "gh.log");
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 49,
          method: "tools/call",
          params: {
            name: "open_base_edit_pr",
            arguments: {
              title: "Sharpen one line",
              message: "sharpens one line",
              files: [{ path: ".github/atomaton/prompt-template.md", content: "you are an agent\n" }],
              reviewer: "yuma-seno",
            },
          },
        },
        { ATOMATON_MACHINERY_ROOT: machinery, ...fakeGhSeam(), FAKE_GH_LOG: log },
        machinery,
      );
      expect(response.result.isError).toBe(true);
      const text = response.result.content[0].text as string;
      expect(text).toContain("`yuma-seno`");
      expect(text).toContain("engineer, reviewer");
      expect(existsSync(log) ? readFileSync(log, "utf8") : "", "gh is never reached").toBe("");
    } finally {
      removeTemp(machinery);
      removeTemp(dir);
    }
  });

  test("open_base_edit_pr: who opened it is still read when the note leaves a code block open", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const log = join(root, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 50, method: "tools/call",
          params: {
            name: "open_base_edit_pr",
            arguments: {
              title: "Sharpen one line",
              message: "sharpens one line",
              files: [{ path: ".github/atomaton/prompt-template.md", content: "you are an agent\n" }],
              reviewer: "",
              body: "Before:\n```\nnever closed",
            },
          },
        },
        {
          ...fakeGhSeam(),
          AGENT: "engineer",
          ATOMATON_MACHINERY_ROOT: process.cwd(),
          GITHUB_REPOSITORY: "owner/repo",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([{ match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/9" }]),
        },
        work,
      );
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const create = calls.find((c) => c[0] === "pr" && c[1] === "create");
      expect(create, r.result.content[0].text).toBeDefined();
      expect(ORIGIN_AGENT_TAG.readProse(create![create!.indexOf("--body") + 1]!)).toBe("engineer");
    } finally {
      removeTemp(root);
    }
  }, 30_000);

  /**
   * A pull request is a leaf of the tree, so a pull request run does not open another
   * one. `create_sub_issue` and `launch_sub_agent` already refuse on a PR run; this is the
   * third tool that could add a child, and it was the one left open.
   */
  test("create_pr refuses on a pull request run", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 35, method: "tools/call",
        params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
      },
      { ...fakeGhSeam(), TYPE: "pr", NUMBER: "21", FAKE_GH_RESPONSES: "[]" },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("pull request");
  });

  /**
   * `update_pr` — the body a pull request says about itself, written again after the
   * work has moved (#788).
   *
   * The failure it exists for is #770: after two review rounds, three pushes and a
   * conflict resolution the body still described the three changes of the first
   * commit, and no run had any way to rewrite it. The reviewers recorded three times
   * that it no longer matched — the record of what actually changed living only in a
   * thread that grows.
   *
   * What it must not do is lose the lines the machinery wrote, which is why the body is
   * composed AROUND the caller's text rather than replaced by it: the `/<agent>` line
   * decides who reviews (`entrypoints/machinery/lib/directive.ts`), the parent-issue tag is the link
   * `parse-pr-metadata.ts` and `issue-links.ts` prefer, and the origin-agent tag is
   * where a rejected review is routed back to.
   */
  describe("update_pr", () => {
    /** The words a run rewrites the body with. */
    const NEW_TEXT = "## 変えたところ（2か所、どれもコメント）\n\n`delegateToolName` と `DelegateToolSet.tools` を削りました。";

    /**
     * A body as `create_pr` writes it, handed back by `gh pr view`: the reviewer line,
     * the three tags, `Part of #N`, the agent's own text, and the `Opened by` footnote.
     */
    const EXISTING = [
      "/reviewer",
      "",
      "<!-- atomaton:parent-issue=766 -->",
      "<!-- atomaton:origin-agent=engineer -->",
      "Part of #766",
      "<!-- atomaton:notify=hws-yuma-seno -->",
      "## 変えたところ（3か所、どれもコメント）",
      "",
      "未使用 `delegateToolName` / `DelegateToolSet.tools` は削っていません。",
      "---",
      "_Opened by [`engineer`](https://github.com/owner/repo/actions/runs/42)_",
      "",
    ].join("\n");

    /** The argv of one `gh` invocation this test made, or undefined if it made none. */
    function argvOf(log: string, ...needles: string[]): string[] | undefined {
      if (!existsSync(log)) return undefined;
      return readFileSync(log, "utf8").trim().split("\n").filter(Boolean)
        .map((line) => JSON.parse(line) as string[])
        .find((argv) => needles.every((needle) => argv.includes(needle)));
    }

    /** Call `update_pr` against a fixture whose `gh pr view` answers `existing`. */
    function callUpdatePr(
      args: Record<string, unknown>,
      existing: string,
      dir: string,
    ): Promise<any> {
      return sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 61, method: "tools/call", params: { name: "update_pr", arguments: args } },
        {
          TYPE: "pr",
          NUMBER: "770",
          ...fakeGhSeam(),
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          FAKE_GH_LOG: join(dir, "gh.log"),
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["pr", "view"], stdout: JSON.stringify({ body: existing, url: "https://github.com/owner/repo/pull/770" }) },
            { match: ["pr", "edit"], stdout: "" },
          ]),
        },
      );
    }

    test("replaces the prose and keeps every line the machinery wrote", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-update-pr-"));
      try {
        const r = await callUpdatePr({ pull_number: 770, body: NEW_TEXT }, EXISTING, dir);
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(r.result.content[0].text)).toEqual({ number: 770, url: "https://github.com/owner/repo/pull/770" });

        const argv = argvOf(join(dir, "gh.log"), "pr", "edit");
        const body = argv?.[argv.indexOf("--body") + 1] ?? "";
        // The order `create_pr` writes: the directive first, where it is read from, then
        // the tags and the visible `Part of #N`, then the text, then the footnote.
        expect(
          body.startsWith(
            "/reviewer\n\n<!-- atomaton:parent-issue=766 -->\n<!-- atomaton:origin-agent=engineer -->\n" +
              "Part of #766\n<!-- atomaton:notify=hws-yuma-seno -->\n",
          ),
          body,
        ).toBe(true);
        expect(body).toContain(NEW_TEXT);
        expect(body).not.toContain("3か所");
        expect(body.endsWith("\n---\n_Opened by [`engineer`](https://github.com/owner/repo/actions/runs/42)_\n")).toBe(true);
        // Recomposed, not appended to: every one of them appears exactly once.
        for (const line of ["/reviewer", "<!-- atomaton:parent-issue=766 -->", "<!-- atomaton:origin-agent=engineer -->", "Part of #766", "<!-- atomaton:notify=hws-yuma-seno -->"]) {
          expect(body.split(line).length - 1, line).toBe(1);
        }
        // Every mutation is an entry in the run's own audit trail.
        expect(opsLog(dir)).toContainEqual(expect.objectContaining({ op: "update_pr", number: 770 }));
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * The other direction: a body with none of them gets none of them. This is what
     * keeps the tool from inventing a reviewer, a parent or an opener on a pull request
     * that never had one — the same mistake in the opposite direction, and invisible
     * until an agent is dispatched by a line nobody wrote.
     */
    test("writes only the caller's text when the existing body carries no machinery", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-update-pr-"));
      try {
        const r = await callUpdatePr({ pull_number: 770, body: NEW_TEXT }, "Old description.", dir);
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const argv = argvOf(join(dir, "gh.log"), "pr", "edit");
        expect(argv?.[argv.indexOf("--body") + 1]).toBe(NEW_TEXT);
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * A sample is not a record (#304). A body that QUOTES the tag in a fenced block is
     * discussing the machinery, and copying it out would turn a code sample into the
     * issue this pull request delivers.
     */
    test("does not copy a tag the existing body only quotes in a fence", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-update-pr-"));
      try {
        const quoted = "```html\n<!-- atomaton:parent-issue=999 -->\n```\nAn old description.";
        const r = await callUpdatePr({ pull_number: 770, body: NEW_TEXT }, quoted, dir);
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const argv = argvOf(join(dir, "gh.log"), "pr", "edit");
        expect(argv?.[argv.indexOf("--body") + 1]).toBe(NEW_TEXT);
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * Each of these would put one fact in the body twice, or put a decision there that
     * belongs to a person or to another tool. None of them reaches `gh` at all: a
     * refusal after the write would be a body already written.
     */
    test.each([
      ["a closing keyword", "Closes #766", "would close whatever issue that names"],
      ["a command line", "The change.\n\n/reviewer", "/reviewer"],
      ["a parent-issue tag", "The change.\n\n<!-- atomaton:parent-issue=766 -->", "parent-issue tag"],
      ["a notify tag", "<!-- atomaton:notify=someone -->", "notify tag"],
      ["an origin-agent tag", "<!-- atomaton:origin-agent=engineer -->", "origin-agent tag"],
      ["a `Part of #N` line", "Part of #766", "Part of #N"],
      ["an `Opened by` footnote", "_Opened by `engineer`_", "Opened by"],
    ])("refuses %s in the new body", async (_what, body, expected) => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-update-pr-"));
      try {
        const r = await callUpdatePr({ pull_number: 770, body }, EXISTING, dir);
        expect(r.result.isError).toBe(true);
        expect(r.result.content[0].text).toContain(expected);
        expect(argvOf(join(dir, "gh.log"), "pr", "edit")).toBeUndefined();
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * The number is required and never read from the run: a body can be written on any
     * pull request, and on an issue run the node's number is an issue's, which is a
     * perfectly valid-looking pull request number belonging to something else.
     */
    test("requires the pull request's number", async () => {
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 62, method: "tools/call", params: { name: "update_pr", arguments: { body: "x" } } },
        { ...fakeGhSeam(), TYPE: "issue", NUMBER: "766", FAKE_GH_RESPONSES: "[]" },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("pull_number");
    });
  });

  /**
   * The other half: the routes that must keep working. An `issue` run starts on the
   * base branch with no branch of its own, `commit_and_push` names one at the first
   * commit, and `create_pr` then reads that same branch back out of HEAD. Verifying
   * the branch with `show-ref` is new, so this is what says it did not break the
   * ordinary path.
   */
  // A whole git repository built, cloned and driven through two MCP tools, each of
  // which spawns a server and several `gh` calls. Bun`s default 5s does not cover
  // that on Windows -- and until the fake was reachable here, this never ran far
  // enough to say so.
  test("an issue run still creates its branch and opens a pull request from it", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-issue-branch-"));
    const log = join(dir, "gh.log");
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      // The runner checks out the base branch when there is nothing to resume.
      git(work, "checkout", "-B", "main");
      git(work, "branch", "-D", "atomaton/issue-1");
      writeFileSync(join(work, "work.txt"), "the work\n");

      const env = {
        TYPE: "issue",
        NUMBER: "1",
        BRANCH: "",
        ...fakeGhSeam(),
        FAKE_GH_LOG: log,
        FAKE_GH_RESPONSES: JSON.stringify([
          // Before `issue view 1`: the fake matches by substring across the whole
          // argv, and the notice posted below says `/reviewer`, which contains "view".
          ...confirmedComment(123),
          { match: ["matching-refs"], stdout: "[]" },
          ...issueLinksGraphql(1),
          { match: ["issue", "view", "1"], stdout: "" },
          // Whether #1 is a sub-issue, which decides what its pull request targets.
          // GitHub's own link, not a body tag -- see `adapters/github/parent-issue.ts`. A read
          // that fails here is a tool error rather than a guessed base branch, so
          // the rule has to be here for the happy path to be the happy path.
          linkHistoryRule(1, null),
          { match: ["pr", "list"], stdout: "[]" },
          { match: ["pr", "create"], stdout: "https://github.com/owner/repo/pull/123" },
          { match: ["workflow", "run"], stdout: "" },
          { match: ["api", "issues/123"], stdout: JSON.stringify({ body: "", login: "someone", type: "User" }) },
          { match: ["issue", "comment"], stdout: "" },
          { match: ["pr", "comment"], stdout: "" },
        ]),
      };

      const pushed = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 8,
          method: "tools/call",
          params: { name: "commit_and_push", arguments: { message: "do the work" } },
        },
        env,
        work,
      );
      expect(pushed.result.isError, pushed.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(pushed.result.content[0].text)).toMatchObject({ committed: true, pushed: true });
      expect(git(work, "branch", "--show-current")).toBe("atomaton/issue-1");

      const opened = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0",
          id: 9,
          method: "tools/call",
          params: { name: "create_pr", arguments: { title: "Test PR", reviewer: "" } },
        },
        env,
        work,
      );
      expect(opened.result.isError, opened.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(opened.result.content[0].text).number).toBe(123);
      // `gh pr create` was handed the branch the commit created, not HEAD or a
      // detached-HEAD description.
      const created = readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as string[])
        .find((argv) => argv.includes("pr") && argv.includes("create"));
      expect(created).toContain("atomaton/issue-1");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #799. A push GitHub refuses permanently used to leave the commit on the branch, and
   * the shell guard refuses the raw `git reset` that would take it back — so every later
   * push carried it into the same refusal, and a run that retried three times was cut off
   * before it could report. The commit this call just made is the tool's own to undo: it
   * has reached no remote, so nothing outside this checkout has seen it.
   */
  test("a permanently refused push takes this call's commit back off the branch", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-refused-push-"));
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      const before = git(work, "rev-parse", "HEAD");
      refusePushesAsGitHub(root);
      mkdirSync(join(work, ".github/workflows"), { recursive: true });
      writeFileSync(join(work, ".github/workflows/x.yml"), "name: x\n");
      writeFileSync(join(work, "the-work.txt"), "the work\n");

      const refused = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 70, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        mergeBaseEnv(dir),
        work,
      );

      expect(refused.result.isError).toBe(true);
      const why = refused.result.content[0].text as string;
      // GitHub's own words, so the agent can see which path and which permission.
      expect(why).toContain(GITHUB_WORKFLOWS_REFUSAL);
      expect(why).toContain(before.slice(0, 12));
      // The commit is gone and the branch is where it was...
      expect(git(work, "rev-parse", "HEAD")).toBe(before);
      // ...with the work still there, staged: nothing the run wrote was thrown away.
      const status = git(work, "status", "--porcelain");
      expect(status).toContain(".github/workflows/x.yml");
      expect(status).toContain("the-work.txt");
      // Recorded as its own op, and NOT as progress: the run moved its work nowhere.
      const ops = opsLog(dir);
      expect(ops.find((entry) => entry.op === "push_rollback")).toMatchObject({ mode: "soft", to: before });
      expect(ops.some((entry) => entry.op === "commit_and_push")).toBe(false);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The boundary the classification is drawn at. A non-fast-forward is recoverable through
   * `sync_branch`, and undoing the commit for it would leave a dirty worktree that both
   * `sync_branch` and `merge_base_into_branch` refuse — turning a recoverable rejection
   * into a dead end. So the commit stays.
   */
  test("a non-fast-forward push leaves the commit on the branch", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-rejected-push-"));
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      const before = git(work, "rev-parse", "HEAD");
      advanceRemote(seed);
      writeFileSync(join(work, "the-work.txt"), "the work\n");

      const rejected = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 71, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        mergeBaseEnv(dir),
        work,
      );

      expect(rejected.result.isError).toBe(true);
      expect(rejected.result.content[0].text).toContain("rejected");
      expect(git(work, "rev-parse", "HEAD")).not.toBe(before);
      expect(git(work, "status", "--porcelain")).toBe("");
      expect(opsLog(dir).some((entry) => entry.op === "push_rollback")).toBe(false);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #917. `pushBranch` decides, after the push, whether GitHub has anything running for
   * this branch's required check — a decision GitHub cannot help with (a push carrying
   * `GITHUB_TOKEN` fires no event) — and both of the decisions it can fail to make
   * skipped silently before: `gh pr list` non-zero returned without a word, and a
   * dispatch that was not accepted returned the same. The push happens either way, so
   * the caller's result stays `pushed: true` and the only place the skip can reach the
   * pushing run is the report channel.
   *
   * Both scenarios keep the push real: a bare remote the commit reaches, so the warning
   * says what happened to a push that happened — not a stand-in for one.
   */

  /**
   * One MCP exchange over stdio, keeping every frame: `sendRequest` resolves the first
   * response line, which would mistake the report for the answer. Reports leave the
   * server as `notifications/message` frames beside the result (their channel is the
   * agent's, not a log's), and settle waits for the child to close so a report written
   * just after the result is not dropped by the kill.
   */
  function sendRequestKeepingFrames(
    tool: string,
    args: Record<string, unknown>,
    env: Record<string, string> = {},
    cwd = process.cwd(),
    id = 90,
    timeoutMs = 30_000,
  ): Promise<{ frames: any[]; stderr: string }> {
    return new Promise((resolve, reject) => {
      const child = spawn("bun", ["run", `${SCRIPTS_DIR}/github.ts`], {
        env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ...env },
        cwd,
      });
      let out = "";
      let err = "";
      child.stdout.on("data", (d) => (out += d.toString()));
      child.stderr.on("data", (d) => (err += d.toString()));
      const frames = () =>
        out.split("\n").filter((l) => l.trim()).map((line) => {
          try {
            return JSON.parse(line) as any;
          } catch {
            return undefined;
          }
        }).filter(Boolean);
      const timer = setTimeout(() => {
        child.kill();
        reject(new Error(`timed out waiting for the ${tool} result\nstdout: ${out}\nstderr: ${err}`));
      }, timeoutMs);
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve({ frames: frames(), stderr: err });
      };
      child.on("close", () => {
        if (frames().some((f) => f.id === id)) settle();
      });
      child.stdout.on("data", () => {
        if (!frames().some((f) => f.id === id)) return;
        // The result is in. A frame written beside it is joined by closing stdin or the
        // grace whichever comes first, so neither is held for the paragraph of settle.
        child.stdin.end();
        setTimeout(() => {
          child.kill();
          settle();
        }, 1500);
      });
      child.stdin.write(JSON.stringify(INIT_REQUEST) + "\n");
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
      child.stdin.write(
        JSON.stringify({ jsonrpc: "2.0", id, method: "tools/call", params: { name: tool, arguments: args } }) + "\n",
      );
    });
  }

  /** The report frames the response carried, as `level: message`. */
  function reportsOf(frames: any[]): string[] {
    return frames
      .filter((f) => f.method === "notifications/message" && typeof f.params?.data === "string")
      .map((f) => `${f.params.level}: ${f.params.data}`);
  }

  test("a failed `gh pr list` after the push is reported, not skipped (#917)", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-pr-list-fails-"));
    const log = join(dir, "gh.log");
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      writeFileSync(join(work, "the-work.txt"), "the work\n");

      const { frames } = await sendRequestKeepingFrames(
        "commit_and_push",
        { message: "the work" },
        {
          ...mergeBaseEnv(dir),
          FAKE_GH_RESPONSES: JSON.stringify([
            // The failure under test: the read that decides whether a dispatch belongs
            // to this push answers nothing.
            { match: ["pr", "list"], code: 1 },
          ]),
        },
        work,
      );
      const result = frames.find((f) => f.id === 90);
      // The push happened, and the tool still says so: the skip it reports about is
      // downstream of it, not a substitute for it.
      expect(result.result.isError, result.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(result.result.content[0].text)).toMatchObject({ committed: true, pushed: true });

      const reports = reportsOf(frames);
      expect(
        reports.some((line) => line.includes("gh pr list failed after the push") && line.includes("CI validation was NOT dispatched")),
        reports.join("\n"),
      ).toBe(true);
      // The guarantee (#917) is that the skip is reported, with what to do about it. Readiness
      // no longer starts a validation, so the message says nothing in the run can, that
      // readiness will report `validation-not-started`, and that a person is told.
      const failedList = reports.find((line) => line.includes("gh pr list failed after the push"));
      expect(failedList).toContain("check_merge_readiness only reads");
      expect(failedList).toContain("validation-not-started");
      expect(failedList).toContain("tell the person this work belongs to");
      expect(failedList).toContain("gh workflow run atomaton-validate-pr.yml");
      // On the level the agent reads, not only the words: severity is the field, and a
      // message that only said the words would be unread as one.
      const notice = frames.find((f) => f.method === "notifications/message" && `${f.params?.data}`.includes("gh pr list failed"));
      expect(notice.params.level).toBe("warning");

      // And the dispatch really never happened: `pr list` was asked, `workflow run` never.
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      expect(calls.some((argv) => argv[0] === "pr" && argv[1] === "list")).toBe(true);
      expect(calls.some((argv) => argv[0] === "workflow"), "nothing started").toBe(false);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  test("a refused validation dispatch after the push is reported, not accepted silently (#917)", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-dispatch-refused-"));
    const log = join(dir, "gh.log");
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      writeFileSync(join(work, "the-work.txt"), "the work\n");

      const { frames } = await sendRequestKeepingFrames(
        "commit_and_push",
        { message: "the work" },
        {
          ...mergeBaseEnv(dir),
          FAKE_GH_RESPONSES: JSON.stringify([
            // The read that decides the push belongs to a pull request is fine...
            { match: ["pr", "list"], stdout: JSON.stringify([{ number: 123, isCrossRepository: false }]) },
            // ...the push comment it posts is fine (the id the dispatch quotes #285)...
            { match: ["issues/123/comments"], stdout: "555" },
            // ...the hold that comment carries comes back off (the dispatch below is
            // refused, so no validation is running under it — #965)...
            { match: ["api", "issues/comments/555", "PATCH"], stdout: "" },
            // ...and the dispatch itself is what GitHub refuses.
            { match: ["workflow", "run"], code: 1 },
          ]),
        },
        work,
      );
      const result = frames.find((f) => f.id === 90);
      expect(result.result.isError, result.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(result.result.content[0].text)).toMatchObject({ committed: true, pushed: true });

      const reports = reportsOf(frames);
      // Report channel is only the push comment failing? No: no message about that one,
      // because that one did not happen. The one that happened is the dispatch.
      expect(reports.join("\n")).not.toContain("could not post the push comment");
      expect(
        reports.some((line) => line.includes("was NOT dispatched after this push")),
        reports.join("\n"),
      ).toBe(true);
      // The guarantee (#917): the refusal is reported. Nothing in the run can recover it
      // (readiness only reads and will say `validation-not-started`), so the message
      // sends the run to the person this work belongs to. The manual `gh workflow run … -f
      // ask=` recipe stays gone with the ask ceasing to be the run's claim (#1230).
      const refusedReport = reports.find((line) => line.includes("was NOT dispatched after this push"));
      expect(refusedReport).toContain("check_merge_readiness only reads");
      expect(refusedReport).toContain("validation-not-started");
      expect(refusedReport).toContain("tell the person this work belongs to");
      expect(refusedReport).not.toContain("-f ask=555");
      expect(refusedReport).not.toContain("No tool in this run");
      const notice = frames.find((f) => f.method === "notifications/message" && `${f.params?.data}`.includes("NOT dispatched after this push"));
      expect(notice.params.level).toBe("warning");

      // The cycle the warning describes: the comment was posted, the dispatch tried.
      // The same read the fake itself does: substring per argv element, because the
      // element holds the full path, not the needle.
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      const posted = calls.find((argv) => argv.some((a) => a.includes("issues/123/comments")) && argv.includes("POST"));
      expect(posted, "the push comment is posted before the dispatch").toBeTruthy();
      // It carries the hold (#965): while the validation this comment starts is running,
      // nothing has claimed anything ON the pull request, so without this its thread reads
      // as a person's and a comment made there is kept for a verdict already on its way.
      expect(posted?.[posted.indexOf("-f") + 1]).toContain("atomaton:hold=validation");
      expect(calls.some((argv) => argv[0] === "workflow" && argv[1] === "run")).toBe(true);
      // And the hold comes OFF with the dispatch that never happened: a marker left
      // standing would keep the newest turn event `asked` for good, and every comment a
      // person writes on the pull request would be removed for a run nobody started.
      const patched = calls.find((argv) => argv.some((a) => a.includes("issues/comments/555")) && argv.includes("PATCH"));
      expect(patched, "the refused dispatch takes its hold back").toBeTruthy();
      expect(patched?.[patched.indexOf("-f") + 1]).not.toContain("atomaton:hold=validation");
      expect(refusedReport).not.toContain("could not be edited");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #1216. `pushBranch` finds this branch's open pull request by NAME (`gh pr list
   * --head <branch>`), and a name is not unique across a repository and its forks: a
   * fork running Atomaton makes `atomaton/issue-<n>` for itself as ordinary as this
   * repository does. The fork's pull request on the same-named branch is first in that
   * answer, so before #1216 this run's push comment went to the stranger's thread and
   * the validation dispatch started a run here against the stranger's pull request.
   *
   * The fix is the read `prOnHead` made in #1212: ask for `isCrossRepository`
   * beside the number and accept only `false`. Asserted at the call level (the log),
   * because the wrong PR's numbers never show up in this call's own answer — a push
   * whose pull request is somebody else's still reports `pushed: true`.
   */
  test("a fork's same-named branch's pull request is not read as this push's pull request (#1216)", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-fork-pr-"));
    const log = join(dir, "gh.log");
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      writeFileSync(join(work, "the-work.txt"), "the work\n");

      const { frames } = await sendRequestKeepingFrames(
        "commit_and_push",
        { message: "the work" },
        {
          ...mergeBaseEnv(dir),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The only open pull request on this branch name is a fork's. Nothing of
            // this repository's is open, so this is the ordinary first-push shape: no
            // comment, no dispatch, no warning about either.
            { match: ["pr", "list"], stdout: JSON.stringify([{ number: 12, isCrossRepository: true }]) },
          ]),
        },
        work,
      );
      const result = frames.find((f) => f.id === 90);
      expect(result.result.isError, result.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(result.result.content[0].text)).toMatchObject({ committed: true, pushed: true });

      // The read asked for the ownership flag beside the number: without it in the
      // projection, the filter below could only ever answer no.
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      const listed = calls.find((argv) => argv[0] === "pr" && argv[1] === "list");
      expect(listed, "the pull request list was asked").toBeTruthy();
      expect(listed?.[listed.indexOf("--json") + 1]).toBe("number,isCrossRepository");

      // And the stranger's pull request was touched by neither half of the push path:
      // no push comment on its thread, no validation dispatched for its number.
      expect(calls.some((argv) => argv.some((a) => a.includes("issues/12/comments")))).toBe(false);
      expect(calls.some((argv) => argv[0] === "workflow" && argv[1] === "run"), "nothing started").toBe(false);

      // Silence is the ordinary no-pull-request-yet shape, not a loss: there is no
      // check of ours to restart and no hand-off to restore, so no warning either.
      const reports = reportsOf(frames);
      expect(reports.join("\n")).not.toContain("NOT dispatched");
      expect(reports.join("\n")).not.toContain("could not post the push comment");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #1220. The push comment failing used to warn without gh's own words, so a rate limit
   * and a permission gap looked identical to the run that hit one. The sibling
   * `gh pr list` failure below this test has carried gh's output since #917; this is the
   * same rule for the comment that was never posted.
   *
   * #1240, the second change: the dispatch itself used to be skipped behind the comment,
   * so a failed push comment meant no validation at all. Since #1230 an ask-less
   * dispatch is legitimate — the validation reads the request off the pull request's own
   * thread — so the dispatch still goes out, and the warning names which fact was lost:
   * the comment, its head-moved record and the hold it carried, not the run.
   */
  test("a failed push comment carries gh's error in the warning, and the ask-less dispatch still goes out", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-push-comment-fails-"));
    const log = join(dir, "gh.log");
    try {
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      writeFileSync(join(work, "the-work.txt"), "the work\n");

      const { frames } = await sendRequestKeepingFrames(
        "commit_and_push",
        { message: "the work" },
        {
          ...mergeBaseEnv(dir),
          FAKE_GH_RESPONSES: JSON.stringify([
            // The read that decides the push belongs to a pull request is fine. The
            // ownership flag rides along since #1216 — without it the filter in
            // `pushBranch` finds nothing and the warning under test is never reached.
            { match: ["pr", "list"], stdout: JSON.stringify([{ number: 123, isCrossRepository: false }]) },
            // ...and the push comment it would post is what fails, with the status and
            // body gh would put on stderr.
            { match: ["issues/123/comments"], code: 1, stderr: "gh: HTTP 422: Validation Failed (not held for review)" },
            // ...and the ask-less dispatch it now sends anyway (#1240) is accepted.
            { match: ["workflow", "run"], stdout: "" },
          ]),
        },
        work,
      );
      const result = frames.find((f) => f.id === 90);
      // The push itself is out either way; the comment is downstream of it.
      expect(result.result.isError, result.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(result.result.content[0].text)).toMatchObject({ committed: true, pushed: true });

      const reports = reportsOf(frames);
      const commentReport = reports.find((line) => line.includes("could not post the push comment"));
      expect(commentReport, reports.join("\n")).toBeTruthy();
      // The point of the #1220 change: gh's own words reach the run, so the cause is readable.
      expect(commentReport).toContain("HTTP 422: Validation Failed (not held for review)");
      // The #1240 change: the warning says the dispatch was NOT the loss — it went out
      // ask-less — and names the two facts that were: the record and the hold (#965).
      expect(commentReport).not.toContain("NOT dispatched");
      expect(commentReport).toContain("still goes out");
      expect(commentReport).toContain("the record and the hold");
      const notice = frames.find((f) => f.method === "notifications/message" && `${f.params?.data}`.includes("could not post the push comment"));
      expect(notice.params.level).toBe("warning");

      // The ask-less dispatch really happened: one `workflow run`, with an empty ask —
      // the empty value is what `validate-pull-request.ts` reads as "read the request
      // off the pull request's own thread" (#1230), and the exact element is asserted
      // bare rather than to a value, to prove no invented ask went out.
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      const dispatches = calls.filter((argv) => argv[0] === "workflow" && argv[1] === "run");
      expect(dispatches.length).toBe(1);
      expect(dispatches[0]!.find((a) => a.startsWith("ask="))).toBe("ask=");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #360. A sub-issue's run starts on the base branch and only learns where its work
   * goes at the first commit, so when the parent's branch had moved in a file the run
   * also edited, `git checkout -b` refused to switch — "Your local changes to the
   * following files would be overwritten" — and `commit_and_push` reported "Could not
   * create branch". The run had no way past it short of cloning the repository
   * elsewhere to find the divergence and hand-splitting the change.
   *
   * Both halves of what that cost are asserted here: the refusal is gone, replaced by a
   * named conflict in the file the two bases disagree about; and the parent's work in a
   * file the run never touched survives the move, which is the half that would have
   * been lost silently.
   */
  test("a stacked run's work is carried onto the parent's branch, and a real conflict is named", async () => {
    const { root, work } = makeStackedRunFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
    try {
      // The run's edits, written against `main`, which disagrees with the parent about
      // `diverged.ts`.
      writeFileSync(join(work, "diverged.ts"), "the run's version\n");
      writeFileSync(join(work, "touched.ts"), "the run's work\n");

      const refused = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 40, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(refused.result.isError).toBe(true);
      const why = refused.result.content[0].text as string;
      expect(why).toContain("diverged.ts");
      expect(why).toContain("atomaton/issue-149");
      // Not git declining to switch: that refusal was the defect, and it said nothing
      // about which file the two bases disagreed on.
      expect(why).not.toContain("Your local changes");

      // The branch exists and is the one checked out, cut from the parent's branch...
      expect(git(work, "branch", "--show-current")).toBe("atomaton/issue-1");
      expect(git(work, "merge-base", "--is-ancestor", "origin/atomaton/issue-149", "HEAD")).toBe("");
      // ...with both sides in the file they disagree about, and uncommitted.
      const conflicted = readFileSync(join(work, "diverged.ts"), "utf8");
      expect(conflicted).toContain("<<<<<<< ");
      expect(conflicted).toContain("parent\n");
      expect(conflicted).toContain("the run's version");
      // The run's other work came with it, and the parent's work is still here.
      expect(readFileSync(join(work, "touched.ts"), "utf8")).toBe("the run's work\n");
      expect(readFileSync(join(work, "parent-only.ts"), "utf8")).toBe("the parent's work\n");

      // A commit now would stage the markers and call them a resolution.
      const unresolved = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 41, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(unresolved.result.isError).toBe(true);
      expect(unresolved.result.content[0].text).toContain("diverged.ts");
      // And says how: declaring the path is the resolution, and the marker file is refused.
      expect(unresolved.result.content[0].text).toContain("resolved_paths");
      expect(unresolved.result.content[0].text).toContain(":3:");

      // Removing the markers is not a resolution on its own, however resolved the file
      // looks: git's index is what knows, and a hidden edit would let a binary -- which
      // never holds markers -- through (#381).
      writeFileSync(join(work, "diverged.ts"), "parent and the run\n");
      const undeclared = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 42, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(undeclared.result.isError).toBe(true);
      expect(undeclared.result.content[0].text).toContain("diverged.ts");

      // A declaration that leaves the markers behind is refused, as a backstop: one
      // `git add --` would otherwise put them in the branch.
      writeFileSync(
        join(work, "diverged.ts"),
        "<<<<<<< Updated upstream\nparent\n=======\nthe run's version\n>>>>>>> Stashed changes\n",
      );
      const careless = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 43, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work", resolved_paths: ["diverged.ts"] } } },
        stackedRunEnv(dir),
        work,
      );
      expect(careless.result.isError).toBe(true);
      expect(careless.result.content[0].text).toContain("git's conflict markers");

      writeFileSync(join(work, "diverged.ts"), "parent and the run\n");
      const committed = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 44, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work", resolved_paths: ["diverged.ts"] } } },
        stackedRunEnv(dir),
        work,
      );
      expect(committed.result.isError, committed.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(committed.result.content[0].text)).toMatchObject({ ok: true, committed: true, pushed: true });

      // Published onto the parent's branch, with the parent's own work still in it.
      // The remote-tracking ref is fetched rather than assumed: a depth-1 clone's
      // refspec names one branch, so `push -u` does not leave `origin/<new>` behind.
      const head = git(work, "rev-parse", "HEAD");
      expect(git(work, "ls-remote", "--heads", "origin", "refs/heads/atomaton/issue-1").split(/\s+/)[0]).toBe(head);
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-1:refs/remotes/origin/atomaton/issue-1");
      expect(git(work, "show", "origin/atomaton/issue-1:parent-only.ts")).toBe("the parent's work");
      expect(git(work, "show", "origin/atomaton/issue-1:touched.ts")).toBe("the run's work");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #2523. A branch with no commit of its own stays on origin and keeps the sub-issue from
   * being closed, so a call with nothing to commit makes none.
   */
  test("a stacked run with nothing to commit gets no branch", async () => {
    const { root, work } = makeStackedRunFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
    try {
      // A stacked start: detached on the parent's tip.
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-149:refs/remotes/origin/atomaton/issue-149");
      git(work, "checkout", "--detach", "refs/remotes/origin/atomaton/issue-149");

      const answer = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 60, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "nothing" } } },
        stackedRunEnv(dir),
        work,
      );

      expect(answer.result.isError, answer.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(answer.result.content[0].text)).toMatchObject({ committed: false, pushed: false });
      expect(git(work, "ls-remote", "--heads", "origin", "refs/heads/atomaton/issue-1")).toBe("");
      expect(git(work, "branch", "--list", "atomaton/issue-1")).toBe("");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  test("commits on the detached HEAD are not nothing: they are carried onto the branch", async () => {
    const { root, seed, work } = makeStackedRunFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
    try {
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-149:refs/remotes/origin/atomaton/issue-149");
      git(work, "checkout", "--detach", "refs/remotes/origin/atomaton/issue-149");
      writeFileSync(join(work, "touched.ts"), "committed on no branch\n");
      git(work, "commit", "-am", "on a detached HEAD");
      // The parent moves on, so the new branch is not cut where the commit was made.
      git(seed, "checkout", "atomaton/issue-149");
      writeFileSync(join(seed, "sibling.ts"), "a sibling's work\n");
      git(seed, "add", ".");
      git(seed, "commit", "-m", "a sibling lands");
      git(seed, "push", "origin", "atomaton/issue-149");
      const env = stackedRunEnv(dir);
      env.FAKE_GH_RESPONSES = JSON.stringify([
        {
          match: ["matching-refs/heads/atomaton/issue-149"],
          stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-149" }]),
        },
        ...JSON.parse(env.FAKE_GH_RESPONSES!),
      ]);
      const call = (id: number, name: string, args: object) =>
        sendRequest("github.ts", { jsonrpc: "2.0", id, method: "tools/call", params: { name, arguments: args } }, env, work);

      const refused = await call(64, "merge_base_into_branch", {});
      expect(refused.result.isError).toBe(true);
      expect(refused.result.content[0].text).toContain("commit_and_push");

      const published = await call(65, "commit_and_push", { message: "publish" });

      expect(published.result.isError, published.result.content?.[0]?.text).toBeFalsy();
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-1:refs/remotes/origin/atomaton/issue-1");
      expect(git(work, "show", "origin/atomaton/issue-1:touched.ts")).toBe("committed on no branch");
      expect(git(work, "show", "origin/atomaton/issue-1:sibling.ts")).toBe("a sibling's work");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #2332, #2523. A child with no branch of its own takes its parent's work in with one call,
   * and neither makes a branch nor moves one.
   */
  describe("merge_base_into_branch on a stacked run with no branch of its own", () => {
    /** The child of #149, with #149's branch on origin. */
    function childEnv(dir: string): Record<string, string> {
      const env = stackedRunEnv(dir);
      env.FAKE_GH_RESPONSES = JSON.stringify([
        {
          match: ["matching-refs/heads/atomaton/issue-149"],
          stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-149" }]),
        },
        ...JSON.parse(env.FAKE_GH_RESPONSES!),
      ]);
      return env;
    }

    const mergeBase = (dir: string, work: string) =>
      sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 62, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        childEnv(dir),
        work,
      );

    const remoteTip = (work: string, branch: string): string =>
      git(work, "ls-remote", "--heads", "origin", `refs/heads/${branch}`).split(/\s+/)[0] ?? "";

    function detachOnParent(work: string): void {
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-149:refs/remotes/origin/atomaton/issue-149");
      git(work, "checkout", "--detach", "refs/remotes/origin/atomaton/issue-149");
    }

    test("detached on the parent's tip: the later work arrives without a branch, and the next commit cuts one", async () => {
      const { root, seed, work } = makeStackedRunFixture();
      const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
      try {
        detachOnParent(work);
        git(seed, "checkout", "atomaton/issue-149");
        writeFileSync(join(seed, "sibling.ts"), "a sibling's work\n");
        git(seed, "add", ".");
        git(seed, "commit", "-m", "a sibling lands");
        git(seed, "push", "origin", "atomaton/issue-149");
        const parentTip = git(seed, "rev-parse", "HEAD");

        const merged = await mergeBase(dir, work);

        expect(merged.result.isError, merged.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(merged.result.content[0].text)).toMatchObject({ status: "up_to_date", base: "atomaton/issue-149" });
        expect(git(work, "rev-parse", "HEAD")).toBe(parentTip);
        expect(readFileSync(join(work, "sibling.ts"), "utf8")).toBe("a sibling's work\n");
        expect(remoteTip(work, "atomaton/issue-1")).toBe("");
        expect(git(work, "branch", "--list", "atomaton/issue-1")).toBe("");

        writeFileSync(join(work, "touched.ts"), "the run's work\n");
        const committed = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 63, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
          childEnv(dir),
          work,
        );

        expect(committed.result.isError, committed.result.content?.[0]?.text).toBeFalsy();
        expect(remoteTip(work, "atomaton/issue-1")).toBe(git(work, "rev-parse", "HEAD"));
        expect(git(work, "rev-parse", "HEAD^")).toBe(parentTip);
      } finally {
        removeTemp(root);
        removeTemp(dir);
      }
    }, 60_000);

    // A run that started before the parent had a branch is on the base branch, by name or
    // as a detached HEAD at its tip. The parent's work must not be merged into the base.
    test.each(["on the base branch", "detached at the base branch's tip"])(
      "%s: the base branch does not move",
      async (start) => {
        const { root, seed, work } = makeStackedRunFixture();
        const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
        try {
          // The base agrees with the parent's starting point again, so a merge into it
          // would go through cleanly and be pushed.
          writeFileSync(join(seed, "diverged.ts"), "base\n");
          git(seed, "commit", "-am", "main reverts");
          git(seed, "push", "origin", "main");
          git(work, "fetch", "--depth=1", "origin", "main");
          git(work, "reset", "--hard", "FETCH_HEAD");
          if (start !== "on the base branch") git(work, "checkout", "--detach");
          const main = git(work, "rev-parse", "main");

          const merged = await mergeBase(dir, work);

          expect(merged.result.isError, merged.result.content?.[0]?.text).toBeFalsy();
          expect(remoteTip(work, "main")).toBe(main);
          expect(git(work, "rev-parse", "main")).toBe(main);
          expect(remoteTip(work, "atomaton/issue-1")).toBe("");
          expect(readFileSync(join(work, "parent-only.ts"), "utf8")).toBe("the parent's work\n");
        } finally {
          removeTemp(root);
          removeTemp(dir);
        }
      },
      60_000,
    );

    test("uncommitted work is refused, and no branch is made", async () => {
      const { root, work } = makeStackedRunFixture();
      const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
      try {
        detachOnParent(work);
        writeFileSync(join(work, "touched.ts"), "the run's work\n");

        const refused = await mergeBase(dir, work);

        expect(refused.result.isError).toBe(true);
        expect(refused.result.content[0].text).toContain("uncommitted changes");
        expect(git(work, "branch", "--list", "atomaton/issue-1")).toBe("");
      } finally {
        removeTemp(root);
        removeTemp(dir);
      }
    }, 60_000);
  });

  /**
   * #381. The same collision in a file that cannot hold git's markers.
   *
   * Measured before the fix, on this fixture: `stash pop` exited 1 with "Cannot merge
   * binary files", the worktree copy was the PARENT's bytes, and `git diff
   * --diff-filter=U` named `logo.bin` — while the guard's marker test read "no markers
   * anywhere" as "resolved", staged the parent's copy with `git add -A`, and committed
   * the run's work away without a word. All three halves are asserted here: the refusal
   * names the path, the parent's bytes are not what gets committed, and the run's own
   * version is reachable and is what lands on the branch once the choice is declared.
   */
  test("a binary both sides changed is refused by name, not committed as the other side's bytes", async () => {
    const { root, work } = makeStackedRunFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
    try {
      writeFileSync(join(work, "logo.bin"), RUN_LOGO);
      // From the remote: a depth-1 clone's refspec names `main`, so the parent's branch
      // is not in this checkout until `commit_and_push` fetches it.
      const parentHead =
        git(work, "ls-remote", "--heads", "origin", "refs/heads/atomaton/issue-149").split(/\s+/)[0] ?? "";

      const refused = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 50, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(refused.result.isError).toBe(true);
      const why = refused.result.content[0].text as string;
      expect(why).toContain("logo.bin");
      // The half the old message got wrong: it promised markers for a path that can hold
      // none, and named no way to reach the side the worktree is not showing.
      expect(why).not.toContain("conflict markers are in those files");
      expect(why).toContain(":3:");
      expect(why).toContain("resolved_paths");

      // Nothing was committed and nothing was pushed: the branch is still the parent's tip.
      expect(git(work, "rev-parse", "HEAD")).toBe(parentHead);
      expect(git(work, "ls-remote", "--heads", "origin", "refs/heads/atomaton/issue-1")).toBe("");
      // The worktree holds the parent's bytes, which is the state that reads as "resolved"...
      expect(readFileSync(join(work, "logo.bin"))).toEqual(PARENT_LOGO);
      expect(git(work, "status", "--porcelain")).toContain("UU logo.bin");
      // ...and this run's version is in the index, not only in a stash entry.
      expect(gitBytes(work, "show", ":3:logo.bin")).toEqual(RUN_LOGO);

      // The silent loss itself: no markers in the file, so a guard that reads the file
      // would call this resolved and commit the parent's copy over the run's work.
      const undeclared = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 51, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(undeclared.result.isError).toBe(true);
      expect(undeclared.result.content[0].text).toContain("logo.bin");
      expect(git(work, "rev-parse", "HEAD")).toBe(parentHead);
      expect(git(work, "ls-remote", "--heads", "origin", "refs/heads/atomaton/issue-1")).toBe("");

      writeFileSync(join(work, "logo.bin"), gitBytes(work, "show", ":3:logo.bin"));
      const committed = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 52, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work", resolved_paths: ["logo.bin"] } } },
        stackedRunEnv(dir),
        work,
      );
      expect(committed.result.isError, committed.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(committed.result.content[0].text)).toMatchObject({ ok: true, committed: true, pushed: true });

      // What landed on the parent's branch is this run's bytes, chosen by the declaration.
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-1:refs/remotes/origin/atomaton/issue-1");
      expect(gitBytes(work, "show", "origin/atomaton/issue-1:logo.bin")).toEqual(RUN_LOGO);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The other way the two bases collide: a file the run created and the parent's branch
   * already has. It is the case `git stash pop` handles worst — an untracked file it
   * cannot restore leaves the parent's copy in the worktree and the run's in the stash,
   * which reads as a clean tree holding the wrong content.
   */
  test("a file the run created that the parent's branch already has is a conflict, not a silent loss", async () => {
    const { root, work } = makeStackedRunFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
    try {
      writeFileSync(join(work, "parent-only.ts"), "the run's version\n");

      const refused = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 43, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(refused.result.isError).toBe(true);
      expect(refused.result.content[0].text).toContain("parent-only.ts");

      const both = readFileSync(join(work, "parent-only.ts"), "utf8");
      expect(both).toContain("<<<<<<< ");
      expect(both).toContain("the parent's work");
      expect(both).toContain("the run's version");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * And the ordinary stacking path, where the parent's branch moved only in files this
   * run did not touch: the work is carried, the parent's versions win in those files,
   * and nothing is refused.
   */
  test("a run whose files the parent's branch did not move commits onto it unchanged", async () => {
    const { root, work } = makeStackedRunFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-stacked-env-"));
    try {
      writeFileSync(join(work, "touched.ts"), "the run's work\n");

      const committed = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 44, method: "tools/call", params: { name: "commit_and_push", arguments: { message: "the work" } } },
        stackedRunEnv(dir),
        work,
      );
      expect(committed.result.isError, committed.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(committed.result.content[0].text)).toMatchObject({ ok: true, committed: true, pushed: true });

      // The parent's version of the file `main` disagrees about, not `main`'s.
      const head = git(work, "rev-parse", "HEAD");
      expect(git(work, "ls-remote", "--heads", "origin", "refs/heads/atomaton/issue-1").split(/\s+/)[0]).toBe(head);
      git(work, "fetch", "origin", "refs/heads/atomaton/issue-1:refs/remotes/origin/atomaton/issue-1");
      expect(git(work, "show", "origin/atomaton/issue-1:diverged.ts")).toBe("parent");
      expect(git(work, "show", "origin/atomaton/issue-1:parent-only.ts")).toBe("the parent's work");
      expect(git(work, "show", "origin/atomaton/issue-1:touched.ts")).toBe("the run's work");
      // Nothing of the run's was left behind in a stash entry.
      expect(git(work, "stash", "list")).toBe("");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  test("sync_branch reports divergence without rewriting local history", async () => {
    const { root, seed, work } = makeRemoteBranchFixture();
    try {
      advanceRemote(seed);
      git(work, "config", "user.name", "Atomaton Test");
      git(work, "config", "user.email", "atomaton@example.com");
      writeFileSync(join(work, "local.txt"), "local\n");
      git(work, "add", "local.txt");
      git(work, "commit", "-m", "local update");
      const localHead = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "sync_branch", arguments: {} } },
        { BRANCH: "atomaton/issue-1" },
        work,
      );
      const result = JSON.parse(response.result.content[0].text) as { status: string; ahead: number; behind: number };
      expect(result).toMatchObject({ status: "diverged", ahead: 1, behind: 1 });
      expect(git(work, "rev-parse", "HEAD")).toBe(localHead);
    } finally {
      removeTemp(root);
    }
  });

  /**
   * #264: a pull request whose base had moved ahead could be brought up to date by no
   * tool at all. `sync_branch` answers the other question -- this branch against its own
   * remote branch -- and the shell guard refused a raw merge by naming a tool set with
   * no merge in it, so the run that hit it built the merge out of `commit-tree` and
   * `update-ref`, where no ops log could see it.
   */
  test("merge_base_into_branch merges the base in and pushes the merge commit", async () => {
    const { root, seed, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      const baseSha = commitOnMain(seed, "README.md", "readme, updated\n");
      const before = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 20, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const result = JSON.parse(response.result.content[0].text) as {
        status: string; base: string; base_sha: string; commit: string;
      };
      expect(result).toMatchObject({ status: "merged", base: "main", base_sha: baseSha });

      // A merge commit: the branch's own work is the first parent, the base the second.
      const parents = git(work, "rev-list", "--parents", "-n", "1", "HEAD").split(/\s+/);
      expect(parents.length).toBe(3);
      expect(git(work, "rev-parse", "HEAD^1")).toBe(before);
      expect(git(work, "rev-parse", "HEAD^2")).toBe(baseSha);
      expect(git(work, "rev-parse", "HEAD")).toBe(result.commit);
      // Pushed, because a merge nobody can see is not a pull request that can merge.
      expect(git(work, "rev-parse", "origin/atomaton/issue-1")).toBe(result.commit);

      expect(opsLog(dir).find((entry) => entry.op === "merge_base_into_branch")).toMatchObject({
        status: "merged",
        base: "main",
        base_sha: baseSha,
      });
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The other route that commits and pushes, and the one where the undo is `--hard`: this
   * tool refuses to start on a dirty worktree, so the tree the reset restores is one the
   * run already had, and the merge is rebuildable by calling the same tool again.
   */
  test("a permanently refused push takes the merge commit back off the branch", async () => {
    const { root, seed, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      commitOnMain(seed, "README.md", "readme, updated\n");
      const before = git(work, "rev-parse", "HEAD");
      refusePushesAsGitHub(root);

      const refused = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 72, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );

      expect(refused.result.isError).toBe(true);
      expect(refused.result.content[0].text).toContain(GITHUB_WORKFLOWS_REFUSAL);
      expect(git(work, "rev-parse", "HEAD")).toBe(before);
      expect(git(work, "status", "--porcelain")).toBe("");
      expect(opsLog(dir).find((entry) => entry.op === "push_rollback")).toMatchObject({ mode: "hard", to: before });
      // The merge is not recorded as one that happened: the run's work did not move.
      expect(opsLog(dir).find((entry) => entry.op === "merge_base_into_branch")).toMatchObject({ status: "failed" });
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #372: `actions/checkout` clones at depth 1 unless a workflow asks for more, so the
   * branch's own ancestry stops at the commit that was checked out. `git merge` then
   * finds no common ancestor and refuses with `fatal: refusing to merge unrelated
   * histories` — while GitHub has the merge base all along. The tool deepens the
   * checkout to where the merge base is and merges, rather than handing the run a
   * message about its own clone.
   */
  test("merge_base_into_branch deepens a depth-1 checkout rather than reporting unrelated histories", async () => {
    const { root, seed, work } = makeShallowMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      expect(existsSync(join(work, ".git", "shallow"))).toBe(true);
      const baseSha = commitOnMain(seed, "README.md", "readme, updated\n");
      const before = git(work, "rev-parse", "HEAD");
      // Another issue's branch: deepening must not fetch it (#2007).
      git(seed, "checkout", "-b", "atomaton/issue-9", "main");
      git(seed, "push", "origin", "atomaton/issue-9");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 26, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const result = JSON.parse(response.result.content[0].text) as {
        status: string; base: string; base_sha: string; commit: string;
      };
      expect(result).toMatchObject({ status: "merged", base: "main", base_sha: baseSha });

      const parents = git(work, "rev-list", "--parents", "-n", "1", "HEAD").split(/\s+/);
      expect(parents.length).toBe(3);
      expect(git(work, "rev-parse", "HEAD^1")).toBe(before);
      expect(git(work, "rev-parse", "HEAD^2")).toBe(baseSha);
      expect(git(work, "rev-parse", "origin/atomaton/issue-1")).toBe(result.commit);
      expect(opsLog(dir).find((entry) => entry.op === "merge_base_into_branch")).toMatchObject({
        status: "merged",
        deepened: true,
      });
      expect(() => git(work, "rev-parse", "--verify", "refs/remotes/origin/atomaton/issue-9")).toThrow();
      // Each stage's seconds are written, so the next slow call can be located.
      const timing = opsLog(dir).find((entry) => entry.op === "merge_base_into_branch_timing") as
        | Record<string, unknown>
        | undefined;
      for (const stage of ["fetch", "deepen", "merge", "push"]) expect(typeof timing?.[stage]).toBe("number");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The other half of the same truncation: on a depth-1 checkout `--is-ancestor` reads
   * history it does not have as "not an ancestor", so a base that is already in gets
   * merged again — or, with no merge base visible, fails instead. Nothing should be
   * committed when there is nothing to bring in.
   */
  test("merge_base_into_branch sees a base that is already an ancestor on a depth-1 checkout", async () => {
    const { root, work } = makeShallowMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      const before = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 27, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text)).toMatchObject({ status: "up_to_date" });
      expect(git(work, "rev-parse", "HEAD")).toBe(before);
      expect(existsSync(join(work, ".git", "MERGE_HEAD"))).toBe(false);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * A call that timed out may have pushed already, and its retry sees "up to date".
   * What the head owes is a validation, not a push, so the dispatch happens there too —
   * once: a head that already has its hold is being validated or has been.
   */
  describe("merge_base_into_branch dispatches validation for the head it leaves", () => {
    const calls = (dir: string): string[][] =>
      readFileSync(join(dir, "gh.log"), "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
    const dispatches = (dir: string) => calls(dir).filter((argv) => argv[0] === "workflow" && argv[1] === "run");
    const holdsPosted = (dir: string) =>
      calls(dir).filter((argv) => argv.some((a) => a.includes("issues/123/comments")) && argv.includes("POST"));

    function run(work: string, dir: string, thread: unknown[]) {
      return sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 28, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        {
          ...mergeBaseEnv(dir),
          FAKE_GH_RESPONSES: JSON.stringify([
            linkHistoryRule(1, null),
            { match: ["repo", "view"], stdout: JSON.stringify({ defaultBranchRef: { name: "main" } }) },
            { match: ["pr", "list"], stdout: JSON.stringify([{ number: 123, isCrossRepository: false }]) },
            { match: ["api", "pulls/123/files"], stdout: "[]" },
            { match: ["issues/123/comments", "POST"], stdout: "555" },
            { match: ["issues/123/comments"], stdout: JSON.stringify(thread) },
            { match: ["workflow", "run"], stdout: "" },
          ]),
        },
        work,
      );
    }

    test("up to date with no validation for the head: the hold is posted and one run dispatched", async () => {
      const { root, work } = makeMergeBaseFixture();
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
      try {
        const response = await run(work, dir, []);
        expect(JSON.parse(response.result.content[0].text)).toMatchObject({ status: "up_to_date" });
        expect(holdsPosted(dir)).toHaveLength(1);
        expect(dispatches(dir)).toHaveLength(1);
      } finally {
        removeTemp(root);
        removeTemp(dir);
      }
    }, 60_000);

    test("up to date with a hold already naming the head: nothing is posted or dispatched", async () => {
      const { root, work } = makeMergeBaseFixture();
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
      try {
        const head = git(work, "rev-parse", "HEAD");
        const held = [{
          id: 900,
          body: `<!-- atomaton:hold=validation head=${head} ask=12 run=34 -->\nAtomaton: CI is running.`,
          created_at: "2026-10-24T09:00:00Z",
          user: { type: "Bot" },
        }];
        const response = await run(work, dir, held);
        expect(JSON.parse(response.result.content[0].text)).toMatchObject({ status: "up_to_date" });
        expect(holdsPosted(dir)).toHaveLength(0);
        expect(dispatches(dir)).toHaveLength(0);
      } finally {
        removeTemp(root);
        removeTemp(dir);
      }
    }, 60_000);

    test("a merge that moved the remote dispatches exactly once", async () => {
      const { root, seed, work } = makeMergeBaseFixture();
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
      try {
        commitOnMain(seed, "README.md", "readme, updated\n");
        const response = await run(work, dir, []);
        expect(JSON.parse(response.result.content[0].text)).toMatchObject({ status: "merged" });
        expect(holdsPosted(dir)).toHaveLength(1);
        expect(dispatches(dir)).toHaveLength(1);
      } finally {
        removeTemp(root);
        removeTemp(dir);
      }
    }, 60_000);
  });

  /**
   * A merge base that really is absent is the tool's to say plainly. git's own
   * `refusing to merge unrelated histories` is true of the branches here, and the run
   * should hear that with nothing half-done behind it.
   */
  test("merge_base_into_branch names a genuinely missing merge base and merges nothing", async () => {
    const { root, seed, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      // `main` rewritten to an unrelated root: the one case where no common ancestor
      // exists in any checkout.
      git(seed, "checkout", "--orphan", "rewritten");
      git(seed, "rm", "-rf", ".");
      writeFileSync(join(seed, "README.md"), "an unrelated root\n");
      git(seed, "add", "README.md");
      git(seed, "commit", "-m", "a rewritten main");
      git(seed, "push", "-f", "origin", "rewritten:main");
      // The rewritten base is not a fast-forward, and the tool fetches the base with a
      // refspec that is not forced: without dropping the stale copy, this would fail on
      // the fetch and never reach the question the test is about.
      git(work, "update-ref", "-d", "refs/remotes/origin/main");
      const before = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 28, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      expect(response.result.isError).toBe(true);
      expect(response.result.content[0].text).toContain("share no common ancestor");
      expect(git(work, "rev-parse", "HEAD")).toBe(before);
      expect(existsSync(join(work, ".git", "MERGE_HEAD"))).toBe(false);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  test("merge_base_into_branch reports a base that is already an ancestor", async () => {
    const { root, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      const before = git(work, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 21, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      const result = JSON.parse(response.result.content[0].text) as { status: string };
      expect(result.status).toBe("up_to_date");
      expect(git(work, "rev-parse", "HEAD")).toBe(before);
      expect(opsLog(dir).find((entry) => entry.op === "merge_base_into_branch")).toMatchObject({
        status: "up_to_date",
      });
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * #2007: the merge landed locally and the call was cut off before its push. Calling
   * again must finish the job, so the repeat converges on "the remote's head holds the
   * base" however the first call ended.
   */
  test("merge_base_into_branch pushes a merge an earlier, cut-off call left unpushed", async () => {
    const { root, seed, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      const baseSha = commitOnMain(seed, "README.md", "readme, updated\n");
      git(work, "fetch", "origin");
      git(work, "merge", "--no-ff", "-m", "merge main", "origin/main");
      const merged = git(work, "rev-parse", "HEAD");
      expect(git(work, "rev-parse", "origin/atomaton/issue-1")).not.toBe(merged);

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 29, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text)).toMatchObject({ status: "up_to_date", base_sha: baseSha });
      expect(git(join(root, "remote.git"), "rev-parse", "atomaton/issue-1")).toBe(merged);
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * A pull request run has no issue to resolve the tree from: its `NUMBER` is the pull
   * request, and the base that pull request aims at is the branch it has to take in.
   * Reading it from the pull request is what keeps a stacked pull request bringing in
   * its parent's branch rather than the release branch underneath it.
   */
  test("a pull request run brings in the base its own pull request aims at", async () => {
    const { root, seed, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      git(seed, "checkout", "-b", "atomaton/issue-12");
      writeFileSync(join(seed, "README.md"), "the parent moved on\n");
      git(seed, "add", "README.md");
      git(seed, "commit", "-m", "parent update");
      git(seed, "push", "origin", "atomaton/issue-12");
      const parentSha = git(seed, "rev-parse", "HEAD");

      const response = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 25, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        {
          TYPE: "pr",
          NUMBER: "7",
          BRANCH: "atomaton/issue-1",
          ATOMATON_OPS_LOG: join(dir, "ops.log"),
          FAKE_GH_LOG: join(dir, "gh.log"),
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["pr", "view"], stdout: JSON.stringify({ baseRefName: "atomaton/issue-12" }) },
            { match: ["pr", "list"], stdout: "[]" },
          ]),
        },
        work,
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text)).toMatchObject({
        status: "merged",
        base: "atomaton/issue-12",
        base_sha: parentSha,
      });
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * A conflict is the agent's to decide, not the tool's. Nothing is committed, the
   * markers are left where the agent will read them, and `commit_and_push` is what
   * closes the merge -- refusing until the path is declared in `resolved_paths`, because
   * `git add -A` would otherwise mark it resolved and commit whatever is in the file.
   */
  test("a conflict is left in the worktree, committed by nobody but the agent", async () => {
    const { root, seed, work } = makeMergeBaseFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-base-env-"));
    try {
      const branchHead = commitOnWork(work, "shared.txt", "from the branch\n");
      const baseSha = commitOnMain(seed, "shared.txt", "from the base\n");

      const conflicted = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 22, method: "tools/call", params: { name: "merge_base_into_branch", arguments: {} } },
        mergeBaseEnv(dir),
        work,
      );
      expect(conflicted.result.isError, conflicted.result.content?.[0]?.text).toBeFalsy();
      const result = JSON.parse(conflicted.result.content[0].text) as { status: string; files: string[]; base_sha: string; note: string };
      expect(result).toMatchObject({ status: "conflicts", base_sha: baseSha });
      expect(result.files).toContain("shared.txt");
      // The note says how a conflict is closed now: a declaration, and both sides in the
      // index -- the same route a binary takes, since it can hold no markers.
      expect(result.note).toContain("resolved_paths");
      expect(result.note).toContain(":3:");
      // Nothing was committed, and the markers are in the file for the agent to read.
      expect(git(work, "rev-parse", "HEAD")).toBe(branchHead);
      expect(readFileSync(join(work, "shared.txt"), "utf8")).toContain("<<<<<<<");
      expect(git(work, "rev-parse", "-q", "--verify", "MERGE_HEAD")).toBe(baseSha);
      expect(opsLog(dir).find((entry) => entry.op === "merge_base_into_branch")).toMatchObject({
        status: "conflicts",
        base: "main",
      });

      const refused = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 23, method: "tools/call",
          params: { name: "commit_and_push", arguments: { message: "resolve the conflict" } },
        },
        mergeBaseEnv(dir),
        work,
      );
      expect(refused.result.isError).toBe(true);
      expect(refused.result.content[0].text).toContain("shared.txt");
      // Both sides are named where they are, not as markers: a binary holds none.
      expect(refused.result.content[0].text).toContain(":2:");
      expect(refused.result.content[0].text).toContain(":3:");
      expect(git(work, "rev-parse", "HEAD")).toBe(branchHead);

      writeFileSync(join(work, "shared.txt"), "from the branch, and the base\n");
      const closed = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 24, method: "tools/call",
          params: {
            name: "commit_and_push",
            arguments: { message: "resolve the conflict", resolved_paths: ["shared.txt"] },
          },
        },
        mergeBaseEnv(dir),
        work,
      );
      expect(closed.result.isError, closed.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(closed.result.content[0].text)).toMatchObject({ ok: true, committed: true, merge_head: baseSha });

      // Closed as a merge commit, not as a plain commit that happens to have the base's
      // tree: both parents are there, and the message says what was taken in.
      const parents = git(work, "rev-list", "--parents", "-n", "1", "HEAD").split(/\s+/);
      expect(parents.length).toBe(3);
      expect(git(work, "rev-parse", "HEAD^2")).toBe(baseSha);
      const message = git(work, "log", "-1", "--format=%B");
      expect(message).toContain("resolve the conflict");
      expect(message).toContain("Merge base branch 'main'");
      expect(message).toContain(baseSha.slice(0, 12));
      // ...and it reached origin, so the pull request's head is current.
      expect(git(work, "rev-parse", "origin/atomaton/issue-1")).toBe(git(work, "rev-parse", "HEAD"));
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  test("create_sub_issue rejects malformed gh output", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 3, method: "tools/call",
        params: { name: "create_sub_issue", arguments: { title: "Test", body: "Do the thing." } },
      },
      {
        ...fakeGhSeam(),
        // A run on an issue, because a sub-issue needs a parent to be linked under.
        NUMBER: "1",
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "not-a-url" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("gh issue create: unexpected output");
  });

  /**
   * The sibling of the test above, for the tool whose whole purpose is having no
   * parent. Nothing is linked, so nothing has to be resolved first.
   */
  test("create_root_issue rejects malformed gh output", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 3, method: "tools/call",
        params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "Test", body: "Do the thing." } },
      },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "not-a-url" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("gh issue create: unexpected output");
  });

  /**
   * An issue with no body is a work order nobody received (#960).
   *
   * A run's first `create_sub_issue` omitted `body`, which the schema then allowed: the
   * child was created, linked under the parent, and never started -- and it stayed open
   * holding the parent's aggregation on a node no agent would ever close. Making the
   * same call complete is the whole of the recovery, so the refusal has to say that the
   * body is what is missing and that nothing was created.
   *
   * Nothing reaching `gh` at all is the stronger claim than "no issue": it also covers
   * the sub-issue label the child would have been provisioned, and the duplicate search
   * a root issue would have run.
   */
  for (const tool of ["create_sub_issue", "create_root_issue"] as const) {
    for (const [what, body] of [
      ["omitted", undefined],
      ["empty", ""],
      ["whitespace only", " \n\t "],
    ] as const) {
      test(`${tool} refuses a body that is ${what}, and creates nothing`, async () => {
        const dir = mkdtempSync(join(tmpdir(), "atomaton-empty-body-"));
        const log = join(dir, "gh.log");
        try {
          const r = await sendRequest(
            "github.ts",
            {
              jsonrpc: "2.0", id: 60, method: "tools/call",
              params: {
                name: tool,
                arguments: { ...(tool === "create_root_issue" ? { path: null, defect: null } : {}), title: "A child with no work order", ...(body === undefined ? {} : { body }) },
              },
            },
            // A run on an issue, so neither tool is refused for the run it sits on.
            { ...fakeGhSeam(), NUMBER: "1", FAKE_GH_LOG: log },
          );
          expect(r.result.isError).toBe(true);
          const text = r.result.content[0].text;
          // In words, because that is the acceptance criterion: the caller is told the
          // body is what it left out, not merely that the call was invalid.
          expect(text).toContain("needs a body");
          expect(text).toContain("nothing was created");
          expect(existsSync(log) ? readFileSync(log, "utf8") : "", "only the hold is read").not.toMatch(/"create"|POST/);
        } finally {
          removeTemp(dir);
        }
      });
    }
  }

  /**
   * The tag decides who hears about this work, so an agent that can write it can
   * redirect the report of its own failure or address it to a name nobody reads.
   * `create_pr` refused this and the issue-creating tools did not, and the asymmetry
   * mattered most exactly when the requester was unknown -- with no machine tag to win
   * the first match, the agent's was the only one in the body.
   */
  /**
   * Agent prose landing where people read gets its mentions checked.
   *
   * Written against `submit_pr_review`, which was the one such place that had never
   * had the check and the likeliest to name somebody. That tool is gone -- a review
   * the shared identity cannot approve or request changes on said the same thing as
   * the run's final message -- so the same property is held here on a body that is
   * still written.
   */
  test("a body an agent writes escapes a mention it cannot vouch for", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-body-mentions-"));
    const log = join(dir, "gh.log");
    try {
      await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 41, method: "tools/call",
          params: {
            name: "create_sub_issue",
            arguments: { title: "A defect", body: "Looks right. @torvalds should see this." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "1",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["issue", "create"], stdout: "https://github.com/o/r/issues/7" },
            // The link has to succeed for the call to succeed: a sub-issue whose parent
            // could not be recorded is a failed call, which is the whole of #182.
            { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { id: "I_x" } } } }) },
          ]),
        },
      );
      // The argv as issued, rather than the log as text: what matters is the string gh
      // was handed, and reading it back through JSON is how every other test here does it.
      // The element AFTER `--body`: the sub-issue label is appended after the body, and
      // `gh label create` runs first and carries no `--body`.
      const calls = readFileSync(log, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as string[]);
      const create = calls.find((argv) => argv.includes("--body"));
      const body = create ? (create[create.indexOf("--body") + 1] ?? "") : "";
      // Backticked, so GitHub sends no notification and the name still reads.
      expect(body).toContain("Looks right. `@torvalds` should see this.");
      // And the notice the other three paths add, so a person reading the review can see
      // that a mention was intended and did not happen.
      expect(body).toContain("had the notification removed");
    } finally {
      removeTemp(dir);
    }
  });

  test("create_sub_issue refuses a body that already names who to notify", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 31, method: "tools/call",
        params: {
          name: "create_sub_issue",
          arguments: { title: "Test", body: "<!-- atomaton:notify=someone-else -->" },
        },
      },
      {
        ...fakeGhSeam(),
        NUMBER: "1",
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("already contains a notify tag");
  });

  /**
   * A command on a line of its own is a request from someone entitled to make it, and
   * a body an agent wrote is not one — but the next reader takes it for one:
   * `resolve-entry-agent.ts` reads an issue body for the agent to start, and
   * `entrypoints/machinery/lib/directive.ts` reads a pull request body the same way. So an agent writing
   * `/engineer` into a body would start a run by accident.
   */
  test("create_sub_issue refuses a body carrying a command on its own line", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 32, method: "tools/call",
        params: {
          name: "create_sub_issue",
          arguments: { title: "Test", body: "Do the thing.\n\n/engineer" },
        },
      },
      {
        ...fakeGhSeam(),
        NUMBER: "1",
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("/engineer");
    expect(r.result.content[0].text).toContain("launch_sub_agent");
  });

  // The point of "on a line of its own": prose that mentions a command is not one.
  test("create_sub_issue allows a command mentioned inside a sentence", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 33, method: "tools/call",
        params: {
          name: "create_sub_issue",
          arguments: { title: "Test", body: "Comment /engineer to start one." },
        },
      },
      {
        ...fakeGhSeam(),
        NUMBER: "1",
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" },
          { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { id: "I_x" } } } }) },
        ]),
      },
    );
    expect(r.result.isError).toBe(false);
  });

  /**
   * A pull request run reviews or fixes one pull request; it does not decompose work.
   * `NUMBER` on such a run is the pull request's own number, so a sub-issue created
   * here would hang under a node that was never decomposing anything -- and the pull
   * request's `atomaton/in-progress` guard would be held by a chain that had moved
   * elsewhere.
   */
  test("create_sub_issue refuses on a pull request run", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 34, method: "tools/call",
        params: { name: "create_sub_issue", arguments: { title: "Child task" } },
      },
      {
        ...fakeGhSeam(),
        TYPE: "pr",
        NUMBER: "21",
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("pull request");
    // And is pointed at the tool that does work here, rather than left with no route.
    expect(r.result.content[0].text).toContain("create_root_issue");
  });

  /**
   * `edit_sub_issue_body` and `close_sub_issue` act only on a child of this run's issue that
   * no agent has been started on. Every refusal has to leave `gh issue edit`/`close` unissued:
   * a rewrite under a running agent cannot be taken back.
   */
  describe("edit_sub_issue_body and close_sub_issue", () => {
    type Case = { name: string; rules: FakeGhRule[]; env?: Record<string, string>; says: string };
    // A marker only counts from the machinery: a person quoting one is not a dispatch.
    const DISPATCH = JSON.stringify([
      { id: 1, body: "<!-- atomaton:dispatch=engineer -->", user: { login: "bot", type: "Bot" }, created_at: "2026-01-02T00:00:00Z" },
    ]);
    const child = (comments: string, state = "open"): FakeGhRule[] => [
      ...parentChain(7, 3),
      { match: ["api", "issues/7"], notMatch: ["comments"], stdout: JSON.stringify({ state }) },
      { match: ["api", "issues/7/comments"], stdout: comments },
      { match: ["issue", "edit"] },
      { match: ["issue", "close"] },
    ];
    const calls = (log: string): string[][] =>
      existsSync(log) ? readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l) as string[]) : [];

    const refusals: Case[] = [
      { name: "a child of another issue", rules: [...parentChain(7, 9), ...child("[]").slice(2)], says: "not a child of #3" },
      { name: "a root issue", rules: [linkHistoryRule(7, null), ...child("[]").slice(2)], says: "a root issue" },
      { name: "a pull request run", rules: child("[]"), env: { TYPE: "pr" }, says: "pull request" },
      { name: "an unreadable parent", rules: child("[]").slice(2), says: "Could not read the parent" },
      { name: "a closed child", rules: child("[]", "closed"), says: "already closed" },
      { name: "a launched child", rules: child(DISPATCH), says: "already launched" },
      { name: "an unreadable thread", rules: child("[]").filter((r) => !r.match.includes("issues/7/comments")), says: "Could not read the thread" },
    ];

    for (const [tool, args] of [
      ["edit_sub_issue_body", { issue: 7, body: "New plan." }],
      ["close_sub_issue", { issue: 7, reason: "The design changed." }],
    ] as const) {
      const verb = tool === "edit_sub_issue_body" ? "edit" : "close";

      for (const c of refusals) {
        test(`${tool} refuses ${c.name} and changes nothing`, async () => {
          const dir = mkdtempSync(join(tmpdir(), "atomaton-sub-issue-guard-"));
          const log = join(dir, "gh.log");
          try {
            const r = await sendRequest(
              "github.ts",
              { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: tool, arguments: args } },
              { ...fakeGhSeam(), TYPE: "issue", NUMBER: "3", FAKE_GH_LOG: log, ...c.env, FAKE_GH_RESPONSES: JSON.stringify(c.rules) },
            );
            expect(r.result.isError).toBe(true);
            expect(r.result.content[0].text).toContain(c.says);
            expect(calls(log).some((argv) => argv[0] === "issue" && argv[1] === verb)).toBe(false);
          } finally {
            removeTemp(dir);
          }
        });
      }

      test(`${tool} acts on a child that has not been launched`, async () => {
        const dir = mkdtempSync(join(tmpdir(), "atomaton-sub-issue-ok-"));
        const log = join(dir, "gh.log");
        try {
          const r = await sendRequest(
            "github.ts",
            { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: tool, arguments: args } },
            { ...fakeGhSeam(), TYPE: "issue", NUMBER: "3", FAKE_GH_LOG: log, FAKE_GH_RESPONSES: JSON.stringify(child("[]")) },
          );
          expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
          const argv = calls(log).find((c) => c[0] === "issue" && c[1] === verb);
          expect(argv, `gh issue ${verb} was issued`).toBeDefined();
          expect(argv).toContain("7");
          if (verb === "edit") {
            expect(argv).toContain("--body");
            expect(argv, "the title is not touched").not.toContain("--title");
            expect(argv!.join("\n")).toContain("New plan.");
          } else {
            expect(argv).toContain("not planned");
            expect(argv).toContain("The design changed.");
          }
        } finally {
          removeTemp(dir);
        }
      });
    }
  });

  // This token's close raises no event, so the tool itself resumes whoever waited for the child.
  test("close_sub_issue resumes an issue waiting for the child it closed", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-sub-issue-waiter-"));
    const log = join(dir, "gh.log");
    const bot = (body: string) => JSON.stringify([{ id: 1, body, user: { type: "Bot" } }]);
    const rules: FakeGhRule[] = [
      ...parentChain(7, 3),
      linkHistoryRule(9, null),
      {
        match: ["api", "issues/7"],
        notMatch: ["comments"],
        after: ["not planned"],
        stdout: JSON.stringify({ state: "closed", state_reason: "not_planned", body: "<!-- atomaton:waiting-issue=9 -->" }),
      },
      { match: ["api", "issues/7"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
      { match: ["api", "issues/7/comments"], stdout: "[]" },
      { match: ["issue", "close"] },
      { match: ["api", "issues/9/comments", "POST"], stdout: "900" },
      { match: ["api", "issues/9/comments"], stdout: bot("<!-- atomaton:ended=waiting answers=0 run=0 -->\n<!-- atomaton:awaits=7 -->") },
      { match: ["api", "issues/9"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
    ];
    try {
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "close_sub_issue", arguments: { issue: 7, reason: "The design changed." } } },
        { ...fakeGhSeam(), TYPE: "issue", NUMBER: "3", FAKE_GH_LOG: log, FAKE_GH_RESPONSES: JSON.stringify(rules) },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(readFileSync(log, "utf8")).toContain("not completed: #7.");
    } finally {
      removeTemp(dir);
    }
  });

  test("create_sub_issue provisions the sub-issue label before creating a child", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-create-sub-issue-"));
    const log = join(dir, "gh.log");
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 4, method: "tools/call",
          params: { name: "create_sub_issue", arguments: { title: "Child task", body: "Do the thing." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["label", "create", "atomaton/sub-issue"] },
            { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/12" },
            { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { id: "I_x" } } } }) },
          ]),
        },
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const label = calls.find((argv) => argv[0] === "label" && argv[1] === "create");
      expect(label, "the sub-issue label has to exist before it can be applied").toBeDefined();
      expect(label).toContain("--force");
      const created = calls.find((argv) => argv[0] === "issue" && argv[1] === "create");
      expect(created, "the child issue itself").toBeDefined();
      expect(created).toContain("atomaton/sub-issue");
      // And the link, which is now the only record of the edge (#182).
      const link = calls.find((argv) => argv.some((a) => a.includes("addSubIssue")));
      expect(link, "a sub-issue has to be linked under the issue the run is on").toBeDefined();
      expect(link?.join(" "), "a link never takes an issue away from another parent").toContain("replaceParent:false");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * #1127, and #653's rule applied to the second creating tool: a title an open issue
   * already carries is not filed again.
   *
   * Two agents decomposing one parent in the same hour filed the same child twice. The
   * second child is a task no agent is started on — the decomposition already ran — and
   * the parent's aggregation waits for two children of one piece of work before it can
   * hand the whole thing on. `create_root_issue` has refused this since #1066; this tool
   * had no check at all.
   *
   * The second body is not dropped: it goes onto the issue that already exists, which is
   * the only reader a second filing has.
   */
  test("create_sub_issue does not file a second issue under a title an open one carries", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-sub-issue-duplicate-"));
    const log = join(dir, "gh.log");
    try {
      const response = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 41, method: "tools/call",
          params: { name: "create_sub_issue", arguments: { title: "Child task", body: "Do the thing." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // #12 is already under this run's own issue and not started: it passes.
            ...parentChain(12, 3),
            // The open issue that already carries the title.
            { match: ["issue", "list", "--search"], stdout: JSON.stringify([{ number: 12, title: "Child task" }]) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-5" },
            { match: ["label", "create", "atomaton/sub-issue"] },
            { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/99" },
            { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { id: "I_x" } } } }) },
          ]),
        },
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer).toMatchObject({ number: 12, created: false, duplicate_of: 12, linked: true });
      expect(answer.note, "the caller is told not to file it again").toContain("already carries this title");
      // No `parent`, and no `root`: #12 is an issue this call did not create and did not
      // move, and claiming either would be a fact about a node it only found.
      expect(answer).not.toHaveProperty("parent");
      expect(answer).not.toHaveProperty("root");

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(
        calls.some((argv) => argv[0] === "issue" && argv[1] === "create"),
        "a second child issue is what this exists to prevent",
      ).toBe(false);
      const comment = calls.find((argv) => argv[0] === "issue" && argv[1] === "comment");
      expect(comment, "the second filing's body is not thrown away").toBeDefined();
      expect(comment?.join(" "), "the comment says which search found it").toContain("create_sub_issue");
      expect(comment?.join(" "), "and carries the body it would have filed").toContain("Do the thing.");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * A title match is not a licence to take the issue it found: one that has started, or
   * that sits under another parent, is refused with a reason and nothing is posted on it.
   */
  const takeoverCases: { name: string; rule: FakeGhRule; says: string }[] = [
    {
      name: "has already started",
      rule: linkHistoryRule(12, 3, {
        comments: [{
          createdAt: "2026-01-02T00:00:00Z",
          body: `${DISPATCH_TAG.write("engineer")}\nstarted`,
          author: { __typename: "Bot", login: "github-actions" },
        }],
      }),
      says: "work has already started",
    },
    { name: "sits under another parent", rule: linkHistoryRule(12, 7), says: "already sits under #7" },
  ];
  for (const { name, rule, says } of takeoverCases) {
    test(`create_sub_issue refuses to link an existing issue that ${name}`, async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-sub-issue-takeover-"));
      const log = join(dir, "gh.log");
      try {
        const response = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 42, method: "tools/call",
            params: { name: "create_sub_issue", arguments: { title: "Child task", body: "Do the thing." } },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "3",
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              rule,
              // The replay also reads each parent's own history.
              linkHistoryRule(3, null),
              linkHistoryRule(7, null),
              { match: ["issue", "list", "--search"], stdout: JSON.stringify([{ number: 12, title: "Child task" }]) },
            ]),
          },
        );
        expect(response.result.isError).toBe(true);
        expect(response.result.content[0].text).toContain(says);
        const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
        expect(calls.some((argv) => argv[0] === "issue" && (argv[1] === "comment" || argv[1] === "create"))).toBe(false);
      } finally {
        removeTemp(dir);
      }
    });
  }

  /**
   * A sub-issue with no parent is not a sub-issue.
   *
   * This used to succeed and file a `note` saying nothing would aggregate the issue --
   * an issue wearing the sub-issue label, counted as a sibling, and belonging to no
   * tree. Creating something outside the tree is `create_root_issue`'s job now, so the
   * refusal names it instead of producing the half-made issue.
   */
  test("create_sub_issue refuses when this run has no issue to link under", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 36, method: "tools/call",
        params: { name: "create_sub_issue", arguments: { title: "Orphan" } },
      },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("create_root_issue");
  });

  /**
   * The root tool, on both run types.
   *
   * It is the one creating tool a pull request run may call, and that is the point of
   * it: #178/#179/#192 are three runs that found a defect in the tools, read the
   * prompt telling them to file one, and were refused by the only tool that could --
   * with nowhere else to put it. Nothing about an issue with no parent reproduces the
   * reasons `create_sub_issue` refuses on a pull request run.
   *
   * `label create` and `addSubIssue` are asserted absent from the argv actually issued,
   * not merely from the result: the label is the display marker of a sub-issue, so a root
   * issue wearing it shows as a child of a parent it does not have.
   */
  for (const [runType, article] of [["issue", "an"], ["pr", "a"]] as const) {
    test(`create_root_issue creates an unlabelled, unlinked issue on ${article} ${runType} run`, async () => {
      const dir = mkdtempSync(join(tmpdir(), `atomaton-create-root-${runType}-`));
      const log = join(dir, "gh.log");
      try {
        const response = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 4, method: "tools/call",
            params: {
              name: "create_root_issue",
              arguments: { path: null, defect: null, title: "A defect in the search server", body: "It returns nothing for a known query." },
            },
          },
          {
            ...fakeGhSeam(),
            TYPE: runType,
            NUMBER: "21",
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" }]),
          },
        );
        expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(response.result.content[0].text)).toMatchObject({
          number: 13,
          parent: null,
          root: true,
        });

        const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
        expect(calls.some((argv) => argv[0] === "label" && argv[1] === "create"), "a root issue carries no sub-issue label").toBe(false);
        expect(calls.some((argv) => argv.some((a) => a.includes("addSubIssue"))), "a root issue has no parent to link").toBe(false);
        expect(calls.some((argv) => argv[0] === "issue" && argv[1] === "create")).toBe(true);
        expect(calls.flat().join(" ")).not.toContain("atomaton/sub-issue");
      } finally {
        removeTemp(dir);
      }
    });
  }

  /**
   * An issue about a copy a release delivered is refused with code, outside upstream: the
   * text for upstream lands on the run's node, which waits for a person. Nothing is ever
   * created in another repository.
   */
  describe("create_root_issue and a delivered copy", () => {
    const DELIVERED = ".github/atomaton-runtime/tools/mcp/shell.ts";
    const run = async (given: string | null | ((root: string) => string), env: Record<string, string> = {}, rules: object[] = []) => {
      const root = makeConfigDir({ agents: { on_agent_issue: "off" } });
      writeFileSync(
        join(root, ".github/atomaton-release.json"),
        JSON.stringify({ version: "v9.9.9", files: [DELIVERED, ".github/workflows/atomaton-check.yml", ".github/atomaton/config.yaml"] }),
      );
      const log = join(root, "gh.log");
      const path = typeof given === "function" ? given(root) : given;
      const repo = env.GITHUB_REPOSITORY ?? "owner/repo";
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 70, method: "tools/call", params: { name: "create_root_issue", arguments: { path, defect: null, title: "shell hangs", body: "It never answers." } } },
          {
            ...fakeGhSeam(), TYPE: "issue", NUMBER: "21", ATOMATON_MACHINERY_ROOT: root, FAKE_GH_LOG: log, ...env,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rules,
              { match: ["issue", "list"], stdout: "[]" },
              { match: ["issue", "create"], stdout: `https://github.com/${repo}/issues/5` },
              { match: ["issue", "comment"], stdout: "" },
              { match: ["label", "create"], stdout: "" },
              { match: ["api", "--method"], stdout: "{}" },
              { match: ["api", `repos/${repo}/issues/21`], stdout: JSON.stringify({ state: "open", labels: [{ name: "atomaton/in-progress" }] }) },
            ]),
          },
        );
        const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l) as string[]);
        const creates = calls.filter((c) => c[0] === "issue" && c[1] === "create");
        for (const create of creates) expect(create[create.indexOf("--repo") + 1], "never another repository").toBe(repo);
        return { r, calls, creates };
      } finally {
        removeTemp(root);
      }
    };

    for (const path of [DELIVERED, `./${DELIVERED}:42`, join(process.cwd(), DELIVERED), ".github/workflows/atomaton-check.yml"]) {
      test(`${path.replace(process.cwd(), "<checkout>")} is refused, and the run's issue gets the text and the mark`, async () => {
        const { r, calls, creates } = await run(path);
        expect(r.result.isError).toBe(true);
        expect(r.result.content[0].text).toContain("Nothing was filed");
        expect(creates).toEqual([]);
        const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment")!;
        expect(comment.slice(2, 5)).toEqual(["21", "--repo", "owner/repo"]);
        for (const part of ["shell hangs", "It never answers.", "v9.9.9", "Path: .github/", "open and closed"]) {
          expect(comment.join(" ")).toContain(part);
        }
        expect(calls.some((c) => c.includes("POST") && c.includes("labels[]=atomaton/waiting-for-person"))).toBe(true);
      });
    }

    for (const [what, path] of [
      ["under the machinery tree", (root: string) => join(root, DELIVERED)],
      ["behind the machinery variable with a default", () => `\${ATOMATON_MACHINERY_ROOT:-.}/${DELIVERED}`],
      ["behind the bare machinery variable", () => `$ATOMATON_MACHINERY_ROOT/${DELIVERED}:42`],
    ] as const) {
      test(`a copy named ${what} is refused`, async () => {
        const { r, creates } = await run(path);
        expect(r.result.content[0].text).toContain("Nothing was filed");
        expect(creates).toEqual([]);
      });
    }

    test("a mark that could not be set is said in the refusal, with why", async () => {
      const { r } = await run(DELIVERED, {}, [
        { match: ["labels[]=atomaton/waiting-for-person"], code: 1, stderr: "gh: label write refused (HTTP 403)" },
      ]);
      expect(r.result.content[0].text).toContain("mark could NOT be set");
      expect(r.result.content[0].text).toContain("label write refused");
    });

    for (const [what, path, env] of [
      ["a definition a project edits", ".github/atomaton/config.yaml", {}],
      ["a workflow the release did not ship", ".github/workflows/deploy.yml", {}],
      ["no file", null, {}],
      ["a run in upstream itself", DELIVERED, { GITHUB_REPOSITORY: "yuma-seno/atomaton" }],
    ] as const) {
      test(`${what} is filed in the run's own repository`, async () => {
        const { r, calls, creates } = await run(path, env);
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(creates).toHaveLength(1);
        expect(calls.some((c) => c[0] === "issue" && c[1] === "comment")).toBe(false);
      });
    }
  });

  /**
   * `create_root_issue` is for what is not the tree's code, and still files from inside a
   * tree: an environment issue is filed from a child with `waiting_issue`. A defect in the
   * tree's own code is reported on the run's own issue or pull request.
   */
  describe("create_root_issue inside a work tree", () => {
    test("create_root_issue still files a parentless issue from inside a tree, for a defect in the environment", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-in-tree-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 63, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "Missing emulator", body: "The work needs one.", waiting_issue: 21 } } },
          {
            ...fakeGhSeam(),
            TYPE: "issue",
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...issueLinksGraphql(21, { parent: 7 }),
              { match: ["issue", "list"], stdout: "[]" },
              { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(r.result.content[0].text)).toMatchObject({ number: 13, parent: null, root: true });
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("no tool reports to the tree's owner, and create_root_issue says where a tree defect goes", async () => {
      const r = await sendRequest("github.ts", { jsonrpc: "2.0", id: 64, method: "tools/list" }, fakeGhSeam());
      const tools = r.result.tools as { name: string; description: string }[];
      expect(tools.map((t) => t.name)).not.toContain("report_to_owner");
      expect(tools.find((t) => t.name === "create_root_issue")?.description ?? "").toContain(
        "report that on your own issue or pull request",
      );
    });
  });

  // The acceptance criterion holds for every input, not just the default one: a caller
  // who names the sub-issue label on a root issue would otherwise get an issue
  // marked as a parent's child with no edge to that parent.
  test("create_root_issue refuses the sub-issue label", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 37, method: "tools/call",
        params: {
          name: "create_root_issue",
          arguments: { path: null, defect: null, title: "Orphan", body: "Do the thing.", labels: ["atomaton/sub-issue"] },
        },
      },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("atomaton/sub-issue");
    expect(r.result.content[0].text).toContain("create_sub_issue");
  });

  // Both creating tools, both turn labels. Neither label records anything an agent can
  // know: they are the machinery's record that a turn happened on the node, and a node
  // created during somebody else's turn has not had one (#444 -- two root issues were
  // filed wearing `waiting-for-person`, copied from issues that had genuinely been
  // handed back).
  for (const tool of ["create_root_issue", "create_sub_issue"] as const) {
    for (const label of ["atomaton/in-progress", "atomaton/waiting-for-person"]) {
      test(`${tool} refuses ${label}`, async () => {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 44, method: "tools/call",
            params: {
              name: tool,
              arguments: { ...(tool === "create_root_issue" ? { path: null, defect: null } : {}), title: "A turn that never happened", body: "Do the thing.", labels: [label] },
            },
          },
          {
            ...fakeGhSeam(),
            // A sub-issue needs a parent; a root issue ignores the number. The refusal
            // comes before either tool creates anything, so no gh response is needed.
            NUMBER: "1",
          },
        );
        expect(r.result.isError).toBe(true);
        const text = r.result.content[0].text;
        // The label it actually refused, so a message naming the wrong key is caught.
        expect(text).toContain(label);
        // The reason: a turn is what the pair records, and a new node has not had one.
        expect(text).toContain("turn");
        // The alternative, so the caller knows what to do instead of retrying.
        expect(text).toContain("notify");
      });
    }
  }

  // The labels are named through `chain.labels`, so a project that renamed them is
  // refused the names it actually uses rather than the shipped defaults.
  test("create_root_issue refuses a turn label under the name this project gave it", async () => {
    const configDir = makeConfigDir({ chain: { labels: { waiting_for_person: "custom/waiting" } } });
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 46, method: "tools/call",
          params: {
            name: "create_root_issue",
            arguments: { path: null, defect: null, title: "Renamed", body: "Do the thing.", labels: ["custom/waiting"] },
          },
        },
        { ...fakeGhSeam(), ATOMATON_MACHINERY_ROOT: configDir },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("custom/waiting");
    } finally {
      removeTemp(configDir);
    }
  });

  // The refusal is about the two turn labels and nothing else: ordinary project labels
  // are how an issue gets triaged, and a tool that refused them would be unusable.
  test("create_root_issue still accepts an ordinary project label", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-root-label-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 45, method: "tools/call",
          params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "Do the thing.", labels: ["bug"] } },
        },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/9" }]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.find((argv) => argv[0] === "issue" && argv[1] === "create")).toContain("bug");
    } finally {
      removeTemp(dir);
    }
  });

  test("create_root_issue refuses a body that already names who to notify", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 31, method: "tools/call",
        params: {
          name: "create_root_issue",
          arguments: { path: null, defect: null, title: "Test", body: "<!-- atomaton:notify=someone-else -->" },
        },
      },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("already contains a notify tag");
  });

  test("create_root_issue refuses a body carrying a command on its own line", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 32, method: "tools/call",
        params: {
          name: "create_root_issue",
          arguments: { path: null, defect: null, title: "Test", body: "Do the thing.\n\n/engineer" },
        },
      },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/o/r/issues/1" }]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("/engineer");
  });

  /**
   * Filing a root issue starts an agent, and the rules are `agents.on_agent_issue`'s.
   *
   * The issue is created with the run's own `GITHUB_TOKEN`, and GitHub delivers no
   * workflow event for an event its own token caused — so `issues.opened` never fires
   * for it. Without the tool dispatching, a defect an agent found during a run sits
   * open until a person asks for a run on it, which is what #653 was about; and
   * without the title check, two agents filing one defect start two runs on one
   * report.
   *
   * `off` is a project's decision, so the fixture that says `off` is the control: it
   * holds that no directive is posted and no run is started.
   */
  describe("create_root_issue starting the agent that acts on it", () => {
    /** The directive this dispatch posts, found in the fake `gh` log. */
    function directiveIn(log: string): string {
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const posted = calls.find((argv) => argv[0] === "api" && argv.some((a) => a.includes("comments")) && argv.includes("POST"));
      return posted ? (posted[posted.indexOf("-f") + 1] ?? "") : "";
    }

    const callsIn = (log: string): string[][] =>
      readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);

    test("`off` files the issue and starts nobody", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-off-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 50, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "It fails on an empty tree." } } },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            NOTIFY: "octocat",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "list"], stdout: "[]" },
              { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(r.result.content[0].text)).toMatchObject({ number: 13, root: true });
        expect(JSON.parse(r.result.content[0].text).auto_start).toBeUndefined();

        const calls = callsIn(log);
        expect(calls.some((argv) => argv[0] === "workflow"), "nothing was dispatched").toBe(false);
        // A POST, not a read: the mention check reads the repository's participants
        // on every filing, and that is not a comment being written.
        expect(calls.some((argv) => argv.includes("POST")), "no directive was posted").toBe(false);
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("`waiting_issue` is written into the new issue's body as a tag, and its absence leaves the body alone", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-waiting-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      const bodyOfFiling = async (args: Record<string, unknown>): Promise<string> => {
        const log = join(dir, `gh-${Object.keys(args).length}.log`);
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 52, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "It fails.", ...args } } },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "list"], stdout: "[]" },
              { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const create = callsIn(log).find((argv) => argv[0] === "issue" && argv[1] === "create")!;
        return create[create.indexOf("--body") + 1]!;
      };
      try {
        expect(await bodyOfFiling({ waiting_issue: 21 })).toContain("<!-- atomaton:waiting-issue=21 -->");
        expect(await bodyOfFiling({})).toBe("It fails.");
        // Read back even when the body leaves a code block open.
        expect(WAITING_ISSUE_TAG.readProse(await bodyOfFiling({ waiting_issue: 21, body: "Log:\n```\nnever closed" }))).toBe(21);
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("`waiting_issue` parks the run's issue and ends the session, for a new filing and for a duplicate title", async () => {
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-park-"));
      const file = async (name: string, waiting: number, listed: string) => {
        const log = join(dir, `${name}.log`);
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 53, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "It fails.", waiting_issue: waiting } } },
          {
            ...fakeGhSeam(),
            TYPE: "issue",
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "list"], stdout: listed },
              { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" },
              { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/21#issuecomment-5" },
            ]),
          },
        );
        return { r, calls: callsIn(log) };
      };
      const commentOnIssue = (calls: readonly (readonly string[])[], number: string) =>
        calls.find((argv) => argv[0] === "issue" && argv[1] === "comment" && argv[2] === number)?.join(" ") ?? "";
      try {
        const filed = await file("new", 21, "[]");
        expect(filed.r.result._meta).toEqual({ session_ends: true });
        expect(commentOnIssue(filed.calls, "21")).toContain("atomaton:ended=waiting");
        expect(commentOnIssue(filed.calls, "21")).toContain("<!-- atomaton:awaits=13 -->");

        const again = await file("duplicate", 21, JSON.stringify([{ number: 12, title: "A defect" }]));
        expect(again.r.result._meta).toEqual({ session_ends: true });
        expect(commentOnIssue(again.calls, "12")).toContain("<!-- atomaton:waiting-issue=21 -->");
        expect(commentOnIssue(again.calls, "21")).toContain("<!-- atomaton:awaits=12 -->");

        const foreign = await file("foreign", 7, "[]");
        expect(foreign.r.result.isError).toBe(true);
        expect(foreign.calls.some((argv) => argv[0] === "issue")).toBe(false);
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("a configured agent is started on the new issue, told where it came from", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-start-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 51, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "It fails on an empty tree." } } },
          {
            ...fakeGhSeam(),
            TYPE: "issue",
            NUMBER: "644",
            AGENT: "engineer",
            NOTIFY: "octocat",
            ATOMATON_RUN_URL: "https://github.com/owner/repo/actions/runs/99",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...issueLinksGraphql(13),
              // Listed before the state rule: the state read's path is a substring of
              // these, and the fake takes the first match.
              { match: ["api", "issues/13/comments", "POST"], stdout: "900" },
              { match: ["api", "issues/13/comments"], stdout: JSON.stringify([{ id: 900, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
              { match: ["api", "issues/13"], stdout: JSON.stringify({ state: "open" }) },
              { match: ["issue", "list"], stdout: "[]" },
              { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" },
              { match: ["workflow", "run"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const filed = JSON.parse(r.result.content[0].text);
        expect(filed).toMatchObject({ number: 13, auto_start: { agent: "atomaton", outcome: "dispatched" } });
        expect(filed.auto_start.note, "nothing for the caller to do about it").toBeUndefined();

        const directive = directiveIn(log);
        // The tags are what make the comment a dispatch marker and the run's ask; the
        // prose is what the started agent reads first, and it says the two things the
        // run cannot infer: that nobody asked for it, and where it came from.
        expect(directive).toContain("<!-- atomaton:llm-context=include -->");
        expect(directive).toContain("<!-- atomaton:dispatch=atomaton -->");
        expect(directive).toContain("@octocat");
        // An ask, not an announcement. The same comment is posted when a duplicate sends
        // the report to an issue an earlier run filed, where the dispatch may be refused
        // and where this run did not file anything -- so "starting" and "filed this issue"
        // would be false there, and this wording is true on both paths.
        expect(directive).toContain("is asked to take up this issue");
        expect(directive).not.toContain("starting on this issue");
        expect(directive).toContain("The machinery put this report here during a run");
        expect(directive).toContain("Reported from #644 by `engineer` (https://github.com/owner/repo/actions/runs/99).");
        expect(directive).toContain("Start with the reproduction");

        const dispatched = callsIn(log).find((argv) => argv[0] === "workflow") ?? [];
        expect(dispatched.join(" "), "the run is started on the issue, by the tool").toContain("number=13");
        // The directive is the ask this run claims, and the run reports to the person
        // who was mentioned rather than back to the agent that filed the issue — that
        // agent has carried on with its own run and is waiting for nothing.
        expect(dispatched.join(" ")).toContain("ask=900");
        expect(dispatched).toContain("dispatched_by=");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("a dispatch failure does not undo the filing", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-startfail-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 52, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "It fails on an empty tree." } } },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            // No rule for the comment POST: `gh` exits 1, so the directive is never
            // posted and nothing can be dispatched against it.
            FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "list"], stdout: "[]" },
              { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const filed = JSON.parse(r.result.content[0].text);
        expect(filed).toMatchObject({ number: 13, auto_start: { agent: "atomaton", outcome: "failed" } });
        // The filing agent has to be able to tell "nothing is running" from "a run is
        // on its way", and to say what a person can do about the first one.
        expect(filed.auto_start.note).toContain("/atomaton");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("a title an open issue already carries is linked there instead of filed", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-duplicate-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 53, method: "tools/call",
            params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "Search server reports nothing", body: "Seen again on main." } },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            NOTIFY: "octocat",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...issueLinksGraphql(644),
              { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
              // Both comments posted on this path: the report, then the directive.
              { match: ["issue", "comment", "--body"], stdout: "https://github.com/owner/repo/issues/644#issuecomment-900" },
              { match: ["api", "issues/644/comments", "POST"], stdout: "901" },
              { match: ["api", "issues/644/comments"], stdout: JSON.stringify([{ id: 901, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
              { match: ["api", "issues/644"], stdout: JSON.stringify({ state: "open" }) },
              { match: ["workflow", "run"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(r.result.content[0].text)).toMatchObject({
          number: 644,
          created: false,
          duplicate_of: 644,
          linked: true,
          auto_start: { agent: "atomaton", outcome: "dispatched" },
        });

        const calls = callsIn(log);
        expect(calls.some((argv) => argv[0] === "issue" && argv[1] === "create"), "nothing new was filed").toBe(false);

        // The report rides on `gh issue comment` and the directive on `gh api`, so both
        // bodies are read out of their own argv.
        const posted = calls
          .map((argv) => {
            if (argv[0] === "api" && argv.includes("POST")) return argv[argv.indexOf("-f") + 1] ?? "";
            if (argv[0] === "issue" && argv[1] === "comment") return argv[argv.indexOf("--body") + 1] ?? "";
            return "";
          })
          .filter(Boolean);
        // The second report is not thrown away: the run on that issue is the reader
        // that would otherwise never see it.
        expect(posted.some((body) => body.includes("Seen again on main."))).toBe(true);

        // And the directive on this path asks rather than announces: this run did not
        // file the issue, and the dispatch may be refused because a request is already
        // standing there.
        const directive = posted.find((body) => body.includes("atomaton:dispatch=atomaton")) ?? "";
        expect(directive).toContain("is asked to take up this issue");
        expect(directive).not.toContain("filed this issue");
        expect(directive).toContain("Reported from #21.");

        const dispatched = calls.find((argv) => argv[0] === "workflow") ?? [];
        expect(dispatched.join(" "), "the one run the issue needs").toContain("number=644");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    /**
     * #1054, the other half: the duplicate's reply said what was going to happen.
     *
     * The comment posted for a second filing ended "the run on this issue will read it",
     * written before the dispatch was attempted and never corrected — so when the
     * dispatch failed, the thread went on promising a run that never started, and the
     * failure notice that followed contradicted it. It says only what happened now, which
     * is also why a failed dispatch needs no correction: there is no claim to take back.
     */
    test("a duplicate report promises no run, so a failed dispatch leaves nothing to correct", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-duplicate-nostart-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 55, method: "tools/call",
            params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "Search server reports nothing", body: "Seen again on main." } },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            NOTIFY: "octocat",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...issueLinksGraphql(644),
              { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
              // The duplicate's reply goes through `commentOnDetailed` — `gh issue
              // comment`, which reports whether it landed — while the dispatch marker
              // posts through the api for its id. Matched on `--body` so the rule
              // cannot also answer the api comments readback, which shares both words.
              { match: ["issue", "comment", "--body"], stdout: "https://github.com/owner/repo/issues/644#issuecomment-900" },
              { match: ["api", "issues/644/comments", "POST"], stdout: "901" },
              { match: ["api", "issues/644/comments"], stdout: JSON.stringify([{ id: 901, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
              { match: ["api", "issues/644"], stdout: JSON.stringify({ state: "open" }) },
              // The dispatch itself is refused: nothing was ever started on #644.
              { match: ["workflow", "run"], code: 1, stdout: "HTTP 422: Validation Failed" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as { auto_start?: { outcome: string; note?: string } };
        expect(parsed.auto_start?.outcome, "the fixture refuses the dispatch").not.toBe("dispatched");

        // The duplicate's reply is posted through `commentOnDetailed` — `gh issue
        // comment`, which reports whether it landed — while the dispatch marker is an
        // `api POST`. Both shapes are read here.
        const posted = callsIn(log)
          .filter((argv) => (argv[0] === "api" && argv.includes("POST")) || (argv[0] === "issue" && argv[1] === "comment"))
          .map((argv) => {
            if (argv[0] === "api") return argv[argv.indexOf("-f") + 1] ?? "";
            return argv[argv.indexOf("--body") + 1] ?? "";
          });
        const duplicate = posted.find((body) => body.includes("Seen again on main.")) ?? "";
        expect(duplicate, "the second report is still posted").not.toBe("");
        // The claim that had to be corrected. Nothing here says what a run will do.
        expect(duplicate).not.toMatch(/\bwill\b/);
        // The failure is reported where the filing agent reads it, so the comment on the
        // thread is not the only account of what happened.
        expect(parsed.auto_start?.note).toContain("GitHub did not accept the start");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("a duplicate report onto an issue with a working sub-issue starts nothing", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-duplicate-children-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 56, method: "tools/call",
            params: { name: "create_root_issue", arguments: { path: null, title: "Search server reports nothing", body: "Seen again on main.", defect: null } },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...issueLinksGraphql(644, { children: [{ number: 645 }] }),
              ...issueLinksGraphql(645, { parent: "unread" }),
              { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
              { match: ["issue", "comment", "--body"], stdout: "https://github.com/owner/repo/issues/644#issuecomment-900" },
              { match: ["api", "issues/645/comments"], stdout: JSON.stringify([{ id: 700, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->" }]) },
              { match: ["api", "issues/644/comments", "POST"], stdout: "901" },
              { match: ["api", "issues/644/comments"], stdout: JSON.stringify([{ id: 901, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
              { match: ["api", "issues/644"], stdout: JSON.stringify({ state: "open" }) },
              { match: ["workflow", "run"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as { auto_start?: { outcome: string } };
        expect(parsed.auto_start?.outcome, r.result.content[0].text).toBe("refused-working-children");
        expect(callsIn(log).some((argv) => argv[0] === "workflow" && argv[1] === "run")).toBe(false);
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    /**
     * #972: the re-post is the machinery's comment, and the body in it is the agent's
     * text.
     *
     * An agent quotes the wire form to explain it — #969's two endings did — and a
     * `took` marker in prose is what the guard reads as a claim. Reposted here it would
     * land between a real claim and that run's ending, so the ending would answer the
     * real ask, the quoted one would stay open, and the node would read as an agent's
     * from then on: every comment a person writes there removed with "a run has claimed
     * the turn and has not handed it back yet".
     */
    test("a duplicate report quoting the claim form is re-posted without it", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-duplicate-quote-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 533, method: "tools/call",
            params: {
              name: "create_root_issue",
              arguments: { path: null, defect: null,
                title: "Search server reports nothing",
                body: [
                  "Seen again on main.",
                  "",
                  "The marker the guard reads is `<!-- atomaton:took=901 run=5 -->`, which is a claim.",
                ].join("\n"),
              },
            },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            NOTIFY: "octocat",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
              { match: ["issue", "comment", "--body"], stdout: "https://github.com/owner/repo/issues/644#issuecomment-901" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(r.result.content[0].text)).toMatchObject({ number: 644, duplicate_of: 644, linked: true });

        const posted = callsIn(log)
          .filter((argv) => argv[0] === "issue" && argv[1] === "comment")
          .map((argv) => argv[argv.indexOf("--body") + 1] ?? "");
        expect(posted).toHaveLength(1);
        // The report itself lands: this drops the marker, not the words around it.
        expect(posted[0]).toContain("Seen again on main.");
        expect(posted[0]).not.toContain("atomaton:took");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    /**
     * #1065: a link comment that did not land is a report nobody received.
     *
     * The note used to say the report "was put on that issue as a comment" whatever
     * `gh` answered, so the caller was told the one thing that would stop it retrying.
     */
    test("a duplicate whose report could not be posted says so instead of claiming it landed", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-duplicate-postfail-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 534, method: "tools/call",
            params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "Search server reports nothing", body: "Seen again on main." } },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
              { match: ["issue", "comment", "--body"], code: 1, stdout: "gh: Resource not accessible by integration (HTTP 403)" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const answer = JSON.parse(r.result.content[0].text);
        expect(answer).toMatchObject({ number: 644, created: false, duplicate_of: 644, linked: false });
        expect(answer.note).toContain("could NOT be posted");
        expect(answer.note).toContain("HTTP 403");
        expect(answer.note, "a failure is not a comment that landed").not.toContain(
          "was put on that issue as a comment",
        );
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    // A search GitHub could not answer is not evidence that the issue does not exist,
    // and refusing to file would lose the defect an agent found during its run.
    test("an unreadable duplicate search files the issue anyway, and says so", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-root-dupunknown-"));
      const configDir = makeConfigDir({ agents: { on_agent_issue: "off" } });
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 54, method: "tools/call", params: { name: "create_root_issue", arguments: { path: null, defect: null, title: "A defect", body: "It fails on an empty tree." } } },
          {
            ...fakeGhSeam(),
            NUMBER: "21",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" }]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(r.result.content[0].text)).toMatchObject({ number: 13, duplicate_check: "unreadable" });
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });
    /**
     * #2102: one defect, reported by several runs in their own words. #2099 and #2100 were
     * filed eight seconds apart for one hung shell, so wording cannot be what matches them.
     */
    describe("a defect report matched by its key", () => {
      const KEYED = "<!-- atomaton:defect=shell/no_answer -->\nThe shell stopped answering.";
      const second = {
        title: "bash never returns after a timeout",
        body: "Every later call hangs.",
        path: null, defect: { source: "shell", kind: "no_answer" },
      };

      async function file(args: Record<string, unknown>, rules: FakeGhRule[]) {
        const dir = mkdtempSync(join(tmpdir(), "atomaton-root-defect-"));
        const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
        const log = join(dir, "gh.log");
        // Where a deployed tree keeps the shipped servers `source` is checked against.
        mkdirSync(join(configDir, dirname(DEFAULTS_FILE)), { recursive: true });
        copyFileSync("src/entrypoints/defaults.yaml", join(configDir, DEFAULTS_FILE));
        try {
          const r = await sendRequest(
            "github.ts",
            { jsonrpc: "2.0", id: 55, method: "tools/call", params: { name: "create_root_issue", arguments: args } },
            {
              ...fakeGhSeam(),
              NUMBER: "2095",
              AGENT: "engineer",
              ATOMATON_MACHINERY_ROOT: configDir,
              FAKE_GH_LOG: log,
              FAKE_GH_RESPONSES: JSON.stringify([...rules, { match: ["issue", "create"], stdout: "https://github.com/owner/repo/issues/13" }]),
            },
          );
          const calls = existsSync(log)
            ? readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[])
            : [];
          const bodyOf = (verb: string) => {
            const call = calls.find((argv) => argv[0] === "issue" && argv[1] === verb);
            return call?.[call.indexOf("--body") + 1];
          };
          return {
            isError: r.result.isError === true,
            text: r.result.content[0].text as string,
            created: bodyOf("create"),
            commented: bodyOf("comment"),
            dispatched: calls.some((argv) => argv[0] === "workflow"),
          };
        } finally {
          removeTemp(dir);
          removeTemp(configDir);
        }
      }

      /** What the key listing answers, and a title search that finds nothing. */
      const open = (...issues: { number: number; body: string }[]): FakeGhRule[] => [
        { match: ["issue", "list", "--search"], stdout: "[]" },
        { match: ["issue", "list", "number,body"], stdout: JSON.stringify(issues) },
      ];

      test("a second report under another title is a comment on the first: no issue, no run", async () => {
        const r = await file(second, open({ number: 2100, body: KEYED }, { number: 2099, body: KEYED }));
        expect(r.isError, r.text).toBe(false);
        expect(JSON.parse(r.text)).toMatchObject({ number: 2099, created: false, duplicate_of: 2099, linked: true });
        expect(r.created).toBeUndefined();
        expect(r.dispatched).toBe(false);
        expect(r.commented).toContain("bash never returns after a timeout");
        expect(r.commented).toContain("Every later call hangs.");
        expect(r.commented).toContain("Reported from #2095 by `engineer`");
      });

      for (const [what, defect, existing] of [
        ["another kind", { source: "shell", kind: "error" }, KEYED],
        ["another source", { source: "github", kind: "no_answer" }, KEYED],
        ["no key", null, KEYED],
        ["a key only quoted in the existing body", second.defect, `The tag looks like this:\n${KEYED}`],
      ] as const) {
        test(`${what} files a new issue`, async () => {
          const r = await file({ ...second, defect }, open({ number: 2099, body: existing }));
          expect(r.isError, r.text).toBe(false);
          expect(JSON.parse(r.text)).toMatchObject({ number: 13, root: true });
          expect(r.commented).toBeUndefined();
        });
      }

      test("the key is written on the new issue's first line, where the next report reads it", async () => {
        const r = await file(second, open());
        expect(r.created?.split("\n")[0]).toBe("<!-- atomaton:defect=shell/no_answer -->");
      });

      test("a waiting issue is carried onto the comment", async () => {
        // The run's own issue: the only one `waiting_issue` accepts.
        const r = await file({ ...second, waiting_issue: 2095 }, open({ number: 2099, body: KEYED }));
        expect(r.commented?.split("\n")[0]).toBe("<!-- atomaton:waiting-issue=2095 -->");
      });

      test("a run whose own issue carries the key is refused rather than left waiting for itself", async () => {
        const r = await file({ ...second, waiting_issue: 2095 }, open({ number: 2095, body: KEYED }));
        expect(r.isError).toBe(true);
        expect(r.text).toContain("waiting for itself");
        expect(r.commented).toBeUndefined();
        expect(r.created).toBeUndefined();
      });

      test("a comment that could not be posted is reported", async () => {
        const r = await file(second, [
          ...open({ number: 2099, body: KEYED }),
          { match: ["issue", "comment"], code: 1, stdout: "HTTP 403" },
        ]);
        expect(JSON.parse(r.text)).toMatchObject({ duplicate_of: 2099, linked: false });
        expect(r.created).toBeUndefined();
      });

      test("an unreadable listing files the issue and says the check did not run", async () => {
        const r = await file(second, [{ match: ["issue", "list", "--search"], stdout: "[]" }]);
        expect(JSON.parse(r.text)).toMatchObject({ number: 13, duplicate_check: "unreadable" });
      });

      test("a source the machinery does not know is refused, naming the ones it does", async () => {
        const r = await file({ ...second, defect: { source: "bash", kind: "no_answer" } }, open());
        expect(r.isError).toBe(true);
        expect(r.text).toContain("`shell`");
        expect(r.created).toBeUndefined();
      });
    });
  });

  test("create_root_issue escapes a mention it cannot vouch for", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-root-mentions-"));
    const log = join(dir, "gh.log");
    try {
      await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 41, method: "tools/call",
          params: {
            name: "create_root_issue",
            arguments: { path: null, defect: null, title: "A defect", body: "Looks right. @torvalds should see this." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "21",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
              { match: ["issue", "create"], stdout: "https://github.com/o/r/issues/7" }]),
        },
      );
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const create = calls.find((argv) => argv.includes("--body"));
      const body = create ? (create[create.indexOf("--body") + 1] ?? "") : "";
      expect(body).toContain("Looks right. `@torvalds` should see this.");
      expect(body).toContain("had the notification removed");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The readers built on `gh api` returned the response whole.
   *
   * That is not a small waste. A tool result joins the session on the
   * `atomaton-data` branch and is resent on every later inference in it, so an
   * unread field is rent charged for the rest of the issue's life. Measured on
   * this repository before these projections existed: `get_check_runs` returned
   * 24,954 bytes for eight check runs, of which the `app` object was 2,244 bytes
   * PER RUN -- the same GitHub App description eight times -- and `get_branch`
   * returned 11,614 bytes to say a branch exists, 11,164 of it the head commit
   * object nobody asked for.
   *
   * The fixtures below carry the real field names from those payloads, so a
   * rename upstream shows up here rather than as a projection that silently
   * returns nothing.
   */
  describe("projections", () => {
    const call = (
      name: string,
      args: Record<string, unknown>,
      responses: unknown[],
      extraEnv: Record<string, string> = {},
    ) =>
      sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 40, method: "tools/call", params: { name, arguments: args } },
        {
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: JSON.stringify(responses),
          ...extraEnv,
        },
      );

    /**
     * A stacked merge's answer has to say so, and it has to be ready under the
     * DEFAULT policy. `merge.policy`, `merge.governed_paths` and `merge.gates` all
     * describe the merge into the base branch; a sub-issue's pull request merges
     * into its parent issue's branch, which is a checkpoint rather than a delivery,
     * and the parent's own pull request is judged against all three on the whole
     * aggregate. Under `manual` the old answer stopped every child for a person —
     * five children, five human merges before the parent could be judged.
     */
    test("check_merge_readiness says a stacked merge skipped the delivery checks", async () => {
      const configDir = makeConfigDir({});
      const dir = mkdtempSync(join(tmpdir(), "atomaton-readiness-calls-"));
      const ghLog = join(dir, "gh.log");
      try {
        const r = await call(
          "check_merge_readiness",
          {},
          [
            {
              match: ["pr", "view", "802", "isDraft,author"],
              stdout: JSON.stringify({
                isDraft: false,
                author: { is_bot: true },
                state: "OPEN",
                headRefOid: "abc123",
                headRefName: "atomaton/issue-300",
                // #300 is #299's child, and this merge targets #299's branch: the three
                // facts the exemption is read from, from the tree.
                baseRefName: "atomaton/issue-299",
                title: "Deliver #300",
                labels: [],
                body: "<!-- atomaton:parent-issue=300 -->\nPart of #300\n",
                mergeStateStatus: "CLEAN",
              }),
            },
            { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
            { match: ["compare/"], stdout: "0" },
            { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [{ name: "atomaton-check", status: "completed", conclusion: "success" }] }) },
            { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
            // The ordinary stacked head: a validation ran for it, so the CI run that names
            // it is still there after it concluded. Nothing is dispatched -- the recovery
            // for a head nothing was ever started for is its own test below.
            {
              match: ["actions/workflows/atomaton-check.yml/runs"],
              stdout: JSON.stringify({
                workflow_runs: [
                  { name: "Atomaton Check", display_title: "Atomaton Check on abc123", status: "completed" },
                ],
              }),
            },
            { match: ["rules/branches/atomaton/issue-299"], stdout: "[]" },
            { match: ["pulls/802/files"], stdout: "" },
            // The thread, which the merge judgment reads beside the pull request (#1149):
            // empty, so nothing on it hands this pull request to a person.
            { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
            ...parentChain(300, 299),
          ],
          { TYPE: "pr", NUMBER: "802", ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: ghLog },
        );
        const answer = JSON.parse(r.result.content[0].text) as {
          ready: boolean;
          blockers: { kind: string }[];
          stacked_merge: boolean;
          stacked_merge_note?: string;
        };
        // The fixture sets no `merge.policy`, so the reader takes the default `auto`;
        // and this merge is stacked, so the policy would not be applied to it even
        // under `manual` -- it applies to the delivery merge instead.
        expect(answer.blockers).toEqual([]);
        expect(answer.ready).toBe(true);
        expect(answer.stacked_merge).toBe(true);
        // The note cites the tree, not the shape of a branch name: what this delivers,
        // whose child that is, and the branch that parent owns.
        expect(answer.stacked_merge_note).toContain("#300");
        expect(answer.stacked_merge_note).toContain("#299");
        expect(answer.stacked_merge_note).toContain("atomaton/issue-299");
        // One read of the pull request, the merge state included.
        expect(ghCallsIn(ghLog)).toEqual({ total: 10, "pr view": 1, graphql: 2, comments: 1 });
      } finally {
        removeTemp(configDir);
        removeTemp(dir);
      }
    });

    /**
     * #1229: the head a lost `create_pr` dispatch left behind, reachable from a tool a run
     * can call.
     *
     * On a stacked pull request — base is a work branch, so the ruleset requires no check —
     * the head carries no check run and no CI run naming it, so nothing was ever going to
     * look at the change. Readiness only reads: it names the state as a blocker a person
     * acts on, and starts nothing and posts no hold.
     */
    test("a stacked head nothing was ever started for is validation-not-started, and readiness starts nothing", async () => {
      const configDir = makeConfigDir({});
      const dir = mkdtempSync(join(tmpdir(), "atomaton-readiness-unstarted-"));
      const log = join(dir, "gh.log");
      const headView = {
        isDraft: false,
        author: { is_bot: true },
        state: "OPEN",
        headRefOid: "abc123",
        headRefName: "atomaton/issue-300",
        baseRefName: "atomaton/issue-299",
        title: "Deliver #300",
        labels: [],
        mergeStateStatus: "CLEAN",
        body: "<!-- atomaton:parent-issue=300 -->\nPart of #300\n",
      };
      try {
        const r = await call(
          "check_merge_readiness",
          {},
          [
            { match: ["pr", "view", "802", "isDraft,author"], stdout: JSON.stringify(headView) },
            { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
            { match: ["compare/"], stdout: "0" },
            { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [] }) },
            { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
            { match: ["actions/workflows/atomaton-check.yml/runs"], stdout: JSON.stringify({ workflow_runs: [] }) },
            { match: ["rules/branches/atomaton/issue-299"], stdout: "[]" },
            { match: ["pulls/802/files"], stdout: "" },
            ...parentChain(300, 299),
            { match: ["workflow", "run"], stdout: "" },
            ...confirmedComment(802),
            { match: ["api", "issues/802/comments"], stdout: "[]" },
          ],
          { TYPE: "pr", NUMBER: "802", ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
        );
        const answer = JSON.parse(r.result.content[0].text) as {
          ready: boolean;
          blockers: { kind: string; detail: string }[];
          summary: string;
        };
        expect(answer.ready).toBe(false);
        expect(answer.blockers.map((b) => b.kind)).toEqual(["validation-not-started"]);
        expect(answer.blockers[0]?.detail).toContain("Atomaton Validate PR");
        expect(Object.keys(answer).filter((key) => key.endsWith("_dispatched"))).toEqual([]);
        // Nothing was started and nothing was held: no `workflow run`, and no comment posted.
        const calls = readFileSync(log, "utf8");
        expect(calls).not.toContain('"workflow","run"');
        expect(calls).not.toContain("hold=validation");
        // The thread is asked two questions here (is a validation in flight, and what the
        // verdict stands on) and is read once.
        expect(ghCallsIn(log)).toEqual({ total: 10, "pr view": 1, graphql: 2, comments: 1 });
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    /**
     * `merge.policy` reads through the closed set, and the closed set is what makes an
     * unrecognised spelling safe: an absent key is `auto` and blocks nothing, and a
     * value the set does not hold is a person's merge rather than the default. The
     * pull request's own check reports the spelling --
     * `deliverable-integrity.test.ts` holds that half; this is the merge that stops.
     */
    test("check_merge_readiness reads an unrecognised merge.policy as manual", async () => {
      const deliveryMerge = [
        {
          match: ["pr", "view", "802", "isDraft,author"],
          stdout: JSON.stringify({
            isDraft: false,
            author: { is_bot: true },
            state: "OPEN",
            headRefOid: "abc123",
            headRefName: "atomaton/issue-300",
            baseRefName: "main",
            title: "Deliver #300",
            labels: [],
          }),
        },
        { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
        { match: ["compare/"], stdout: "0" },
        { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [{ name: "atomaton-check", status: "completed", conclusion: "success" }] }) },
        { match: ["rules/branches/main"], stdout: "[]" },
        { match: ["pulls/802/files"], stdout: "" },
        // The thread, which the merge judgment reads beside the pull request (#1149):
        // empty, so nothing on it hands this pull request to a person.
        { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
      ];
      const blockersFor = async (config: Record<string, unknown>) => {
        const configDir = makeConfigDir(config);
        try {
          const r = await call("check_merge_readiness", {}, deliveryMerge, {
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_MACHINERY_ROOT: configDir,
          });
          const answer = JSON.parse(r.result.content[0].text) as { blockers: { kind: string; detail: string }[] };
          return answer.blockers;
        } finally {
          removeTemp(configDir);
        }
      };

      expect(await blockersFor({}), "an unset key is `auto`").toEqual([]);
      const blocked = await blockersFor({ merge: { policy: "Manual" } });
      expect(blocked.map((b) => b.kind)).toEqual(["merge-policy"]);
      expect(blocked[0]?.detail).toContain("'manual'");
    });

    /**
     * The reviewer's first readiness call on a fresh head, which is the window the
     * required context does not cover.
     *
     * `atomaton-check` is registered by the job that runs it, so early in a validation
     * run the commit carries the workflow run and no check run of that name. Answered
     * as a missing check it dispatched a second identical run against the same head,
     * so the review's own first call doubled the work it was waiting on. The answer is
     * `checks-pending` and nothing is dispatched — the dispatch rule would otherwise
     * have fired, which the `workflow run` rule below makes visible rather than
     * letting a failed dispatch stand in for a skipped one.
     */
    test("a required context that has not registered yet is pending, and dispatches nothing", async () => {
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      const dir = mkdtempSync(join(tmpdir(), "atomaton-readiness-inflight-"));
      const log = join(dir, "gh.log");
      try {
        const r = await call(
          "check_merge_readiness",
          {},
          [
            {
              match: ["pr", "view", "802", "isDraft,author"],
              stdout: JSON.stringify({
                isDraft: false,
                author: { is_bot: true },
                state: "OPEN",
                headRefOid: "abc123",
                headRefName: "atomaton/issue-300",
                baseRefName: "main",
                title: "Deliver #300",
                labels: [],
              }),
            },
            { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "BLOCKED" }) },
            { match: ["compare/"], stdout: "0" },
            { match: ["commits/abc123/check-runs"], stdout: JSON.stringify({ check_runs: [] }) },
            {
              match: ["actions/runs?head_sha=abc123"],
              stdout: JSON.stringify({ workflow_runs: [{ name: "pull-request-checks", status: "in_progress" }] }),
            },
            // The other half of the same question (#813): a check run dispatched at the
            // default branch names this commit in its title instead of recording it as
            // its head. None here, so the run above is the whole answer.
            {
              match: ["actions/workflows/atomaton-check.yml/runs"],
              stdout: JSON.stringify({ workflow_runs: [] }),
            },
            ...rootPullReads(802, "owner/repo"),
            {
              match: ["rules/branches/main"],
              stdout: JSON.stringify([
                {
                  type: "required_status_checks",
                  parameters: { required_status_checks: [{ context: "atomaton-check" }] },
                },
              ]),
            },
            { match: ["pulls/802/files"], stdout: "" },
            // The thread, which the merge judgment reads beside the pull request (#1149):
            // empty, so nothing on it hands this pull request to a person.
            { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
            { match: ["workflow", "run"], stdout: "" },
          ],
          { TYPE: "pr", NUMBER: "802", ATOMATON_MACHINERY_ROOT: configDir, FAKE_GH_LOG: log },
        );
        const answer = JSON.parse(r.result.content[0].text) as {
          blockers: { kind: string; detail: string }[];
        };
        expect(answer.blockers.map((b) => b.kind)).toEqual(["checks-pending"]);
        expect(answer.blockers[0]?.detail).toContain('workflow run "pull-request-checks" (in_progress)');
        // Readiness only reads: it starts nothing, whatever it finds.
        expect(readFileSync(log, "utf8")).not.toContain('"workflow","run"');
        // And no hold (#971): the marker says the machinery holds this pull request for a
        // run it started, and this answer started none.
        expect(readFileSync(log, "utf8")).not.toContain("hold=validation");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    /**
     * A readiness read that fails (#947).
     *
     * The failure reaches the agent as a tool error and leaves no trace on the thread,
     * and the runner decides the turn's ending from the ops log. Written as an empty
     * blocker list it would say "the merge is ready" — the opposite of what happened —
     * so it is written as a fact of its own. This is the writer's half; the reader is
     * `summarize-run.ts`, and `tests/contract/awaiting-checks.test.ts` joins them.
     */
    test("a readiness read that fails is recorded as its own fact before it is raised", async () => {
      const configDir = makeConfigDir({});
      const dir = mkdtempSync(join(tmpdir(), "atomaton-readiness-unread-"));
      try {
        const r = await call(
          "check_merge_readiness",
          {},
          [
            {
              match: ["pr", "view", "802", "isDraft,author"],
              stdout: JSON.stringify({
                isDraft: false,
                author: { is_bot: true },
                state: "OPEN",
                headRefOid: "abc123",
                headRefName: "atomaton/issue-300",
                baseRefName: "main",
                title: "Deliver #300",
                labels: [],
              }),
            },
            { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "BLOCKED" }) },
            { match: ["compare/"], stdout: "0" },
            // A 404 is an answer rather than a blip, so no retry sits between this rule
            // and the assertion. (The fake `gh` answers on stdout whatever the exit code.)
            { match: ["commits/abc123/check-runs"], code: 1, stdout: "HTTP 404: Not Found" },
          ],
          { TYPE: "pr", NUMBER: "802", ATOMATON_MACHINERY_ROOT: configDir, ATOMATON_OPS_LOG: join(dir, "ops.log") },
        );
        // The tool's own answer is unchanged: the agent still sees the failure.
        expect(r.result.isError).toBe(true);
        expect(r.result.content[0].text).toContain("404");

        const entries = opsLog(dir).filter((entry) => entry.op === "merge-readiness");
        expect(entries).toHaveLength(1);
        expect(entries[0]).toMatchObject({ number: 802, read: "failed", blockers: [] });
        // The reason travels, cut short: it is what a person reads in the log.
        expect(String(entries[0]?.error)).toContain("404");
      } finally {
        removeTemp(dir);
        removeTemp(configDir);
      }
    });

    test("get_check_runs keeps what a reader acts on and drops the rest", async () => {
      const payload = {
        check_runs: [
          {
            id: 1,
            name: "atomaton-check",
            node_id: "CR_x",
            head_sha: "abc",
            external_id: "e",
            url: "https://api.github.com/x",
            html_url: "https://github.com/owner/repo/actions/runs/1/job/2",
            details_url: "https://github.com/owner/repo/actions/runs/1/job/2",
            status: "completed",
            conclusion: "success",
            started_at: "2026-01-01T00:00:00Z",
            completed_at: "2026-01-01T00:01:00Z",
            output: { title: null, summary: null, text: null },
            check_suite: { id: 9 },
            app: { id: 15368, slug: "github-actions", description: "x".repeat(2000) },
            pull_requests: [{ id: 7 }],
          },
        ],
      };
      const r = await call("get_check_runs", { ref: "abc" }, [
        { match: ["check-runs"], stdout: JSON.stringify(payload) },
      ]);
      const runs = JSON.parse(r.result.content[0].text);
      expect(runs).toEqual([
        {
          name: "atomaton-check",
          status: "completed",
          conclusion: "success",
          html_url: "https://github.com/owner/repo/actions/runs/1/job/2",
        },
      ]);
      // The 2KB App description is the whole point of the projection.
      expect(r.result.content[0].text).not.toContain("xxxx");
    });

    describe("workflow runs, jobs and job logs", () => {
      /** The argv the fake `gh` was started with, one per call. */
      const callsOf = (log: string) =>
        readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);

      async function withLog<T>(run: (log: string) => Promise<T>): Promise<T> {
        const dir = mkdtempSync(join(tmpdir(), "atomaton-workflow-read-"));
        try {
          return await run(join(dir, "gh.log"));
        } finally {
          rmSync(dir, { recursive: true, force: true });
        }
      }

      test("list_workflow_runs asks for the filter it was given and keeps eight fields", async () => {
        await withLog(async (log) => {
          const run = {
            id: 11, name: "CI", status: "completed", conclusion: "failure", head_branch: "feat/x", head_sha: "abc",
            created_at: "2026-01-01T00:00:00Z", html_url: "https://github.com/owner/repo/actions/runs/11",
            actor: { login: "a", description: "x".repeat(2000) }, head_commit: { message: "m".repeat(2000) },
            repository: { description: "r".repeat(2000) },
          };
          const r = await call(
            "list_workflow_runs",
            { workflow: "atomaton-check.yml", branch: "feat/x", status: "failure", limit: 5 },
            [{ match: ["actions/workflows/atomaton-check.yml/runs"], stdout: JSON.stringify({ total_count: 1, workflow_runs: [run] }) }],
            { FAKE_GH_LOG: log },
          );
          expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
          const out = JSON.parse(r.result.content[0].text);
          expect(out.runs).toEqual([
            { id: 11, name: "CI", status: "completed", conclusion: "failure", head_branch: "feat/x", head_sha: "abc",
              created_at: "2026-01-01T00:00:00Z", html_url: "https://github.com/owner/repo/actions/runs/11" },
          ]);
          expect(out).toMatchObject({ limit: 5, total: 1, returned: 1 });
          expect(r.result.content[0].text).not.toContain("xxxx");
          expect(callsOf(log).at(-1)).toContain(
            "repos/owner/repo/actions/workflows/atomaton-check.yml/runs?per_page=5&branch=feat%2Fx&status=failure",
          );
        });
      });

      test("list_workflow_runs says when the list is a page of a larger set, and when it cut runs to fit", async () => {
        const many = Array.from({ length: 50 }, (_, i) => ({ id: i, name: "n".repeat(300), html_url: "u".repeat(300) }));
        const r = await call("list_workflow_runs", { limit: 50 }, [
          { match: ["actions/runs?per_page=50"], stdout: JSON.stringify({ total_count: 400, workflow_runs: many }) },
        ]);
        const out = JSON.parse(r.result.content[0].text);
        expect(out.returned).toBeLessThan(50);
        expect(out.total).toBe(400);
        expect(out.note).toContain("not shown");
        const short = await call("list_workflow_runs", { limit: 1 }, [
          { match: ["actions/runs?per_page=1"], stdout: JSON.stringify({ total_count: 9, workflow_runs: [{ id: 1 }] }) },
        ]);
        expect(JSON.parse(short.result.content[0].text).note).toContain("1 of 9");
      });

      test("list_workflow_runs refuses a limit above its maximum", async () => {
        const r = await call("list_workflow_runs", { limit: 51 }, []);
        expect(r.result.isError).toBe(true);
      });

      test("get_workflow_run lists jobs with their steps and names the failing step", async () => {
        await withLog(async (log) => {
          const steps = Array.from({ length: 45 }, (_, i) => ({
            name: `step ${i + 1}`, status: "completed", number: i + 1, started_at: "t",
            conclusion: i === 43 ? "failure" : "success",
          }));
          const r = await call(
            "get_workflow_run",
            { run_id: 11 },
            [
              { match: ["actions/runs/11/jobs"], stdout: JSON.stringify({ total_count: 1, jobs: [
                { id: 22, name: "test", status: "completed", conclusion: "failure", runner_name: "r", labels: ["x".repeat(500)], steps },
              ] }) },
              { match: ["actions/runs/11"], stdout: JSON.stringify({ id: 11, name: "CI", status: "completed", conclusion: "failure",
                head_branch: "main", head_sha: "abc", created_at: "t", html_url: "u", repository: { description: "r".repeat(500) } }) },
            ],
            { FAKE_GH_LOG: log },
          );
          expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
          const out = JSON.parse(r.result.content[0].text);
          expect(out).toMatchObject({ id: 11, conclusion: "failure", head_branch: "main" });
          expect(out.jobs).toHaveLength(1);
          expect(out.jobs[0]).toMatchObject({ id: 22, name: "test", conclusion: "failure", failed_steps: ["step 44"] });
          expect(out.jobs[0].steps[0]).toEqual({ name: "step 1", status: "completed", conclusion: "success" });
          // 45 steps, 40 listed, and the text says the other five exist.
          expect(out.jobs[0].steps).toHaveLength(40);
          expect(out.jobs[0].steps_note).toContain("5 further steps");
          expect(r.result.content[0].text).not.toContain("xxxx");
          const argvs = callsOf(log);
          expect(argvs.some((argv) => argv.includes("repos/owner/repo/actions/runs/11"))).toBe(true);
          expect(argvs.some((argv) => argv.includes("repos/owner/repo/actions/runs/11/jobs?per_page=100") && argv.includes("--paginate"))).toBe(true);
        });
      });

      /** Jobs of ten steps each, ids counting from `firstId`; a name starting with "bad" failed. */
      const jobsPage = (names: string[], firstId = 1) =>
        JSON.stringify({
          jobs: names.map((name, i) => {
            const conclusion = name.startsWith("bad") ? "failure" : "success";
            const steps = Array.from({ length: 10 }, (_, s) => ({
              name: `step ${s + 1}`,
              status: "completed",
              conclusion: s === 9 ? conclusion : "success",
            }));
            return { id: firstId + i, name, status: "completed", conclusion, steps };
          }),
        });
      const runWith = (jobsStdout: string, args: { from?: number } = {}) =>
        call("get_workflow_run", { run_id: 11, ...args }, [
          { match: ["actions/runs/11/jobs"], stdout: jobsStdout },
          { match: ["actions/runs/11"], stdout: JSON.stringify({ id: 11, conclusion: "failure" }) },
        ]);

      test("get_workflow_run returns the failed job of a large run, even when GitHub lists it last", async () => {
        const names = [...Array.from({ length: 15 }, (_, i) => `ok ${i + 1}`), "bad"];
        const r = await runWith(jobsPage(names));
        const out = JSON.parse(r.result.content[0].text);
        expect(out.jobs[0]).toMatchObject({ id: 16, name: "bad", conclusion: "failure", failed_steps: ["step 10"] });
        // The failed job keeps its steps; the passed ones give theirs up so all 16 fit.
        expect(out.jobs[0].steps).toHaveLength(10);
        expect(out.jobs).toHaveLength(16);
        expect(out.note).toContain("`steps` were left out");
      });

      test("get_workflow_run names the call that reads the jobs that did not fit, across pages of GitHub's listing", async () => {
        // Two pages written back to back, as `gh --paginate` writes them; a failure is on the second.
        const first = Array.from({ length: 100 }, (_, i) => `ok ${i + 1}`);
        const stdout = jobsPage(first) + jobsPage(["ok 101", "bad"], 101);
        const seen: number[] = [];
        let from: number | undefined;
        do {
          const r = await runWith(stdout, from ? { from } : {});
          expect(r.result.content[0].text.length).toBeLessThan(9_000);
          const out = JSON.parse(r.result.content[0].text);
          if (!from) expect(out.jobs[0]).toMatchObject({ id: 102, conclusion: "failure", failed_steps: ["step 10"] });
          seen.push(...out.jobs.map((job: { id: number }) => job.id));
          const next = /get_workflow_run\(run_id: 11, from: (\d+)\)/.exec(out.note ?? "");
          from = next ? Number(next[1]) : undefined;
        } while (from);
        expect(seen.sort((x, y) => x - y)).toEqual(Array.from({ length: 102 }, (_, i) => i + 1));
      });

      test("get_job_log keeps the end of the log and names the call that reads the part before it", async () => {
        await withLog(async (log) => {
          const lines = Array.from({ length: 2000 }, (_, i) => `2026-01-01T00:00:00.0000000Z line ${i + 1} ${"x".repeat(20)}`);
          const r = await call(
            "get_job_log",
            { job_id: 22 },
            [{ match: ["actions/jobs/22/logs"], stdout: lines.join("\n") }],
            { FAKE_GH_LOG: log },
          );
          expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
          const text: string = r.result.content[0].text;
          expect(text.length).toBeLessThan(9_000);
          expect(text).toContain("line 2000 ");
          expect(text).not.toContain("line 1 ");
          expect(text).not.toContain("2026-01-01T00:00:00");
          const marker = /get_job_log\(job_id: 22, end_line: (\d+)\)/.exec(text);
          expect(marker, "the cut is named in the text").not.toBeNull();
          expect(callsOf(log).at(-1)).toContain("repos/owner/repo/actions/jobs/22/logs");
          // Following the marker reads the lines just before the window.
          const earlier = await call("get_job_log", { job_id: 22, end_line: Number(marker![1]) }, [
            { match: ["actions/jobs/22/logs"], stdout: lines.join("\n") },
          ]);
          const earlierText: string = earlier.result.content[0].text;
          expect(earlierText).toContain(`line ${marker![1]} `);
          expect(earlierText).not.toContain("line 2000 ");
        });
      });

      test("get_job_log returns a short log whole, without a cut marker", async () => {
        const r = await call("get_job_log", { job_id: 5 }, [{ match: ["actions/jobs/5/logs"], stdout: "a\nb\nc" }]);
        const text: string = r.result.content[0].text;
        expect(text).toContain("lines 1-3 of 3");
        expect(text).not.toContain("not shown");
      });

      test("get_job_log strips terminal escape sequences", async () => {
        const r = await call("get_job_log", { job_id: 5 }, [
          { match: ["actions/jobs/5/logs"], stdout: "2024-01-01T00:00:00.0000000Z \x1b[31merror\x1b[0m: bad\nplain" },
        ]);
        const text: string = r.result.content[0].text;
        expect(text).toContain("error: bad");
        expect(text).not.toContain("\x1b");
      });

      test("an API error comes back as a tool error carrying GitHub's reason", async () => {
        const r = await call("get_job_log", { job_id: 5 }, [
          { match: ["actions/jobs/5/logs"], code: 1, stderr: "gh: Resource not accessible by integration (HTTP 403)" },
        ]);
        expect(r.result.isError).toBe(true);
        expect(r.result.content[0].text).toContain("HTTP 403");
        const run = await call("get_workflow_run", { run_id: 1 }, [
          { match: ["actions/runs/1"], code: 1, stderr: "gh: Not Found (HTTP 404)" },
        ]);
        expect(run.result.isError).toBe(true);
        expect(run.result.content[0].text).toContain("HTTP 404");
      });
    });

    test("get_branch answers the question without the head commit object", async () => {
      const payload = {
        name: "main",
        commit: { sha: "deadbeef", commit: { message: "m".repeat(4000) }, author: { login: "a" } },
        _links: { self: "u" },
        protected: true,
        protection: { enabled: true },
        protection_url: "u",
      };
      // `branch`, the one name this tool declares. It used to be called with `name`
      // here, exercising a synonym table that folded that in before the schema saw it;
      // the table is gone -- see `adapters/mcp/mcp-tool.ts`.
      const r = await call("get_branch", { branch: "main" }, [
        { match: ["branches/main"], stdout: JSON.stringify(payload) },
      ]);
      expect(JSON.parse(r.result.content[0].text)).toEqual({
        branch: "main",
        exists: true,
        sha: "deadbeef",
        protected: true,
      });
      expect(r.result.content[0].text).not.toContain("mmmm");
    });

    /**
     * The branch that is not there.
     *
     * Six recorded calls asked about `atomaton/issue-104`, `atomaton/issue-190` and
     * `atomaton/issue-219` before creating them, and every one was charged an error for
     * asking a question this tool exists to answer. The property is that a missing
     * branch is a result -- not the exact wording of the field, which a later reader
     * may well improve.
     */
    test("a branch that does not exist is an answer, not an error", async () => {
      const r = await call("get_branch", { branch: "atomaton/issue-104" }, [
        { match: ["branches/atomaton/issue-104"], code: 1, stdout: "gh: Branch not found (HTTP 404)" },
      ]);
      expect(r.result.isError).toBe(false);
      expect(JSON.parse(r.result.content[0].text)).toEqual({ branch: "atomaton/issue-104", exists: false });
    });

    /**
     * A 404 is an answer; anything else is the absence of one. Reporting "no such
     * branch" because GitHub was down would be a confident wrong answer in exactly the
     * place a caller is deciding whether to create something.
     */
    test("a refusal that is not a 404 is still an error, not a missing branch", async () => {
      const r = await call("get_branch", { branch: "main" }, [
        { match: ["branches/main"], code: 1, stdout: "gh: Forbidden (HTTP 403)" },
      ]);
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).not.toContain("exists");
    });

    /**
     * `merge_pr` takes no number: the pull request it merges is the node the run
     * sits on. On an issue run there is nothing to name and nothing to guess — the
     * refusal names the run's own node and the route a merge actually takes,
     * because a refusal that says what to do next is followed and one that only
     * restates a rule is not.
     */
    test("merge_pr on an issue run is refused, with the node named", async () => {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 44, method: "tools/call",
          params: { name: "merge_pr", arguments: {} },
        },
        {
          ...fakeGhSeam(),
          FAKE_GH_RESPONSES: "[]",
          TYPE: "issue",
          NUMBER: "305",
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("305");
      expect(r.result.content[0].text).toContain("reviewer");
    });

    /**
     * The other half of "no number": the run's own node is what it asks about.
     * No merge fixtures — the gate's first read fails and the call errors — but
     * the log shows WHICH pull request was asked about first, and it is the node
     * the environment named. Under the old env that number was the parent issue
     * the session is keyed to, which is exactly the #248 conflation.
     */
    test("merge_pr on a pull request run asks about the run's own pull request", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-node-"));
      const log = join(dir, "gh.log");
      try {
        await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 46, method: "tools/call",
            params: { name: "merge_pr", arguments: {} },
          },
          {
            ...fakeGhSeam(),
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: "[]",
            TYPE: "pr",
            NUMBER: "802",
          },
        );
        const calls = readFileSync(log, "utf8")
          .trim()
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line) as string[]);
        expect(calls.length, "the merge gate read something before it failed").toBeGreaterThan(0);
        expect(calls[0]!.some((a) => a.includes("802")), JSON.stringify(calls[0])).toBe(true);
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * A pull request that is only behind its base is queued rather than merged (#2190). The
     * mark on the first line of the report comment is the only record of it.
     */
    describe("merge_pr and the merge queue", () => {
      const head = "a".repeat(40);
      const base = "atomaton/issue-299";

      // The gate reads of the post-merge test above, with the branch behind its base.
      async function mergeBehind(options: { mergeState?: string; red?: boolean; frozen?: boolean; comment: FakeGhRule }) {
        const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-queue-"));
        const ghLog = join(dir, "gh.log");
        const configDir = makeConfigDir({ merge: { policy: "auto" } });
        try {
          const r = await sendRequest(
            "github.ts",
            {
              jsonrpc: "2.0", id: 47, method: "tools/call",
              params: { name: "merge_pr", arguments: { report: "Reviewed: the change is sound." } },
            },
            {
              ...fakeGhSeam(),
              TYPE: "pr",
              NUMBER: "802",
              ATOMATON_RUN_DIR: dir,
              ATOMATON_OPS_LOG: join(dir, "ops.log"),
              ATOMATON_MACHINERY_ROOT: configDir,
              FAKE_GH_LOG: ghLog,
              FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
                // First: the posted body is prose, and could match another rule's needles.
                options.comment,
                {
                  match: ["pr", "view", "802", "isDraft,author"],
                  stdout: JSON.stringify({
                    isDraft: false,
                    author: { is_bot: true, login: "engineer" },
                    state: "OPEN",
                    headRefOid: head,
                    headRefName: "atomaton/issue-300",
                    baseRefName: base,
                    title: "Deliver #300",
                    labels: [],
                    body: "<!-- atomaton:parent-issue=300 -->\nPart of #300\n",
                  }),
                },
                { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: options.mergeState ?? "CLEAN" }) },
                { match: ["compare/"], stdout: "2" },
                {
                  match: [`commits/${head}/check-runs`],
                  stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: options.red ? "failure" : "success" }] }),
                },
                { match: [`actions/runs?head_sha=${head}`], stdout: JSON.stringify({ workflow_runs: [] }) },
                {
                  match: [`rules/branches/${base}`],
                  stdout: JSON.stringify(options.red ? [{ type: "required_status_checks", parameters: { required_status_checks: [{ context: "atomaton-check" }] } }] : []),
                },
                { match: ["pulls/802/files"], stdout: "" },
                {
                  match: ["api", "issues/802/comments", "--paginate"],
                  stdout: JSON.stringify(options.frozen ? [{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }] : []),
                },
                ...parentChain(300, 299),
                { match: ["workflow", "run", "atomaton-merge-queue.yml"], stdout: "" },
              ]),
            },
          );
          const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
          return {
            result: r.result,
            calls,
            comments: calls.filter((c) => c[0] === "issue" && c[1] === "comment"),
            dispatches: calls.filter((c) => c[0] === "workflow" && c[1] === "run"),
            merges: calls.filter((c) => c[0] === "pr" && c[1] === "merge"),
          };
        } finally {
          removeTemp(dir);
          removeTemp(configDir);
        }
      }

      const posted: FakeGhRule = { match: ["issue", "comment", "802", "--body"], stdout: "https://github.com/owner/repo/pull/802#issuecomment-555" };

      test("merge_pr queues a pull request that is only behind its base, and ends the session", async () => {
        const { result, comments, dispatches, merges } = await mergeBehind({ comment: posted });
        expect(result.isError, result.content?.[0]?.text).toBeFalsy();
        expect(JSON.parse(result.content[0].text)).toEqual({ merged: false, queued: true, base });
        expect(result._meta).toEqual({ session_ends: true });
        expect(merges).toEqual([]);

        expect(comments).toHaveLength(1);
        const body = comments[0]![comments[0]!.indexOf("--body") + 1]!;
        const mark = body.split("\n", 1)[0]!;
        expect(mark).toContain("atomaton:queue=entered ");
        expect(mark).toContain(`head=${head}`);
        expect(mark).toContain(`base=${base}`);
        expect(body).toContain("Reviewed: the change is sound.");
        expect(body).toContain("ended=waiting");

        expect(dispatches).toHaveLength(1);
        expect(dispatches[0]).toContain("atomaton-merge-queue.yml");
        expect(dispatches[0]).toContain(`base=${base}`);
      });

      test("merge_pr on a frozen pull request merges, queues and writes nothing", async () => {
        const { result, comments, dispatches, merges } = await mergeBehind({ frozen: true, comment: posted });
        expect(result.content[0].text).toContain("merge_pr wrote nothing");
        expect(comments).toEqual([]);
        expect(dispatches).toEqual([]);
        expect(merges).toEqual([]);
      });

      test("merge_pr refuses a conflicting pull request and does not queue it", async () => {
        const { result, calls, comments, dispatches, merges } = await mergeBehind({ mergeState: "DIRTY", comment: posted });
        expect(result.isError, result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(result.content[0].text) as { merged: boolean; queued?: boolean; blockers: { kind: string }[] };
        expect(parsed.merged).toBe(false);
        expect(parsed.queued).toBeUndefined();
        expect(parsed.blockers.map((b) => b.kind)).toContain("conflicting");
        expect(result._meta?.session_ends).toBeUndefined();
        expect(comments).toEqual([]);
        expect(calls.some((c) => c.some((a) => a.includes("atomaton:queue=")))).toBe(false);
        expect(dispatches).toEqual([]);
        expect(merges).toEqual([]);
      });

      test("merge_pr names a red check that `behind` hides, and does not queue it", async () => {
        const { result, comments, dispatches, merges } = await mergeBehind({ mergeState: "BEHIND", red: true, comment: posted });
        expect(result.isError, result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(result.content[0].text) as { merged: boolean; blockers: { kind: string }[]; reason: string };
        expect(parsed.merged).toBe(false);
        expect(parsed.blockers.map((b) => b.kind)).toEqual(["behind", "checks-failing"]);
        expect(parsed.reason).toContain("atomaton-check");
        expect(result._meta?.session_ends).toBeUndefined();
        expect(comments).toEqual([]);
        expect(dispatches).toEqual([]);
        expect(merges).toEqual([]);
      });

      test("merge_pr errors and starts no queue when the record cannot be posted", async () => {
        const { result, comments, dispatches, merges } = await mergeBehind({
          comment: { match: ["issue", "comment", "802", "--body"], code: 1, stderr: "gh: Server Error (HTTP 500)" },
        });
        expect(result.isError).toBe(true);
        expect(result.content[0].text).toContain("was not queued");
        expect(result.content[0].text).toContain("HTTP 500");
        expect(result._meta?.session_ends).toBeUndefined();
        expect(comments.length).toBeGreaterThan(0);
        expect(dispatches).toEqual([]);
        expect(merges).toEqual([]);
      });
    });

    /**
     * The full route the reviewer takes on every agent merge: the gate passes, the
     * merge lands, the body's parent tag resolves, and `dispatchPostMergeAgent`
     * wakes the delivered issue's agent. That dispatch is this run's own conclusion
     * — it must reach the ops log as `"op":"dispatch"`, which is the record of what
     * the run did, or the merged pull request's result comment claims
     * "No agent runs next" while a run has just been
     * started. Before the node env was renamed the node comparison stumbled into
     * this by accident (#259); the flag makes it explicit, and this test is the
     * route's only coverage.
     *
     * The ops log is the assertion because it is the run's own record of the
     * dispatch, and #449 deliberately left it alone: the fix separates "a run started
     * somewhere" from "this node is held", and this is the former. What changed is
     * the pull request's own tag, which is now `done` rather than `handoff` — the
     * run dispatched to a different node, so nothing is working HERE. Both halves
     * are pinned: see `post-result-comment.test.ts` for the tag and
     * `stop-on-close.test.ts` for the close that used to read it as a live run.
     */
    test("merge_pr's post-merge restart is recorded as the chain continuing", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-chain-"));
      const opsLog = join(dir, "ops.log");
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 47, method: "tools/call",
            params: { name: "merge_pr", arguments: {} },
          },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_OPS_LOG: opsLog,
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
              nothingUnder(300),
              // The merge gate. The base branch is an issue branch, so the merge's
              // own CD dispatch is skipped (a sub-issue's merge never deploys).
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  // #300 is #299's child, and the merge targets #299's branch — which is
                  // what makes this a checkpoint inside the tree rather than a delivery.
                  baseRefName: "atomaton/issue-299",
                  title: "Deliver #300",
                  labels: [],
                  mergeStateStatus: "CLEAN",
                  body: "<!-- atomaton:parent-issue=300 -->\n<!-- atomaton:origin-agent=engineer -->\nPart of #300\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-299"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread, which the merge judgment reads beside the pull request (#1149):
              // empty, so nothing on it hands this pull request to a person.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              ...parentChain(300, 299),
              // The merge, the branch deletion, and the body read for the handoff.
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
              // The parent issue: open (so the re-invocation is chosen), and read
              // again by the notify walk and by the dispatch's own target check.
              // The marker POST is listed first because every needle of the plain
              // `issues/300` rule is a substring of its path too.
              { match: ["issues/300/comments", "POST"], stdout: "999" },
              { match: ["issues/300/comments", "--paginate"], stdout: JSON.stringify([
                {
                  id: 999,
                  body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting on this issue.",
                },
              ]) },
              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "open", body: "" }) },
              linkHistoryRule(300, null),
              ...issueLinksGraphql(300, { parent: "unread" }),
              { match: ["issue", "comment", "300"], stdout: "https://github.com/owner/repo/issues/300#comment-1" },
              { match: ["workflow", "run", "atomaton-runner.yml"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as {
          merged: boolean;
          parent_outcome: string;
          reinvoked_agent?: string;
        };
        expect(parsed).toMatchObject({
          merged: true,
          parent_outcome: "reinvoked",
          reinvoked_agent: "engineer",
          // The merge's own answer says the delivery checks were not applied: this
          // fixture's base is a parent issue's branch.
          stacked_merge: true,
        });

        // The dispatch went to the parent issue, not to the pull request.
        const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
        const run = calls.find((c) => c.includes("workflow") && c.includes("run"));
        expect(run?.some((a) => a.includes("number=300")), JSON.stringify(run)).toBe(true);

        // And the ops log carries it as the chain continuing — the exact literal
        // `chain_continues` greps for, and none of the elsewhere kind.
        const ops = readFileSync(opsLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as Record<string, unknown>);
        const dispatches = ops.filter((entry) => String(entry.op).startsWith("dispatch"));
        expect(dispatches.length, JSON.stringify(ops)).toBe(1);
        expect(dispatches[0]).toMatchObject({ op: "dispatch", target: "issue", agent: "engineer", number: 300 });
        // The hand-off reads the merged pull request from what the gate read.
        expect(ghCallsIn(ghLog)).toEqual({ total: 38, "pr view": 1, graphql: 10, comments: 8 });
      } finally {
        removeTemp(dir);
        rmSync(configDir, { recursive: true, force: true });
      }
    }, 30_000);

    test("merge_pr neither wakes nor closes a delivered issue whose sub-issue is still working", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-chain-"));
      const opsLog = join(dir, "ops.log");
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 47, method: "tools/call",
            params: { name: "merge_pr", arguments: {} },
          },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_OPS_LOG: opsLog,
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
              // The merge gate. The base branch is an issue branch, so the merge's
              // own CD dispatch is skipped (a sub-issue's merge never deploys).
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  // #300 is #299's child, and the merge targets #299's branch — which is
                  // what makes this a checkpoint inside the tree rather than a delivery.
                  baseRefName: "atomaton/issue-299",
                  title: "Deliver #300",
                  labels: [],
                  body: "<!-- atomaton:parent-issue=300 -->\n<!-- atomaton:origin-agent=engineer -->\nPart of #300\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-299"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread, which the merge judgment reads beside the pull request (#1149):
              // empty, so nothing on it hands this pull request to a person.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              ...parentChain(300, 299),
              // The merge, the branch deletion, and the body read for the handoff.
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
              // The parent issue: open (so the re-invocation is chosen), and read
              // again by the notify walk and by the dispatch's own target check.
              // The marker POST is listed first because every needle of the plain
              // `issues/300` rule is a substring of its path too.
              { match: ["issues/300/comments", "POST"], stdout: "999" },
              { match: ["issues/300/comments", "--paginate"], stdout: JSON.stringify([
                {
                  id: 999,
                  body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting on this issue.",
                },
              ]) },
              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "open", body: "" }) },
              linkHistoryRule(300, null),
              ...issueLinksGraphql(300, { parent: "unread", children: [{ number: 301 }] }),
              ...issueLinksGraphql(301),
              { match: ["api", "repos/owner/repo/issues/301", ".body"], stdout: "" },
              { match: ["api", "repos/owner/repo/issues/301/comments"], stdout: JSON.stringify([
                { id: 700, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->" },
              ]) },
              { match: ["issue", "comment", "300"], stdout: "https://github.com/owner/repo/issues/300#comment-1" },
              { match: ["workflow", "run", "atomaton-runner.yml"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as {
          merged: boolean;
          parent_outcome: string;
          reinvoked_agent?: string;
        };
        expect(parsed).toMatchObject({ merged: true, closed_issue: null, parent_outcome: "held" });

        const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
        expect(calls.filter((c) => (c[0] === "workflow" && c[1] === "run") || (c[0] === "issue" && c[1] === "close"))).toEqual([]);
      } finally {
        removeTemp(dir);
        rmSync(configDir, { recursive: true, force: true });
      }
    }, 30_000);

    /**
     * `merge_pr` whose post-merge restart of #300 is refused. `parentState` answers the
     * read of #300 itself.
     */
    const mergeWithRestartRefused = async (parentState: { stdout: string; code?: number }, first: { match: string[]; stdout?: string; code?: number }[] = []) => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-busy-"));
      const opsLog = join(dir, "ops.log");
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 47, method: "tools/call",
            params: { name: "merge_pr", arguments: {} },
          },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_OPS_LOG: opsLog,
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
              ...first,
              ...issueLinksGraphql(300, { parent: 299, children: [{ number: 301 }] }),
              ...issueLinksGraphql(301, { parent: 300 }),
              // #301, the child of the delivered issue, was asked for a moment ago.
              { match: ["api", "issues/301/comments", "--paginate"], stdout: JSON.stringify([{ id: 700, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" }, created_at: new Date().toISOString() }]) },
              { match: ["run", "list"], stdout: "[]" },
              { match: ["issues/comments/999", "--method", "PATCH"] },
              // The merge gate. The base branch is an issue branch, so the merge's
              // own CD dispatch is skipped (a sub-issue's merge never deploys).
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  // #300 is #299's child, and the merge targets #299's branch — which is
                  // what makes this a checkpoint inside the tree rather than a delivery.
                  baseRefName: "atomaton/issue-299",
                  title: "Deliver #300",
                  labels: [],
                  body: "<!-- atomaton:parent-issue=300 -->\n<!-- atomaton:origin-agent=engineer -->\nPart of #300\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-299"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread, which the merge judgment reads beside the pull request (#1149):
              // empty, so nothing on it hands this pull request to a person.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              ...parentChain(300, 299),
              // The merge, the branch deletion, and the body read for the handoff.
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
              // The parent issue: open (so the re-invocation is chosen), and read
              // again by the notify walk and by the dispatch's own target check.
              // The marker POST is listed first because every needle of the plain
              // `issues/300` rule is a substring of its path too.
              { match: ["issues/300/comments", "POST"], stdout: "999" },
              { match: ["issues/300/comments", "--paginate"], stdout: JSON.stringify([
                {
                  id: 999,
                  body: "<!-- atomaton:llm-context=exclude -->\n<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting on this issue.",
                },
              ]) },
              { match: ["api", "repos/owner/repo/issues/300"], ...parentState },
              linkHistoryRule(300, null),
              { match: ["issue", "comment", "300"], stdout: "https://github.com/owner/repo/issues/300#comment-1" },
              { match: ["workflow", "run", "atomaton-runner.yml"], stdout: "" },
            ]),
          },
        );
      const calls = readFileSync(ghLog, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      removeTemp(dir);
      rmSync(configDir, { recursive: true, force: true });
      return { r, calls };
    };

    test("merge_pr leaves the delivered issue open while work under it is running, and says why there", async () => {
      const { r, calls } = await mergeWithRestartRefused({ stdout: JSON.stringify({ state: "open", body: "" }) });
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(r.result.content[0].text)).toMatchObject({ merged: true, closed_issue: null, parent_issue: 300, parent_outcome: "busy" });

      expect(calls.some((c) => c[0] === "workflow"), "nothing was started").toBe(false);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "the issue stays open").toBe(false);
      const rewrite = calls.find((c) => c.includes("PATCH")) ?? [];
      expect(rewrite.join(" ")).toContain("still running: #301");
      expect(rewrite.join(" ")).not.toContain("atomaton:dispatch=");
    }, 30_000);

    // #2106: an unread state is not a finished issue.
    test("merge_pr leaves the delivered issue open when its state cannot be read, and says so there", async () => {
      const { r, calls } = await mergeWithRestartRefused({ code: 1, stdout: "HTTP 403: API rate limit exceeded" });
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(r.result.content[0].text)).toMatchObject({ merged: true, closed_issue: null, parent_issue: 300, parent_outcome: "unreadable" });

      expect(calls.some((c) => c[0] === "workflow"), "nothing was started").toBe(false);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "the issue stays open").toBe(false);
      const rewrite = calls.find((c) => c.includes("PATCH")) ?? [];
      expect(rewrite.join(" ")).toContain("could not be read");
      expect(rewrite.join(" ")).not.toContain("atomaton:dispatch=");
    }, 30_000);

    // #2198: a start that failed judged nothing, so it closes nothing.
    test.each([
      ["the request comment cannot be posted", { match: ["issues/300/comments", "POST"], code: 1, stdout: "HTTP 403: API rate limit exceeded" }],
      ["GitHub rejects the start", { match: ["workflow", "run", "atomaton-runner.yml", "--field"], code: 1, stdout: "HTTP 403: Resource not accessible by integration" }],
    ])("merge_pr leaves the delivered issue open when %s, and says so there", async (_, failure) => {
      const { r, calls } = await mergeWithRestartRefused({ stdout: JSON.stringify({ state: "open", body: "" }) }, [nothingUnder(300), failure]);
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(r.result.content[0].text)).toMatchObject({ merged: true, closed_issue: null, parent_issue: 300, parent_outcome: "not-started" });

      expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "the issue stays open").toBe(false);
      const notice = calls.find((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "300") ?? [];
      expect(notice.join(" ")).toContain("comment `/engineer`");
    }, 30_000);

    /**
     * `merge_pr`'s close-directly fallback closes the delivered issue itself when no
     * origin agent is tagged on the pull request — and it is one of the two IN-PROCESS
     * closes that used to reach the aggregation gate with nothing to hand the parent
     * (#149). No run wrote a summary on this path, so the report carries what GitHub
     * links to the issue, above all the pull request that delivered it.
     *
     * The gate's own fixture stops here — that is not what this test is about — so the
     * tool answers `undetermined`, which the shape below does not depend on.
     */
    test("merge_pr's close-directly leaves a report on the delivered issue's parent", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-close-directly-"));
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 48, method: "tools/call", params: { name: "merge_pr", arguments: {} } },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
              // The branch gate (#1760) reads the issue's branches first: none is left.
              { match: ["matching-refs"], stdout: "[]" },
              // First: the fake takes the first matching rule, and a GraphQL query's own text
              // carries "issue" and "close", so a later `gh issue close` rule swallows it.
              // #300 is a sub-issue: it is under #250, and #802 is what delivered it.
              ...parentChain(300, 250),
              {
                match: ["graphql", "number=300"],
                stdout: JSON.stringify({
                  data: {
                    repository: {
                      issueOrPullRequest: {
                        __typename: "Issue",
                        subIssues: { nodes: [] },
                        closedByPullRequestsReferences: {
                          nodes: [{ number: 802, title: "Deliver #300", state: "MERGED", merged: true, body: "" }],
                        },
                        timelineItems: { nodes: [] },
                      },
                    },
                  },
                }),
              },
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  baseRefName: "atomaton/issue-300",
                  title: "Deliver #300",
                  labels: [],
                  body: "<!-- atomaton:parent-issue=300 -->\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-300"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread, which the merge judgment reads beside the pull request (#1149):
              // empty, so nothing on it hands this pull request to a person.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
              // The pull request delivers #300 and tags NO origin agent: nothing
              // re-invokes anything, so the merge closes the issue itself.
              // #9 waited for #300. It is already closed, so reading it is all the close does to it.
              { match: ["api", "repos/owner/repo/issues/9"], stdout: JSON.stringify({ state: "closed" }) },
              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "open", body: "<!-- atomaton:waiting-issue=9 -->" }) },
              { match: ["issue", "view", "300"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
              { match: ["issue", "close", "300"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as { merged: boolean; parent_outcome: string };
        expect(parsed).toMatchObject({ merged: true, parent_outcome: "closed" });

        const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
        // GitHub starts no `issues: closed` run for this close, so the tool settles the waiters.
        expect(calls).toContainEqual(["api", "repos/owner/repo/issues/9"]);
        const report = calls.find((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "250");
        expect(report, "a report on #300's parent #250").toBeDefined();
        const body = report?.[report.indexOf("--body") + 1] ?? "";
        expect(body).toContain("<details><summary>Report</summary>");
        expect(body).toContain("Sub-issue #300");
        // No run wrote a summary on this path, and the report says so rather than
        // leaving an empty fold — and the pull request that delivered the work is there.
        expect(body).toContain("Its closing run wrote no summary.");
        expect(body).toContain("#802 Deliver #300 (done)");
      } finally {
        removeTemp(dir);
        rmSync(configDir, { recursive: true, force: true });
      }
    }, 30_000);

    test("merge_pr's close-directly does not close an issue whose branch is still on the remote", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-close-branch-remains-"));
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 48, method: "tools/call", params: { name: "merge_pr", arguments: {} } },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              // The branch gate (#1760) reads the issue's branches first: none is left.
              ...rootPullReads(802, "owner/repo"),
              { match: ["matching-refs"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-300", object: { sha: "abc123" } }]) },
              // First: the fake takes the first matching rule, and a GraphQL query's own text
              // carries "issue" and "close", so a later `gh issue close` rule swallows it.
              // #300 is a sub-issue: it is under #250, and #802 is what delivered it.
              ...parentChain(300, 250),
              {
                match: ["graphql", "number=300"],
                stdout: JSON.stringify({
                  data: {
                    repository: {
                      issueOrPullRequest: {
                        __typename: "Issue",
                        subIssues: { nodes: [] },
                        closedByPullRequestsReferences: {
                          nodes: [{ number: 802, title: "Deliver #300", state: "MERGED", merged: true, body: "" }],
                        },
                        timelineItems: { nodes: [] },
                      },
                    },
                  },
                }),
              },
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  baseRefName: "atomaton/issue-300",
                  title: "Deliver #300",
                  labels: [],
                  body: "<!-- atomaton:parent-issue=300 -->\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-300"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread, which the merge judgment reads beside the pull request (#1149):
              // empty, so nothing on it hands this pull request to a person.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
              // The pull request delivers #300 and tags NO origin agent: nothing
              // re-invokes anything, so the merge closes the issue itself.
              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "open", body: "" }) },
              { match: ["issue", "view", "300"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
              { match: ["issue", "close", "300"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as { merged: boolean; parent_outcome: string };
        expect(parsed).toMatchObject({ merged: true, closed_issue: null, parent_outcome: "branch-remains" });
        const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
        expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "the branch is still there, so nothing is closed").toBe(false);
        expect(calls.some((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "300"), "nobody is asked to close it either").toBe(false);
      } finally {
        removeTemp(dir);
        rmSync(configDir, { recursive: true, force: true });
      }
    }, 30_000);


    test("merge_pr says the branch remains when deleting it fails, and the merge stands", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-merge-delete-fails-"));
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 48, method: "tools/call", params: { name: "merge_pr", arguments: {} } },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
              // The branch gate (#1760) reads the issue's branches first: none is left.
              { match: ["matching-refs"], stdout: "[]" },
              // First: the fake takes the first matching rule, and a GraphQL query's own text
              // carries "issue" and "close", so a later `gh issue close` rule swallows it.
              // #300 is a sub-issue: it is under #250, and #802 is what delivered it.
              ...parentChain(300, 250),
              {
                match: ["graphql", "number=300"],
                stdout: JSON.stringify({
                  data: {
                    repository: {
                      issueOrPullRequest: {
                        __typename: "Issue",
                        subIssues: { nodes: [] },
                        closedByPullRequestsReferences: {
                          nodes: [{ number: 802, title: "Deliver #300", state: "MERGED", merged: true, body: "" }],
                        },
                        timelineItems: { nodes: [] },
                      },
                    },
                  },
                }),
              },
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  baseRefName: "atomaton/issue-300",
                  title: "Deliver #300",
                  labels: [],
                  body: "<!-- atomaton:parent-issue=300 -->\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-300"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread, which the merge judgment reads beside the pull request (#1149):
              // empty, so nothing on it hands this pull request to a person.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], code: 1, stderr: "HTTP 403" },
              // The pull request delivers #300 and tags NO origin agent: nothing
              // re-invokes anything, so the merge closes the issue itself.
              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "open", body: "" }) },
              { match: ["issue", "view", "300"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
              { match: ["issue", "close", "300"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed2 = JSON.parse(r.result.content[0].text) as { merged: boolean; branch_remains?: string; branch_remains_note?: string };
        expect(parsed2.merged).toBe(true);
        expect(parsed2.branch_remains).toBe("atomaton/issue-300");
        expect(parsed2.branch_remains_note).toContain("could not be deleted");
      } finally {
        removeTemp(dir);
        rmSync(configDir, { recursive: true, force: true });
      }
    }, 30_000);


    /**
     * The other half of #1054, on the path `merge_pr` owns.
     *
     * `closeIssue` asks a person to close the issue a merge delivered. It did that
     * without reading the issue first, so a parent a person had already closed between
     * the merge's own read and this one got a comment asking them to close something
     * already closed. It reads the state now, and where the request would have gone the
     * thread gets nothing at all: on this path the comment IS the request.
     *
     * The two state reads are answered in order — open for the hand-off decision, closed
     * for the close — because that is the race this is for.
     */
    test("merge_pr's close asks nobody to close a parent issue that is already closed", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-close-already-"));
      const ghLog = join(dir, "gh.log");
      const configDir = makeConfigDir({ merge: { policy: "auto" } });
      try {
        const r = await sendRequest(
          "github.ts",
          { jsonrpc: "2.0", id: 49, method: "tools/call", params: { name: "merge_pr", arguments: {} } },
          {
            ...fakeGhSeam(),
            GITHUB_REPOSITORY: "owner/repo",
            TYPE: "pr",
            NUMBER: "802",
            ATOMATON_MACHINERY_ROOT: configDir,
            FAKE_GH_LOG: ghLog,
            FAKE_GH_RESPONSES: JSON.stringify([
              ...rootPullReads(802, "owner/repo"),
              // The branch gate (#1760) reads the issue's branches first: none is left.
              { match: ["matching-refs"], stdout: "[]" },
              // First, for the reason the test above gives: a GraphQL query's own text
              // carries "issue" and "close", so a later `gh issue close` rule swallows it.
              {
                match: ["graphql"],
                stdout: JSON.stringify({
                  data: {
                    repository: {
                      issueOrPullRequest: {
                        __typename: "Issue",
                        parent: { number: 250, title: "the parent", state: "OPEN" },
                        subIssues: { nodes: [] },
                        closedByPullRequestsReferences: {
                          nodes: [{ number: 802, title: "Deliver #300", state: "MERGED", merged: true, body: "" }],
                        },
                        timelineItems: { nodes: [] },
                      },
                    },
                  },
                }),
              },
              {
                match: ["pr", "view", "802", "isDraft,author"],
                stdout: JSON.stringify({
                  isDraft: false,
                  author: { is_bot: true, login: "engineer" },
                  state: "OPEN",
                  headRefOid: "abc123",
                  headRefName: "atomaton/issue-300",
                  baseRefName: "atomaton/issue-300",
                  title: "Deliver #300",
                  labels: [],
                  body: "<!-- atomaton:parent-issue=300 -->\n",
                }),
              },
              { match: ["pr", "view", "802", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
              { match: ["compare/"], stdout: "0" },
              {
                match: ["commits/abc123/check-runs"],
                stdout: JSON.stringify({ check_runs: [{ name: "validate", status: "completed", conclusion: "success" }, { name: "atomaton-check", status: "completed", conclusion: "success" }] }),
              },
              { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
              { match: ["rules/branches/atomaton/issue-300"], stdout: "[]" },
              { match: ["pulls/802/files"], stdout: "" },
              // The thread the merge judgment reads beside the pull request (#1149): nothing
              // has been said on it, so the pull request's own facts are the whole verdict.
              { match: ["api", "issues/802/comments", "--paginate"], stdout: "[]" },
              { match: ["pr", "merge", "802"], stdout: "" },
              { match: ["git/refs/heads/atomaton/issue-300"], stdout: "" },
              // resolveNotify's own lookup, which asks the same URL with a `--jq`.
              { match: ["api", "--jq"], stdout: JSON.stringify({ body: "", login: "alice", type: "User" }) },
              // The hand-off's read: open, so the merge goes on to close #300 itself.
              { match: ["api", "repos/owner/repo/issues/300"], attempt: 1, stdout: JSON.stringify({ state: "open" }) },
              // The close's own read, a moment later: a person closed it in between.
              { match: ["api", "repos/owner/repo/issues/300"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
              { match: ["issue", "view", "300"], stdout: JSON.stringify({ author: { is_bot: false, login: "alice" } }) },
              // Deliberately answered, rather than left to fail: the assertion below is
              // what should catch a request posted here, not a fixture with no rule.
              { match: ["issue", "comment", "300", "--repo"], stdout: "" },
            ]),
          },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as { merged: boolean; parent_outcome: string };
        // Closed is what it is: the issue is closed, so the merge's hand-off reports that
        // rather than "close-requested", which nobody asked for.
        expect(parsed).toMatchObject({ merged: true, parent_outcome: "closed" });

        const calls = readFileSync(ghLog, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
        expect(calls.some((c) => c[0] === "issue" && c[1] === "close" && c[2] === "300")).toBe(false);
        expect(
          calls.some((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "300"),
          "a closed issue is not asked to be closed",
        ).toBe(false);
      } finally {
        removeTemp(dir);
        rmSync(configDir, { recursive: true, force: true });
      }
    }, 30_000);

    /**
     * GitHub allows ten code searches a minute, and a 429 names its own wait. Thirty
     * recorded failures were that, each one costing an iteration to learn something the
     * error had already said. The property is that the answer arrives, not how many
     * times it was asked for.
     */
    test("a rate-limited search waits out the limit instead of failing", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-search-retry-"));
      const log = join(dir, "gh.log");
      try {
        const r = await sendRequest(
          "github.ts",
          {
            jsonrpc: "2.0", id: 45, method: "tools/call",
            params: { name: "search_remote_code", arguments: { query: "atomaton_github" } },
          },
          {
            ...fakeGhSeam(),
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              // A wait GitHub states in milliseconds keeps the test honest and quick:
              // the code reads the stated number rather than using its own backoff.
              { match: ["search", "code"], attempt: 1, code: 1, stdout: "HTTP 429: try again in 0.01s" },
              { match: ["search", "code"], stdout: "main.rs:12: atomaton_github" },
            ]),
          },
        );
        expect(r.result.isError).toBe(false);
        expect(r.result.content[0].text).toContain("atomaton_github");
        // The search was asked twice, which is the whole point. Counted by its own argv:
        // the refusal also makes the one `gh api rate_limit` that names the bucket
        // (`explainRefusal` in gh.ts), and that read is not a second try of the search.
        const searches = readFileSync(log, "utf8")
          .split("\n")
          .filter(Boolean)
          .map((line) => JSON.parse(line) as string[])
          .filter((argv) => argv[0] === "search" && argv[1] === "code");
        expect(searches.length).toBe(2);
      } finally {
        removeTemp(dir);
      }
    });
    test("get_pr_reviews drops the fields nothing decides on", async () => {
      const payload = {
        reviews: [
          {
            id: "PRR_1",
            author: { login: "reviewer" },
            authorAssociation: "COLLABORATOR",
            body: "looks good",
            submittedAt: "2026-01-01T00:00:00Z",
            includesCreatedEdit: false,
            reactionGroups: [],
            state: "APPROVED",
            commit: { oid: "abc" },
          },
        ],
      };
      const r = await call("get_pr_reviews", { pull_number: 1 }, [
        { match: ["--json", "reviews"], stdout: JSON.stringify(payload) },
      ]);
      expect(JSON.parse(r.result.content[0].text)).toEqual({
        total: 1,
        omitted: 0,
        reviews: [
          { author: { login: "reviewer" }, state: "APPROVED", submittedAt: "2026-01-01T00:00:00Z", body: "looks good" },
        ],
      });
    });

    test("list_pr_review_comments keeps where it is and what it says", async () => {
      const payload = [
        {
          id: 1,
          user: { login: "reviewer", avatar_url: "u", url: "u", html_url: "u", followers_url: "u" },
          path: "src/x.ts",
          line: 42,
          original_line: 40,
          in_reply_to_id: 99,
          diff_hunk: "@@ -1 +1 @@\n-old\n+new",
          body: "rename this",
          author_association: "COLLABORATOR",
        },
      ];
      const r = await call("list_pr_review_comments", { pull_number: 1 }, [
        { match: ["pulls/1/comments"], stdout: JSON.stringify(payload) },
      ]);
      expect(JSON.parse(r.result.content[0].text)).toEqual({
        total: 1,
        omitted: 0,
        comments: [{ author: "reviewer", path: "src/x.ts", line: 42, in_reply_to: 99, body: "rename this" }],
      });
    });

    /**
     * The paginated half of the same read.
     *
     * `gh api` stops at one page unless it is told to follow them, and this tool read
     * without `--paginate`: every review comment past the first page was missing, and
     * `omitted` stayed 0, so the tool's own contract ("a non-zero `omitted` is the
     * reason to believe something was left out") said the list was complete. On a pull
     * request long enough to be reviewed twice, the older review is the one that is
     * not there.
     *
     * Both halves are asserted: that the request asks for every page, and that pages
     * arriving back to back are all read. With `--paginate`, `gh` writes one array per
     * page in sequence, so the second page only appears if the split is real.
     */
    test("list_pr_review_comments reads every page, not just the first", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-review-pages-"));
      const log = join(dir, "gh.log");
      const first = [{ id: 1, user: { login: "reviewer" }, path: "src/x.ts", line: 4, body: "rename this" }];
      const second = [{ id: 2, user: { login: "engineer" }, path: "src/y.ts", line: 9, body: "done" }];
      try {
        const r = await call(
          "list_pr_review_comments",
          { pull_number: 1 },
          [{ match: ["pulls/1/comments"], stdout: `${JSON.stringify(first)}\n${JSON.stringify(second)}` }],
          { FAKE_GH_LOG: log },
        );
        expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
        const parsed = JSON.parse(r.result.content[0].text) as {
          total: number;
          omitted: number;
          comments: { author: string; body: string }[];
        };
        expect(parsed.total).toBe(2);
        expect(parsed.omitted).toBe(0);
        expect(parsed.comments.map((c) => `${c.author}: ${c.body}`)).toEqual([
          "reviewer: rename this",
          "engineer: done",
        ]);

        const argv = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
        expect(argv).toHaveLength(1);
        expect(argv[0]).toContain("--paginate");
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * What `get_issue_comments` is answered by: the issue header, and the connection.
     *
     * The comments come from `comments(first:100, …)` rather than from `gh issue view
     * --json comments` — that field is one page GitHub caps at 100, and gh hands on
     * neither `pageInfo` nor `totalCount` (see `adapters/github/issue-comments.ts`).
     * `total` defaults to the page's length, which is what an issue short enough to fit
     * in one page really has.
     */
    const commentsRead = (bodies: string[], total = bodies.length) => [
      // `title,state` names the header call: a bare ["issue", "view"] would also match
      // the comments request, whose query text contains both words.
      { match: ["--json", "title,state"], stdout: JSON.stringify({ title: "t", state: "OPEN" }) },
      {
        match: ["graphql", "comments(first"],
        stdout: JSON.stringify({
          data: {
            repository: {
              issueOrPullRequest: {
                comments: {
                  nodes: bodies.map((body) => ({ body })),
                  pageInfo: { hasNextPage: false, endCursor: null },
                  totalCount: total,
                },
              },
            },
          },
        }),
      },
    ];

    // A count limit is not a volume limit: the range bounds how MANY comments come
    // back and said nothing about how big one is.
    test("get_issue_comments caps one oversized comment", async () => {
      const body = "y".repeat(40_000);
      const r = await call("get_issue_comments", { issue_number: 1, from: 1, to: 1 }, commentsRead([body]));
      const parsed = JSON.parse(r.result.content[0].text);
      expect(parsed.comments[0].body.length).toBeLessThan(body.length);
      expect(parsed.comments[0].body).toContain("characters");
      // The cut names the call that reads the rest: a marker with a count and no
      // way past it left the tail of a comment unreachable through the tool.
      expect(parsed.comments[0].body).toContain("body_offset:");
      // And it still says how many there were, which is what stops "not shown"
      // being read as "not there".
      expect(parsed.showing).toBeDefined();
    });

    /**
     * The per-comment cap was a fixed fifth of the budget, whatever the read
     * selected — so the common shape, ONE comment reached from a search hit, was
     * cut at 1,600 characters while 8,000 were available. On #149 that is where
     * the decision being looked for turned out to be.
     */
    test("get_issue_comments gives one comment the whole budget", async () => {
      const body = "y".repeat(6_000);
      const r = await call("get_issue_comments", { issue_number: 1, from: 1 }, commentsRead([body]));
      const parsed = JSON.parse(r.result.content[0].text);
      expect(parsed.comments[0].body).toBe(body);
    });

    // The half the marker exists for: the offset it names reads the rest, and the
    // part that reaches the end says so rather than looking like another cut.
    test("a cut comment's named body_offset reads it to the end", async () => {
      const body = `${"a".repeat(9_000)}THE-DECISION`;
      const response = commentsRead([body]);

      const first = await call("get_issue_comments", { issue_number: 1, from: 1 }, response);
      const firstBody = JSON.parse(first.result.content[0].text).comments[0].body as string;
      expect(firstBody).not.toContain("THE-DECISION");
      const named = /body_offset: (\d+)/.exec(firstBody)?.[1];
      expect(named, firstBody.slice(-300)).toBeDefined();

      const second = await call("get_issue_comments", { issue_number: 1, from: 1, body_offset: Number(named) }, response);
      const secondBody = JSON.parse(second.result.content[0].text).comments[0].body as string;
      expect(secondBody).toContain("THE-DECISION");
      expect(secondBody).toContain("this is the last part");
      // Nothing more to read, and no marker saying there is.
      expect(secondBody).not.toContain("body_offset");
    });

    test("a multi-comment read splits the budget, and each cut names its own comment", async () => {
      const body = "z".repeat(20_000);
      const r = await call("get_issue_comments", { issue_number: 1, from: 1, to: 2 }, commentsRead([body, body]));
      const parsed = JSON.parse(r.result.content[0].text);
      expect(parsed.comments[0].body).toContain("from: 1, body_offset:");
      expect(parsed.comments[1].body).toContain("from: 2, body_offset:");
      for (const comment of parsed.comments) expect(comment.body.length).toBeLessThanOrEqual(4_000);
    });

    // An offset has no meaning across several comments. Applying it to each would
    // cut every one of them at a position taken from another, and say nothing.
    test("body_offset is refused on a range that selects more than one comment", async () => {
      const r = await call(
        "get_issue_comments",
        { issue_number: 1, from: 1, to: 2, body_offset: 1 },
        commentsRead(["one", "two"]),
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("`body_offset` continues ONE comment");
      expect(r.result.content[0].text).toContain("comment(s) 1-2 of 2");
    });

    test("body_offset past a comment's end is refused with its length", async () => {
      const r = await call("get_issue_comments", { issue_number: 1, from: 1, body_offset: 99 }, commentsRead(["short"]));
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("Comment 1 is 5 characters long");
    });

    /**
     * The header carries all three links, not two.
     *
     * `children` was the one it left out, and nothing said why -- the same
     * `issueLinks` call already holds it. What its absence costs is the question a
     * reviewer asks most often of a parent: is anything under this still open. The
     * comments alone cannot answer that, which is the whole reason the header exists.
     */
    test("get_issue_comments carries children beside parent and pull requests", async () => {
      const links = {
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "Issue",
              parent: null,
              subIssues: { nodes: [{ number: 807 }] },
              closedByPullRequestsReferences: { nodes: [] },
              timelineItems: { nodes: [] },
            },
          },
        },
      };
      // The comment read's rule first: both are `api graphql`, and the broader links
      // rule would otherwise answer the comments request with a links payload.
      const r = await call("get_issue_comments", { issue_number: 803 }, [
        // Where #807 stands is its own history's answer, not the sub-issue list's.
        linkHistoryRule(803, null),
        linkHistoryRule(807, 803, { title: "child" }),
        ...commentsRead([]),
        { match: ["api", "graphql"], stdout: JSON.stringify(links) },
      ]);
      const parsed = JSON.parse(r.result.content[0].text);
      expect(parsed.issue.children).toEqual([{ number: 807, title: "child", state: "open" }]);
      expect(parsed.issue.pull_requests).toEqual([]);
      expect(parsed.issue.links_unavailable).toBeUndefined();
    });

    /**
     * A conversation longer than one page, answered as one page.
     *
     * `gh issue view --json comments` is `comments(first:100)` with `totalCount` and
     * `pageInfo` thrown away, so on a 130-comment issue the default read returned
     * comments 96-100 — the page's tail, which is neither the body's beginning nor the
     * conversation's end — while `total_comments` said 100. Three answers, all wrong,
     * and nothing in the payload saying so (#1064).
     */
    test("a thread longer than one page is read from its end, and counted whole", async () => {
      const r = await call("get_issue_comments", { issue_number: 1 }, [
        ...commentsRead(["comment 126", "comment 127", "comment 128", "comment 129", "comment 130"], 130),
      ]);
      const parsed = JSON.parse(r.result.content[0].text);
      expect(parsed.issue.total_comments).toBe(130);
      expect(parsed.comments.map((c: { index: number }) => c.index)).toEqual([126, 127, 128, 129, 130]);
      // And it says which of how many, so 130 is not read as the last comment there is.
      expect(parsed.showing).toBe("comment(s) 126-130 of 130; pass from/to to read the rest");
    });

    test("a range past the first page is read from the next one, not reported absent", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-comment-pages-"));
      const log = join(dir, "gh.log");
      const connection = (bodies: string[], next: string | null) => ({
        match: ["graphql", next === null ? "after=CURSOR2" : "first=100"],
        stdout: JSON.stringify({
          data: {
            repository: {
              issueOrPullRequest: {
                comments: {
                  nodes: bodies.map((body) => ({ body })),
                  pageInfo: { hasNextPage: next !== null, endCursor: next },
                  totalCount: 130,
                },
              },
            },
          },
        }),
      });
      try {
        const r = await call(
          "get_issue_comments",
          { issue_number: 1, from: 101, to: 102 },
          [
            connection(["comment 101", "comment 102"], null),
            connection(Array.from({ length: 100 }, (_, i) => `comment ${i + 1}`), "CURSOR2"),
            { match: ["--json", "title,state"], stdout: JSON.stringify({ title: "t", state: "OPEN" }) },
          ],
          { FAKE_GH_LOG: log },
        );
        const parsed = JSON.parse(r.result.content[0].text);
        expect(parsed.comments).toEqual([{ body: "comment 101", index: 101 }, { body: "comment 102", index: 102 }]);
        expect(parsed.showing).toBe("comment(s) 101-102 of 130; pass from/to to read the rest");
        const asked = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
        expect(asked.filter((argv) => argv.join(" ").includes("comments(first"))).toHaveLength(2);
      } finally {
        removeTemp(dir);
      }
    });

    /**
     * `get_issue` counted a page too. What it read was the whole comment array — every
     * body, on every lookup of an issue's state — and then reported its length as how
     * many comments the issue has.
     */
    test("get_issue counts every comment, and reads none of them", async () => {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-issue-count-"));
      const log = join(dir, "gh.log");
      try {
        const r = await call(
          "get_issue",
          { issue_number: 1 },
          [
            { match: ["issue", "view", "--json"], stdout: JSON.stringify({ number: 1, title: "t", body: "b" }) },
            {
              match: ["graphql", "comments { totalCount }"],
              stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { comments: { totalCount: 130 } } } } }),
            },
          ],
          { FAKE_GH_LOG: log },
        );
        expect(JSON.parse(r.result.content[0].text).total_comments).toBe(130);
        const viewed = readFileSync(log, "utf8")
          .trim()
          .split("\n")
          .map((line) => JSON.parse(line) as string[])
          .find((argv) => argv.includes("view"));
        expect(viewed?.join(" ")).not.toContain("comments");
      } finally {
        removeTemp(dir);
      }
    });
  });

  // The advertised JSON Schema is what teaches the model the correct shape, and
  // zod-to-json-schema is known to degrade silently to `{}` for schemas built
  // the wrong way (see adapters/mcp/mcp-tool.ts). These assertions pin the emitted schema
  // so a lenient runtime never comes at the cost of a vague contract.
  test("tools/list advertises precise argument schemas", async () => {
    const r = await sendRequest("github.ts", {
      jsonrpc: "2.0", id: 20, method: "tools/list", params: {},
    });
    const byName = new Map<string, any>(r.result.tools.map((t: { name: string }) => [t.name, t]));

    // `.int()` makes zod-to-json-schema emit "integer" rather than "number".
    const getIssue = byName.get("get_issue").inputSchema;
    expect(getIssue.properties.issue_number.type).toBe("integer");
    expect(getIssue.required ?? []).not.toContain("issue_number");

    // `merge_pr` takes no number at all: what it merges is the node the run sits
    // on, so there is no target to infer. `report` is only the comment a queued run ends on.
    const mergePr = byName.get("merge_pr").inputSchema;
    expect(Object.keys(mergePr.properties ?? {})).toEqual(["report"]);
    expect(mergePr.required ?? []).toEqual([]);

    // `labels` stays an array in the contract even though a bare string parses.
    const listIssues = byName.get("list_issues").inputSchema;
    expect(listIssues.properties.labels.type).toBe("array");
    expect(listIssues.properties.labels.items.type).toBe("string");
    expect(listIssues.properties.limit.type).toBe("integer");
  });

  test("get_issue accepts a stringified number", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 21, method: "tools/call",
        params: { name: "get_issue", arguments: { issue_number: "185" } },
      },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["issue", "view", "185"], stdout: JSON.stringify({ number: 185, title: "Coerced" }) },
        ]),
      },
    );
    expect(r.result.isError).toBe(false);
    expect(JSON.parse(r.result.content[0].text)).toMatchObject({ number: 185 });
  });

  test("get_issue falls back to the run's issue when number is omitted", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 22, method: "tools/call",
        params: { name: "get_issue", arguments: {} },
      },
      {
        NUMBER: "42",
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["issue", "view", "42"], stdout: JSON.stringify({ number: 42, title: "From context" }) },
        ]),
      },
    );
    expect(r.result.isError).toBe(false);
    expect(JSON.parse(r.result.content[0].text)).toMatchObject({ number: 42 });
  });

  /**
   * On a pull request run the node IS the pull request: issues and pull requests
   * share one number space, so the same omitted argument resolves — and the result
   * says which kind came back, because the number alone cannot. #248 is the other
   * direction this closes: the default used to be the parent issue the session is
   * keyed to, silently.
   */
  test("get_issue with no arguments on a pull request run returns that pull request, and says so", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 23, method: "tools/call",
        params: { name: "get_issue", arguments: {} },
      },
      {
        TYPE: "pr",
        NUMBER: "802",
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["issue", "view", "802"], stdout: JSON.stringify({ number: 802, title: "The PR" }) },
          {
            match: ["graphql"],
            stdout: JSON.stringify({
              data: {
                repository: {
                  issueOrPullRequest: {
                    __typename: "PullRequest",
                    closingIssuesReferences: { nodes: [{ number: 300, title: "The issue", state: "OPEN" }] },
                  },
                },
              },
            }),
          },
        ]),
      },
    );
    expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
    const parsed = JSON.parse(r.result.content[0].text);
    expect(parsed).toMatchObject({ number: 802, kind: "pull_request" });
    expect(parsed.parent).toMatchObject({ number: 300 });
  });

  /**
   * The converse: an issue run's number is a valid-looking pull request number
   * belonging to a different thing entirely, so a PR read defaulting to it is
   * refused rather than resolved — the failure the PR-shaped schema exists for,
   * held here on the read that reaches it.
   */
  test("get_pr with no arguments on an issue run is refused, not defaulted", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 24, method: "tools/call",
        params: { name: "get_pr", arguments: {} },
      },
      {
        ...fakeGhSeam(),
        TYPE: "issue",
        NUMBER: "42",
        FAKE_GH_RESPONSES: "[]",
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("issue #42");
  });

  /**
   * The close-request half of #90, on the one tool that now does this:
   * `request_close_issue` on an issue a PERSON opened does not close it — it asks
   * them to, on the thread — and that comment is the turn ending. The reason the
   * agent gave rides on the request, because a close request that does not say why
   * asks a person to judge work they cannot see.
   *
   * Without the ending the node's last turn event stays the `asked` that started the run,
   * so the guard reads "the ball is with an agent" and DELETES the person's reply. On
   * this path that reply is their agreement to close the issue, so the issue stayed open
   * with nobody able to say yes. Checked through the guard's own reader rather than by
   * matching the tag text, because a tag nobody reads is exactly how this survived its
   * first fix.
   */
  test("request_close_issue asking a person to close ends the turn, so their reply survives", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-request-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 26, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: { summary: "The work is delivered. It landed in #123." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "12",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The branch gate (#1760) reads the issue's branches first: none is left.
            { match: ["matching-refs"], stdout: "[]" },
            ...issueLinksGraphql(12),
            // A person opened it, so the tool asks rather than closes.
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
            // resolveNotify reads the issue's own body and author, with a `--jq` of its own.
            { match: ["api", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
            // And the state read that decides what the comment may say about closing
            // (#1054): the same URL as the lookup above, without the `--jq`.
            { match: ["api"], stdout: JSON.stringify({ state: "open" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-777" },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });
      expect(JSON.parse(readFileSync(join(dir, "ending-comment.json"), "utf8")))
        .toEqual({ commentId: "777", node: "12" });

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close")).toBe(false);
      const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
      const body = comment?.join(" ") ?? "";
      expect(body).toContain("close it yourself");
      // The conclusion rides on the request: it is what the person reads to decide
      // whether the work is done.
      expect(body).toContain("It landed in #123.");
      // The ask comes before the report, because it is the sentence the reader acts on.
      expect(body.indexOf("close it yourself")).toBeLessThan(body.indexOf("It landed in #123."));
      expect(readers.ending(body)).toBe("returned");
      expect(runComing(turnEvents(["/engineer", body], readers))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });
  /**
   * #1054: the close request was written without reading the issue's state.
   *
   * A person who had already closed the issue by hand — because it was done, or
   * because they had decided not to do it — was then asked on the thread to close
   * it. Both halves of the answer below are what the fix owes: the request is not
   * written, and the confirmed state is stated instead, so a reader can tell this
   * apart from a request that never arrived.
   */
  test("request_close_issue on a person's already-closed issue asks for nothing and says so", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-already-closed-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 27, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: { summary: "The work is delivered. It landed in #123." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "12",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The branch gate (#1760) reads the issue's branches first: none is left.
            { match: ["matching-refs"], stdout: "[]" },
            ...issueLinksGraphql(12),
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
            { match: ["api", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
            // The state read: a person closed it themselves before this run concluded.
            { match: ["api"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-778" },
            // The gate's parent read: #12 is under nothing, so the conclusion stops
            // there rather than waiting on an aggregation nobody asked for.
            { match: ["graphql", "parent{number}"], stdout: JSON.stringify({ data: { repository: { issue: { parent: null } } } }) },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "a closed issue is not closed again").toBe(false);
      const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
      const body = comment?.join(" ") ?? "";
      expect(body, "the request is what #1054 reported").not.toContain("please close it yourself");
      expect(body).toContain("This issue is already closed");
      // The conclusion itself is still posted: it is the run's report, and the reason
      // the reader has anything to judge.
      expect(body).toContain("It landed in #123.");
      // Still an ending, so nothing reads the thread as waiting on an agent.
      expect(readers.ending(body)).toBe("returned");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The third answer, and the one that must not be silence.
   *
   * A state nobody could read is not evidence that the issue is open. Asking anyway is
   * the sentence #1054 is about, and posting nothing about it is worse than either: the
   * reader cannot tell a request they never got from one that was never written. So the
   * comment says the read failed, carries what came back, and asks for nothing.
   */
  test("request_close_issue says the state could not be read instead of asking to close", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-state-unread-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 28, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: { summary: "The work is delivered. It landed in #123." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "12",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          // No rule answers the state read (`gh api repos/owner/repo/issues/12`, without
          // the notify lookup's `--jq`), so the fake exits 1 and the read fails.
          FAKE_GH_RESPONSES: JSON.stringify([
            // The branch gate (#1760) reads the issue's branches first: none is left.
            { match: ["matching-refs"], stdout: "[]" },
            ...issueLinksGraphql(12),
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { id: "1", is_bot: false, login: "alice", name: "Alice" } }) },
            { match: ["api", "--jq"], stdout: JSON.stringify({ body: "no tag", login: "alice", type: "User" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-779" },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close")).toBe(false);
      const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
      const body = comment?.join(" ") ?? "";
      expect(body, "the request is a claim about a state nobody read").not.toContain("please close it yourself");
      expect(body).toContain("Whether this issue is still open could not be read");
      // What came back is quoted, so the reader is not told "something failed".
      expect(body).toContain("no matching rule");
      expect(body).toContain("It landed in #123.");
    } finally {
      removeTemp(dir);
    }
  });

  test("list_issues accepts a bare string for labels", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-list-issues-labels-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 24, method: "tools/call",
          params: { name: "list_issues", arguments: { labels: "atomaton/sub-issue", limit: "5" } },
        },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([{ match: ["issue", "list"], stdout: "[]" }]),
        },
      );
      expect(r.result.isError).toBe(false);
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const issueList = calls[0] ?? [];
      expect(issueList).toContain("--label");
      expect(issueList).toContain("atomaton/sub-issue");
      // The stringified limit passed validation and reached `gh` as 5.
      expect(issueList[issueList.indexOf("--limit") + 1]).toBe("5");

      // #1033: the answer names the filter it applied and how many issues it holds. An
      // empty page is every issue the filter matches, so no count request was needed --
      // and made none.
      expect(JSON.parse(r.result.content[0].text)).toEqual({
        state: "open",
        labels: ["atomaton/sub-issue"],
        limit: 5,
        returned: 0,
        total: 0,
        issues: [],
      });
      expect(calls.some((c) => c.includes("graphql"))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * #1033: `state` and `limit` are defaults this tool applies silently, and the answer
   * used to be a bare array — so "30 issues" said neither that only `open` had been
   * searched nor that the repository held more. `returned` beside `total` is what makes
   * a page readable as one, and `total` is the filter's count from GitHub, not the
   * length of the page that came back.
   */
  test("list_issues names the filters it applied and counts the filter, not the page", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-list-issues-count-"));
    const log = join(dir, "gh.log");
    try {
      const page = Array.from({ length: 5 }, (_, i) => ({ number: i + 1, title: `issue ${i + 1}`, state: "OPEN", labels: [] }));
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 25, method: "tools/call", params: { name: "list_issues", arguments: { limit: 5 } } },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["issue", "list"], stdout: JSON.stringify(page) },
            { match: ["graphql", "totalCount"], stdout: JSON.stringify({ data: { repository: { issues: { totalCount: 87 } } } }) },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(r.result.content[0].text)).toEqual({
        state: "open",
        limit: 5,
        returned: 5,
        total: 87,
        issues: page,
      });

      // Counted over the filter the list was given: a total from a wider state would be
      // a different number wearing this one's name.
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const count = (calls.find((c) => c.includes("graphql")) ?? []).join(" ");
      expect(count).toContain("issues(states:[OPEN])");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The count is decoration on a list that already succeeded, so a count that cannot be
   * read must not take the list with it — and must not leave `total` saying something it
   * never measured, the page's own length being the wrong number this tool was fixed to
   * stop reporting.
   */
  test("list_issues keeps the list and says why when the count cannot be read", async () => {
    const page = Array.from({ length: 5 }, (_, i) => ({ number: i + 1, title: `issue ${i + 1}`, state: "OPEN", labels: [] }));
    const r = await sendRequest(
      "github.ts",
      { jsonrpc: "2.0", id: 27, method: "tools/call", params: { name: "list_issues", arguments: { limit: 5 } } },
      {
        ...fakeGhSeam(),
        FAKE_GH_RESPONSES: JSON.stringify([
          { match: ["issue", "list"], stdout: JSON.stringify(page) },
          { match: ["graphql"], code: 1, stdout: "totalCount query failed" },
        ]),
      },
    );
    expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
    const answer = JSON.parse(r.result.content[0].text);
    expect(answer).toMatchObject({ state: "open", limit: 5, returned: 5, issues: page });
    expect(answer.total).toBeUndefined();
    expect(answer.total_unavailable).toContain("GraphQL query failed");
  });

  /** The same answer for pull requests, whose `merged` state is its own rather than a
   * shade of `closed`. */
  test("list_prs names the filters it applied and counts the filter, not the page", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-list-prs-count-"));
    const log = join(dir, "gh.log");
    try {
      const page = Array.from({ length: 3 }, (_, i) => ({
        number: 100 + i,
        title: `pull request ${i + 1}`,
        state: "MERGED",
        headRefName: "work",
        baseRefName: "main",
      }));
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 26, method: "tools/call", params: { name: "list_prs", arguments: { state: "merged", limit: 3 } } },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["pr", "list"], stdout: JSON.stringify(page) },
            { match: ["graphql", "pullRequests"], stdout: JSON.stringify({ data: { repository: { pullRequests: { totalCount: 41 } } } }) },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(r.result.content[0].text)).toEqual({
        state: "merged",
        limit: 3,
        returned: 3,
        total: 41,
        pull_requests: page,
      });

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const count = (calls.find((c) => c.includes("graphql")) ?? []).join(" ");
      expect(count).toContain("pullRequests(states:[MERGED])");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * `gh pr list --state closed` means closed OR merged: GitHub's API leaves a merged pull
   * request's state at `CLOSED` and carries the merge beside it, so gh asks its lister for
   * both states and the rows it returns include the merged ones. A count of `CLOSED`
   * alone therefore came back BELOW the rows the same filter had just returned — a total
   * that contradicts its own answer, which is worse than no total at all.
   */
  test("list_prs counts merged pull requests under closed, which is what gh's closed means", async () => {
    const page = Array.from({ length: 3 }, (_, i) => ({
      number: 200 + i,
      title: `pull request ${i + 1}`,
      state: "MERGED",
      headRefName: "work",
      baseRefName: "main",
    }));
    const dir = mkdtempSync(join(tmpdir(), "atomaton-list-prs-closed-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 28, method: "tools/call", params: { name: "list_prs", arguments: { state: "closed", limit: 3 } } },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["pr", "list"], stdout: JSON.stringify(page) },
            { match: ["graphql", "pullRequests"], stdout: JSON.stringify({ data: { repository: { pullRequests: { totalCount: 41 } } } }) },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(r.result.content[0].text);
      expect(answer).toMatchObject({ state: "closed", limit: 3, returned: 3, total: 41 });
      // The count is a superset of what the list returned, never a subset of it.
      expect(answer.total).toBeGreaterThanOrEqual(answer.returned);

      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const count = (calls.find((c) => c.includes("graphql")) ?? []).join(" ");
      expect(count).toContain("pullRequests(states:[CLOSED,MERGED])");
    } finally {
      removeTemp(dir);
    }
  });

});

describe("mcp/shell.ts", () => {
  // It calls no `hardenCredentialHolder` and still serves, which is the one
  // exemption `serveMcpServer` takes (`hardening: "exempt"`). Every test in this
  // block would be an `isError` refusal if the exemption were removed, so this one
  // is what holds it: no credential, the untrusted class, and the tool lookups an
  // arbitrary-command server exists for.
  test("executes a foreground command and returns its output", async () => {
    const response = await sendRequest("shell.ts", {
      jsonrpc: "2.0", id: 1, method: "tools/call",
      params: { name: "bash", arguments: { command: "printf hello", timeout_seconds: 5 } },
    });
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "completed", exit_code: 0, stdout: "hello", stderr: "" });
    // A command that finishes inside its ceiling is never signalled, so nothing in
    // the result says one was.
    expect(result.signal).toBeUndefined();
  });

  // The output goes into the session on the `atomaton-data` branch and can be
  // quoted into an issue comment, neither of which GitHub Actions masks. So it
  // has to leave this process already redacted.
  test("keeps a credential in its output from reaching the caller", async () => {
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 3, method: "tools/call",
        params: {
          name: "bash",
          arguments: { command: 'printf "key=$OPENAI_API_KEY shape=ghp_abcdefghijklmnopqrstuvwx"', timeout_seconds: 5 },
        },
      },
      { OPENAI_API_KEY: "sekrit-value-from-the-environment" },
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result.stdout).toBe("key=[redacted] shape=[redacted]");
  });

  test("terminates commands that exceed their timeout", async () => {
    const response = await sendRequest("shell.ts", {
      jsonrpc: "2.0", id: 2, method: "tools/call",
      params: { name: "bash", arguments: { command: "sleep 2", timeout_seconds: 1 } },
    });
    const result = JSON.parse(response.result.content[0].text);
    // 143 is bash's 128+SIGTERM, and the signal being the TERM says the grace was
    // never needed: a command that obeys the first signal is not killed again.
    expect(result).toMatchObject({ status: "timeout", exit_code: 143, signal: "SIGTERM" });
  });

  /**
   * #1061: the ceiling was one SIGTERM, and `trap '' TERM` is enough to defeat it.
   * Measured before the fix: `trap '' TERM; sleep 30` with `timeout_seconds: 2` ran its
   * full thirty seconds and came back as `status: "timeout", exit_code: 0` with its own
   * output — the ceiling bounded nothing, and what it returned read as a success.
   *
   * The command's children are what makes this more than one signal: killing the shell
   * leaves its `sleep` holding the output pipes, so the wait for EOF outlasts the
   * ceiling by however long that child runs. The escalation is what ends the call; the
   * assertion on elapsed time is what says the pipes came with it.
   */
  test("kills a command that ignores SIGTERM, and never reports it as a success", async () => {
    const startedAt = Date.now();
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 6, method: "tools/call",
        params: {
          name: "bash",
          arguments: { command: "trap '' TERM; sleep 30; echo survived", timeout_seconds: 1 },
        },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const elapsed = Date.now() - startedAt;
    const result = JSON.parse(response.result.content[0].text);
    // 137 is 128+SIGKILL: the TERM was ignored, so the grace ran out and the KILL ended it.
    expect(result).toMatchObject({ status: "timeout", exit_code: 137, signal: "SIGKILL" });
    // What the command had not finished writing is not output of anything.
    expect(result.stdout).not.toContain("survived");
    // The ceiling and its five-second grace, not the command's own thirty seconds.
    expect(elapsed).toBeLessThan(20_000);
  }, 30_000);

  /**
   * The escalation is a fact about the whole command, not about the shell. Here the
   * `bash` obeys the TERM and exits 143, while a descendant it started ignores the TERM
   * and holds the output pipes — so the call only settles when the grace expires and the
   * KILL reaches that descendant. Reporting the shell's 143 would call a forced kill a
   * graceful one, so the result names the KILL.
   */
  test("reports the KILL when only a descendant of the shell had to be killed", async () => {
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 8, method: "tools/call",
        params: {
          name: "bash",
          arguments: {
            command: "sh -c 'trap \"\" TERM; while :; do sleep 1; done' & wait",
            timeout_seconds: 1,
          },
        },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "timeout", exit_code: 137, signal: "SIGKILL" });
  }, 30_000);

  /**
   * A descendant that left the process group (`setsid`) survives the group signal and
   * keeps the output pipes open. Measured before the fix: with `timeout_seconds: 2` the
   * call was still waiting after fifteen seconds while `child.exited` had resolved at 2.
   * The distinctive sleep length is what finds a survivor afterwards.
   */
  test("returns after a timeout when a descendant outside the process group holds the pipes, and kills it", async () => {
    const startedAt = Date.now();
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 9, method: "tools/call",
        params: {
          name: "bash",
          arguments: { command: 'echo before; setsid sh -c "sleep 7311" & sleep 7312', timeout_seconds: 2 },
        },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const elapsed = Date.now() - startedAt;
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "timeout" });
    expect(result.stdout).toContain("before");
    expect(elapsed).toBeLessThan(15_000);
    for (const length of ["7311", "7312"]) {
      expect(Bun.spawnSync(["pgrep", "-f", `sleep ${length}`]).exitCode, `sleep ${length} survived`).toBe(1);
    }
  }, 30_000);

  /**
   * Without a timeout, a background process that holds the pipes after the shell exits
   * used to hold the call until the ceiling. It is now cut off after the drain grace,
   * with what was written so far and a note saying the pipes never closed.
   */
  test("stops waiting for pipes a background process holds after the shell exited", async () => {
    const startedAt = Date.now();
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 10, method: "tools/call",
        params: { name: "bash", arguments: { command: "echo partial; setsid sleep 7313 &", timeout_seconds: 60 } },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "completed", exit_code: 0, stdout: "partial\n" });
    expect(result.note).toContain("pipes stayed open");
    expect(Date.now() - startedAt).toBeLessThan(15_000);
    expect(Bun.spawnSync(["pgrep", "-f", "sleep 7313"]).exitCode).toBe(1);
  }, 30_000);

  /**
   * The other half of the same defect: a command that ignores TERM and then finishes on
   * its own during the grace exits 0, and 0 is the success shape the ceiling exists to
   * prevent. Neither signal of ours ended it, so the deadline answers instead — 124 is
   * `timeout(1)`'s status for exactly this.
   */
  test("reports a command that outlives its deadline and then ends on its own as a timeout", async () => {
    const response = await sendRequest(
      "shell.ts",
      {
        jsonrpc: "2.0", id: 7, method: "tools/call",
        params: { name: "bash", arguments: { command: "trap '' TERM; sleep 2", timeout_seconds: 1 } },
      },
      {},
      process.cwd(),
      [],
      30_000,
    );
    const result = JSON.parse(response.result.content[0].text);
    expect(result).toMatchObject({ status: "timeout", exit_code: 124 });
    expect(result.signal).toBeUndefined();
  });

  /**
   * #1033: `working_directory` is optional and defaulted to this server's own, so a
   * command's output said nothing about where it had run — and a relative path resolved
   * somewhere a caller did not expect reads as "the command found nothing" rather than
   * as the wrong directory. `pwd` is the control: the field and the command's own answer
   * agree only when the value reported is the one the process really started in.
   */
  test("names the directory the command actually ran in", async () => {
    const defaulted = JSON.parse(
      (
        await sendRequest("shell.ts", {
          jsonrpc: "2.0", id: 4, method: "tools/call",
          params: { name: "bash", arguments: { command: "pwd", timeout_seconds: 5 } },
        })
      ).result.content[0].text,
    );
    expect(defaulted.working_directory).toBe(process.cwd());
    expect(defaulted.stdout.trim()).toBe(defaulted.working_directory);

    // Relative in, absolute out: the frame the caller could not tell from the default.
    const named = JSON.parse(
      (
        await sendRequest("shell.ts", {
          jsonrpc: "2.0", id: 5, method: "tools/call",
          params: { name: "bash", arguments: { command: "pwd", working_directory: "src", timeout_seconds: 5 } },
        })
      ).result.content[0].text,
    );
    expect(named.working_directory).toBe(join(process.cwd(), "src"));
    expect(named.stdout.trim()).toBe(named.working_directory);
  });
});

describe("mcp/atomaton.ts", () => {
  test("initialize returns server info", async () => {
    const r = await sendRequest("atomaton.ts", {
      jsonrpc: "2.0", id: 1, method: "initialize", params: INIT_PARAMS,
    });
    expect(r.result.serverInfo.name).toBe("atomaton-mcp-server");
  });

  test("launch_sub_agent schema requires issue and agent", async () => {
    const r = await sendRequest("atomaton.ts", {
      jsonrpc: "2.0", id: 2, method: "tools/list", params: {},
    });
    const tool = r.result.tools.find((t: { name: string }) => t.name === "launch_sub_agent");
    expect(tool.inputSchema.required).toEqual(["tasks"]);
    const item = tool.inputSchema.properties.tasks.items;
    expect(item.properties).toHaveProperty("issue");
    expect(item.properties).toHaveProperty("agent");
  });

  test("launch_sub_agent rejects empty tasks", async () => {
    const r = await sendRequest("atomaton.ts", {
      jsonrpc: "2.0", id: 3, method: "tools/call",
      params: { name: "launch_sub_agent", arguments: { tasks: [] } },
    });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("tasks must be a non-empty list");
  });

  /**
   * A pull request run reviews or fixes one pull request; it does not decompose work.
   * `NUMBER` on such a run is the pull request's own number, so a dispatch from here
   * would start sub-agents under a node that was never decomposing anything -- and the
   * pull request's `atomaton/in-progress` guard would be held by a chain that had
   * moved elsewhere. This is the shape #21 walked into.
   */
  test("launch_sub_agent refuses on a pull request run", async () => {
    const r = await sendRequest(
      "atomaton.ts",
      {
        jsonrpc: "2.0", id: 6, method: "tools/call",
        params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
      },
      { ...fakeGhSeam(), TYPE: "pr", NUMBER: "21" },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("pull request");
  });

  /**
   * A pull request run has no issue to conclude. Its outcomes are the review it
   * posts, a fix pushed with commit_and_push, and merge_pr — and the issue it
   * delivers is concluded by a run on that issue, which merge_pr's post-merge
   * dispatch starts. Checked before the arguments, because the refusal is about
   * the node the run sits on, not about what the caller passed.
   */
  test("request_close_issue refuses on a pull request run", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 7, method: "tools/call",
        params: { name: "request_close_issue", arguments: { summary: "done" } },
      },
      { ...fakeGhSeam(), TYPE: "pr", NUMBER: "21" },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("pull request");
    // And names the route the pull request run has instead.
    expect(r.result.content[0].text).toContain("merge_pr");
  });

  /**
   * `launch_sub_agent` used to dispatch whatever number it was handed, and the
   * dispatch comment says "sub-task" whatever the truth is — so an issue that is not
   * under this one was announced, counted and waited on as a child. The aggregation
   * counts GitHub's sub-issue links, so a dispatch onto an unlinked issue leaves the
   * parent waiting forever. The observed case and the numbers are #29's and #16's.
   */
  test("launch_sub_agent refuses an issue that is not a child of this one", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-parent-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 30, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
            ...launchableParent(3),
            // #7's parent is nothing — a root issue, not a child of #3.
            linkHistoryRule(7, null),
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("not a child of #3");
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      // Nothing was started, and no marker was written on #7: the refusal happens
      // before the dispatch, not after it.
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(false);
      expect(calls.some((c) => c.includes("POST") && c.some((a) => a.includes("issues/7/comments")))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * #231: a dispatch that refused every task still posted the report on the parent.
   *
   * The run's own report is not this call's to post when nothing was dispatched: the
   * tool refuses, the session stays OPEN, and the agent writes its result comment on
   * the next turn. Posted here it landed BEFORE that comment, as a summary with no
   * dispatch line above it, and read as a conclusion the next comment contradicted.
   */
  test("launch_sub_agent posts no comment when nothing was dispatched", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-nothing-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 34, method: "tools/call",
          params: {
            name: "launch_sub_agent",
            arguments: { tasks: [{ issue: 7, agent: "engineer" }] },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
            ...launchableParent(3),
            // #7 is a root issue, so the one task is refused and nothing is dispatched.
            linkHistoryRule(7, null),
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      // No dispatch, and no comment on the parent: the refusal is the whole outcome.
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(false);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "3")).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  /** The converse: a child of SOME OTHER issue is not this one's to dispatch. */
  test("launch_sub_agent refuses an issue that is a child of a different parent", async () => {
    const r = await sendRequest(
      "atomaton.ts",
      {
        jsonrpc: "2.0", id: 31, method: "tools/call",
        params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
      },
      {
        ...fakeGhSeam(),
        NUMBER: "3",
        FAKE_GH_RESPONSES: JSON.stringify([
          // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
          ...launchableParent(3),
          ...parentChain(7, 99),
        ]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("a child of #99");
  });

  /**
   * A parent that could not be read is not a parent that is absent. Dispatching on a
   * failed read is the same defect this check exists for, so the read failing refuses
   * too — and says which read failed.
   */
  test("launch_sub_agent refuses when the parent could not be read", async () => {
    const r = await sendRequest(
      "atomaton.ts",
      {
        jsonrpc: "2.0", id: 32, method: "tools/call",
        params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
      },
      {
        ...fakeGhSeam(),
        NUMBER: "3",
        // The reads about this run's own issue answer — it is open, and its thread says
        // nothing concluded — so the read that fails is the CHILD's parent, which is
        // what this test is about (#1283 moved the parent reads in front of it).
        FAKE_GH_RESPONSES: JSON.stringify([
          ...launchableParent(3),
        ]),
      },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("could not read its parent");
  });

  // The ordinary path with the check in force: the issue really is under this one.
  test("launch_sub_agent dispatches a genuine child of this issue", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-child-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 33, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            nothingUnder(7),
            // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
            ...launchableParent(3),
            ...parentChain(7, 3),
            { match: ["api", "issues/7/comments", "POST"], stdout: "555" },
            { match: ["api", "issues/7/comments"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->" }]) },
            { match: ["api", "issues/7", "--jq"], stdout: "" },
            { match: ["issue", "edit"] },
            { match: ["workflow", "run"] },
            { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
          ]),
        },
      );
      expect(r.result.isError).toBe(false);
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(true);
    } finally {
      removeTemp(dir);
    }
  });

  describe("launch_sub_agent on an unfinished child", () => {
    const bot = (id: number, body: string) => ({ id, body, created_at: new Date().toISOString(), user: { type: "Bot", login: "bot" } });
    const launched = bot(1, "<!-- atomaton:dispatch=engineer -->");
    const ended = "<!-- atomaton:ended=done answers=0 run=0 -->";
    const unfinished = [launched, bot(2, `${ended}\nReturned.\n<!-- atomaton:unfinished=20 -->`)];
    const stateOf = (number: number, state: string, reason?: string): FakeGhRule => ({
      match: ["api", `repos/owner/repo/issues/${number}`],
      notMatch: ["comments", "labels"],
      stdout: JSON.stringify({ state, state_reason: reason }),
    });
    const mergedPr = { number: 30, title: "the fix", state: "MERGED", merged: true, mergedAt: "2026-01-01T00:00:00Z", body: "" };

    async function launch(opts: {
      note?: string;
      /** A `!stop` closed the child: it needs no other issue. */
      stopped?: boolean;
      /** The child is open, its earlier run ended: not an unfinished one. */
      open?: boolean;
      /** How the needed issue reads; completed by default. */
      needs?: { state: string; reason?: string };
      /** GitHub's comparison of the parent's branch with the merge commit. */
      compare?: string;
      startFails?: boolean;
      closeFails?: boolean;
      /** The needed issue was completed with no pull request. */
      noPr?: boolean;
      /** The child's state still reads closed on the first read after the reopen. */
      staleRead?: boolean;
      /** Launch from the record held for CI, once CI is green, instead of from the tool call. */
      afterCi?: boolean;
      /** A freeze was accepted on the child. */
      frozen?: boolean;
      /** A `!stop` typed on the child itself, which no request on the parent lifts. */
      stopTypedOnChild?: boolean;
      /** The parent is itself a sub-issue of #2 and has no branch of its own yet. */
      parentWithoutBranch?: boolean;
    }) {
      const { root, seed, work } = makeRemoteBranchFixture();
      const onOrigin = opts.parentWithoutBranch ? "atomaton/issue-2" : "atomaton/issue-3";
      git(seed, "push", "origin", `HEAD:refs/heads/${onOrigin}`);
      const log = join(root, "gh.log");
      const needs = opts.needs ?? { state: "closed", reason: "completed" };
      const rules: FakeGhRule[] = [
        ...(opts.frozen || opts.stopTypedOnChild
          ? [{ match: ["api", "issues/7/comments", "--paginate"], stdout: JSON.stringify([...unfinished, { id: 70, user: { type: "Bot" }, body: `<!-- atomaton:${opts.frozen ? "freeze" : "stop"}=requested -->` }]) }]
          : []),
        { match: ["graphql", "number=20"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: {
          __typename: "Issue", subIssues: { nodes: [] }, closedByPullRequestsReferences: { nodes: opts.noPr ? [] : [mergedPr] }, timelineItems: { nodes: [] },
        } } } }) },
        linkHistoryRule(20, null),
        nothingUnder(7),
        ...launchableParent(3),
        ...(opts.parentWithoutBranch ? parentChain(7, 3, 2) : parentChain(7, 3)),
        // Unless it is open to begin with, the child reads closed until it is reopened.
        ...(opts.staleRead ? [{ ...stateOf(7, "closed", "not_planned"), after: ["issue", "reopen"], attempt: 1 }] : []),
        ...(opts.open ? [stateOf(7, "open")] : [{ ...stateOf(7, "open"), after: ["issue", "reopen"] }, stateOf(7, "closed", "not_planned")]),
        stateOf(20, needs.state, needs.reason),
        { match: ["api", "pulls/30"], stdout: JSON.stringify({ merge_commit_sha: "abc123" }) },
        { match: ["api", `compare/${onOrigin}...abc123`], stdout: opts.compare ?? "behind" },
        { match: [`matching-refs/heads/${onOrigin}`], stdout: JSON.stringify([{ ref: `refs/heads/${onOrigin}`, object: { sha: "aaa" } }]) },
        ...(opts.parentWithoutBranch ? [{ match: ["matching-refs/heads/atomaton/issue-3"], stdout: "[]" }] : []),
        { match: [`head=owner:${onOrigin}`], stdout: "[]" },
        { match: ["head=owner:atomaton/issue-3"], stdout: "[]" },
        { match: ["run", "list"], stdout: "[]" },
        { match: ["api", "issues/7/comments", "POST"], stdout: "900" },
        { match: ["api", "issues/7/comments"], stdout: JSON.stringify([
          bot(900, "<!-- atomaton:dispatch=engineer -->"),
          ...(opts.open ? [launched, bot(2, `${ended}\nDone.`)] : opts.stopped ? [launched, bot(2, "<!-- atomaton:unfinished=0 -->")] : unfinished),
        ]) },
        { match: ["label", "create"] },
        { match: ["issue", "reopen"] },
        { match: ["issue", "close"], code: opts.closeFails ? 1 : 0 },
        { match: ["issue", "edit"] },
        { match: ["issue", "comment"] },
        { match: ["workflow", "run"], code: opts.startFails ? 1 : 0, stderr: opts.startFails ? "gh: Unprocessable (HTTP 422)" : "" },
        { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
      ];
      // The parent's thread holds the launch, and its branch is at the head CI passed.
      const held = LAUNCH_GATE_TAG.write({
        id: "r1", sha: "aaaaaaa", by: "atomaton", reds: 0,
        tasks: [{ issue: 7, agent: "engineer", ...(opts.note !== undefined ? { reopenNote: opts.note } : {}) }],
      });
      // Recorded after the earlier run's marker: a marker no older than the record reads as this launch's own.
      const recorded = { ...bot(10, `${held}\nheld`), created_at: new Date(Date.now() + 60_000).toISOString() };
      const heldRules: FakeGhRule[] = [
        { match: ["api", "issues/3/comments", "POST"], stdout: "901" },
        { match: ["api", "issues/3/comments"], stdout: JSON.stringify([recorded]) },
        { match: ["api", "git/ref/heads/atomaton/issue-3"], stdout: "aaaaaaa" },
      ];
      const env = {
        ...fakeGhSeam(),
        NUMBER: "3",
        GITHUB_REPOSITORY: "owner/repo",
        FAKE_GH_LOG: log,
        FAKE_GH_RESPONSES: JSON.stringify(opts.afterCi ? [...heldRules, ...rules] : rules),
      };
      const callTool = async () => {
        const r = await sendRequest(
          "atomaton.ts",
          {
            jsonrpc: "2.0", id: 81, method: "tools/call",
            params: {
              name: "launch_sub_agent",
              arguments: { tasks: [{ issue: 7, agent: "engineer", ...(opts.note !== undefined ? { reopen_note: opts.note } : {}) }] },
            },
          },
          // The fixture repository has the branches, this one the config and agents.
          { ...env, ATOMATON_MACHINERY_ROOT: process.cwd() },
          work,
          [],
          20_000,
        );
        return { failed: r.result.isError as boolean, text: r.result.content[0].text as string };
      };
      const settle = () => {
        const r = spawnSync(
          "bun",
          ["run", scriptPath("launch-gate.ts"), "--repo", "owner/repo", "--parent", "3", "--sha", "aaaaaaa", "--result", "success", "--run-id", "9"],
          { encoding: "utf8", cwd: work, env: { ...hermeticEnv(), ...env, ATOMATON_MACHINERY_ROOT: process.cwd() } },
        );
        return { failed: r.status !== 0, text: r.stderr };
      };
      try {
        const outcome = opts.afterCi ? settle() : await callTool();
        const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
        const at = (a: string, b: string) => calls.findIndex((c) => c[0] === a && c[1] === b);
        return {
          ...outcome,
          reopened: at("issue", "reopen"),
          started: at("workflow", "run"),
          closed: calls.find((c) => c[0] === "issue" && c[1] === "close"),
          writes: commentWrites(calls).map((write) => JSON.stringify(write)).join("\n"),
          calls,
        };
      } finally {
        removeTemp(root);
      }
    }

    test("from a parent sub-issue with no branch of its own, it is judged on the branch above and started", async () => {
      const r = await launch({ note: "go on", parentWithoutBranch: true });
      expect(r.failed, r.text).toBe(false);
      expect(r.started).toBeGreaterThan(r.reopened);
      expect(r.calls.some((c) => c.join(" ").includes("compare/atomaton/issue-2...abc123"))).toBe(true);
    }, 30_000);

    test("under a freeze it is not opened, and nothing is written", async () => {
      const r = await launch({ note: "#20 landed.", frozen: true });
      expect(r.text).toContain("#7 is frozen");
      expect(r.reopened).toBe(-1);
      expect(r.closed).toBeUndefined();
      expect(r.writes).toBe("");
    }, 30_000);

    test("under a `!stop` typed on the child it is not opened, and nothing is written", async () => {
      const r = await launch({ note: "#20 landed.", stopTypedOnChild: true });
      expect(r.text).toContain("`!stop` holds #7");
      expect(r.reopened).toBe(-1);
      expect(r.closed).toBeUndefined();
      expect(r.writes).toBe("");
    }, 30_000);

    test("it is opened and then started, with the note on its thread and its branch left as it is", async () => {
      const r = await launch({ note: "#20 landed; go on from the parser." });
      expect(r.text).not.toContain("Error");
      expect(r.failed).toBe(false);
      expect(r.reopened).toBeGreaterThanOrEqual(0);
      expect(r.started).toBeGreaterThan(r.reopened);
      expect(r.writes).toContain("atomaton:unfinished-lifted=reopened");
      expect(r.writes).toContain("go on from the parser");
      expect(r.closed).toBeUndefined();
      // The child's run resumes the branch it finds; nothing here makes or removes one.
      expect(r.calls.some((c) => c.join(" ").includes("git/refs"))).toBe(false);
    }, 30_000);

    test("one a stop closed is opened and started on the same branch, with no other issue to look for", async () => {
      const r = await launch({ stopped: true, note: "go on from the parser", needs: { state: "open" } });
      expect(r.failed).toBe(false);
      expect(r.reopened).toBeGreaterThanOrEqual(0);
      expect(r.started).toBeGreaterThan(r.reopened);
      expect(r.writes).toContain("atomaton:unfinished-lifted=reopened");
      expect(r.calls.some((c) => c.join(" ").includes("git/refs"))).toBe(false);
    }, 30_000);

    test.each([
      ["no reopen_note is given", {}, "reopen_note"],
      ["the needed issue is still open", { note: "go on", needs: { state: "open" } }, "still open"],
      ["the pull request that completed it is not in the parent's branch", { note: "go on", compare: "diverged" }, "merge_base_into_branch"],
    ] as const)("it stays closed when %s", async (_, opts, reason) => {
      const r = await launch(opts);
      expect(r.failed).toBe(true);
      expect(r.text).toContain(reason);
      expect(r.reopened).toBe(-1);
      expect(r.started).toBe(-1);
    }, 30_000);

    test("a reopen_note on a child that is not unfinished is refused", async () => {
      const r = await launch({ note: "go on", open: true });
      expect(r.failed).toBe(true);
      expect(r.text).toContain("reopen_note");
      expect(r.reopened).toBe(-1);
      expect(r.started).toBe(-1);
    }, 30_000);

    test("a needed issue completed with no pull request leaves nothing to look for in the branch", async () => {
      const r = await launch({ note: "go on", noPr: true, compare: "diverged" });
      expect(r.failed, r.text).toBe(false);
      expect(r.started).toBeGreaterThan(r.reopened);
      expect(r.calls.some((c) => c.join(" ").includes("compare/"))).toBe(false);
    }, 30_000);

    test("a read that still says closed right after the reopen is read again before the start", async () => {
      const r = await launch({ note: "go on", staleRead: true });
      expect(r.failed, r.text).toBe(false);
      expect(r.started).toBeGreaterThan(r.reopened);
    }, 30_000);

    test.each([
      ["starts it when what it needs still allows it", {}, true],
      ["starts nothing when the needed issue is open again by then", { needs: { state: "open" } }, false],
    ] as const)("a launch held for CI is judged again once CI is green, and %s", async (_, opts, starts) => {
      const r = await launch({ note: "go on", afterCi: true, ...opts });
      expect(r.failed, r.text).toBe(false);
      expect(r.reopened >= 0, r.text).toBe(starts);
      expect(r.started >= 0, r.text).toBe(starts);
      if (!starts) expect(r.writes).toContain("still open");
    }, 30_000);

    test("it can go another way when the needed issue was closed without being completed", async () => {
      const r = await launch({ note: "Do it without #20.", needs: { state: "closed", reason: "not_planned" } });
      expect(r.failed).toBe(false);
      expect(r.started).toBeGreaterThan(r.reopened);
    }, 30_000);

    test("a start that fails leaves it unfinished and closed again", async () => {
      const r = await launch({ note: "go on", startFails: true });
      expect(r.failed).toBe(true);
      expect(r.text).toContain("still unfinished");
      expect(r.closed).toContain("not planned");
      expect(r.writes.lastIndexOf("atomaton:unfinished=20")).toBeGreaterThan(r.writes.lastIndexOf("atomaton:unfinished-lifted=reopened"));
    }, 30_000);

    test("a failed re-close says it is still open", async () => {
      const r = await launch({ note: "go on", startFails: true, closeFails: true });
      expect(r.text).toContain("still open");
    }, 30_000);
  });

  /**
   * A child with a run already working on it gets no second one (#2319). A parent whose
   * call timed out after the dispatch calls again with the same tasks, and both runs of
   * the second call used to start behind the first.
   */
  describe("launch_sub_agent on a child that already has a run", () => {
    const comment = (id: number, body: string, type = "Bot") => ({
      id, body, created_at: new Date().toISOString(), user: { type, login: type === "Bot" ? "bot" : "someone" },
    });
    const marker = comment(555, "<!-- atomaton:dispatch=engineer -->");
    const command = comment(555, "/engineer", "User");
    const took = comment(556, TOOK_TAG.write({ ask: 555, run: 4242 }));
    const liveRunnerRun = [{ databaseId: 4242, displayTitle: "engineer on #7", status: "in_progress", conclusion: "", createdAt: new Date().toISOString() }];

    async function launch(child: {
      thread: unknown[];
      /** What the runner's run listing shows; `null` is a listing that cannot be read. */
      runs?: unknown[] | null;
      /** The status of the run the thread's claim names. */
      claimRun?: string;
    }) {
      const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-running-"));
      const log = join(dir, "gh.log");
      try {
        const runs = child.runs === undefined ? [] : child.runs;
        const r = await sendRequest(
          "atomaton.ts",
          {
            jsonrpc: "2.0", id: 80, method: "tools/call",
            params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
          },
          {
            ...fakeGhSeam(),
            NUMBER: "3",
            FAKE_GH_LOG: log,
            FAKE_GH_RESPONSES: JSON.stringify([
              nothingUnder(7),
              ...launchableParent(3),
              ...parentChain(7, 3),
              runs === null
                ? { match: ["run", "list"], code: 1, stderr: "gh: Resource not accessible by integration (HTTP 403)" }
                : { match: ["run", "list"], stdout: JSON.stringify(runs) },
              { match: ["api", "actions/runs/4242"], stdout: JSON.stringify({ status: child.claimRun ?? "in_progress" }) },
              { match: ["api", "issues/7/comments", "POST"], stdout: "900" },
              // The fake cannot add this launch's own marker as it is posted, so its id is listed
              // from the start, ahead of the earlier records where it changes no judgement.
              { match: ["api", "issues/7/comments"], stdout: JSON.stringify([comment(900, "<!-- atomaton:dispatch=engineer -->"), ...child.thread]) },
              { match: ["label", "create"] },
              { match: ["issue", "edit"] },
              { match: ["issue", "comment"] },
              { match: ["workflow", "run"] },
              { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
            ]),
          },
          process.cwd(),
          [],
          20_000,
        );
        const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
        return {
          result: r.result,
          text: r.result.content[0].text as string,
          started: calls.some((c) => c[0] === "workflow" && c[1] === "run"),
        };
      } finally {
        removeTemp(dir);
      }
    }

    test("calling again after the child's run took its turn starts nothing and succeeds", async () => {
      const again = await launch({ thread: [marker, took], runs: liveRunnerRun });
      expect(again.started).toBe(false);
      expect(again.result.isError).toBe(false);
      expect(again.result._meta?.session_ends).toBe(true);
      expect(again.text).toContain("already started");
    });

    test("a launch whose run is not listed yet is not started twice either", async () => {
      const again = await launch({ thread: [marker] });
      expect(again.started).toBe(false);
      expect(again.result.isError).toBe(false);
    });

    test.each([
      ["a person's command took the turn", { thread: [command, took] }],
      ["a runner run is listed for it", { thread: [command], runs: liveRunnerRun }],
    ])("a run no launch started is refused with the reason: %s", async (_, child) => {
      const refused = await launch(child);
      expect(refused.started).toBe(false);
      expect(refused.result.isError).toBe(true);
      expect(refused.text).toContain("already working");
    });

    test("the claim of a run that is over does not hold the launch", async () => {
      const relaunched = await launch({ thread: [marker, took], claimRun: "completed" });
      expect(relaunched.started).toBe(true);
      expect(relaunched.result.isError).toBe(false);
    });

    test("a launch's marker no run ever took does not hold the launch for ever", async () => {
      const old = { ...marker, created_at: "2026-01-01T00:00:00Z" };
      const relaunched = await launch({ thread: [old] });
      expect(relaunched.started).toBe(true);
    });

    test("nothing is started when whether a run is working cannot be read", async () => {
      const refused = await launch({ thread: [marker, took], runs: null });
      expect(refused.started).toBe(false);
      expect(refused.result.isError).toBe(true);
      expect(refused.text).toContain("could not be read");
    });
  });

  /**
   * #1283, the parent end of the ordering: a parent that has finished does not start a
   * child.
   *
   * palm #142 accepted its children's work and concluded with an unlaunched child still
   * open; a later run on that concluded parent launched it (#144), so the child ran
   * behind the acceptance and its close re-ran the aggregation on a parent that had
   * nothing left to accept. The child is open and linkable — nothing on it says the
   * parent is done — so the refusal reads the PARENT.
   *
   * Three shapes, and one control: closed, concluded, unreadable, and a concluded one a
   * person reopened by asking again, which is ordinary work and may decompose.
   */
  test("launch_sub_agent refuses when its own issue is closed", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-closed-parent-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 60, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["api", "issues/3"], notMatch: ["comments"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
            ...parentChain(7, 3),
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("#3 is closed");
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run"), "nothing was started").toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("launch_sub_agent refuses after its own issue concluded", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-concluded-parent-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 61, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // Open, but its last turn concluded — and the only thing asked for since is
            // the aggregation gate waking it to accept, which is the shape #1283 is
            // about. Listed first: `/issues/3` is a substring of the thread's path.
            { match: ["api", "issues/3/comments"], stdout: JSON.stringify([
              { id: 900, body: "<!-- atomaton:ended=done answers=12 run=34 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
              { id: 901, body: "<!-- atomaton:aggregated=5 -->\n<!-- atomaton:dispatch=atomaton -->", user: { type: "Bot" }, created_at: "2026-01-02T00:00:00Z" },
            ]) },
            { match: ["api", "issues/3"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
            ...parentChain(7, 3),
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("ended with its work complete");
      expect(r.result.content[0].text, "it says what to do instead").toContain("before it concludes");
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run"), "nothing was started").toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("launch_sub_agent still launches when a person asked for a new round after the conclusion", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-reopened-parent-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 62, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            nothingUnder(7),
            // A conclusion, and then a plain dispatch marker — the shape the machinery
            // writes for a person's own comment, which is a round asked for after it.
            { match: ["api", "issues/3/comments"], stdout: JSON.stringify([
              { id: 910, body: "<!-- atomaton:ended=done answers=12 run=34 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
              { id: 911, body: "<!-- atomaton:dispatch=atomaton -->", user: { type: "Bot" }, created_at: "2026-01-02T00:00:00Z" },
            ]) },
            { match: ["api", "issues/3"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
            { match: ["api", "git/ref/heads/atomaton/issue-3"], code: 1, stderr: "gh: Not Found (HTTP 404)" },
            ...parentChain(7, 3),
            { match: ["api", "issues/7/comments", "POST"], stdout: "555" },
            { match: ["api", "issues/7/comments"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->" }]) },
            { match: ["api", "issues/7", "--jq"], stdout: "" },
            { match: ["issue", "edit"] },
            { match: ["workflow", "run"] },
            // The child's own state, read by the dispatch itself.
            { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(true);
    } finally {
      removeTemp(dir);
    }
  });

  test("launch_sub_agent refuses when its own issue's thread cannot be read", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-unread-thread-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 63, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // No rule for the thread: the read fails, and a parent nobody can look at is
            // not a parent that has not concluded.
            { match: ["api", "issues/3"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
            ...parentChain(7, 3),
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("Could not read the thread on #3");
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run"), "nothing was started").toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * `launch_sub_agent` names the agent that will run on the sub-issue, and the dispatch
   * comment says so — so a name nobody can start is a comment claiming work that never
   * begins, and the parent waits on a child forever (#820). Refused before the dispatch
   * comment and before `gh workflow run`, with the roster in the error.
   */
  test("launch_sub_agent refuses an agent with no agent definition", async () => {
    const machinery = machineryRootWithAgents(["engineer", "reviewer"]);
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-unknown-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 42, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "yuma-seno" }] } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          ATOMATON_MACHINERY_ROOT: machinery,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
            ...launchableParent(3),
            // #7 is a genuine child of #3, so the name is the only thing wrong here.
            ...parentChain(7, 3),
            { match: ["api", "issues/7"], notMatch: ["comments"], stdout: JSON.stringify({ state: "open" }) },
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      const text = r.result.content[0].text as string;
      expect(text).toContain("`yuma-seno`");
      expect(text).toContain("engineer, reviewer");
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(false);
      expect(calls.some((c) => c.join(" ").includes("issues/7/comments")), "no dispatch marker").toBe(false);
    } finally {
      removeTemp(machinery);
      removeTemp(dir);
    }
  });

  /**
   * The partial dispatch keeps its old shape: the agents that were dispatched really are
   * running, the one refused is reported by number and name, and `complete: false` keeps
   * the session open so the atomaton can fix that one task instead of waiting on a child
   * nobody is on.
   */
  test("launch_sub_agent dispatches the names it has and refuses the rest", async () => {
    const machinery = machineryRootWithAgents(["engineer", "reviewer"]);
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-mixed-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 43, method: "tools/call",
          params: {
            name: "launch_sub_agent",
            arguments: {
              tasks: [
                { issue: 7, agent: "engineer" },
                { issue: 8, agent: "yuma-seno" },
              ],
            },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "3",
          ATOMATON_MACHINERY_ROOT: machinery,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            nothingUnder(7), nothingUnder(8),
            // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
            ...launchableParent(3),
            ...parentChain(7, 3),
            ...parentChain(8, 3),
            { match: ["api", "issues/7/comments", "POST"], stdout: "555" },
            { match: ["api", "issues/7/comments"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->" }]) },
            { match: ["api", "issues/7", "--jq"], stdout: "" },
            { match: ["issue", "edit"] },
            { match: ["workflow", "run"] },
            { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/3#issuecomment-900" },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      const payload = JSON.parse(r.result.content[0].text);
      expect(payload.dispatched).toEqual(["#7→engineer"]);
      expect(payload.failed.join(" ")).toContain("#8/yuma-seno");
      expect(payload.complete).toBe(false);
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      // The one that was dispatched started; the one that was refused left no marker.
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(true);
      expect(calls.some((c) => c.join(" ").includes("issues/8/comments"))).toBe(false);
    } finally {
      removeTemp(machinery);
      removeTemp(dir);
    }
  });

  /**
   * A sub-issue is created by `create_sub_issue` and started here, and a person may
   * comment in between. If that comment asks for an agent, this dispatch would be a
   * second run on a node that already has one.
   *
   * The dispatch comment is posted first so the check has something to be ordered
   * against, and removed when it turns out to be a second one.
   */
  test("launch_sub_agent refuses when an agent was already asked for on the sub-issue", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-guard-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 4, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["run", "list"], stdout: "[]" },
            ...issueLinksGraphql(7),
            // The dispatch marker, posted first, and the thread read that follows it.
            // Listed before the state rule, whose `["api", "issues"]` is a substring
            // of these paths too.
            { match: ["api", "issues/7/comments", "POST"], stdout: "555" },
            // The thread read: a request for an agent is already waiting. The marker (555)
            // is present, which is the freshness probe -- the read has caught up.
            { match: ["api", "issues/7/comments"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->" }, { id: 1, body: "<!-- atomaton:ended=handoff answers=0 run=1 to=agent -->", user: { type: "Bot" } }]) },
            { match: ["api", "issues/7", "--jq"], stdout: "" },
            { match: ["api", "DELETE"] },
            { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("already has an agent asked for");
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      // The dispatch comment was removed, and nothing was dispatched.
      expect(calls.some((c) => c.includes("DELETE") && c.join(" ").includes("comments/555"))).toBe(true);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  // The ordinary path: nothing was asked for first, so the dispatch proceeds.
  test("launch_sub_agent dispatches when the sub-issue has no agent asked for", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-ok-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 5, method: "tools/call",
          params: { name: "launch_sub_agent", arguments: { tasks: [{ issue: 7, agent: "engineer" }] } },
        },
        {
          ...fakeGhSeam(),
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(7),
            { match: ["api", "issues/7/comments", "POST"], stdout: "555" },
            { match: ["api", "issues/7/comments"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->" }]) },
            { match: ["api", "issues/7", "--jq"], stdout: "" },
            { match: ["issue", "edit"] },
            { match: ["workflow", "run"] },
            { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
          ]),
        },
      );
      expect(r.result.isError).toBe(false);
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c.includes("DELETE"))).toBe(false);
      expect(calls.some((c) => c[0] === "workflow" && c[1] === "run")).toBe(true);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The dispatch comment has to carry the turn's ending, or the node's last event
   * stays the `asked` that started the run and the aggregation gate refuses the parent
   * with `parent-busy` once the children are done. The `waiting` value is what says the
   * run took the request up and left the work under the node.
   *
   * Checked through the same reader the guard uses, not by string-matching the tag: a
   * comment could carry a tag nobody read, which is the gap that made #90 survive its
   * own fix.
   */
  test("launch_sub_agent's dispatch comment ends the turn as `waiting`", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-launch-ending-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 9, method: "tools/call",
          params: {
            name: "launch_sub_agent",
            arguments: { tasks: [{ issue: 7, agent: "engineer" }] },
          },
        },
        {
          ...fakeGhSeam(),
          // The parent this run is on. `launch_sub_agent` posts its dispatch comment
          // THERE, not on the child, so an unset number skips the very comment this test
          // is about.
          NUMBER: "3",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            nothingUnder(7),
            // The reads about this run's own issue: open, and its thread says nothing concluded (#1283).
            ...launchableParent(3),
            ...parentChain(7, 3),
            { match: ["api", "issues/7/comments", "POST"], stdout: "555" },
            { match: ["api", "issues/7/comments"], stdout: JSON.stringify([{ id: 555, body: "<!-- atomaton:dispatch=engineer -->" }]) },
            { match: ["api", "issues/7", "--jq"], stdout: "" },
            { match: ["issue", "edit"] },
            { match: ["workflow", "run"] },
            { match: ["api", "issues"], stdout: JSON.stringify({ state: "open" }) },
          ]),
        },
      );
      expect(r.result.isError).toBe(false);
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      // The comment on the PARENT (this run's own issue), which is the one carrying the
      // ending. The dispatch marker on the child is a different comment.
      const parentComment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
      const body = parentComment?.join(" ") ?? "";
      expect(body).toContain("Launched sub-agent(s)");
      // #15: the dispatch call carries no report, so the comment is the list and
      // nothing else. A fold here would be a second place for the run's conclusion.
      expect(body).not.toContain("<details>");
      expect(await readers.ending(body)).toBe("waiting");
      // The parked turn stays with the machinery (#208, 案1): a person's comment made
      // while the children run is an interruption the guard removes, not a turn the
      // person holds.
      expect(runComing(turnEvents(["/atomaton", body], readers))).toBe(true);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * Closing the issue is the atomaton's ordinary way to end a run, and the comment
   * `concludeIssue` posts is the one that ended its turn — so it is the comment the
   * machinery's footer goes onto, and the one whose token line the metrics report
   * counts. Whether the session ends here is this call's answer (`ends`), which is
   * why the record is written from the same place that decides `session_ends`.
   */
  test("request_close_issue records the comment it ends the run on", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-ending-comment-"));
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 40, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: { summary: "The work is delivered. It landed in #123." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_RESPONSES: JSON.stringify([
            // No children under it, so the ordering gate (#1283) has nothing to hold.
            ...issueLinksGraphql(5),
            // Bot-authored: this tool closes the issue itself rather than asking a person.
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            // The branch gate (#1156): this issue owns no branches, so there is nothing to hold the close on.
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
            // A root issue has no parent to aggregate, so nothing stalls and the session ends.
            linkHistoryRule(5, null),
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });
      expect(JSON.parse(readFileSync(join(dir, "ending-comment.json"), "utf8")))
        .toEqual({ commentId: "4242", node: "5" });
    } finally {
      removeTemp(dir);
    }
  });

  // GitHub starts no `issues: closed` run for this close, so the tool resumes the waiter.
  test("request_close_issue resumes the issue that was waiting for the closed one", async () => {
    const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-waiter-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 2079, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "Fixed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_MACHINERY_ROOT: configDir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(5),
            ...issueLinksGraphql(9),
            { match: ["api", "issues/9/comments", "--method", "POST"], stdout: "900" },
            { match: ["api", "issues/5/comments"], stdout: "[]" },
            { match: ["api", "issues/5"], stdout: JSON.stringify({ state: "closed", state_reason: "completed", body: "<!-- atomaton:waiting-issue=9 -->" }) },
            { match: ["api", "issues/9/comments"], stdout: JSON.stringify([{ id: 900, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
            { match: ["api", "issues/9"], stdout: JSON.stringify({ state: "open", labels: [] }) },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
            linkHistoryRule(5, null),
            linkHistoryRule(9, null),
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      const calls = readFileSync(log, "utf8").trim().split("\n").map((line) => JSON.parse(line) as string[]);
      const started = calls.filter((argv) => argv[0] === "workflow" && argv[1] === "run");
      expect(started).toHaveLength(1);
      expect(started[0]).toContain("number=9");
    } finally {
      removeTemp(dir);
      removeTemp(configDir);
    }
  });

  /**
   * The converse, and the half the record's contract depends on: a gate that could
   * not read what it needs leaves the gate `undetermined`, the session open, and the model with
   * another turn. That comment is then not the run's ending, so nothing is recorded
   * and the footer cannot land on it while the run goes on.
   */
  test("request_close_issue records nothing when the aggregation gate stalls", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-ending-comment-"));
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 41, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: { summary: "The work is delivered. It landed in #123." },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: join(dir, "gh.log"),
          FAKE_GH_RESPONSES: JSON.stringify([
            // #5 is under #7, and the thread of #5, where the gate reads whether an
            // agent launched it, cannot be read.
            ...issueLinksGraphql(5, { parent: 7 }),
            { match: ["api", "issues/5/comments"], code: 1, stderr: "gh: Not Found (HTTP 404)" },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta?.session_ends, "a stalled gate keeps the session open").toBeUndefined();
      expect(
        existsSync(join(dir, "ending-comment.json")),
        "a comment recorded as the ending while the run continues would take the footer off the real one",
      ).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The child's result reaches the parent, and the parent's thread is the only place
   * it can reach it from (#149).
   *
   * `request_close_issue`'s `summary` is written for the aggregation that reads it, and
   * it used to be posted on the CHILD's thread — the one thread the parent never opens.
   * The two workflow-side paths never carried anything either, so a parent woken by an
   * agent's own close was re-invoked knowing nothing its children had done.
   */
  test("request_close_issue puts the child's report on its parent's thread", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-sub-issue-report-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 42, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: {
              // A directive line, because that is how an agent's report ordinarily ends
              // and it must not reach the parent as a request for an agent — see the
              // assertion below.
              summary: "It landed in #123.\n\n/atomaton",
            },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // First, because the fake takes the first rule whose needles all appear
            // somewhere in the argv — and a GraphQL query's own text carries "issue"
            // and "close", so a later rule for `gh issue close` would swallow it.
            //
            // #5 is under #7, and #123 is the pull request that delivered it.
            ...parentChain(5, 7),
            {
              match: ["graphql"],
              stdout: JSON.stringify({
                data: {
                  repository: {
                    issueOrPullRequest: {
                      __typename: "Issue",
                      subIssues: { nodes: [] },
                      closedByPullRequestsReferences: {
                        nodes: [{ number: 123, title: "the fix", state: "MERGED", merged: true, body: "" }],
                      },
                      timelineItems: { nodes: [] },
                    },
                  },
                },
              }),
            },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
          ]),
        },
      );
      // The gate is not what this covers, and this fixture does not answer its parent
      // read, so it answers `undetermined` — a shape that keeps the session open and
      // says so in the result rather than failing.
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();

      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      const report = calls.find((c) => c[0] === "issue" && c[1] === "comment" && c[2] === "7");
      expect(report, "a report on the PARENT issue #7, not on the child").toBeDefined();
      const body = report?.[report.indexOf("--body") + 1] ?? "";
      expect(body).toContain("<!-- atomaton:llm-context=include -->");
      expect(body).toContain("<details><summary>Report</summary>");
      expect(body).toContain("Sub-issue #5");
      expect(body).toContain("It landed in #123.");
      // The pull request that delivered it, read from GitHub's own link rather than
      // searched for in a body.
      expect(body).toContain("#123 the fix (done)");
      // And the child's directive did not become a request to the parent: an ask nobody
      // claimed is what makes the gate refuse to re-invoke it.
      expect(parseCommentCommand(proseOnly(body)).agent).toBe("");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * #15: a session-ending call carries its own errand and nothing else.
   *
   * `request_close_issue` had two arguments for one judgement — a one-sentence
   * `reason` printed above the `summary` — and `launch_sub_agent` had a `summary`
   * that duplicated the comment the machinery posts. Both are gone, and this pins the
   * shape rather than the wording: the close call's only reporting argument is the
   * comment it posts, and a dispatch has no report argument at all. `force` is the
   * one addition since (#1156), and it is a decision about the close, not a report:
   * it asks that the branch gate stand down to a person, which is why it is
   * optional while `summary` is required.
   */
  test("the session-ending schemas carry no reporting-only argument", async () => {
    const schemaOf = async (server: string, tool: string) => {
      const r = await sendRequest(server, { jsonrpc: "2.0", id: 43, method: "tools/list", params: {} });
      return (r.result.tools as { name: string; inputSchema: any }[]).find((t) => t.name === tool)!.inputSchema;
    };

    const close = await schemaOf("github.ts", "request_close_issue");
    expect(Object.keys(close.properties)).toEqual(["summary", "force"]);
    expect(close.required).toEqual(["summary"]);

    const launch = await schemaOf("atomaton.ts", "launch_sub_agent");
    expect(Object.keys(launch.properties)).toEqual(["tasks"]);
  });

  /**
   * The close is one way to end a run, and the description no longer says it is the
   * only one (#209).
   *
   * It read "This is the ONLY correct way to finish an issue -- do NOT just stop
   * responding without calling this", while the orchestrator's own contract had
   * grown the opposite boundary (`What the person asked for`): asked for an opinion or
   * an investigation, the report is the deliverable and the issue stays open. Both are
   * read before a run decides how to end, and the tool's text is the one that says what
   * calling it means -- so an investigation that had delivered its report through the
   * close had the tool agreeing with it.
   *
   * Pinned in pieces rather than whole, because both halves have to survive a reword:
   * what the tool is for, and the plain exit named beside it.
   *
   * The ceiling is 760, and it is a limit rather than a target. The text this replaces
   * measured 651 characters and this one measures 702 -- 51 the scope costs, paid by
   * tightening the mechanism sentences it already had, not by adding to them. A tool
   * description is resent on every turn of every run holding the tool, so the next
   * clause goes inside that, not on top of it.
   */
  // On `github` because that is the server a model names when it guesses (#2223). Two
  // servers offering it would be refused by the core for an agent holding both.
  test("request_close_issue is served by github and not by atomaton", async () => {
    const names = async (server: string) => {
      const r = await sendRequest(server, { jsonrpc: "2.0", id: 51, method: "tools/list", params: {} });
      return (r.result.tools as { name: string }[]).map((t) => t.name);
    };

    expect(await names("github.ts")).toContain("request_close_issue");
    expect(await names("atomaton.ts")).not.toContain("request_close_issue");
  });

  test("request_close_issue is for delivered work, and names the exit it is not", async () => {
    const r = await sendRequest("github.ts", { jsonrpc: "2.0", id: 50, method: "tools/list", params: {} });
    const d = (r.result.tools as { name: string; description: string }[]).find(
      (t) => t.name === "request_close_issue",
    )!.description;

    expect(d, "no claim to be the only way a run may end").not.toContain("ONLY");
    expect(d, "and no warning against ending without it").not.toContain("stop responding");
    expect(d, "what it is for").toContain("work has been delivered");
    // A sub-issue's report is delivered work, not the answer a person is waiting on --
    // leave it out of this list and the child never closes, so its parent never wakes.
    expect(d, "including a child's report on its way back").toContain(
      "a child's report on its way back to its parent",
    );
    expect(d, "and what it is not for").toContain(
      "Not for a question a person asked or an investigation they are waiting on",
    );
    // The exit it must not crowd out: the closing message, posted by the machinery.
    expect(d, "the report and end, named so it is reachable").toContain(
      "posting the report as your closing message",
    );
    expect(d, "with the issue left to the person who asked").toContain(
      "leaving the issue open for them",
    );
    // The mechanism, which the rewrite was not allowed to lose. The ending is
    // conditional since #1156: a refusal is an error and the run keeps its turn,
    // so the sentence promises the ending on a conclusion, not on every return.
    expect(d, "the session ends on a conclusion").toContain(
      "ends the session when the call returns",
    );
    expect(d, "a refusal is not the ending").toContain("a refusal keeps the turn");
    expect(d, "the summary is the comment it ends on").toContain(
      "posted as the comment this call ends on",
    );
    expect(d, "a sub-issue's conclusion fires its parent's gate").toContain(
      "a sub-issue's close fires its parent's phase-gating",
    );
    expect(d, "refused on a pull request run").toContain("Refused on a pull request run");
    expect(
      d.length,
      "a tool description is prompt cost on every turn: reword inside this, do not append",
    ).toBeLessThan(760);
  });

  /**
   * The retired arguments are refused, and the refusal says where the sentence goes.
   *
   * A run restored from a session written before this change holds the call it was
   * about to make, so the first thing it does is pass an argument that no longer
   * exists. `refuseUnknownKeys` turns that into an error; `guidance` is what makes it
   * an instruction rather than a dead end.
   */
  test("request_close_issue explains the retired `reason` argument", async () => {
    const r = await sendRequest(
      "github.ts",
      {
        jsonrpc: "2.0", id: 44, method: "tools/call",
        params: { name: "request_close_issue", arguments: { reason: "done", summary: "It landed in #123." } },
      },
      { ...fakeGhSeam(), NUMBER: "5" },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("`reason`");
    expect(r.result.content[0].text).toContain("`summary`");
  });

  test("launch_sub_agent explains the retired `summary` argument", async () => {
    const r = await sendRequest(
      "atomaton.ts",
      {
        jsonrpc: "2.0", id: 45, method: "tools/call",
        params: {
          name: "launch_sub_agent",
          arguments: { tasks: [{ issue: 7, agent: "engineer" }], summary: "Split the work." },
        },
      },
      { ...fakeGhSeam(), NUMBER: "3" },
    );
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("`summary`");
    expect(r.result.content[0].text).toContain("launch_sub_agent");
  });

  /**
   * #1283's close end: a parent does not conclude while it holds an open child that was
   * never started.
   *
   * palm #142 accepted its children's work and concluded with #144 unlaunched open, and
   * a later run on the concluded parent then launched it — the child ran behind the
   * acceptance, and its close re-ran the aggregation on a parent with nothing left to
   * accept. The read is `siblingsHoldingClose`: the aggregation gate cannot be the guard,
   * because it deliberately does not count a child nobody started (it has to re-invoke
   * the parent so it CAN start it).
   *
   * A child that carries a dispatch record is not this gate's business — that child's
   * work is under way and its own close is what wakes the parent — so the second half
   * of this test closes the same issue once the record is there.
   */
  test("request_close_issue refuses while a sub-issue it never started is open", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-unlaunched-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 52, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "Every child landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            // #9 is open and tracked, and nothing was ever dispatched onto it.
            ...issueLinksGraphql(5, { children: [{ number: 9, labels: ["atomaton/sub-issue"] }] }),
            ...issueLinksGraphql(9),
            { match: ["api", "issues/5/comments"], stdout: "[]" },
            { match: ["api", "issues/9/comments"], stdout: "[]" },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
            linkHistoryRule(5, null),
          ]),
        },
      );
      expect(r.result.isError, "a blocked close is a refusal to act on, not a failure").toBe(true);
      expect(r.result.content[0].text).toContain("#9");
      expect(r.result.content[0].text, "it names the tool that starts the child").toContain("launch_sub_agent");
      expect(r.result._meta?.session_ends, "the refusal keeps the session open").toBeUndefined();

      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close"), "nothing was closed").toBe(false);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "comment"), "and nothing was posted").toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("request_close_issue closes over a sub-issue that was started", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-launched-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 53, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "Every child landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(5, { children: [{ number: 9, labels: ["atomaton/sub-issue"] }] }),
            { match: ["api", "issues/5/comments"], stdout: "[]" },
            // #9 carries the dispatch record, from an agent: a run the parent started is
            // under way, and not a child this gate holds the close on.
            { match: ["api", "issues/9/comments"], stdout: JSON.stringify([
              { id: 555, body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
            ]) },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
            linkHistoryRule(5, null),
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });
    } finally {
      removeTemp(dir);
    }
  });

  test("request_close_issue refuses over an unlabelled sub-issue nobody started", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-1801-"));
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 1801, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "Every child landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The link is the edge: #9 wears no label at all.
            ...issueLinksGraphql(5, { children: [{ number: 9 }] }),
            ...issueLinksGraphql(9),
            { match: ["api", "issues/5/comments"], stdout: "[]" },
            { match: ["api", "issues/9/comments"], stdout: "[]" },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("#9");
      expect(r.result.content[0].text).toContain("launch_sub_agent");
    } finally {
      removeTemp(dir);
    }
  });

  test("request_close_issue refuses over a sub-issue a person started that is still open", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-1802-"));
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 1802, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "Every child landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_RESPONSES: JSON.stringify([
            // The link is the edge: #9 wears no label at all.
            ...issueLinksGraphql(5, { children: [{ number: 9 }] }),
            ...issueLinksGraphql(9),
            { match: ["api", "issues/5/comments"], stdout: "[]" },
            { match: ["api", "issues/9/comments"], stdout: JSON.stringify([{ id: 556, body: "<!-- atomaton:dispatch=engineer -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" }]) },
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("#9");
      expect(r.result.content[0].text).toContain("does not wake this issue");
    } finally {
      removeTemp(dir);
    }
  });

  test("request_close_issue stops rather than closing when the sub-issues cannot be read", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-unreadable-children-"));
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 54, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "Every child landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("could not read the sub-issues of #5");
      expect(r.result._meta?.session_ends).toBeUndefined();
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * #1156, #1760: the branch gate. An issue whose own branch is still on the remote is
   * not closed as complete — a merged branch is deleted, so one that is left holds work
   * nobody took in. The refusal names the branch so the agent can deliver it and ask
   * again. #1069 closed the other way: six children's pull requests merged into
   * `atomaton/issue-1069`, none out of it, and the issue closed as complete while main
   * held none of it. Pull requests are not consulted: no rule answers them here.
   */
  const BRANCH_LEFT = { match: ["matching-refs"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-1069", object: { sha: "ce8798c" } }]) };
  const closeCalls = (log: string) =>
    readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[]);

  test("request_close_issue refuses a bot's issue while its branch is still on the remote", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-gate-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 46, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "All six children landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "1069",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            BRANCH_LEFT,
            ...issueLinksGraphql(1069),
          ]),
        },
      );
      expect(r.result.isError, "a blocked close is a refusal to act on, not a failure").toBe(true);
      const text = r.result.content[0].text;
      expect(text).toContain("`atomaton/issue-1069`");
      expect(text).toContain("create_pr");
      expect(text).toContain("!close_with_remove_branch");
      expect(r.result._meta?.session_ends, "the refusal keeps the session open: the agent delivers the branch").toBeUndefined();

      const calls = closeCalls(log);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close")).toBe(false);
      // Nothing was posted either: the refusal is the agent's to read and act on.
      expect(calls.some((c) => c[0] === "issue" && c[1] === "comment")).toBe(false);
      expect(existsSync(join(dir, "ending-comment.json"))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("request_close_issue refuses a person's issue while its branch is still on the remote, and asks nobody to close it", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-gate-person-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 45, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "It is done." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "1069",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: false, login: "yuma-seno" } }) },
            BRANCH_LEFT,
            ...issueLinksGraphql(1069),
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("`atomaton/issue-1069`");
      const calls = closeCalls(log);
      expect(calls.some((c) => c[0] === "issue" && (c[1] === "close" || c[1] === "comment"))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("request_close_issue closes once the issue's branch is gone", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-delivered-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 48, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "It landed in #123." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(5),
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            { match: ["matching-refs"], stdout: "[]" },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
            { match: ["issue", "close"], stdout: "" },
            linkHistoryRule(5, null),
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });
      expect(closeCalls(log).some((c) => c[0] === "issue" && c[1] === "close")).toBe(true);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * `force: true` is still not a close: it warns a person on the issue, with the branch
   * named, and asks them to decide. The comment is the run's ending.
   */
  test("request_close_issue with force does not close either; it asks a person", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-force-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 47, method: "tools/call",
          params: {
            name: "request_close_issue",
            arguments: { summary: "All six children landed.", force: true },
          },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "1069",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
            BRANCH_LEFT,
            ...issueLinksGraphql(1069),
            // resolveNotify: the notify tag is on the issue itself, so the walk
            // stops at the first hop.
            {
              match: ["issues/1069"],
              stdout: JSON.stringify({ body: "<!-- atomaton:notify=yuma-seno -->", login: "atomaton[bot]", type: "Bot", is_pr: false }),
            },
            { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/1069#issuecomment-4242" },
          ]),
        },
      );
      expect(r.result.isError, r.result.content?.[0]?.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });
      expect(JSON.parse(readFileSync(join(dir, "ending-comment.json"), "utf8")))
        .toEqual({ commentId: "4242", node: "1069" });

      const calls = closeCalls(log);
      expect(calls.some((c) => c[0] === "issue" && c[1] === "close")).toBe(false);
      const comment = calls.find((c) => c[0] === "issue" && c[1] === "comment");
      const body = comment?.[comment.indexOf("--body") + 1] ?? "";
      // The mention leads, the fact is the first sentence, and the agent's
      // conclusion rides underneath it.
      expect(body).toContain("@yuma-seno");
      expect(body).toContain("not closed");
      expect(body).toContain("`atomaton/issue-1069`");
      expect(body).toContain("!close_with_remove_branch");
      expect(body).toContain("All six children landed.");
      expect(body.indexOf("Close the issue yourself")).toBeLessThan(body.indexOf("All six children landed."));
      expect(readers.ending(body)).toBe("returned");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * Fail-closed: a branch list that cannot be read is not a branch that is gone, so the
   * close stops. No rule for matching-refs here: the list cannot be read.
   */
  test("request_close_issue stops rather than closing when the branch list cannot be read", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-close-unreadable-"));
    const log = join(dir, "gh.log");
    try {
      const r = await sendRequest(
        "github.ts",
        {
          jsonrpc: "2.0", id: 49, method: "tools/call",
          params: { name: "request_close_issue", arguments: { summary: "It landed." } },
        },
        {
          ...fakeGhSeam(),
          NUMBER: "5",
          ATOMATON_RUN_DIR: dir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify([
            ...issueLinksGraphql(5),
            { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: true, login: "atomaton[bot]" } }) },
          ]),
        },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("could not be listed");
      expect(closeCalls(log).some((c) => c[0] === "issue" && c[1] === "close")).toBe(false);
      expect(existsSync(join(dir, "ending-comment.json"))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * #1045: the reload's hand-off comment is posted BEFORE the dispatch, because it is the
   * ask the new run claims — a dispatch with no ask to name is refused, not sent. So when
   * the dispatch does not happen, the comment has to come back down: it says the
   * environment is being rebuilt and this agent restarted, and no run is coming to make
   * either true. The tool result then tells the agent, which keeps its turn and reports.
   *
   * The fake answers the thread with the comment this call just posted, so the
   * answers-request probe sees it on the first read; the dispatch itself is refused with
   * a 422, which is GitHub ANSWERING — nothing started, nothing to wait for.
   */
  test("a reload whose dispatch is refused takes its hand-off comment back", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-reload-gh-"));
    const log = join(dir, "gh.log");
    const rules = [
      // The comments rule comes first: `/issues/12` is a substring of its path too.
      {
        match: ["api", "issues/12/comments"],
        stdout: JSON.stringify([
          { id: 999, body: "<!-- atomaton:ended=handoff answers=0 run=0 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" },
        ]),
      },
      // The dispatch passes no `--repo`, so `gh` fills in its own placeholders: the state
      // path carries `{owner}/{repo}` literally.
      { match: ["api", "issues/12"], stdout: JSON.stringify({ state: "open" }) },
      { match: ["issue", "comment", "12"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-999" },
      { match: ["workflow", "run"], code: 1, stdout: "HTTP 422: Validation Failed" },
      { match: ["api", "--method", "DELETE"], stdout: "" },
    ];
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 51, method: "tools/call",
          params: { name: "reload_environment", arguments: { reason: "a system package is missing" } },
        },
        { ...fakeGhEnv(dir, rules, log), NUMBER: "12", TYPE: "issue", AGENT: "engineer", ATOMATON_RELOAD_COUNT: "0" },
      );
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("Could not dispatch the new run");
      const calls = readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line));
      const deleted = calls.filter((argv: string[]) => argv.includes("DELETE") && argv.join(" ").includes("comments/999"));
      expect(deleted.length, "the hand-off was taken back").toBe(1);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 15000);

  // #2106: a rate limit on the state read was answered as "#12 is no longer open".
  test("a reload whose target state cannot be read says so rather than calling it closed", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-reload-unreadable-"));
    const log = join(dir, "gh.log");
    const rules = [
      { match: ["api", "issues/12/comments"], stdout: "[]" },
      { match: ["api", "issues/12"], code: 1, stdout: "HTTP 403: API rate limit exceeded for installation" },
      { match: ["issue", "comment", "12"], stdout: "https://github.com/owner/repo/issues/12#issuecomment-999" },
      { match: ["api", "--method", "DELETE"], stdout: "" },
    ];
    try {
      const r = await sendRequest(
        "atomaton.ts",
        {
          jsonrpc: "2.0", id: 52, method: "tools/call",
          params: { name: "reload_environment", arguments: { reason: "a system package is missing" } },
        },
        { ...fakeGhEnv(dir, rules, log), NUMBER: "12", TYPE: "issue", AGENT: "engineer", ATOMATON_RELOAD_COUNT: "0" },
      );
      expect(r.result.isError).toBe(true);
      const text = r.result.content[0].text;
      expect(text).toContain("could not be read");
      expect(text).toContain("rate limit");
      expect(text).toContain("call reload_environment again");
      expect(text).not.toContain("no longer open");
      expect(text).not.toContain("rather than retrying");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 30000);
});

/**
 * The delegate server, which is one program behind two entries and offers one tool
 * per folder its roster key names.
 *
 * What is checked here is the part that is a promise rather than an
 * implementation detail: a tool exists per folder, its name is the folder's, its
 * arguments are the two the design settled on, the tier is described from the
 * `model:` line rather than from the folder name, and the server refuses to start
 * when the roster would give it nothing — a server with no tools starts and offers
 * nothing, which is worse than not starting.
 *
 * The sub-run itself is not started here. It needs an `atoma` binary and a
 * provider key, neither of which a laptop running `bun test` has, and a test that
 * skipped itself in the environment it runs in would be a test that never runs.
 * What the sub-run does is covered by the `agent.md` definitions, which the contract
 * tests hold to the servers their `tools.yaml` declares.
 */
describe("mcp/delegate.ts", () => {
  /** The roster this repository ships, as both servers are pointed at it. */
  const ROSTER_DIR = "src/content/delegates";

  /**
   * Start a delegate server and return what it logged on stderr once it was up.
   *
   * The log line is the only place a definition's resolved tools file can be seen: it
   * names the servers the sub-run will be handed and the hook paths in them, and the
   * file itself is written into a temp directory and removed with it.
   */
  const startServer = async (args: string[], env: Record<string, string> = {}) => {
    const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`, ...args], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ...env },
      cwd: process.cwd(),
    });
    let stderr = "";
    const started = new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`server did not start: ${stderr}`)), 5000);
      child.stderr.on("data", (d) => {
        stderr += d.toString();
        if (stderr.includes("Starting atomaton-delegate-mcp-server")) {
          clearTimeout(timer);
          resolve();
        }
      });
      child.on("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`delegate exited ${code}: ${stderr}`));
      });
    });
    await started;
    child.kill();
    return stderr;
  };

  test("initialize returns server info", async () => {
    const r = await sendRequest("delegate.ts", INIT_REQUEST, {}, process.cwd(), [
      "--roster", "delegate", "--delegates-dir", ROSTER_DIR,
    ]);
    expect(r.result.serverInfo.name).toBe("atomaton-delegate-mcp");
  });

  test("advertises one tool per folder the roster names, taking task and context", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
    );
    // The names are the FOLDER names, which is what makes two definitions two tools
    // rather than two servers claiming one name.
    const names = r.result.tools.map((t: { name: string }) => t.name);
    expect(names).toEqual(["delegate", "delegate_large"]);
    const tool = r.result.tools[0];
    expect(tool.inputSchema.required).toEqual(["task"]);
    expect(tool.inputSchema.properties).toHaveProperty("task");
    expect(tool.inputSchema.properties).toHaveProperty("context");
  });

  /**
   * Every roster entry gets its own server, and neither sees the other's folders.
   *
   * This is the confinement, and it is why the roster is keyed by server rather
   * than being one flat list: an agent holding `files_readonly` is given
   * `delegate_readonly`, and a writing delegate on the same server would be one tool
   * call away from the reach that agent's whole tool set says it does not have.
   */
  test("each roster key offers only its own folders", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 20, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
    );
    const names = r.result.tools.map((t: { name: string }) => t.name).sort();
    expect(names).toEqual(["delegate_readonly", "delegate_readonly_large"]);
  });

  /**
   * The read-only entry says so in the description, because the description is
   * what the model reads before deciding whether to ask for a change.
   */
  test("the read-only entry's description says it cannot change anything", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 3, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
    );
    expect(r.result.tools[0].description).toContain("CANNOT change anything");
  });

  /**
   * The command promise follows the shell, and the two rosters never share it.
   *
   * The description was one text for both rosters, so the read-only one promised
   * "running one command" — and a caller that delegated a command spent a whole run
   * being told the capability did not exist. The split is pinned on both sides: the
   * writing delegate promises the command, the read-only one refuses it in so many
   * words, and the phrasing the old shared text used appears in neither.
   */
  test("the command promise follows the shell, and the rosters do not share it", async () => {
    const descriptions = async (roster: string) => {
      const r = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 5, method: "tools/list", params: {} },
        {},
        process.cwd(),
        ["--roster", roster, "--delegates-dir", ROSTER_DIR],
      );
      return new Map(
        (r.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
      );
    };
    const writing = await descriptions("delegate");
    const readOnly = await descriptions("delegate_readonly");

    for (const name of ["delegate", "delegate_large"]) {
      const d = writing.get(name) ?? "";
      expect(d, name).toContain("run one command to answer a question");
      expect(d, name).not.toContain("CANNOT run commands");
    }
    for (const name of ["delegate_readonly", "delegate_readonly_large"]) {
      const d = readOnly.get(name) ?? "";
      expect(d, name).toContain("CANNOT run commands");
      expect(d, name).toContain("no shell");
      expect(d, name).not.toMatch(/run(ning)? one command/);
    }
  });

  /**
   * The four reads worth delegating, and the boundary that keeps them from being read
   * as "delegate everything".
   *
   * #216, measured: the trigger ("reading you will not use again") was already in the
   * caller's prompt and in this description, and delegate calls were still 55 of 17,278
   * tool calls over 185 sessions — 1 call in the 67 sessions of the two days before this
   * was written. A rule whose edge a model cannot see is a rule it does not act on, so
   * the description names four shapes a caller can match against the tree in front of
   * it, each a read whose product is a line, a shortlist, or a yes.
   *
   * The boundary is pinned with them because the four alone read as an instruction to
   * delegate more: the file being edited, and anything consulted again during the run,
   * have to stay in the caller's own reading, or a run edits a file it never read.
   *
   * And a ceiling is pinned with both. A tool description is resent on every turn of
   * every run holding the tool, so the examples had to be paid for out of the budget the
   * old text already spent — the old one measured 1,918 characters, this one 1,982 — and
   * the ceiling is what stops the next good example from being added on top of it.
   */
  test("the delegate description names the four reads worth delegating, and the boundary", async () => {
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 7, method: "tools/list", params: {} },
      {},
      process.cwd(),
      ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
    );
    const d = (r.result.tools as { name: string; description: string }[]).find(
      (t) => t.name === "delegate",
    )!.description;

    // The trigger, unchanged, so the examples extend it rather than replace it.
    expect(d, "the trigger").toContain("reading you will not use again");
    // One thing out of a file that is not being edited.
    expect(d, "a single answer out of a large read").toContain(
      "opened for one thing you will not edit",
    );
    // Candidates opened to narrow down, where only the last one is kept.
    expect(d, "narrowing down by opening candidates").toContain(
      "candidate files opened in turn to narrow down",
    );
    // Search hits that would otherwise be read one by one.
    expect(d, "grep hits read in turn").toContain("grep hits you would otherwise read one by one");
    // A question whose answer is one line.
    expect(d, "an existence question").toContain("a question whose answer is one line");
    // What it buys, said once.
    expect(d, "the saving is named").toContain("What it saves is the transcript");
    // The boundary: the edits stay here, and so does anything read twice.
    expect(d, "the file being edited is read here").toContain("The file you are about to edit");
    expect(d, "and so is anything the run returns to").toContain("consult again during this run");
    // The limits are a tail, not a paragraph of their own.
    expect(d, "the limits are one short tail").toContain("Ten minutes, one report, no session");
    expect(
      d.length,
      "a tool description is prompt cost on every turn: reword inside this, do not append",
    ).toBeLessThan(2100);
  });

  /**
   * `task` is one text for both rosters, so it may promise only what every delegate
   * can do. It used to say "make one change, run one command" — neither of which the
   * read-only half could do — and what else a delegate takes now lives in the
   * description, which is per-roster.
   */
  test("the shared task description promises neither a change nor a command", async () => {
    for (const roster of ["delegate", "delegate_readonly"]) {
      const r = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 6, method: "tools/list", params: {} },
        {},
        process.cwd(),
        ["--roster", roster, "--delegates-dir", ROSTER_DIR],
      );
      for (const tool of r.result.tools as {
        name: string;
        inputSchema: { properties: { task: { description: string } } };
      }[]) {
        const task = tool.inputSchema.properties.task.description;
        expect(task, `${roster}/${tool.name}`).not.toContain("make one change");
        expect(task, `${roster}/${tool.name}`).not.toContain("run one command");
        expect(task, `${roster}/${tool.name}`).toContain("read and report");
      }
    }
  });

  /**
   * Which delegate is free is read from the `model:` line, not from the folder name.
   *
   * This is the whole reason the tier is in the description rather than in the
   * caller's prompt: a project that points a folder at a paid model, or renames one,
   * changes what the caller is told without touching an agent definition. A folder
   * named for a tier its model does not belong to would be the drift this catches.
   */
  test("the tier a caller is told about comes from the model, not from the name", async () => {
    // The chosen row is read from the machinery root's models.yaml, so a file is put
    // there that names a `/free` model for the plain delegates and a paid one for the
    // `_large` ones. The shipped file is not used: it names no free model, and the tier
    // is a property of the model, which is what this test pins.
    const root = mkdtempSync(join(tmpdir(), "atomaton-tier-"));
    mkdirSync(join(root, ".github/atomaton"), { recursive: true });
    const free = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: orcarouter/free }\n`;
    const paid = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: z-ai/glm-5.3-flash, context_limit: 200000 }\n`;
    writeFileSync(
      join(root, ".github/atomaton/models.yaml"),
      "agents:\n" + free("delegate") + paid("delegate_large") + free("delegate_readonly") + paid("delegate_readonly_large"),
    );
    // The roster directory is resolved under the same root.
    mkdirSync(join(root, "src/content"), { recursive: true });
    symlinkSync(join(process.cwd(), ROSTER_DIR), join(root, ROSTER_DIR));
    const rootEnv = { ATOMATON_MACHINERY_ROOT: root };
    const r = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 4, method: "tools/list", params: {} },
      rootEnv,
      process.cwd(),
      ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
    );
    const byName = new Map(
      (r.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
    );
    expect(byName.get("delegate")).toContain("FREE");
    expect(byName.get("delegate_large")).toContain("PAID");
    expect(byName.get("delegate_large")).toContain("reach for the free delegate first");
    // And the shared-limit consequence, which is what makes a refusal readable
    // rather than a failure: the caller is told to try it and read the answer.
    expect(byName.get("delegate")).toContain("shared with every other agent");
    // #238: the exhaustion case is named, and names no other delegate — the paid
    // delegates are files a project renames or deletes, so the description points
    // at "the paid delegates in your tool list", never at a spelled name.
    expect(byName.get("delegate")).toContain("no task fits");
    // #459: the fallback is said in so many words — a caller reading the 402 is
    // told where to take the task next, not left with the work alone.
    expect(byName.get("delegate")).toContain("paid delegates in your tool list");
    // `delegate_readonly` lives on the other roster; this test reads the `delegate`
    // roster's tools alone.
    const ro = await sendRequest(
      "delegate.ts",
      { jsonrpc: "2.0", id: 5, method: "tools/list", params: {} },
      rootEnv,
      process.cwd(),
      ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
    );
    const readOnly = new Map(
      (ro.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
    );
    expect(readOnly.get("delegate_readonly")).toContain("no task fits");
    removeTemp(root);
  });

  test("paid delegates do not tell callers to try a free delegate when the roster has none", async () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-tier-paid-only-"));
    mkdirSync(join(root, ".github/atomaton"), { recursive: true });
    // Put a free model on the other roster to verify the check stays scoped to one roster.
    const paid = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: z-ai/glm-5.3-flash, context_limit: 200000 }\n`;
    const free = (name: string) => `  ${name}:\n    models:\n      - { provider: orcarouter, model: orcarouter/free }\n`;
    writeFileSync(
      join(root, ".github/atomaton/models.yaml"),
      "agents:\n" + paid("delegate") + paid("delegate_large") + free("delegate_readonly") + paid("delegate_readonly_large"),
    );
    mkdirSync(join(root, "src/content"), { recursive: true });
    symlinkSync(join(process.cwd(), ROSTER_DIR), join(root, ROSTER_DIR));
    const rootEnv = { ATOMATON_MACHINERY_ROOT: root };
    try {
      const r = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 8, method: "tools/list", params: {} },
        rootEnv,
        process.cwd(),
        ["--roster", "delegate", "--delegates-dir", ROSTER_DIR],
      );
      for (const tool of r.result.tools as { name: string; description: string }[]) {
        expect(tool.description, tool.name).toContain("This one is PAID.");
        expect(tool.description, tool.name).not.toContain("reach for the free delegate first");
      }
      const ro = await sendRequest(
        "delegate.ts",
        { jsonrpc: "2.0", id: 9, method: "tools/list", params: {} },
        rootEnv,
        process.cwd(),
        ["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR],
      );
      const readOnly = new Map(
        (ro.result.tools as { name: string; description: string }[]).map((t) => [t.name, t.description]),
      );
      expect(readOnly.get("delegate_readonly_large")).toContain("reach for the free delegate first");
    } finally {
      removeTemp(root);
    }
  });

  test("refuses to start when the roster names no folders for this server", async () => {
    // A real roster whose key is absent, rather than an empty one: the failure this
    // guards is a `defaults.yaml` that disagrees with `delegates.yaml` about
    // which servers exist, and an absent roster would be a different fault. The
    // other key's list is empty so nothing else has to exist on disk.
    const dir = mkdtempSync(join(tmpdir(), "atomaton-delegate-roster-"));
    writeFileSync(join(dir, "delegates.yaml"), "someone_else: []\n");
    try {
      const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`, "--roster", "delegate", "--delegates-dir", dir], {
        env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
        cwd: process.cwd(),
      });
      let stderr = "";
      child.stderr.on("data", (d) => (stderr += d.toString()));
      const code = await new Promise<number | null>((resolve) => child.on("exit", resolve));
      expect(code).toBe(2);
      expect(stderr).toContain("declares no folders under");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * A folder the roster lists but that is missing a file is fatal, and the message
   * names the path. The alternative — starting and offering a tool whose sub-run then
   * fails — reports it as a tool that would not answer, at the moment an agent tried
   * to delegate, which is the worst place to learn about a typo.
   */
  test("refuses to start when a listed folder is missing its tools file", async () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-delegate-incomplete-"));
    writeFileSync(join(dir, "delegates.yaml"), "delegate:\n  - half\n");
    mkdirSync(join(dir, "half"), { recursive: true });
    writeFileSync(join(dir, "half", "agent.md"), "---\nname: half\nmcp_servers:\n  - files\n---\nbody\n");
    try {
      const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`, "--roster", "delegate", "--delegates-dir", dir], {
        env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
        cwd: process.cwd(),
      });
      let stderr = "";
      child.stderr.on("data", (d) => (stderr += d.toString()));
      const code = await new Promise<number | null>((resolve) => child.on("exit", resolve));
      expect(code).toBe(2);
      expect(stderr).toContain("half/tools.yaml");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * No `--roster` at all is a configuration error, not a default. A default would be
   * one server's key, and guessing it starts a server with the wrong reach — the
   * read-only entry and the writing entry are told apart by this flag.
   */
  test("refuses to start with no --roster", async () => {
    const child = spawn("bun", ["run", `${SCRIPTS_DIR}/delegate.ts`], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo" },
      cwd: process.cwd(),
    });
    let stderr = "";
    child.stderr.on("data", (d) => (stderr += d.toString()));
    const code = await new Promise<number | null>((resolve) => child.on("exit", resolve));
    expect(code).toBe(2);
    expect(stderr).toContain("no --roster");
  });

  /**
   * #25: the sub-run the reviewer's `delegate` starts must actually carry
   * `files_readonly`.
   *
   * A sub-run with no tools answers every task with "I could not read it", which reads
   * as a refusal rather than as the environment being wrong — and the reviewer has no
   * shell, so this is the one path it has for offloading a large read.
   *
   * Both spellings of the path are tried — layout-relative (what `defaults.yaml` passes,
   * resolved by `machineryPath`) and absolute (what a caller with no
   * `ATOMATON_MACHINERY_ROOT` gets) — because a path that resolves to nothing is fatal
   * at startup and looks from the outside like the entry not being wired at all.
   *
   * The third case is the one a workflow hits: no flag, and the layout constant
   * resolved against the machinery root. It is pointed at `dist`, because
   * `.github/atomaton/delegates/` is a build output — it exists in the deployed tree a
   * run works in, and in this checkout only after the build.
   */
  test("the read-only delegate's sub-run is given files_readonly, both ways the path resolves", async () => {
    // Layout-relative, which is what `defaults.yaml` passes. `machineryPath`
    // resolves it against ATOMATON_MACHINERY_ROOT, and with that unset the cwd is the
    // job's own checkout — which is exactly the case a `bun test` run is in.
    const relative = await startServer(["--roster", "delegate_readonly", "--delegates-dir", ROSTER_DIR]);
    expect(relative).toContain("delegate_readonly=files_readonly");

    // And an absolute path, which is what a caller with no machinery root gets.
    const absolute = await startServer([
      "--roster", "delegate_readonly", "--delegates-dir", join(process.cwd(), ROSTER_DIR),
    ]);
    expect(absolute).toContain("delegate_readonly=files_readonly");

    // No flag: `defaultDelegatesDir()` resolves the layout constant against the
    // machinery root, which is the shape a workflow runs in — the flag is what a
    // caller passes precisely BECAUSE the root supplies the rest. Pointed at `dist`,
    // because `.github/atomaton/delegates/` is a build output and exists in the
    // deployed tree rather than in this checkout.
    const deployed = await startServer(["--roster", "delegate_readonly"], { ATOMATON_MACHINERY_ROOT: "dist" });
    expect(deployed).toContain("delegate_readonly=files_readonly");
  }, 20_000);

  /**
   * The guard a sub-run's `shell` gets, as the path it will actually be spawned from.
   *
   * The tools file handed to `atoma` is written into a temp directory, and `atoma`
   * resolves a hook against the directory the file is in — so the `./hooks/...` the
   * YAML declares has to come out absolute, or the guard never starts. `before_tool` is
   * fail-closed, so that failure is every `shell` call to the sub-run refused rather
   * than a rule quietly not applying, and the log line is the only place it is visible
   * before a delegate is actually run.
   */
  test("the writing delegate's shell guard is resolved to an absolute path", async () => {
    const guardUnder = (root: string) =>
      `${join(process.cwd(), root).split("\\").join("/")}/.github/atomaton-runtime/tools/hooks/delegate-shell-guard.ts`;

    expect(await startServer(["--roster", "delegate", "--delegates-dir", ROSTER_DIR])).toContain(
      `shell:${guardUnder("")}`,
    );
    expect(await startServer(["--roster", "delegate"], { ATOMATON_MACHINERY_ROOT: "dist" })).toContain(
      `shell:${guardUnder("dist")}`,
    );
  }, 20_000);

  /**
   * The subset rule, refused at the call rather than described in a file.
   *
   * `delegate_readonly` exists so an agent holding `files_readonly` cannot reach a
   * writing server by delegating; that is worth nothing unless something checks it, and
   * the check has to run where the two sides are both known — the calling agent's own
   * definition beside the folder's tools file. It is asked here against a tree written
   * for the test, so the answer is the rule's rather than this repository's current
   * definitions.
   *
   * The refusals all come before the provider-credential check and before any sub-run
   * is spawned, which is why this needs neither: a run that cannot say what it holds
   * starts nothing. The pass case then stops at the credential, which is the proof that
   * it got past the subset.
   */
  test("a sub-run's servers must be a subset of the caller's, checked when it is called", async () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-subset-"));
    const agentDir = join(root, ".github/atomaton/agent-definitions");
    const delegatesDir = join(root, ".github/atomaton/delegates");
    mkdirSync(agentDir, { recursive: true });
    mkdirSync(join(delegatesDir, "one"), { recursive: true });

    writeFileSync(
      join(delegatesDir, "delegates.yaml"),
      "delegate_readonly:\n  - one\n",
    );
    writeFileSync(
      join(delegatesDir, "one/agent.md"),
      "---\nname: one\nmcp_servers:\n  - files_readonly\n---\n\nRead and report.\n",
    );
    writeFileSync(
      join(root, ".github/atomaton/models.yaml"),
      "agents:\n  one:\n    models:\n      - { provider: orcarouter, model: orcarouter/free }\n",
    );
    writeFileSync(
      join(delegatesDir, "one/tools.yaml"),
      [
        "watch: {}",
        "servers:",
        "  files_readonly:",
        "    unprefixed: true",
        "    command: bun",
        '    args: ["run", "files.ts", "--mode", "readonly"]',
        "    env: {}",
        "    hooks: {}",
        "",
      ].join("\n"),
    );

    /** A caller that holds `files` and not `files_readonly`. */
    const definition = (servers: string[]) =>
      ["---", "name: caller", "mcp_servers:", ...servers.map((s) => `  - ${s}`), "---", "", "body", ""].join("\n");
    const CALLER = join(agentDir, "caller.md");
    writeFileSync(CALLER, definition(["files", "shell", "delegate_readonly"]));

    const ask = async (env: Record<string, string> = {}) =>
      sendRequest(
        "delegate.ts",
        {
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: "one", arguments: { task: "read something" } },
        },
        { ATOMATON_MACHINERY_ROOT: root, AGENT: "caller", ...env },
        process.cwd(),
        ["--roster", "delegate_readonly", "--delegates-dir", ".github/atomaton/delegates"],
      );

    try {
      const refused = await ask();
      expect(refused.result.isError, "a sub-run holding more than its caller must not start").toBe(true);
      expect(refused.result.content[0].text).toContain("files_readonly");
      expect(refused.result.content[0].text).toContain("subset of its caller's");

      // A caller that holds it passes, and stops at the next thing it lacks — the
      // provider key this test does not have. That order is the point: the subset is
      // settled before anything is spawned.
      writeFileSync(CALLER, definition(["files_readonly", "delegate_readonly"]));
      const allowed = await ask();
      expect(allowed.result.isError).toBe(true);
      expect(allowed.result.content[0].text).toContain("no provider credential");

      // An unset key reaches this server as "" (the tools file passes `${NAME:-}`), and
      // "" must stop exactly as an absent key does, or a run with no key for its provider
      // would spawn a sub-run that fails at its first inference instead.
      const blank = Object.fromEntries(
        [
          "OPENAI_API_KEY", "OPENROUTER_API_KEY", "ORCAROUTER_API_KEY", "ANTHROPIC_API_KEY",
          "ATOMA_COPILOT_TOKEN", "CLAUDE_CODE_OAUTH_TOKEN", "ANTIGRAVITY_OAUTH_TOKEN_FILE",
          "ANTIGRAVITY_OAUTH_TOKEN_SESSION_FILE", "CODEX_API_KEY",
        ].map((name) => [name, ""]),
      );
      const empty = await ask(blank);
      expect(empty.result.isError).toBe(true);
      expect(empty.result.content[0].text).toContain("no provider credential");

      // Fail closed: no `AGENT`, or a definition that cannot be read, is not a pass.
      const anonymous = await ask({ AGENT: "" });
      expect(anonymous.result.isError).toBe(true);
      expect(anonymous.result.content[0].text).toContain("does not know which agent it is");

      // The definition it would have read is gone, which is a refusal too: a check
      // that passed when it could not read its own input would pass in exactly the
      // case it exists for.
      rmSync(CALLER);
      const unreadable = await ask();
      expect(unreadable.result.isError).toBe(true);
      expect(unreadable.result.content[0].text).toContain("could not be read");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 30_000);
});

// The two servers that had no round-trip test at all.
//
// Worth having on its own, and worth having now in particular: `serveMcpServer`
// replaced five hand-written request handlers with one, and each of those had
// been dropping a different part of a tool's result. `web` is the only server
// whose tools return images, so it is the one place the newly-preserved `images`
// field is exercised -- and it was outside the covered set.
describe("mcp/web.ts", () => {
  test("initializes and advertises fetch", async () => {
    const init = await sendRequest("web.ts", INIT_REQUEST);
    expect(init.result.serverInfo.name).toBe("atomaton-web-mcp");

    const list = await sendRequest("web.ts", { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    const names = list.result.tools.map((t: { name: string }) => t.name);
    expect(names).toContain("fetch");
  });

  // Not "returns something": returns an ERROR. Every failure here used to come
  // back as an ordinary result whose body happened to be one English sentence,
  // so a model summarising several fetched pages had no structural signal that
  // one of them was never read.
  test("an unreachable host is an error, not a result", async () => {
    const r = await sendRequest("web.ts", {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "fetch", arguments: { url: "http://127.0.0.1:1/nothing" } },
    });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("127.0.0.1");
  });

  test("a misspelled argument is refused rather than dropped", async () => {
    const r = await sendRequest("web.ts", {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "fetch", arguments: { url: "https://example.com", rawe: true } },
    });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("rawe");
  });

  // This server declares `env: {}` so that it holds no credentials. Accepting
  // any scheme `new URL()` parses made it a local-file read instead -- the
  // cheapest route to `/proc/<pid>/environ` of a server that DOES hold one, and
  // to the `http.extraheader` line `actions/checkout` writes into `.git/config`.
  // No shell command, no routing rule to go around.
  test("refuses a file:// URL, which would make this a local-file read", async () => {
    for (const url of [
      "file:///proc/1/environ",
      "file:///home/runner/work/repo/repo/.git/config",
      "data:text/plain,hello",
    ]) {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "fetch", arguments: { url } },
      });
      expect(r.result.isError, url).toBe(true);
      expect(r.result.content[0].text, url).toContain("http");
    }
  });

  /** Something on a port the OS picks, answering every request with `body` as `type`. */
  function serve(body: string | Uint8Array, type = "application/json"): { url: string; stop: () => void } {
    const server = Bun.serve({
      port: 0,
      hostname: "127.0.0.1",
      fetch: () => new Response(body, { headers: { "content-type": type } }),
    });
    return { url: `http://127.0.0.1:${server.port}/api/files`, stop: () => void server.stop(true) };
  }

  /** The path the result names, and the position it says to continue from — `"12"` or `"12@345"`. */
  function savedIn(text: string): { path: string; position: string } {
    const path = new RegExp(`${WORKSPACE_PATH}/fetch/\\S+?\\.txt`).exec(text)?.[0];
    const position = /continue with read\(path: "[^"]*:([^"]+)"\)/.exec(text)?.[1];
    if (!path || !position) throw new Error(`the result named no saved file: ${text.slice(-500)}`);
    return { path, position };
  }

  // The defect this exists for, in the shape it was reported: a listing is one JSON line, the
  // part being looked for is after the cut, and re-fetching the URL was the only way to see
  // it. What has to hold is that the file is the response as it arrived, and that the `read` the
  // result names continues it at the very next character — nothing dropped between the head and
  // it, nothing shown twice.
  test("a response over the budget is saved as it arrived, and reading from the position it names continues it", async () => {
    const listing = `[${Array.from({ length: 1_200 }, (_, i) => `{"name":"file-${i}.ts","size":${i}}`).join(",")}]`;
    expect(listing.length).toBeGreaterThan(23_000);
    const site = serve(listing);
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 6,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const { path, position } = savedIn(text);
      const shown = Number(/Showing the first (\d+) of (\d+) characters/.exec(text)?.[1]);
      expect(Number(/Showing the first (\d+) of (\d+) characters/.exec(text)?.[2])).toBe(listing.length);
      // The head is the response's own front, character for character.
      expect(text.slice(0, shown)).toBe(listing.slice(0, shown));

      // The file is the response: not a break inserted, not a trailing newline added.
      expect(readFileSync(path, "utf8")).toBe(listing);
      // One line, entered part-way — the form `read` needs for a body written as a single line.
      expect(position).toBe(`1@${shown + 1}`);

      // The whole point: one `read` of the position the note names picks up exactly where the
      // head stopped, so a 23KB one-line response costs one call after the fetch rather than a
      // re-fetch or a hunt through character windows.
      const back = await sendRequest(
        "files.ts",
        {
          jsonrpc: "2.0",
          id: 7,
          method: "tools/call",
          params: { name: "read", arguments: { path: `${path}:${position}` } },
        },
        {},
        process.cwd(),
        ["--mode", "readonly"],
      );
      const read = String(back.result.content[0].text);
      const body = read.slice(read.indexOf("\t") + 1);
      expect(body.startsWith(listing.slice(shown, shown + 500))).toBe(true);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 30_000);

  // konban #140 in the shape it was reported: a drawing exported as one 40KB line came back with
  // a break every 500 characters, so a number in it was split in half and the result said
  // nothing about it. The file must be the bytes that arrived.
  test("a one-line body is saved byte for byte, with no break added", async () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">' +
      Array.from({ length: 1_600 }, (_, i) => `<rect x="${i * 3}" y="${i * 5}" width="4" height="4"/>`).join("") +
      "</svg>";
    expect(svg.length).toBeGreaterThan(40_000);
    expect(svg.includes("\n")).toBe(false);
    const site = serve(svg, "image/svg+xml");
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 10,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const { path, position } = savedIn(text);
      expect(readFileSync(path, "utf8")).toBe(svg);
      const shown = Number(/Showing the first (\d+) of/.exec(text)?.[1]);
      expect(position).toBe(`1@${shown + 1}`);
      // And the result says what the file is, so a reader does not have to work out whether the
      // characters it holds are the response's own.
      expect(text).toContain("The file is this text's own characters: no line break was inserted.");
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 30_000);

  // The cut lands exactly on a line break, which no column can address: `read` refuses
  // `file:1@8001` where line 1 is 8,000 characters long. The position named has to be one `read`
  // accepts, checked by asking `read` rather than by arithmetic.
  test("a cut that lands on a line break names a position read accepts", async () => {
    const body = `${"a".repeat(8_000)}\n${"b".repeat(2_000)}`;
    const site = serve(body);
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const { path, position } = savedIn(text);
      expect(readFileSync(path, "utf8")).toBe(body);
      expect(position).toBe("2");

      const back = await sendRequest(
        "files.ts",
        {
          jsonrpc: "2.0",
          id: 12,
          method: "tools/call",
          params: { name: "read", arguments: { path: `${path}:${position}` } },
        },
        {},
        process.cwd(),
        ["--mode", "readonly"],
      );
      expect(back.result.isError).toBeFalsy();
      const read = String(back.result.content[0].text);
      const rest = read.slice(read.indexOf("\t") + 1);
      // The head ended with the break, and the read of line 2 is the text after it.
      expect(rest.startsWith("b".repeat(500))).toBe(true);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 30_000);

  // A response past what one workspace file may hold. The front is saved and the rest is nowhere,
  // and `read` answers the end of that capped file exactly as it answers the end of a complete one
  // — so a result claiming the whole response would leave a caller searching a file for a tail
  // that was never written. What the note says about the two sizes is the whole of the evidence.
  test("a response past the workspace's file ceiling names what was saved and what was not", async () => {
    const body = "0123456789".repeat((FETCH_BODY_FILE_BUDGET + 20_000) / 10);
    const site = serve(body);
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest(
        "web.ts",
        { jsonrpc: "2.0", id: 8, method: "tools/call", params: { name: "fetch", arguments: { url: site.url } } },
        {},
        process.cwd(),
        [],
        30_000,
      );
      const text: string = r.result.content[0].text;
      expect(r.result.isError).toBeFalsy();

      const savedChars = Number(/(\d+) of them are saved at/.exec(text)?.[1]);
      const droppedChars = Number(/The last (\d+) characters were not saved anywhere/.exec(text)?.[1]);
      expect(savedChars).toBeGreaterThan(0);
      expect(droppedChars).toBeGreaterThan(0);
      // The two add up to the response, so neither number can be read as the other.
      expect(savedChars + droppedChars).toBe(body.length);
      expect(text).not.toMatch(/whole|in full/i);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  }, 60_000);

  test("a response that fits is returned as it is, and writes no file", async () => {
    const site = serve('{"ok":true}');
    const request = { url: site.url, method: "GET" };
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 7,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      expect(r.result.content[0].text).toBe('{"ok":true}');
      expect(existsSync(fetchBodyPath(request))).toBe(false);
    } finally {
      site.stop();
      rmSync(fetchBodyPath(request), { force: true });
    }
  });

  // palm#136: an SVG is `image/*` by declaration and text by body. The image path claimed it
  // on the declaration, `sniffMimeType` — which names only the four rasters a provider accepts
  // as an image — answered nothing, and the throw that followed took the text path with it,
  // `raw: true` included. What the caller wanted was a document it could read.
  test("an SVG announced as image/svg+xml comes back as text, raw or not", async () => {
    const svg =
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      "<!-- a drawing, as a tool exports it -->\n" +
      '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';
    const site = serve(svg, "image/svg+xml");
    try {
      for (const raw of [false, true]) {
        const r = await sendRequest("web.ts", {
          jsonrpc: "2.0",
          id: 9,
          method: "tools/call",
          params: { name: "fetch", arguments: { url: site.url, raw } },
        });
        // The document itself, not Markdown derived from it: SVG is not HTML.
        expect(r.result.isError, `raw: ${raw}`).toBeFalsy();
        expect(r.result.content[0].text, `raw: ${raw}`).toBe(svg);
        expect(r.result.content, `raw: ${raw}`).toHaveLength(1);
      }
    } finally {
      site.stop();
    }
  });

  // SVG 1.1, the shape a drawing tool exports when it writes no XML declaration: a doctype
  // before the root element. `isSvg` accepts it, and the HTML detection in the text path
  // then read that doctype as an HTML document and converted the drawing away.
  test("an SVG that opens with a doctype and no XML declaration is returned whole", async () => {
    const svg =
      '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';
    const site = serve(svg, "image/svg+xml");
    try {
      for (const raw of [false, true]) {
        const r = await sendRequest("web.ts", {
          jsonrpc: "2.0",
          id: 12,
          method: "tools/call",
          params: { name: "fetch", arguments: { url: site.url, raw } },
        });
        // Empty is the failure being guarded: it arrives as an ordinary result, so a caller
        // reads it as "fetched, and the document is blank".
        expect(r.result.isError, `raw: ${raw}`).toBeFalsy();
        expect(r.result.content[0].text, `raw: ${raw}`).toBe(svg);
      }
    } finally {
      site.stop();
    }
  });

  // An image the sniffer names is still sent as a picture, and what the fallback above must
  // not trade away.
  test("an image the sniffer names is still returned as an image block", async () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x01]);
    const site = serve(png, "image/png");
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 10,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      expect(r.result.isError).toBeFalsy();
      expect(r.result.content[0].text).toContain("image/png");
      expect(r.result.content[1]).toMatchObject({ type: "image", mimeType: "image/png" });
      expect(r.result.content[1].data).toBe(Buffer.from(png).toString("base64"));
    } finally {
      site.stop();
    }
  });

  // The mismatch the image path exists to catch, and the case the SVG fallback must leave
  // alone: an image announced, and bytes that are neither a raster nor an SVG.
  test("an image/* whose bytes are not an image is still an error", async () => {
    const site = serve("this is not a JPEG", "image/jpeg");
    try {
      const r = await sendRequest("web.ts", {
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: { name: "fetch", arguments: { url: site.url } },
      });
      expect(r.result.isError).toBe(true);
      expect(r.result.content[0].text).toContain("is not an image format that can be shown");
    } finally {
      site.stop();
    }
  });
});

describe("mcp/files.ts", () => {
  /** A tree to work in, which is also the only place the server may reach. */
  function fixture(files: Record<string, string>): string {
    const root = mkdtempSync(join(tmpdir(), "atomaton-files-"));
    for (const [name, body] of Object.entries(files)) {
      const at = join(root, name);
      mkdirSync(dirname(at), { recursive: true });
      writeFileSync(at, body);
    }
    return root;
  }

  /**
   * One tool call, against a server started in `mode`.
   *
   * `readwrite` unless a test says otherwise: the mode is required and has no default,
   * so every start here passes one, and the tests that are about the mode itself pass
   * `readonly` or a broken value.
   */
  function call(
    root: string,
    name: string,
    args: Record<string, unknown>,
    mode = "readwrite",
  ) {
    return sendRequest(
      "files.ts",
      { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } },
      {},
      root,
      mode === "" ? [] : ["--mode", mode],
    );
  }

  /** The tools a start in `mode` advertises, and how it answered. */
  async function advertised(mode: string | undefined, root = process.cwd()): Promise<any> {
    return sendRequest(
      "files.ts",
      { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} },
      {},
      root,
      mode === undefined ? [] : ["--mode", mode],
    );
  }

  const NUMBERED = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`).join("\n");

  /**
   * The mode, which is the whole of what a read-only agent's confinement rests on.
   *
   * `files` and `files_readonly` are this one program, and the mode is what decides
   * whether the tools that write exist at all. It has no default: the entry that starts
   * the server is the only thing that knows which of the two it is meant to be, so a
   * start that does not say refuses to start rather than guessing — a `files_readonly`
   * that guessed `readwrite` is the reviewer editing the tree.
   */
  test("a start that does not name a mode refuses to start", () => {
    const r = Bun.spawnSync(["bun", "run", join(SCRIPTS_DIR, "files.ts")], {
      env: hermeticEnv(),
      stdin: "ignore",
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(r.exitCode, "a start with no --mode must not serve anything").not.toBe(0);
    expect(r.stderr.toString()).toContain("--mode must be given exactly once");
  });

  test("a mode it does not have, and a mode given twice, both refuse", () => {
    const unknown = Bun.spawnSync(["bun", "run", join(SCRIPTS_DIR, "files.ts"), "--mode", "sideways"], {
      env: hermeticEnv(),
      stdin: "ignore",
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(unknown.exitCode).not.toBe(0);
    expect(unknown.stderr.toString()).toContain("is not a mode this server has");

    const twice = Bun.spawnSync(
      ["bun", "run", join(SCRIPTS_DIR, "files.ts"), "--mode", "readwrite", "--mode", "readonly"],
      { env: hermeticEnv(), stdin: "ignore", stdout: "pipe", stderr: "pipe" },
    );
    expect(twice.exitCode).not.toBe(0);
    expect(twice.stderr.toString()).toContain("gave it 2 time(s)");
  });

  test("readwrite offers all six, and readonly the four that read", async () => {
    const names = async (mode: string) =>
      ((await advertised(mode)).result.tools as { name: string }[]).map((tool) => tool.name).sort();
    expect(await names("readwrite")).toEqual(["edit", "glob", "grep", "list", "read", "write"]);
    expect(await names("readonly")).toEqual(["glob", "grep", "list", "read"]);
  });

  /**
   * The second latch: a call to `edit` or `write` on a read-only server is refused by the
   * handler as well as left out of the list, and the answer says which mode it is rather
   * than that no such tool exists — "unknown tool" is true of the advertised list and
   * false about the program, and it invites `write` as the next attempt.
   */
  test("a write is refused in readonly mode, and nothing is written", async () => {
    const root = fixture({ "a.txt": "one\n" });
    for (const attempt of [
      { name: "edit", args: { path: "a.txt", old_string: "one", new_string: "two" } },
      { name: "write", args: { path: "a.txt", content: "two\n" } },
    ]) {
      const r = await call(root, attempt.name, attempt.args, "readonly");
      expect(r.result.isError, attempt.name).toBe(true);
      expect(r.result.content[0].text).toContain("--mode readonly");
    }
    expect(readFileSync(join(root, "a.txt"), "utf8"), "a refused write still wrote").toBe("one\n");
  });

  /**
   * The whole reason this server exists.
   *
   * A read that stops has to say where to start again. Without it an agent changes the
   * number it passed and tries once more -- measured, four reads of one file, because
   * `head: 760` and `head: 40` returned the same amount and nothing said why.
   */
  test("a truncated read names the offset to continue from", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const r = await call(root, "read", { path: "big.txt", offset: 5, limit: 10 });
    const text = r.result.content[0].text;
    expect(r.result.isError).toBe(false);
    expect(text).toContain("lines 5-14 of 40");
    expect(text).toContain("5\tline 5");
    expect(text).toContain("offset: 15");
    // The continuation, in the one argument a call is sure to carry. Every recorded
    // failure of this marker -- #607, #627, #644, #658 -- is a call whose second
    // argument never reached the server, so the marker names a `path` first and the
    // added `offset` second.
    expect(text).toContain('read(path: "big.txt:15")');
  });

  /**
   * The range a caller can always write, because it is the argument it always sends.
   * On #658's reviewer run the offset it meant to pass was absent from the recorded
   * call 11 reads out of 11, and the file was then unreadable past its first chunk.
   */
  test("a read takes its range from the path, so one argument is enough", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const both = (await call(root, "read", { path: "big.txt:5-14" })).result.content[0].text;
    expect(both).toContain("lines 5-14 of 40");
    expect(both).toContain("5\tline 5");
    expect(both).toContain("14\tline 14");

    // One line means "from here on": the same bound as `offset`, so a file is paged by
    // naming the line each time rather than by promising the end of it.
    const open = (await call(root, "read", { path: "big.txt:20" })).result.content[0].text;
    expect(open).toContain("lines 20-40 of 40");
  });

  test("an open-ended range stops where one read stops, and names what continues it", async () => {
    const long = Array.from({ length: 900 }, (_, i) => `line ${i + 1}`).join("\n");
    const root = fixture({ "long.txt": long });
    const text = (await call(root, "read", { path: "long.txt:20" })).result.content[0].text;
    expect(text).toContain(" of 900");
    expect(text).not.toContain("900\tline 900");
    expect(text).toContain('Continue with read(path: "long.txt:');
  });

  test("an offset and limit passed as arguments still win over the range in the path", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const text = (await call(root, "read", { path: "big.txt:5-14", limit: 2 })).result.content[0].text;
    expect(text).toContain("lines 5-6 of 40");
  });

  /**
   * #1060: one line wider than the whole budget.
   *
   * The answer was an empty body with a marker naming the position the caller had just
   * used -- `lines 1-0 of 1` with `Continue with read(path: "min.json:1")` -- so no read
   * ever got past the first character of a minified file, and "there is more" beside
   * nothing at all was the one shape that cannot be acted on. What comes back now is a
   * window of the line's characters, and the marker names the character the next window
   * starts at, in `path` because that is the argument a call is sure to carry.
   */
  test("a line wider than one result comes back in character windows that advance", async () => {
    const line = `{"k":"${"x".repeat(30_000)}"}`;
    const root = fixture({ "min.json": line });

    /** The characters of line 1 an answer carries, and the position it continues at. */
    const window = (text: string) => {
      expect(text).toContain("min.json lines 1-1 of 1");
      const body = text.slice(text.indexOf("\n\n") + 2).split("\n\n[")[0] ?? "";
      const said = /^1\t(.*?)(?: \.\.\. \[line 1 cut for display: characters (\d+)-(\d+) of (\d+)\])?$/s.exec(body);
      expect(said, body.slice(0, 80)).not.toBeNull();
      const [, carried = "", first, , of] = said!;
      const next = /Continue with read\(path: "min\.json:1@(\d+)"\)/.exec(text)?.[1];
      return { chars: carried, cut: first !== undefined, from: first === undefined ? null : Number(first), next: next === undefined ? null : Number(next) };
    };

    const first = window((await call(root, "read", { path: "min.json" })).result.content[0].text);
    // Non-empty, and a real window rather than a promise of one: what the whole budget
    // can afford of the line is here.
    expect(first.chars.length).toBeGreaterThan(1_000);
    expect(first.cut).toBe(true);
    expect(first.from).toBe(1);
    // The marker is a position inside the line, not the one this read was given.
    expect(first.next).toBe(first.chars.length + 1);

    // Following the marker reaches the end of the line, one window at a time, with no
    // position ever repeated -- which is what the old marker did forever.
    let gathered = first.chars;
    let at = first.next;
    const seen = new Set<number>();
    while (at !== null) {
      expect(seen.has(at), `character ${at} was named twice`).toBe(false);
      seen.add(at);
      const step = window((await call(root, "read", { path: `min.json:1@${at}` })).result.content[0].text);
      if (step.from !== null) expect(step.from).toBe(at);
      gathered += step.chars;
      at = step.next;
    }
    expect(gathered).toBe(line);
    // More than one window: a 30,000-character line takes several, which is the point.
    expect(seen.size).toBeGreaterThan(1);
  });

  test("a character position past the end of its line is named, not silently emptied", async () => {
    const root = fixture({ "small.txt": "short\n" });
    const r = await call(root, "read", { path: "small.txt:1@99" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("is past its end");
  });

  test("a file whose name holds a colon is read as named, not as a range", async () => {
    const root = fixture({ "odd:12": "colon in the name\n" });
    const text = (await call(root, "read", { path: "odd:12" })).result.content[0].text;
    expect(text).toContain("colon in the name");
    expect(text).toContain("lines 1-1 of 1");
  });

  test("a range that ends before it starts is an error naming the range", async () => {
    const root = fixture({ "big.txt": NUMBERED });
    const r = await call(root, "read", { path: "big.txt:20-10" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("is not a range");
  });

  test("a read that reaches the end says nothing about continuing", async () => {
    const root = fixture({ "small.txt": "one\ntwo\n" });
    const text = (await call(root, "read", { path: "small.txt" })).result.content[0].text;
    expect(text).toContain("lines 1-2 of 2");
    expect(text).not.toContain("offset:");
  });

  test("an offset past the end is an error, not an empty result", async () => {
    const root = fixture({ "small.txt": "one\n" });
    const r = await call(root, "read", { path: "small.txt", offset: 9 });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("past the end");
  });

  test("grep returns file and line, and says when it stopped early", async () => {
    const root = fixture({ "a.ts": "const x = 1;\nconst wanted = 2;\n", "b.md": "wanted\n" });
    const text = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "*.ts" })).result.content[0].text;
    expect(text).toContain("a.ts:2:");
    // `glob` kept the markdown file out, so its line is not here.
    expect(text).not.toContain("b.md");

    // #1060: stopped by the budget or by `max_matches`, the answer says so either way,
    // and a limit that stopped the search never leaves its count presented as a total.
    const budget = (await call(root, "grep", { pattern: "wanted", path: ".", max_matches: 60 })).result.content[0].text;
    expect(budget.startsWith("2 matching line(s) under")).toBe(true);

    const capped = (await call(root, "grep", { pattern: "wanted", path: ".", max_matches: 1 })).result.content[0].text;
    expect(capped.startsWith("at least 2 matching line(s) under")).toBe(true);
    expect(capped).toContain("max_matches 1 reached");
  });

  /**
   * #918: the count line and the truncation note are two numbers about the same
   * matches, and they have to be the same number. A first matching line wider than the
   * whole output budget used to be dropped with nothing shown in its place, so the
   * answer read "0 matching line(s)" beside "[4 or more further lines]" -- and a caller
   * that believes the 0 takes the search as finished and stops, which is the one thing
   * a grep answer must not say about a pattern that is in the tree.
   *
   * A cut of that line is what the budget can hold, and the count is what the search
   * found rather than what survived the budget: shown lines plus the lines the note
   * says were left out add up to the count line, every time.
   *
   * Which matches survive the budget depends on the order the search reaches them in,
   * and a whole-tree search's visit order is the filesystem's readdir order — on #944
   * that flipped between CI runs on unchanged code and reddened pull requests that did
   * not touch this tool. So the orders are named as `path` operands, which grep visits
   * in argv order, and both are asserted: wide line first exercises the cut, small
   * lines first exercise the note. The count line is the same number under both.
   */
  test("a first match wider than the budget is shown cut, and the count counts the matches", async () => {
    const giant = `wanted=${"x".repeat(9000)}`;
    const root = fixture({
      "big.txt": `${giant}\nplain wanted line\n`,
      "small.txt": "wanted here\nwanted there\n",
    });

    // Wide line first: the budget can still afford the cut, so the over-long line is
    // shown truncated and the three small matches behind it reach the caller.
    const wideFirst = (await call(root, "grep", { pattern: "wanted", path: ["big.txt", "small.txt"] }))
      .result.content[0].text;
    // The four matching lines are in the tree, so four is what the count says -- not the
    // one budget-sized line the search could show.
    expect(wideFirst.startsWith("4 matching line(s) under")).toBe(true);
    expect(wideFirst).toContain("big.txt:1:wanted=");
    expect(wideFirst).toMatch(/\[line truncated for display: showing first 2000 of \d+ chars\]/);
    expect(wideFirst).toContain("big.txt:2:plain wanted line");
    expect(wideFirst).toContain("small.txt:1:wanted here");
    expect(wideFirst).toContain("small.txt:2:wanted there");
    // Nothing was left out, so there is nothing to warn about -- and no empty body.
    expect(wideFirst).not.toContain("further lines");

    // Small lines first: the budget is spent by the time the wide line arrives, so it
    // is dropped rather than cut, and the note is what carries it -- two shown, two in
    // the note, four in the count. The dropped line is never shown and no cut marker
    // appears: this is the shape the flipped walk order produced on CI (#944).
    const smallFirst = (await call(root, "grep", { pattern: "wanted", path: ["small.txt", "big.txt"] }))
      .result.content[0].text;
    expect(smallFirst.startsWith("4 matching line(s) under")).toBe(true);
    expect(smallFirst).toContain("small.txt:1:wanted here");
    expect(smallFirst).toContain("small.txt:2:wanted there");
    expect(smallFirst).toContain("[2 or more further lines.");
    expect(smallFirst).not.toContain("big.txt:1");
    expect(smallFirst).not.toMatch(/\[line truncated for display/);
    const droppedBody = smallFirst.slice(smallFirst.indexOf("\n\n") + 2, smallFirst.indexOf("\n\n["));
    expect(droppedBody.split("\n")).toHaveLength(2);

    // `max_matches` bounds what is shown, and with the cap reached the search itself
    // stopped counting: the count line says "at least" rather than claiming a total.
    const one = fixture({ "big.txt": `${giant}\nplain wanted line\n` });
    const capped = (await call(one, "grep", { pattern: "wanted", path: ".", max_matches: 1 })).result.content[0].text;
    expect(capped.startsWith("at least 2 matching line(s) under")).toBe(true);
    expect(capped).toContain("max_matches 1 reached");
    // One line shown, and the answer says the number above is not the total.
    const body = capped.slice(capped.indexOf("\n\n") + 2, capped.indexOf("\n\n["));
    expect(body.split("\n")).toHaveLength(1);

    // Which is the whole of it: "0" is a thing only the no-match answer says.
    for (const answer of [wideFirst, smallFirst, capped]) expect(answer).not.toContain("0 matching line(s)");
  });

  /**
   * A search whose operands resolve to exactly one file used to answer in bare
   * `1:wanted` lines: GNU grep omits the file name when it has a single file to search,
   * and the argv had no -H to hold it on (#729). The file on every match is the tool's
   * own promise, so it holds however the search got to one file -- a path naming the
   * file, and a path-glob whose walk resolved the same file alone.
   */
  test("a search that comes down to one file still names the file", async () => {
    const root = fixture({ "one.ts": "wanted\n", "other.md": "wanted\n" });

    const named = (await call(root, "grep", { pattern: "wanted", path: "one.ts" })).result.content[0].text;
    expect(named).toContain("one.ts:1:wanted");

    const globbed = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*.ts" })).result.content[0].text;
    expect(globbed).toContain("one.ts:1:wanted");
    expect(globbed).not.toContain("other.md");
  });

  test("a pattern that matches nothing says so rather than failing", async () => {
    const root = fixture({ "a.ts": "nothing here\n" });
    const r = await call(root, "grep", { pattern: "absent", path: "." });
    expect(r.result.isError).toBe(false);
    expect(r.result.content[0].text).toContain("No match");
  });

  /**
   * #1033: `case_sensitive` is optional with a default of true, so the answer to a caller
   * who asked for case-insensitivity and the answer to one who never mentioned it were
   * the same shape — and "No match" reads as the pattern's verdict either way, when all
   * it may mean is that the line is spelled with other capitals. Both ends of the tool
   * name the rule that actually ran, a count line and a no-match line alike.
   */
  test("grep names the case rule it applied, on a match and on a miss", async () => {
    const root = fixture({ "a.ts": "const Wanted = 1;\n" });

    // Default: case-sensitive, so the lowercase pattern is a miss and says which rule
    // made it one.
    const missed = (await call(root, "grep", { pattern: "wanted", path: "." })).result.content[0].text;
    expect(missed).toContain("No match");
    expect(missed).toContain("(case-sensitive)");

    // The same pattern, still the default: the capital is matched and the count line
    // carries the rule.
    const matched = (await call(root, "grep", { pattern: "Wanted", path: "." })).result.content[0].text;
    expect(matched.startsWith("1 matching line(s) under")).toBe(true);
    expect(matched).toContain("(case-sensitive):");
    expect(matched).toContain("a.ts:1:const Wanted = 1;");

    // Asked for case-insensitivity, and the answer says so rather than leaving the
    // caller to remember the argument.
    const folded = (await call(root, "grep", { pattern: "wanted", path: ".", case_sensitive: false })).result.content[0].text;
    expect(folded).toContain("(case-insensitive):");
    expect(folded).toContain("a.ts:1:const Wanted = 1;");
  });

  /**
   * `context` is the lines around each match, on the search itself. It is the one
   * argument of this tool no test covered when #627 was filed, and the one whose
   * absence the #607 report felt: line numbers alone answer where a thing is, not
   * what it reads like, so the caller re-opened the file for every hit.
   */
  test("grep returns the lines around a match when context says so", async () => {
    const root = fixture({
      "one.ts": "keep1\nkeep2\nhit one\nkeep3\nkeep4\n",
      "two.ts": "keep1\nhit two\nkeep2\n",
    });
    const r = await call(root, "grep", { pattern: "hit", path: ["one.ts", "two.ts"], context: 1 });
    expect(r.result.isError).toBe(false);
    const text = r.result.content[0].text;
    expect(text).toContain("line(s), match and context");
    expect(text).toContain("one.ts:3:hit one");
    expect(text).toContain("one.ts-2-keep2");
    expect(text).toContain("one.ts-4-keep3");
    expect(text).toContain("two.ts:2:hit two");
    expect(text).toContain("two.ts-1-keep1");
  });

  /**
   * The refusal for a search that names no place. `path` became required (#1029) because
   * the model that omitted it did so silently, and every such call searched the whole
   * tree: the observed shape was a `path` the caller meant to pass and never emitted.
   * The schema's own message for a missing key is "Invalid input", which reads as a bad
   * value rather than a missing one, so the refusal says what to write instead.
   */
  test("a grep that names no place is refused, and the refusal says to pass path", async () => {
    const root = fixture({ "wanted.ts": "wanted\n" });
    const r = await call(root, "grep", { pattern: "wanted" });
    expect(r.result.isError).toBe(true);
    const text = r.result.content[0].text;
    expect(text).toContain("path");
    // The whole-tree spelling, so a caller looking for one is not left guessing.
    expect(text).toContain('path: "."');
    // And refused rather than answered: nothing was searched behind the missing argument.
    expect(text).not.toContain("wanted.ts:1");
  });

  /**
   * The half the model sees before it calls: the advertised schema lists `path` in
   * `required`, so the constraint reaches it in the tool list rather than only in a
   * refusal after the call.
   */
  test("grep advertises path as required", async () => {
    const tools = (await advertised("readonly")).result.tools as { name: string; inputSchema: any }[];
    const grep = tools.find((tool) => tool.name === "grep")!;
    expect(grep.inputSchema.required).toContain("path");
  });

  /**
   * `path` is required, so the whole-tree search is spelled `path: "."` -- and that
   * spelling is the one the default skips belong to, because it is the one whose volume
   * the caller did not choose. `node_modules/` rows used to reach a call that named no
   * place at all, which was every call the model omitted its optional second argument
   * from: the shape recorded on these reports, and the reason the argument is required
   * now (#1029). A narrower place is searched exactly as named, with no default skip.
   */
  test("a whole-tree search is `path: \".\"`: node_modules and .git skipped, named, and a way back", async () => {
    const root = fixture({
      "wanted.ts": "wanted\n",
      "node_modules/pkg/index.js": "wanted\n",
      ".git/config": "[core]\nwanted\n",
    });
    const scoped = await call(root, "grep", { pattern: "wanted", path: "." });
    expect(scoped.result.isError).toBe(false);
    const text = scoped.result.content[0].text;
    expect(text).toContain("wanted.ts:1:");
    expect(text).not.toContain("node_modules/pkg");
    expect(text).not.toContain(".git/");
    expect(text).toContain("node_modules and .git skipped");

    // `exclude: []` is the way back, and it reads the same on the whole-tree spelling:
    // both directories the default keeps out hold a hit, and both are reached.
    const everything = await call(root, "grep", { pattern: "wanted", path: ".", exclude: [] });
    expect(everything.result.content[0].text).toContain("node_modules/pkg/index.js:1:");
    expect(everything.result.content[0].text).toContain(".git/config:2:");

    // Naming a place binds the search to it, and turns the note and the defaults off:
    // this fixture's package directory holds a hit, and the search that names it finds
    // it -- one place or an array of one, since neither is the whole tree.
    for (const path of ["node_modules", ["node_modules"]]) {
      const named = await call(root, "grep", { pattern: "wanted", path });
      expect(named.result.isError, JSON.stringify(path)).toBe(false);
      const namedText = named.result.content[0].text;
      expect(namedText, JSON.stringify(path)).toContain("node_modules/pkg/index.js:1:");
      expect(namedText, JSON.stringify(path)).not.toContain("skipped");
    }
  });

  /**
   * `path` accepts one place or several, and the advertised schema is an `anyOf` of a
   * string and an array. A model reaching for "several" can send the array serialised
   * — `'["src/one.ts","src/deep"]'` — which the string arm accepts, so the whole text
   * reached `grep` as one path and the error named a file that does not exist. Both
   * spellings have to search the same places.
   */
  test("grep accepts several places, spelled as an array or as its JSON text", async () => {
    const root = fixture({
      "src/one.ts": "wanted\n",
      "src/deep/two.ts": "wanted\n",
      "other/three.ts": "wanted\n",
    });
    const asArray = (await call(root, "grep", { pattern: "wanted", path: ["src/one.ts", "src/deep"] })).result;
    const asText = (await call(root, "grep", { pattern: "wanted", path: '["src/one.ts","src/deep"]' })).result;
    expect(asArray.isError).toBe(false);
    expect(asText.isError).toBe(false);
    expect(asArray.content[0].text).toBe(asText.content[0].text);
    expect(asText.content[0].text).toContain("src/one.ts:1:");
    expect(asText.content[0].text).toContain("src/deep/two.ts:1:");
    expect(asText.content[0].text).not.toContain("other/three.ts");
    // A string that is not a serialised list stays one path, so an ordinary miss still
    // reports a missing file rather than searching something the caller did not name.
    const literal = (await call(root, "grep", { pattern: "wanted", path: "src/nope" })).result;
    expect(literal.isError).toBe(true);
  });

  /**
   * #919: an operand held by another operand was searched twice over -- once as the
   * file it is, once when the recursion of the one holding it reached it -- so the
   * count quietly said more than the tree agreed to, and one match came back under
   * both spellings (`src/one.ts:1` from its own operand, `./src/one.ts:1` from the
   * recursion). The question the count answers is what the named places resolve to,
   * so each file is searched once and the count agrees with shell grep over the same
   * resolution.
   */
  test("an operand contained in another operand is searched once, not twice over", async () => {
    const root = fixture({
      "src/one.ts": "wanted\nalso wanted\n",
      "src/deep/two.ts": "wanted\n",
      "top.ts": "wanted\n",
    });
    // File beside the directory holding it: every match exactly one line, under the
    // spelling the recursion produces, whichever operand named it.
    const text = (await call(root, "grep", { pattern: "wanted", path: ["src/one.ts", "."] })).result
      .content[0].text;
    expect(text.startsWith("4 matching line(s) under")).toBe(true);
    for (const line of ["src/one.ts:1:", "src/one.ts:2:", "src/deep/two.ts:1:", "top.ts:1:"]) {
      expect(text.split("\n").filter((row: string) => row.includes(line)), line).toHaveLength(1);
    }

    // The count is the count the same resolution reaches when handed to shell grep:
    // the operands name one union of places, and that union holds four lines.
    const shelled = Bun.spawnSync(
      ["grep", "-E", "-n", "-H", "-I", "-r", "-e", "wanted", "--", "."],
      { cwd: root, stdout: "pipe", stderr: "pipe" },
    );
    const shellLines = shelled.stdout.toString().split("\n").filter((row) => row.length > 0);
    expect(shellLines, shellLines.join("\n")).toHaveLength(4);

    // A directory held by another directory is the same double, and here both
    // spellings agree (the recursion from `src` spells the file as the operand
    // did, `src/deep/two.ts:` twice over): the subtree is searched once.
    const held = (await call(root, "grep", { pattern: "wanted", path: ["src/deep", "src"] })).result
      .content[0].text;
    expect(held.startsWith("3 matching line(s) under")).toBe(true);
    expect(held.split("\n").filter((row: string) => row.includes("src/deep/two.ts:1:"))).toHaveLength(1);

    // A miss the drop would have hidden stays an error naming the miss: the drop is
    // for operands the traversal reaches, not for places that are not there, and
    // the single-path error shape below stays for this one (#922 review).
    const absent = await call(root, "grep", { pattern: "wanted", path: ["src/nope", "."] });
    expect(absent.result.isError).toBe(true);
    expect(absent.result.content[0].text).toContain("src/nope");

    // A file named directly from inside a directory the skip flags carve out stays
    // searched: --exclude-dir stops the descent at that name, and --exclude tests
    // the file's own, so the hold did not reach it and the operand is what does.
    const carved = fixture({
      "node_modules/pkg/index.js": "wanted\n",
      "top.ts": "wanted\n",
    });
    const guarded = (await call(carved, "grep", {
      pattern: "wanted",
      path: ["node_modules/pkg/index.js", "."],
      exclude: ["node_modules"],
    })).result.content[0].text;
    expect(guarded.startsWith("2 matching line(s) under")).toBe(true);
    expect(guarded).toContain("node_modules/pkg/index.js:1:");
    expect(guarded).toContain("top.ts:1:");
  });

  test("glob finds files by path and grep finds them by content", async () => {
    const root = fixture({ "src/one.ts": "alpha\n", "src/deep/two.ts": "beta\n", "notes.md": "alpha\n" });
    const text = (await call(root, "glob", { pattern: "src/**/*.ts" })).result.content[0].text;
    expect(text).toContain("src/one.ts");
    expect(text).toContain("src/deep/two.ts");
    expect(text).not.toContain("notes.md");
  });

  // #723, twice in one run: a glob with a path in it (the `src/**/*.ts` spelling)
  // never reached a single file -- `--include` matches file names, not paths, so the
  // glob read as "files named like that", named none, and the search answered No
  // match for a pattern that was in fact there. The path form is resolved before
  // grep runs, the way the `glob` tool reads the same spelling, so a hit found by
  // `glob` is found by `grep` under the same glob. (The spelling is written out
  // here in line comments: inside a block comment it closes with the same
  // `*/` a globstar is made of.)
  test("a glob with a path in it matches whole paths, the way glob does", async () => {
    const root = fixture({
      "src/one.ts": "wanted\n",
      "src/deep/two.ts": "wanted\n",
      "other/three.ts": "wanted\n",
      "tests/four.ts": "wanted\n",
    });
    // The spelling #723 was filed with, and the shorter one a caller reaches for
    // next: both mean every file under src, and neither touches the other trees.
    for (const glob of ["src/**/*.ts", "src/**"]) {
      const text = (await call(root, "grep", { pattern: "wanted", path: ".", glob })).result.content[0].text;
      expect(text, glob).toContain("src/one.ts:1:");
      expect(text, glob).toContain("src/deep/two.ts:1:");
      expect(text, glob).not.toContain("other/three.ts");
      expect(text, glob).not.toContain("tests/four.ts");
    }

    // Naming the directory does not strip the prefix its spelling carries: the
    // pattern is read as a whole path either way. One glob then holds several
    // places without naming them twice.
    const prefixed = (await call(root, "grep", { pattern: "wanted", glob: "**/*.ts", path: ["src", "tests"] })).result
      .content[0].text;
    expect(prefixed).toContain("src/one.ts:1:");
    expect(prefixed).toContain("src/deep/two.ts:1:");
    expect(prefixed).toContain("tests/four.ts:1:");
    expect(prefixed).not.toContain("other/three.ts");
  });

  // #2307: `--include` and `--exclude` do not expand braces, so `*.{ts,md}` named no
  // file and answered No match, or left out nothing.
  test("a name glob with braces searches every alternative and nothing else", async () => {
    const root = fixture({
      "one.ts": "wanted\n",
      "deep/two.md": "wanted\n",
      "three.js": "wanted\n",
    });
    const text = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "*.{ts,md}" })).result
      .content[0].text;
    expect(text).toContain("one.ts:1:");
    expect(text).toContain("deep/two.md:1:");
    expect(text).not.toContain("three.js");
  });

  test("an exclude with braces leaves out every alternative, files and directories alike", async () => {
    const root = fixture({
      "one.ts": "wanted\n",
      "deep/two.md": "wanted\n",
      "three.js": "wanted\n",
      "dist/four.js": "wanted\n",
      "build/five.js": "wanted\n",
    });
    const text = (await call(root, "grep", { pattern: "wanted", path: ".", exclude: ["*.{ts,md}", "{dist,build}"] }))
      .result.content[0].text;
    expect(text.startsWith("1 matching line(s) under")).toBe(true);
    expect(text).toContain("three.js:1:");
  });

  /**
   * #728: `dot: false` made every wildcard stop at hidden trees, and the miss was the
   * quiet kind -- a double-star glob for SKILL.md answered 9 where the tree held 20,
   * and only the count betrayed it. Hidden directories are matched now, and the one
   * that stays out is `.git`: the scan does pass over it, and the results are
   * filtered -- a pattern spelled at `.git` answers the contract instead of walking
   * its history, and naming `.git` as the place finds nothing either (#730 review).
   */
  test("a wildcard reaches hidden directories, and .git is filtered out of every answer", async () => {
    const named = ".github/atomaton/skills/security/atomaton-surface/SKILL.md";
    const root = fixture({
      [named]: "# atomaton-surface\n",
      "src/content/skills/project/conventions/SKILL.md": "# conventions\n",
      "src/content/skills/writing/japanese/SKILL.md": "# japanese\n",
      // Hidden but not .git -- a hidden file a wildcard matches is an answer, not a miss.
      "src/.hidden.txt": "found\n",
      // A directory merely named like .git is content, not history: the test is on
      // whole segments. Its neighbour under a directory actually named .git is not.
      "vendor/.git-somewhere/config": "found\n",
      "vendor/.git/config": "[core]\n",
      ".git/config": "[core]\n",
      ".git/HEAD": "ref: refs/heads/main\n",
      ".git/hooks/pre-commit.sample": "sample\n",
    });
    const wildcard = (await call(root, "glob", { pattern: "**/SKILL.md" })).result.content[0].text;
    const literal = (await call(root, "glob", { pattern: ".github/atomaton/skills/security/*/SKILL.md" })).result
      .content[0].text;
    // The hidden copy found by `**` is the one found by spelling the hidden path --
    // one walk answering both spellings, not two tools disagreeing about the tree.
    expect(wildcard).toContain(named);
    expect(literal).toContain(named);
    expect(wildcard).toContain("src/content/skills/project/conventions/SKILL.md");

    const everything = (await call(root, "glob", { pattern: "**/*" })).result.content[0].text;
    expect(everything).toContain("src/.hidden.txt");
    // Close in name, different verdicts: `.git-somewhere` is a whole segment of its
    // own and stays; the entries under a directory named `.git`, at any depth, go.
    expect(everything).toContain("vendor/.git-somewhere/config");
    expect(everything).not.toContain("vendor/.git/config");
    expect(everything).not.toContain(".git/");
    expect((await call(root, "glob", { pattern: ".git/config" })).result.content[0].text).toBe(
      `No file matches .git/config under ${root}.`,
    );
    // Naming .git as the place reaches nothing either (#730 review): the scan spells
    // hits relative to the root there, so the drop has to test the path each hit
    // resolves to, not the hit -- `config` carries no segment, `.git/config` does.
    expect((await call(root, "glob", { pattern: "**/*", path: ".git" })).result.content[0].text).toBe(
      "No file matches **/* under .git.",
    );
  });

  /**
   * #728 on grep's side: the path-shaped glob walked with `dot: false` too, so the
   * tree the name branch searched could be silently halved by the spelling of a glob.
   * Hidden trees are walked now, and the skips are what hold `.git` out -- including
   * `exclude: []`, which is the way back everywhere and no longer depends on which
   * branch the glob took.
   */
  test("a path-shaped glob reaches hidden trees, under the same skips as the name branch", async () => {
    const root = fixture({
      "src/one.ts": "wanted\n",
      ".github/atomaton/rules/one.json": "wanted\n",
      ".github/atomaton/rules/two.json": "wanted\n",
      ".git/config": "[core]\nwanted-in-git\n",
      ".git/HEAD": "ref\n",
    });
    const hidden = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*.json" })).result.content[0].text;
    expect(hidden).toContain(".github/atomaton/rules/one.json:1:");
    expect(hidden).toContain(".github/atomaton/rules/two.json:1:");

    // Whole tree, no skips asked: .git holds a hit, and it is not in the answer ---
    // the walk applies the same names the flags apply on the name branch.
    const whole = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*" })).result.content[0].text;
    expect(whole).toContain(".github/atomaton/rules/one.json:1:");
    expect(whole).toContain("src/one.ts:1:");
    expect(whole).not.toContain(".git/");

    // `exclude: []` is the documented way back, and it reads the same both ways.
    const back = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "**/*", exclude: [] })).result.content[0].text;
    expect(back).toContain(".git/config:2:");
  });

  /**
   * The two ways a file-filtered search can come back empty, each saying which of
   * the two emptied it: no file the glob names -- that answer names the glob, and
   * never uses the No match wording a caller reads as the pattern's verdict -- or
   * files it names that every skip set removed, named with the way back.
   */
  test("an empty file filter says the glob is the empty part, not the pattern", async () => {
    const root = fixture({ "src/one.ts": "wanted\n", "node_modules/pkg/two.ts": "wanted\n" });

    const nothing = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "nope/**/*.ts" })).result;
    expect(nothing.isError).toBe(false);
    expect(nothing.content[0].text).toContain("No file under");
    expect(nothing.content[0].text).toContain("nope/**/*.ts");
    expect(nothing.content[0].text).not.toContain("No match for");

    // Both defaults name themselves here: the only matches the glob had were the
    // ones the default skips took away. The pattern ran over zero files either way.
    const allSkipped = (await call(root, "grep", { pattern: "wanted", path: ".", glob: "node_modules/**/*.ts" })).result
      .content[0].text;
    expect(allSkipped).toContain("skipped");
    expect(allSkipped).toContain("node_modules and .git skipped");
    expect(allSkipped).not.toContain("No match for");
  });

  /**
   * Ambiguity is refused rather than resolved: a caller that meant the second one has
   * no way to say so, and an edit made to the wrong line is found much later than an
   * error.
   */
  test("edit refuses text that appears more than once", async () => {
    const root = fixture({ "a.ts": "let x = 1;\nlet x = 1;\n" });
    const r = await call(root, "edit", { path: "a.ts", old_string: "let x = 1;", new_string: "let y = 2;" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("appears 2 times");

    const all = await call(root, "edit", {
      path: "a.ts", old_string: "let x = 1;", new_string: "let y = 2;", replace_all: true,
    });
    expect(all.result.isError).toBe(false);
    expect(readFileSync(join(root, "a.ts"), "utf8")).toBe("let y = 2;\nlet y = 2;\n");
  });

  test("edit refuses text that is not there", async () => {
    const root = fixture({ "a.ts": "let x = 1;\n" });
    const r = await call(root, "edit", { path: "a.ts", old_string: "absent", new_string: "x" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("not in");
  });

  /**
   * A replacement is text, not a template. `String.prototype.replace` reads `$&`,
   * `` $` ``, `$'` and `$$` in a string replacement as patterns -- the whole match,
   * the text before it, the text after it, a dollar -- and a comment explaining
   * replacement patterns is exactly when an editor writes one. Observed on the
   * customer-doc skill: an edit whose `new_string` mentioned those sequences, sent
   * with no error, grew the file from 41 lines to 1436 -- the match, its before and
   * its after, injected at the match. The single-occurrence path goes through a
   * function, whose return value is taken literally.
   */
  test("edit keeps the replacement patterns in new_string literal", async () => {
    const root = fixture({ "a.ts": "alpha beta gamma\n" });
    const r = await call(root, "edit", {
      path: "a.ts",
      old_string: "beta",
      new_string: "beta ($& $` $' $$)",
    });
    expect(r.result.isError).toBe(false);
    expect(readFileSync(join(root, "a.ts"), "utf8")).toBe("alpha beta ($& $` $' $$) gamma\n");
  });

  /** `replace_all` joined literally already; the invariant is pinned so it stays so. */
  test("replace_all keeps the same sequences literal too", async () => {
    const root = fixture({ "a.ts": "beta\nbeta\n" });
    const r = await call(root, "edit", {
      path: "a.ts",
      old_string: "beta",
      new_string: "$& $' $$",
      replace_all: true,
    });
    expect(r.result.isError).toBe(false);
    expect(readFileSync(join(root, "a.ts"), "utf8")).toBe("$& $' $$\n$& $' $$\n");
  });

  test("write creates the directories above the file", async () => {
    const root = fixture({});
    const r = await call(root, "write", { path: "a/b/c.txt", content: "made" });
    expect(r.result.isError).toBe(false);
    expect(readFileSync(join(root, "a/b/c.txt"), "utf8")).toBe("made");
  });

  /**
   * The containment the official server gave by being handed one directory. `../`
   * resolves before the comparison, so walking out is refused rather than followed.
   */
  test("a path outside the roots is refused and says what is allowed", async () => {
    const root = fixture({ "a.ts": "x\n" });
    const r = await call(root, "read", { path: "../../../etc/passwd" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
  });

  /**
   * `../` is the escape the lexical check does catch. A symlink is the one it does not:
   * the argument is spelled inside the tree, and the file it opens is not. Both places
   * here are ordinary directories under tmpdir; only one of them is where the server
   * was started.
   */
  function linkInside(root: string, name: string, target: string): void {
    const at = join(root, name);
    mkdirSync(dirname(at), { recursive: true });
    symlinkSync(target, at);
  }

  test("a symlink inside the tree cannot read a file outside it", async () => {
    const elsewhere = fixture({ "secret.txt": "not for this tree\n" });
    const root = fixture({ "a.ts": "x\n" });
    linkInside(root, "escape", elsewhere);

    const r = await call(root, "read", { path: "escape/secret.txt" });
    expect(r.result.isError).toBe(true);
    const text = r.result.content[0].text;
    expect(text).toContain("outside the directories");
    // The root is named as the reach check resolved it, which is the same string as
    // `root` everywhere the tmpdir is not itself behind a link (macOS: /var).
    expect(text).toContain(realpathSync(root));
  });

  /** The same escape through a link to the file itself, plainly named. */
  test("a symlink inside the tree cannot edit a file outside it", async () => {
    const elsewhere = fixture({ "target.txt": "original\n" });
    const root = fixture({});
    linkInside(root, "escape.txt", join(elsewhere, "target.txt"));

    const r = await call(root, "edit", { path: "escape.txt", old_string: "original", new_string: "changed" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
    expect(readFileSync(join(elsewhere, "target.txt"), "utf8")).toBe("original\n");
  });

  /**
   * The case the resolved tail exists for: nothing of the named file is there yet, so
   * the link is above it and only the canonicalized parent can tell where the new file
   * would land. Nothing may be created on the other side of the refusal.
   */
  test("a symlink inside the tree cannot write a new file outside it", async () => {
    const elsewhere = fixture({});
    const root = fixture({});
    linkInside(root, "escape", elsewhere);

    const r = await call(root, "write", { path: "escape/new/deep.txt", content: "made" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
    expect(existsSync(join(elsewhere, "new"))).toBe(false);
  });

  /** Resolution must not break the links that stay inside the tree. */
  test("a symlink that points inside the tree still reads", async () => {
    const root = fixture({ "real/notes.txt": "reachable\n" });
    linkInside(root, "alias", join(root, "real"));

    const r = await call(root, "read", { path: "alias/notes.txt" });
    expect(r.result.isError).toBe(false);
    expect(r.result.content[0].text).toContain("reachable");
  });

  /**
   * A link whose target is not there yet: the one shape a write could follow out.
   * `realpathSync` refuses it — there is no file to resolve — and a check that reads
   * that refusal as "not there" hands the link back unchanged as a tail component.
   * `writeFileSync` then follows it and creates the outside file, so the case above,
   * whose link points at a directory that does exist, passes while this one escapes.
   */
  test("a dangling symlink inside the tree cannot write the file outside it names", async () => {
    const elsewhere = fixture({});
    const root = fixture({});
    linkInside(root, "trap", join(elsewhere, "created.txt"));

    const r = await call(root, "write", { path: "trap", content: "made" });
    expect(r.result.isError).toBe(true);
    expect(r.result.content[0].text).toContain("outside the directories");
    expect(existsSync(join(elsewhere, "created.txt"))).toBe(false);

    // A target spelled from the link's own directory is the same answer: the one
    // relative spelling cannot be allowed to be the way around an absolute one.
    linkInside(root, "trap-rel", relative(root, join(elsewhere, "also.txt")));
    const spelled = await call(root, "write", { path: "trap-rel", content: "made" });
    expect(spelled.result.isError).toBe(true);
    expect(existsSync(join(elsewhere, "also.txt"))).toBe(false);
  });
});

describe("mcp/search.ts", () => {
  /**
   * This server used to be the one with no test at all.
   *
   * It imported `@huggingface/transformers` at module scope, so starting it cost the
   * import before it answered anything: the suite went from 42s to 3m28s and still
   * timed out. The note that stood here said to delete it if the import ever became
   * lazy. It has -- `loadRerankerOnce` imports the package when a search actually
   * reranks -- and starting the server now takes about a second.
   *
   * What this covers is that it starts and advertises what it should. Its own logic,
   * ranking and chunk selection, is pure and tested in `shared/bm25.ts`.
   */
  test("starts without loading the reranker, and advertises both searches", async () => {
    const r = await sendRequest("search.ts", { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} });
    const names = r.result.tools.map((t: { name: string }) => t.name);
    expect(names).toContain("search_code");
    expect(names).toContain("search_issues");
  });

  /**
   * `initialize` must not wait on the model host. The preload starts after the
   * handshake, so an endpoint that accepts the connection and never answers (a
   * silent local socket here) cannot delay it. Where `@huggingface/transformers` is
   * not installed the import fails fast and this proves the handshake only; the
   * silent-endpoint hang itself was measured separately, in the PR body.
   */
  test("initialize answers within seconds while the model host never responds", async () => {
    const { createServer } = await import("node:net");
    const silent = createServer(() => {});
    await new Promise<void>((r) => silent.listen(0, "127.0.0.1", r));
    try {
      const port = (silent.address() as { port: number }).port;
      const started = Date.now();
      const r = await sendRequest("search.ts", INIT_REQUEST, { HF_ENDPOINT: `http://127.0.0.1:${port}` });
      expect(r.result.serverInfo.name).toBe("atomaton-search-mcp");
      expect(Date.now() - started).toBeLessThan(4000);
    } finally {
      silent.close();
    }
  });

  /**
   * `limit`'s description and its validation said different things.
   *
   * The prose promised "At most 20: … so a larger number returns 20" — a clamped
   * answer — and the schema refuses one instead, so a caller that read the prose and
   * asked for 30 got a tool error where the description had promised 20 results. The
   * numbers were typed into both places separately; they are now published from the
   * constants the handler uses, and this holds the two halves together (#1064).
   */
  test("search_issues advertises the limit it actually enforces", async () => {
    const r = await sendRequest("search.ts", { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    const limit = r.result.tools.find((t: { name: string }) => t.name === "search_issues").inputSchema.properties.limit;
    expect(limit.maximum).toBe(20);
    expect(limit.description).toContain("Defaults to 3");
    expect(limit.description).toContain("At most 20");
    expect(limit.description).not.toContain("returns 20");
  });

  /**
   * The index's end to end: a fetched issue, a save to a real git remote, and the
   * report that runs when the save fails.
   *
   * Nothing of `loadIndex` is tested above this, and the failure that reached the
   * issue (#849) lived exactly here: a save that answered a boolean and threw the
   * git output away, so a search could say "could not save" with no cause behind it,
   * repeatedly, and nothing anywhere to read. These tests hold the two halves of
   * that: a failing save's report carries the git reason, and a working save says
   * nothing -- with the index actually on the branch, so a report is not a stand-in
   * for a write.
   */
  const RUNS_AS_ROOT = process.getuid?.() === 0;

  function searchIndexFixture(): { root: string; remote: string; work: string } {
    const root = mkdtempSync(join(tmpdir(), "atomaton-search-index-"));
    const remote = join(root, "remote.git");
    const work = join(root, "work");
    git(root, "init", "--quiet", "--bare", "--initial-branch=main", remote);
    git(root, "clone", "--quiet", `file://${remote}`, work);
    git(work, "config", "user.email", "test@example.com");
    git(work, "config", "user.name", "Test");
    return { root, remote, work };
  }

  /** This server's GitHub only: one issue with no conversation, one empty comment page. */
  function fakeIssueEnv(): { env: Record<string, string>; remove: () => void } {
    const rules = [
      {
        match: ["repos/owner/repo/issues?state"],
        stdout: JSON.stringify([
          {
            number: 1,
            title: "search index fixture",
            body: "a body about saving",
            state: "open",
            updated_at: "2026-12-01T00:00:00Z",
          },
        ]),
      },
      { match: ["repos/owner/repo/issues/comments"], stdout: JSON.stringify([]) },
    ];
    const dir = mkdtempSync(join(tmpdir(), "atomaton-search-gh-"));
    return { env: fakeGhEnv(dir, rules, join(dir, "gh.log")), remove: () => rmSync(dir, { recursive: true, force: true }) };
  }

  /**
   * One `search_code` / `search_issues` call against a real search server, with every
   * line both channels produce kept: reports arrive as their own
   * `notifications/message` frames, and the restore side of the save reaches stderr as
   * log lines.
   *
   * `notifications/initialized` is part of the protocol every run speaks and no
   * other test sends so far: without it the server holds every report, so the
   * thing this test asks for never reaches the wire.
   */
  function searchCall(
    cwd: string,
    env: Record<string, string>,
    tool: string,
    args: Record<string, unknown>,
    timeoutMs = 15000,
  ): Promise<{ stdout: string; stderr: string }> {
    // Reranking is off unless a test says otherwise. These tests are about the index and
    // its errors, and a server that loads the 544MB model on start answers when the
    // network and the cache allow it: the same test passed or hit its limit by machine.
    const configDir = makeConfigDir({ tools: { servers: { search: { settings: { reranker_model: "none" } } } } });
    return new Promise<{ stdout: string; stderr: string }>((resolve, reject) => {
      const child = spawn(
        "bun",
        ["run", `${SCRIPTS_DIR}/search.ts`],
        { env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ATOMATON_MACHINERY_ROOT: configDir, ...env }, cwd },
      );
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (d) => (stdout += d.toString()));
      child.stderr.on("data", (d) => (stderr += d.toString()));
      const resultArrived = () =>
        stdout
          .split("\n")
          .some((line) => {
            try {
              const frame = JSON.parse(line) as { id?: number; result?: unknown };
              return frame.id === 2 && frame.result !== undefined;
            } catch {
              return false;
            }
          });
      const timer = setTimeout(() => {
        child.kill();
        reject(new Error(`search server timed out after ${timeoutMs}ms\nstdout: ${stdout}\nstderr: ${stderr}`));
      }, timeoutMs);
      child.stdout.on("data", () => {
        if (resultArrived()) {
          clearTimeout(timer);
          child.kill();
          resolve({ stdout, stderr });
        }
      });
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: INIT_PARAMS }) + "\n");
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
      child.stdin.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 2,
          method: "tools/call",
          params: { name: tool, arguments: args },
        }) + "\n",
      );
    }).finally(() => removeTemp(configDir));
  }

  /** The `tools/call` answer as the caller receives it: the flag, and the text. */
  function callResult(stdout: string): { isError?: boolean; text: string } {
    for (const line of stdout.split("\n")) {
      if (!line.trim()) continue;
      let frame: { id?: number; result?: { isError?: boolean; content?: { text?: string }[] } };
      try {
        frame = JSON.parse(line);
      } catch {
        continue;
      }
      if (frame.id === 2 && frame.result !== undefined) {
        return { isError: frame.result.isError, text: (frame.result.content ?? []).map((c) => c.text ?? "").join("\n") };
      }
    }
    throw new Error(`no tools/call response arrived:\n${stdout}`);
  }

  function searchIssuesCall(
    cwd: string,
    env: Record<string, string>,
    timeoutMs = 15000,
  ): Promise<{ stdout: string; stderr: string }> {
    return searchCall(cwd, env, "search_issues", { query: "what does the fixture issue say", limit: 3 }, timeoutMs);
  }

  /** The directories a bare remote's push writes into, each a dir-unwritable target. */
  function writeLockedDirectories(remote: string): string[] {
    return [remote, join(remote, "objects"), join(remote, "objects", "pack"), join(remote, "refs"), join(remote, "refs", "heads")];
  }

  test.skipIf(RUNS_AS_ROOT)(
    "saves the index when the remote takes it, and reports nothing",
    async () => {
      const { root, remote, work } = searchIndexFixture();
      const gh = fakeIssueEnv();
      try {
        const { stdout, stderr } = await searchIssuesCall(work, gh.env);

        expect(stdout, "a save that worked is not a report the run should read past").not.toContain(
          "could not save the search index",
        );
        expect(stderr, "the first save happens into a branch that is not on origin yet; logged, not reported").toContain(
          "no stored index",
        );
        git(work, "fetch", "--quiet", "origin", "atomaton-index");
        expect(
          git(remote, "ls-tree", "-r", "atomaton-index"),
          "the index is on its own branch, described by one file and held in another",
        ).toContain("issue-index-0.json");
        expect(
          git(work, "log", "--format=%cE:%s", "-1", "origin/atomaton-index"),
          "the index commit is written the way the machinery writes every commit",
        ).toBe("action@github.com:atomaton: issue search index (1 issues)");

        const again = await searchIssuesCall(work, gh.env);
        expect(again.stderr, "what was saved is what the next server starts from").toContain(
          "since 2026-12-01T00:00:00Z",
        );
      } finally {
        gh.remove();
        removeTemp(root);
      }
    },
    60_000,
  );

  test.skipIf(RUNS_AS_ROOT)(
    "names the git call that failed when the index cannot be pushed",
    async () => {
      const { root, remote, work } = searchIndexFixture();
      const gh = fakeIssueEnv();
      // A remote that answers reads but refuses writes -- one of the several cases
      // the boolean return could not tell apart from the others.
      const locked = writeLockedDirectories(remote);
      try {
        for (const dir of locked) chmodSync(dir, 0o555);
        const { stdout } = await searchIssuesCall(work, gh.env);

        expect(stdout, "the report carries the git reason, so the cause is readable from the thread").toContain(
          "could not save the search index; every search from here rebuilds it (could not push",
        );
      } finally {
        for (const dir of locked) chmodSync(dir, 0o755);
        gh.remove();
        removeTemp(root);
      }
    },
    60_000,
  );

  /**
   * #1063. Three ways this server can fail to search, and every one of them used to
   * arrive as an ordinary result: `git ls-files` that did not run and a tree the index
   * keeps nothing from both came back as "No tracked source files were found, so there
   * is nothing to search", and a server started without a repository answered
   * "GITHUB_REPOSITORY is unset, so there is no repository to search". Read as results,
   * those are claims about the code and the issues that nothing had established — the
   * shape of answer an agent goes on to repeat as fact.
   *
   * What the last two assertions in each test hold is the distinction the fix was for:
   * the two code paths say different things, because a tree that could not be listed and
   * a tree whose every file the index excludes send the reader to different remedies.
   */
  test("a git ls-files that fails is an error, not a repository with nothing in it", async () => {
    // A directory no git repository encloses, so `git ls-files` exits non-zero.
    const dir = mkdtempSync(join(tmpdir(), "atomaton-search-norepo-"));
    try {
      const { stdout } = await searchCall(dir, {}, "search_code", { query: "how does a run decide the base branch" });
      const answer = callResult(stdout);

      expect(answer.isError, "nothing was searched, so this may not read as a search that found nothing").toBe(true);
      expect(answer.text).toContain("could not list the tracked files");
      expect(answer.text, "git's own words, so the cause is readable from the thread").toContain("not a git repository");
      expect(answer.text, "the reader is sent to something that works").toContain("grep");
      expect(answer.text, "the other code failure has its own sentence").not.toContain("found nothing to index");
    } finally {
      removeTemp(dir);
    }
  }, 60_000);

  test("a tracked set the index keeps nothing from is an error, not absent source", async () => {
    // `git ls-files` answers 0 here and lists nothing: the tree is empty, or everything
    // in it is excluded. Nothing was ranked either way.
    const { root, work } = searchIndexFixture();
    try {
      const { stdout, stderr } = await searchCall(work, {}, "search_code", {
        query: "how does a run decide the base branch",
      });
      const answer = callResult(stdout);

      expect(answer.isError).toBe(true);
      expect(answer.text).toContain("found nothing to index");
      expect(answer.text, "the reader is sent to something that works").toContain("grep");
      expect(stderr, "ls-files did answer, which is what separates this from the failure above").toContain(
        "code index: 0 files, 0 passages",
      );
      expect(answer.text).not.toContain("could not list the tracked files");
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  test("a server with no repository configured is an error, not an empty result", async () => {
    // No `gh` fixture: the refusal has to come before anything reaches GitHub, which is
    // also what makes this one cheap to assert.
    const { stdout } = await searchCall(process.cwd(), { GITHUB_REPOSITORY: "" }, "search_issues", {
      query: "why does a branch get created at the first commit",
    });
    const answer = callResult(stdout);

    expect(answer.isError).toBe(true);
    expect(answer.text).toContain("GITHUB_REPOSITORY");
    expect(answer.text, "the way in while this server cannot search").toContain("list_issues");
  }, 60_000);

  test("an issue index that holds nothing is an error, not a repository with no issues", async () => {
    const { root, work } = searchIndexFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-search-empty-"));
    const env = fakeGhEnv(dir, [{ match: ["repos/owner/repo/issues"], stdout: "[]" }], join(dir, "gh.log"));
    try {
      const { stdout } = await searchCall(work, env, "search_issues", {
        query: "why does a branch get created at the first commit",
      });
      const answer = callResult(stdout);

      expect(answer.isError).toBe(true);
      expect(answer.text).toContain("issue index holds no issues");
      expect(answer.text, "the alternative, since an empty index is not an answer").toContain("list_issues");
    } finally {
      removeTemp(dir);
      removeTemp(root);
    }
  }, 60_000);

  /**
   * The other side of the boundary: a search that RAN is an ordinary answer. This is the
   * same fixture `a tracked set the index keeps nothing from` fails on, with one
   * indexable file added — which is the whole difference between "nothing was searched"
   * and a result.
   */
  test("a search that ran is an ordinary answer, not an error", async () => {
    const { root, work } = searchIndexFixture();
    const query = "how does a run decide the base branch for a stacked pull request";
    try {
      // One file, whose words are the question's words: the index is built, the search
      // runs, and what comes back is a result rather than a failure.
      writeFileSync(join(work, "branch.ts"), `/** ${query} */\nexport const stackedPrBase = "atomaton";\n`);
      git(work, "add", "branch.ts");
      git(work, "-c", "user.email=t@example.com", "-c", "user.name=T", "commit", "-q", "-m", "fixture");

      const { stdout } = await searchCall(work, {}, "search_code", { query });
      const answer = callResult(stdout);

      expect(answer.isError, answer.text).toBeFalsy();
      expect(answer.text, "a search that ran says what it found").toContain("branch.ts");
      expect(answer.text).not.toContain("nothing was searched");
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  /**
   * `reranker_model: none` is how a repository says it wants no 544MB download. The
   * server then never starts a load -- the load's first log line is the cache directory
   * -- and a search is a result, not a "reranking failed" warning.
   */
  test("a repository with no reranker configured never loads one", async () => {
    const { root, work } = searchIndexFixture();
    const query = "how does a run decide the base branch for a stacked pull request";
    try {
      writeFileSync(join(work, "branch.ts"), `/** ${query} */\nexport const stackedPrBase = "atomaton";\n`);
      git(work, "add", "branch.ts");
      git(work, "-c", "user.email=t@example.com", "-c", "user.name=T", "commit", "-q", "-m", "fixture");

      const { stdout, stderr } = await searchCall(work, {}, "search_code", { query });

      expect(callResult(stdout).text, "the search still answers").toContain("branch.ts");
      expect(stderr, "a load that started would have logged where it caches").not.toContain("model cache:");
      expect(stdout, "nothing failed to rerank, because nothing tried").not.toContain("reranking failed");
    } finally {
      removeTemp(root);
    }
  }, 60_000);

  /**
   * A model that takes 100s to load, and a server whose timers run 100 times fast.
   * `shared-load.test.ts` holds the waiting itself; this holds that each tool goes
   * through it, which a wait of its own written in `search.ts` would not.
   *
   * No `notifications/initialized` is sent, so nothing is preloaded and the first
   * call is what starts the load.
   */
  const SLOW_MODEL = `
    import { plugin } from "bun";
    const real = globalThis.setTimeout;
    globalThis.setTimeout = (fn, ms = 0, ...args) => real(fn, ms / 100, ...args);
    const later = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 100_000));
    const tokenizer = (queries) => queries;
    const model = async (inputs) => {
      console.error("fake model scored");
      return { logits: { tolist: () => inputs.map(() => [0]) } };
    };
    plugin({
      name: "slow-model",
      setup(build) {
        build.module("@huggingface/transformers", () => ({
          loader: "object",
          exports: {
            env: {},
            AutoTokenizer: { from_pretrained: () => (console.error("fake load started"), later(tokenizer)) },
            AutoModelForSequenceClassification: { from_pretrained: async () => model },
          },
        }));
      },
    });
  `;

  test.each(["search_code", "search_issues"])(
    "%s waits past 45s for the model, and a second call shares that load",
    async (tool) => {
      const { root, work } = searchIndexFixture();
      const gh = fakeIssueEnv();
      const query = "how does a run decide the base branch for a stacked pull request";
      const configDir = makeConfigDir({ tools: { servers: { search: { settings: { reranker_model: "fake" } } } } });
      try {
        writeFileSync(join(work, "branch.ts"), `/** ${query} */\nexport const stackedPrBase = "atomaton";\n`);
        git(work, "add", "branch.ts");
        git(work, "commit", "-q", "-m", "fixture");
        const preload = join(root, "slow-model.js");
        writeFileSync(preload, SLOW_MODEL);

        const child = spawn("bun", ["--preload", preload, `${SCRIPTS_DIR}/search.ts`], {
          env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", ATOMATON_MACHINERY_ROOT: configDir, ...gh.env },
          cwd: work,
        });
        let stdout = "";
        let stderr = "";
        child.stderr.on("data", (d) => (stderr += d.toString()));
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error(`no two answers: ${stderr}`)), 30_000);
          child.stdout.on("data", (d) => {
            stdout += d.toString();
            if (!['"id":2', '"id":3'].every((id) => stdout.includes(id))) return;
            clearTimeout(timer);
            resolve();
          });
          const call = (id: number) => ({ jsonrpc: "2.0", id, method: "tools/call", params: { name: tool, arguments: { query } } });
          for (const request of [INIT_REQUEST, call(2), call(3)]) child.stdin.write(JSON.stringify(request) + "\n");
        }).finally(() => child.kill());

        expect(stderr.match(/fake load started/g) ?? []).toHaveLength(1);
        expect(stderr.match(/fake model scored/g) ?? [], "both calls were reranked").toHaveLength(2);
      } finally {
        gh.remove();
        removeTemp(configDir);
        removeTemp(root);
      }
    },
    60_000,
  );
});

describe("mcp/attachments.ts", () => {
  /**
   * #878. GitHub refuses a push for what it touches — a credential without `workflows`
   * permission (#799) — on a `! [remote rejected]` line, which is the shape every refusal
   * takes. Reading any "rejected" as a concurrent-write race sent #878's caller through
   * three retries against a branch whose tip had not moved, and threw away the words
   * naming the path and the permission.
   *
   * The remote hook refuses every push here, so the tip cannot have moved: whatever the
   * error says, git's own answer must be what it says, and it must not say "race".
   */
  test("a GitHub refusal is quoted, and is not reported as a race", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-publish-refusal-"));
    try {
      refusePushesAsGitHub(root);
      const draft = join(dir, "release.yml");
      writeFileSync(draft, "name: publish-probe\n");

      const refused = await sendRequest(
        "attachments.ts",
        {
          jsonrpc: "2.0",
          id: 86,
          method: "tools/call",
          params: {
            name: "publish_draft",
            arguments: { files: [{ path: draft, target: ".github/workflows/release.yml" }], message: "probe" },
          },
        },
        {},
        work,
      );

      expect(refused.result.isError).toBe(true);
      const why = refused.result.content[0].text as string;
      // The refusal's own words: which credential lacked which permission over which path.
      expect(why).toContain(GITHUB_WORKFLOWS_REFUSAL);
      // Not the race sentence: nothing else pushed, and "run it again" is how three
      // identical calls burned on #878 before anyone read the refusal.
      expect(why).not.toContain("something else pushed");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);

  /**
   * The other side of the boundary the fix drew: fast-forward evidence is still classified
   * as a race, with git's words attached now. The hook is a stand-in for the remote — only
   * the classifier's two tokens and the quoting are under test, not git's wording.
   */
  test("a fast-forward refusal is still reported as a race, with git's words quoted", async () => {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-publish-race-"));
    try {
      const hooks = join(root, "remote.git", "hooks");
      mkdirSync(hooks, { recursive: true });
      writeFileSync(join(hooks, "pre-receive"), `#!/bin/sh\necho "! [rejected] tip -> business-docs (non-fast-forward)" >&2\nexit 1\n`);
      chmodSync(join(hooks, "pre-receive"), 0o755);
      const draft = join(dir, "draft.md");
      writeFileSync(draft, "a draft\n");

      const raced = await sendRequest(
        "attachments.ts",
        {
          jsonrpc: "2.0",
          id: 87,
          method: "tools/call",
          params: {
            name: "publish_draft",
            arguments: { files: [{ path: draft, target: "notes/race-probe.md" }], message: "probe" },
          },
        },
        {},
        work,
      );

      expect(raced.result.isError).toBe(true);
      const why = raced.result.content[0].text as string;
      expect(why).toContain("something else pushed");
      // git's account rides along, so a caller can tell the real thing from the guess.
      expect(why).toContain("non-fast-forward");
    } finally {
      removeTemp(root);
      removeTemp(dir);
    }
  }, 60_000);
});

/**
 * Reading somebody else's repository.
 *
 * Two things are under test and they are different questions. One is the answer: what
 * a caller gets back for a search and for a thread, and that it says which parts of the
 * thread it did not show. The other is the boundary the server exists for — that no
 * call it makes can write — and that is asserted against the argv the fake `gh`
 * actually received rather than against a promise in a comment.
 */
describe("mcp/github-public.ts", () => {
  /** A directory for the fake `gh`: its response script and the argv log it writes. */
  function fakeDir(): { dir: string; log: string } {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-public-gh-"));
    return { dir, log: join(dir, "gh.log") };
  }

  function envFor(dir: string, log: string, rules: unknown[]): Record<string, string> {
    return {
      ...fakeGhSeam(),
      FAKE_GH_LOG: log,
      FAKE_GH_RESPONSES: JSON.stringify(rules),
    };
  }

  function call(name: string, args: Record<string, unknown>, env: Record<string, string>, id = 77): Promise<any> {
    return sendRequest("github-public.ts", { jsonrpc: "2.0", id, method: "tools/call", params: { name, arguments: args } }, env);
  }

  /** Every argv the fake was handed, as word lists. */
  function ghCalls(log: string): string[][] {
    if (!existsSync(log)) return [];
    return readFileSync(log, "utf8")
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => JSON.parse(line) as string[]);
  }

  const SEARCH = {
    total_count: 1806,
    incomplete_results: false,
    items: [
      {
        number: 65366,
        title: "Fix constraint of indexed access on intersections",
        state: "open",
        html_url: "https://github.com/microsoft/TypeScript/pull/65366",
        pull_request: { merged_at: null },
      },
      {
        number: 56912,
        title: "Generic constraint wipes out precise key type",
        state: "closed",
        html_url: "https://github.com/microsoft/TypeScript/issues/56912",
      },
    ],
  };

  test("initialize names the server, and it is not the github one", async () => {
    const r = await sendRequest("github-public.ts", { jsonrpc: "2.0", id: 1, method: "initialize", params: INIT_PARAMS });
    expect(r.result.serverInfo.name).toBe("atomaton-github-public-mcp");
  });

  test("tools/list offers the two reads and nothing that writes", async () => {
    const r = await sendRequest("github-public.ts", { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
    expect(r.result.tools.map((t: { name: string }) => t.name).sort()).toEqual(["read_public_thread", "search_public_issues"]);
  });

  test("a keyword search answers with number, title, kind, state and url", async () => {
    const { dir, log } = fakeDir();
    try {
      const response = await call("search_public_issues", { repo: "microsoft/TypeScript", query: "generic constraint" }, envFor(dir, log, [{ match: ["search/issues"], stdout: JSON.stringify(SEARCH) }]));
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      expect(JSON.parse(response.result.content[0].text)).toEqual({
        repo: "microsoft/TypeScript",
        query: "generic constraint",
        total: 1806,
        returned: 2,
        results: [
          { number: 65366, title: "Fix constraint of indexed access on intersections", kind: "pull_request", state: "open", url: "https://github.com/microsoft/TypeScript/pull/65366" },
          { number: 56912, title: "Generic constraint wipes out precise key type", kind: "issue", state: "closed", url: "https://github.com/microsoft/TypeScript/issues/56912" },
        ],
      });
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The scope is `repo:`, and it is the only thing between a keyword search and a
   * search of all of GitHub. It goes into the `q` the fake sees, encoded.
   */
  test("the search is scoped to the named repository", async () => {
    const { dir, log } = fakeDir();
    try {
      await call("search_public_issues", { repo: "microsoft/TypeScript", query: "windows" }, envFor(dir, log, [{ match: ["search/issues"], stdout: JSON.stringify(SEARCH) }]));
      const [argv] = ghCalls(log);
      expect(argv!.slice(0, 2)).toEqual(["api", "search/issues?q=repo%3Amicrosoft%2FTypeScript%20windows&per_page=20"]);
    } finally {
      removeTemp(dir);
    }
  });

  const ISSUE = {
    number: 56912,
    title: "Generic constraint wipes out precise key type",
    state: "closed",
    body: "Opening body.",
    html_url: "https://github.com/microsoft/TypeScript/issues/56912",
    created_at: "2023-01-01T00:00:00Z",
    closed_at: "2023-02-01T00:00:00Z",
    comments: 2,
    user: { login: "xixixao" },
  };

  const COMMENTS = [
    { body: "first reply", html_url: "https://x/1", created_at: "2023-01-02T00:00:00Z", user: { login: "a" } },
    { body: "second reply", html_url: "https://x/2", created_at: "2023-01-03T00:00:00Z", user: { login: "b" } },
  ];

  test("a thread read answers the body and the conversation, and says which comments it showed", async () => {
    const { dir, log } = fakeDir();
    try {
      const response = await call("read_public_thread", { repo: "microsoft/TypeScript", number: 56912 }, envFor(dir, log, [
        { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(COMMENTS) },
        { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify(ISSUE) },
      ]));
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.kind).toBe("issue");
      expect(answer.title).toBe(ISSUE.title);
      expect(answer.body).toBe("Opening body.");
      expect(answer.total_comments).toBe(2);
      expect(answer.showing).toBe("all 2 comment(s)");
      expect(answer.comments.map((c: { index: number; author: string; body: string }) => [c.index, c.author, c.body])).toEqual([
        [1, "a", "first reply"],
        [2, "b", "second reply"],
      ]);
      // No review read: the number named an issue, and the pulls endpoint would have 404ed.
      expect(answer.reviews).toBeUndefined();
      expect(ghCalls(log).some((argv) => argv[1]!.includes("/pulls/"))).toBe(false);
    } finally {
      removeTemp(dir);
    }
  });

  test("a pull request's thread carries its reviews and whether it was merged", async () => {
    const { dir, log } = fakeDir();
    try {
      const PR = { ...ISSUE, state: "closed", comments: 0, pull_request: { merged_at: "2024-01-01T00:00:00Z" } };
      const response = await call("read_public_thread", { repo: "microsoft/TypeScript", number: 65366 }, envFor(dir, log, [
        { match: ["repos/microsoft/TypeScript/pulls/65366/reviews"], stdout: JSON.stringify([{ state: "APPROVED", user: { login: "r" }, submitted_at: "2024-01-02T00:00:00Z", body: "Looks right." }]) },
        { match: ["repos/microsoft/TypeScript/issues/65366"], stdout: JSON.stringify(PR) },
      ]));
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.kind).toBe("pull_request");
      expect(answer.merged).toBe(true);
      expect(answer.showing).toBe("this issue has no comments");
      expect(answer.reviews).toEqual([{ state: "APPROVED", author: "r", submitted_at: "2024-01-02T00:00:00Z", body: "Looks right." }]);
      expect(answer.reviews_showing).toBe("all 1 review(s)");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The read starts at the beginning, which is the one place this tool's default
   * differs from `get_issue_comments` — and the difference has to be stated, because a
   * caller who has read a stranger's thread believes they have seen all of it.
   */
  test("a long thread is cut at the budget and says so", async () => {
    const { dir, log } = fakeDir();
    try {
      const many = { ...ISSUE, comments: 42 };
      const page = Array.from({ length: 42 }, (_, i) => ({ body: `reply ${i + 1}`, html_url: `https://x/${i + 1}`, created_at: "2023-01-02T00:00:00Z", user: { login: "a" } }));
      const response = await call("read_public_thread", { repo: "microsoft/TypeScript", number: 56912 }, envFor(dir, log, [
        { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(page) },
        { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify(many) },
      ]));
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.showing).toBe("comment(s) 1-10 of 42; pass from/to to read the rest");
      expect(answer.comments.map((c: { index: number }) => c.index)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * `to` alone is the window ENDING there, which is `get_issue_comments`' contract and
   * what this tool's description promises. It read `1..to` instead for a while: the
   * default `from` of 1 filled in an argument `selectCommentRange` needs absent to
   * compute the window, so `{to: 40}` answered 40 comments on a long thread where the
   * other tool answers 5. Nothing failed — a caller just got a different answer from the
   * tool whose description says the answers are the same.
   */
  test("`to` alone reads the window ending at that comment, not the thread from 1", async () => {
    const { dir, log } = fakeDir();
    try {
      const page = Array.from({ length: 42 }, (_, i) => ({ body: `reply ${i + 1}`, created_at: "2023-01-02T00:00:00Z", user: { login: "a" } }));
      const response = await call(
        "read_public_thread",
        { repo: "microsoft/TypeScript", number: 56912, to: 40 },
        envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(page) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify({ ...ISSUE, comments: 42 }) },
        ]),
      );
      expect(response.result.isError, response.result.content?.[0]?.text).toBeFalsy();
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.showing).toBe("comment(s) 36-40 of 42; pass from/to to read the rest");
      expect(answer.comments.map((c: { index: number }) => c.index)).toEqual([36, 37, 38, 39, 40]);
    } finally {
      removeTemp(dir);
    }
  });

  test("a long comment carries the offset that reads the rest", async () => {
    const { dir, log } = fakeDir();
    try {
      const long = "x".repeat(5_000);
      const response = await call(
        "read_public_thread",
        { repo: "microsoft/TypeScript", number: 56912, from: 1 },
        envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify([{ body: long, user: { login: "a" } }, ...COMMENTS]) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify({ ...ISSUE, comments: 3 }) },
        ]),
      );
      const answer = JSON.parse(response.result.content[0].text);
      expect(answer.showing).toBe("comment(s) 1-1 of 3; pass from/to to read the rest");
      const body = answer.comments[0].body as string;
      expect(body.length).toBeLessThan(long.length);
      const marker = /body_offset: (\d+)\]/.exec(body);
      expect(marker, body.slice(-200)).not.toBeNull();
      const rest = await call(
        "read_public_thread",
        { repo: "microsoft/TypeScript", number: 56912, from: 1, body_offset: Number(marker![1]) },
        envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify([{ body: long, user: { login: "a" } }, ...COMMENTS]) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify({ ...ISSUE, comments: 3 }) },
        ]),
      );
      const continued = JSON.parse(rest.result.content[0].text);
      expect(continued.comments[0].body).toContain("this is the last part");
    } finally {
      removeTemp(dir);
    }
  });

  /** A slug becomes part of a REST path, so what is not an owner/name pair is refused before it can. */
  test.each(["microsoft", "microsoft/TypeScript/../..", "../TypeScript", "microsoft/.", "microsoft/..", "micro soft/TypeScript", "microsoft/TypeScript?x=1"])(
    "`%s` is not a repository to read",
    async (repo) => {
      const { dir, log } = fakeDir();
      try {
        const response = await call("read_public_thread", { repo, number: 1 }, envFor(dir, log, []));
        expect(response.result.isError).toBe(true);
        expect(response.result.content[0].text).toContain("owner/name");
        expect(ghCalls(log)).toEqual([]);
      } finally {
        removeTemp(dir);
      }
    },
  );

  /** Only `.` and `..` are traversals; other names that begin with a dot are real repositories. */
  test.each(["microsoft/...", "microsoft/.github"])("`%s` is a repository to read", async (repo) => {
    const { dir, log } = fakeDir();
    try {
      await call("read_public_thread", { repo, number: 1 }, envFor(dir, log, []));
      expect(ghCalls(log)[0]).toEqual(["api", `repos/${repo}/issues/1`]);
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * The read-only promise, asserted rather than described.
   *
   * `gh api <path>` with no flag is a GET; `-X`, `-f`/`--field` and `--input` are the
   * four spellings of a shape that is not, and they are refused at the one function
   * that builds an argv. Two of them are driven directly, because a call site that
   * grows one would keep the shape the fake above would happily answer.
   */
  describe("the boundary that makes it read-only", () => {
    test("every call the two tools make is a REST read, with no flag that could carry a write", async () => {
      const { dir, log } = fakeDir();
      try {
        await call("search_public_issues", { repo: "microsoft/TypeScript", query: "windows" }, envFor(dir, log, [{ match: ["search/issues"], stdout: JSON.stringify(SEARCH) }]));
        await call("read_public_thread", { repo: "microsoft/TypeScript", number: 56912 }, envFor(dir, log, [
          { match: ["repos/microsoft/TypeScript/issues/56912/comments"], stdout: JSON.stringify(COMMENTS) },
          { match: ["repos/microsoft/TypeScript/issues/56912"], stdout: JSON.stringify(ISSUE) },
        ]));
        const calls = ghCalls(log);
        expect(calls.length).toBeGreaterThan(0);
        for (const argv of calls) {
          expect(argv[0]).toBe("api");
          // `--paginate` is the only flag allowed, and it is the adapter's: it reads more
          // pages of the same GET, and it cannot write. Anything else — a method, a
          // field, an input — is a shape this server must not produce.
          const flags = argv.filter((arg) => arg.startsWith("-"));
          expect(flags.every((flag) => flag === "--paginate"), `every call is \`api <path> [--paginate]\`: ${argv.join(" ")}`).toBe(true);
          expect(argv.length - flags.length, `one path: ${argv.join(" ")}`).toBe(2);
          expect(argv[1]!.startsWith("-"), argv[1]).toBe(false);
        }
      } finally {
        removeTemp(dir);
      }
    });

    test("the argv check refuses a method, a field, and an input", async () => {
      const { refuseWrite } = await import("./lib/github-public/read.ts");
      expect(() => refuseWrite(["api", "repos/o/r/issues"])).not.toThrow();
      expect(() => refuseWrite(["api", "repos/o/r/issues", "-X", "POST"])).toThrow(/-X is what makes the request a write/);
      expect(() => refuseWrite(["api", "repos/o/r/issues", "--field", "body=x"])).toThrow(/--field is what makes the request a write/);
      expect(() => refuseWrite(["api", "repos/o/r/issues", "--input", "x.json"])).toThrow(/--input is what makes the request a write/);
      // `-f` and `--field` are one flag, and the `=` form has to be caught as well.
      expect(() => refuseWrite(["api", "repos/o/r/issues", "--field=body=x"])).toThrow(/--field/);
      expect(() => refuseWrite(["api", "repos/o/r/issues", "-XPOST"])).toThrow(/not one path after/);
      expect(() => refuseWrite(["--hostname", "api", "repos/o/r"])).toThrow(/not one path after/);
    });
  });
});

/**
 * A sub-issue returned unfinished (#2434): #5, under #3, needs #20. The parent learns of
 * it and cannot be concluded over it.
 */
describe("return_to_parent", () => {
  const launched = {
    id: 1,
    user: { type: "Bot" },
    body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->",
  };
  const unfinishedMark = { id: 2, user: { type: "Bot" }, body: "<!-- atomaton:ended=done answers=0 run=0 -->\nReturned.\n<!-- atomaton:unfinished=20 -->" };
  const comments = (number: number, list: unknown[]): FakeGhRule => ({
    match: ["api", `issues/${number}/comments`, "--paginate"],
    stdout: JSON.stringify(list),
  });
  const issueState = (number: number, extra: Record<string, unknown> = { state: "open" }): FakeGhRule => ({
    match: ["api", `repos/owner/repo/issues/${number}`],
    notMatch: ["comments"],
    stdout: JSON.stringify({ body: "", ...extra }),
  });
  /** #3's sub-issues as they read once #5 is closed. */
  const closedUnder3 = () =>
    issueLinksGraphql(3, { children: [{ number: 5, state: "CLOSED", stateReason: "NOT_PLANNED" }] });
  /** #5 with one open pull request. */
  const linksOf5: FakeGhRule = {
    match: ["graphql", "number=5"],
    stdout: JSON.stringify({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: [] },
            closedByPullRequestsReferences: { nodes: [{ number: 8, title: "work", state: "OPEN", merged: false, body: "" }] },
            timelineItems: { nodes: [] },
          },
        },
      },
    }),
  };

  async function call(
    name: string,
    args: Record<string, unknown>,
    rules: FakeGhRule[],
    env: Record<string, string> = {},
    prepare: (work: string) => void = () => {},
  ) {
    const { root, work } = makeRemoteBranchFixture();
    const dir = mkdtempSync(join(tmpdir(), "atomaton-return-"));
    const log = join(dir, "gh.log");
    const configDir = machineryRootWithAgents(["engineer", "atomaton"]);
    try {
      prepare(work);
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 90, method: "tools/call", params: { name, arguments: args } },
        {
          TYPE: "issue",
          NUMBER: "5",
          ...fakeGhSeam(),
          ATOMATON_RUN_DIR: dir,
          ATOMATON_MACHINERY_ROOT: configDir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify(rules),
          ...env,
        },
        work,
      );
      const calls = existsSync(log)
        ? readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[])
        : [];
      const closes = calls.filter((c) => (c[0] === "issue" || c[0] === "pr") && c[1] === "close");
      return { result: r.result, text: r.result.content[0].text as string, calls, closes, writes: commentWrites(calls) };
    } finally {
      removeTemp(dir);
      removeTemp(root);
      rmSync(configDir, { recursive: true, force: true });
    }
  }

  const returnRules = (needs: Record<string, unknown> = { state: "open" }): FakeGhRule[] => [
    ...closedUnder3(),
    linksOf5,
    linkHistoryRule(20, null),
    comments(5, [launched, unfinishedMark]),
    comments(8, []),
    { match: ["issues/3/comments", "POST"], stdout: "999" },
    comments(3, [{ id: 999, user: { type: "Bot" }, body: "<!-- atomaton:dispatch=atomaton -->" }]),
    issueState(3),
    issueState(20, needs),
    { match: ["issue", "comment", "--repo"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
    { match: ["pr", "close"], stdout: "" },
    { match: ["issue", "close"], stdout: "" },
    { match: ["workflow", "run"], stdout: "" },
  ];
  const returning = { needs: 20, summary: "Half is done; the rest needs the fix." };

  for (const [what, needs] of [
    ["open", { state: "open" }],
    ["already completed", { state: "closed", state_reason: "completed" }],
  ] as const) {
    test(`closes the sub-issue with its branch kept and wakes the parent, naming it unfinished (needed issue ${what})`, async () => {
      const r = await call("return_to_parent", returning, returnRules(needs));
      expect(r.result.isError, r.text).toBeFalsy();
      expect(r.result._meta).toEqual({ session_ends: true });

      expect(r.closes.map((c) => c.slice(0, 3).join(" "))).toEqual(["pr close 8", "issue close 5"]);
      expect(r.closes[1]).toContain("not planned");
      expect(r.calls.filter((c) => c.includes("--delete-branch") || c.join(" ").includes("git/refs"))).toEqual([]);

      expect(r.writes[0]).toMatchObject({ number: "5" });
      expect(r.writes[0]!.body).toContain("<!-- atomaton:unfinished=20 -->");
      const onParent = r.writes.filter((w) => w.number === "3").map((w) => w.body).join("\n");
      expect(onParent).toContain("**Unfinished sub-issue #5** (needs #20)");
      expect(onParent).toContain("#5 (needs #20)");
      expect(onParent).toContain(returning.summary);
      const run = r.calls.find((c) => c[0] === "workflow" && c[1] === "run");
      expect(run?.join(" "), r.result.content[0].text).toContain("number=3");
    }, 30_000);
  }

  test("under a freeze it writes nothing", async () => {
    const frozen = comments(3, [{ id: 70, user: { type: "Bot" }, body: "<!-- atomaton:freeze=requested -->" }]);
    const r = await call("return_to_parent", returning, [frozen, issueState(5), ...returnRules()]);
    expect(r.result.content[0].text).toContain("is frozen");
    expect(r.closes).toEqual([]);
    expect(r.writes).toEqual([]);
  }, 30_000);

  test("the unfinished mark is still read when the summary leaves a code block open", async () => {
    const r = await call("return_to_parent", { needs: 20, summary: "Half:\n```\nnever closed" }, returnRules());
    expect(r.result.isError, r.text).toBeFalsy();
    expect(UNFINISHED_TAG.readProse(r.writes[0]!.body)).toBe(20);
  }, 30_000);

  test("from a pull request's run it returns the issue the pull request delivers", async () => {
    const prBody: FakeGhRule = {
      match: ["pr", "view", "8"],
      stdout: JSON.stringify({ body: "<!-- atomaton:parent-issue=5 -->" }),
    };
    const r = await call("return_to_parent", returning, [prBody, ...returnRules()], { TYPE: "pr", NUMBER: "8" });
    expect(r.result.isError, r.text).toBeFalsy();
    expect(r.result._meta).toEqual({ session_ends: true });
    expect(r.closes.map((c) => c.slice(0, 3).join(" "))).toEqual(["pr close 8", "issue close 5"]);
    // The pull request's turn has ended before the parent is woken.
    const at = (first: string, second: string, third: string) =>
      r.calls.findIndex((c) => c[0] === first && c[1] === second && c[2] === third);
    expect(at("issue", "comment", "8")).toBeGreaterThan(-1);
    expect(at("issue", "comment", "8")).toBeLessThan(r.calls.findIndex((c) => c[0] === "workflow" && c[1] === "run"));
  }, 30_000);

  const refusals: {
    when: string;
    says: string;
    needs?: number;
    rules?: FakeGhRule[];
    prepare?: (work: string) => void;
  }[] = [
    { when: "the issue is a root", says: "wait_for_issue", rules: [linkHistoryRule(5, null)] },
    { when: "no agent launched the sub-issue", says: "No agent launched #5", rules: [comments(5, [])] },
    {
      when: "there are uncommitted changes",
      says: "uncommitted",
      prepare: (work) => writeFileSync(join(work, "value.txt"), "edited\n"),
    },
    {
      when: "there are unpushed commits",
      says: "not pushed",
      prepare: (work) => {
        writeFileSync(join(work, "value.txt"), "edited\n");
        git(work, "-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-am", "local");
      },
    },
    {
      when: "a launched sub-issue below is open",
      says: "still open",
      rules: [...issueLinksGraphql(5, { parent: 3, children: [{ number: 6 }] }), comments(6, [launched])],
    },
    { when: "the needed number is a pull request", says: "is a pull request", rules: [issueState(20, { state: "open", pull_request: {} })] },
    { when: "the needed issue is a sub-issue", says: "is a sub-issue of #19", rules: [linkHistoryRule(20, 19), linkHistoryRule(19, null)] },
    { when: "the needed issue is the root of its own tree", says: "own tree", needs: 3 },
    {
      when: "the needed issue was closed without being completed",
      says: "without being completed",
      rules: [issueState(20, { state: "closed", state_reason: "not_planned" })],
    },
  ];
  for (const refusal of refusals) {
    test(`refuses, writing nothing, when ${refusal.when}`, async () => {
      const r = await call(
        "return_to_parent",
        { ...returning, needs: refusal.needs ?? 20 },
        [...(refusal.rules ?? []), ...returnRules()],
        {},
        refusal.prepare,
      );
      expect(r.result.isError).toBe(true);
      expect(r.text).toContain(refusal.says);
      expect(r.writes).toEqual([]);
      expect(r.closes).toEqual([]);
    });
  }

  /** #3, opened by a person, with #5 closed under it. */
  const parentRules = (onFive: unknown[]): FakeGhRule[] => [
    ...closedUnder3(),
    comments(5, onFive),
    comments(3, []),
    { match: ["matching-refs"], stdout: "[]" },
    { match: ["issue", "view"], stdout: JSON.stringify({ author: { is_bot: false, login: "alice" } }) },
    issueState(3),
    { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/3#issuecomment-1" },
  ];
  const onParent = { NUMBER: "3" };

  for (const force of [false, true]) {
    test(`a person-opened parent is not concluded over an unfinished sub-issue (force: ${force})`, async () => {
      const r = await call("request_close_issue", { summary: "Done.", force }, parentRules([launched, unfinishedMark]), onParent);
      expect(r.result.isError).toBe(true);
      expect(r.text).toContain("#5 (needs #20)");
      expect(r.text).toContain("close_sub_issue");
      expect(r.writes).toEqual([]);
    });
  }

  test("a parent with a sub-issue `!stop` closed is not concluded, even with force", async () => {
    const stopped = { ...unfinishedMark, body: "<!-- atomaton:unfinished=0 -->" };
    const r = await call("request_close_issue", { summary: "Done.", force: true }, parentRules([launched, stopped]), onParent);
    expect(r.result.isError).toBe(true);
    expect(r.text).toContain("#5 (stopped)");
    expect(r.writes).toEqual([]);
  });

  test("a parent with an unfinished sub-issue opens no pull request", async () => {
    const r = await call("create_pr", { title: "Deliver", reviewer: "" }, parentRules([unfinishedMark]), onParent);
    expect(r.result.isError).toBe(true);
    expect(r.text).toContain("#5 (needs #20)");
    expect(r.calls.some((c) => c[0] === "pr" && c[1] === "create")).toBe(false);
  });

  test("under a `!stop` it writes nothing", async () => {
    const stopped = comments(3, [{ id: 70, user: { type: "Bot" }, body: "<!-- atomaton:stop=requested -->" }]);
    const r = await call("return_to_parent", returning, [stopped, issueState(5), ...returnRules()]);
    expect(r.result.content[0].text).toContain("return_to_parent wrote nothing: a `!stop` holds #3");
    expect(r.closes).toEqual([]);
    expect(r.writes).toEqual([]);
  });

  test("close_sub_issue withdraws an unfinished sub-issue, leaving the reason and the record", async () => {
    const r = await call(
      "close_sub_issue",
      { issue: 5, reason: "Not wanted any more." },
      [...parentRules([launched, unfinishedMark]), issueState(5, { state: "closed", state_reason: "not_planned" })],
      onParent,
    );
    expect(r.result.isError, r.text).toBeFalsy();
    expect(r.writes).toHaveLength(1);
    expect(r.writes[0]).toMatchObject({ number: "5" });
    expect(r.writes[0]!.body).toContain("Not wanted any more.");
    expect(r.writes[0]!.body).toContain("<!-- atomaton:unfinished-lifted=withdrawn -->");
  });

  test("the withdrawal is still read when the reason leaves a code block open", async () => {
    const r = await call(
      "close_sub_issue",
      { issue: 5, reason: "Not wanted:\n```\nnever closed" },
      [...parentRules([launched, unfinishedMark]), issueState(5, { state: "closed", state_reason: "not_planned" })],
      onParent,
    );
    expect(r.result.isError, r.text).toBeFalsy();
    expect(UNFINISHED_LIFTED_TAG.readProse(r.writes[0]!.body)).toBe("withdrawn");
  });

  test("a sub-issue holds its parent while unfinished, and not once withdrawn", async () => {
    const withdrawn = { id: 3, user: { type: "Bot" }, body: "Not wanted.\n\n<!-- atomaton:unfinished-lifted=withdrawn -->" };
    const held = await call("request_close_issue", { summary: "Done." }, parentRules([launched, unfinishedMark]), onParent);
    expect(held.result.isError).toBe(true);

    const r = await call("request_close_issue", { summary: "Done." }, parentRules([launched, unfinishedMark, withdrawn]), onParent);
    expect(r.result.isError, r.text).toBeFalsy();
    expect(r.writes.map((w) => w.number)).toEqual(["3"]);
  });
});

describe("wait_for_issue", () => {
  const OPEN = { state: "open" };
  const COMPLETED = { state: "closed", state_reason: "completed" };
  const bot = (body: string, id: number) => ({ id, body, user: { type: "Bot" } });
  const issueState = (number: number, state: Record<string, unknown>, extra: Partial<FakeGhRule> = {}): FakeGhRule => ({
    match: ["api", `repos/owner/repo/issues/${number}`],
    notMatch: ["comments"],
    stdout: JSON.stringify({ body: "", ...state }),
    ...extra,
  });
  const thread = (number: number, comments: unknown[]): FakeGhRule => ({
    match: ["api", `issues/${number}/comments`],
    stdout: JSON.stringify(comments),
  });
  /** What `resume-waiting-issue.ts` needs to start an agent on #5 once #20 has closed. */
  const resumeOf5: FakeGhRule[] = [
    { match: ["api", "issues/5/comments", "--method", "POST"], stdout: "900" },
    { match: ["workflow", "run"] },
    ...issueLinksGraphql(5),
    { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/5#issuecomment-4242" },
  ];
  const ON_20 = "<!-- atomaton:waiting-issue=5 -->";
  const PARK = "<!-- atomaton:ended=waiting answers=0 run=0 -->\nWaiting.\n<!-- atomaton:awaits=20 -->";

  async function wait(issue: number, rules: FakeGhRule[], summary = "The rest needs the fix.") {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-wait-"));
    const log = join(dir, "gh.log");
    const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
    try {
      const r = await sendRequest(
        "github.ts",
        { jsonrpc: "2.0", id: 91, method: "tools/call", params: { name: "wait_for_issue", arguments: { issue, summary } } },
        {
          TYPE: "issue",
          NUMBER: "5",
          ...fakeGhSeam(),
          ATOMATON_RUN_DIR: dir,
          ATOMATON_MACHINERY_ROOT: configDir,
          FAKE_GH_LOG: log,
          FAKE_GH_RESPONSES: JSON.stringify(rules),
        },
      );
      const calls = existsSync(log)
        ? readFileSync(log, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line) as string[])
        : [];
      return {
        result: r.result,
        text: r.result.content[0].text as string,
        writes: commentWrites(calls),
        dispatched: calls.some((c) => c[0] === "workflow" && c[1] === "run"),
      };
    } finally {
      removeTemp(dir);
      removeTemp(configDir);
    }
  }

  test("under a freeze it parks nothing", async () => {
    const r = await wait(20, [thread(5, [{ id: 70, user: { type: "Bot" }, body: "<!-- atomaton:freeze=requested -->" }]), issueState(5, OPEN), issueState(20, OPEN), ...resumeOf5]);
    expect(r.text).toContain("is frozen");
    expect(r.writes).toEqual([]);
  });

  test("parks the run's issue on an open one, and completing that one resumes it", async () => {
    const r = await wait(20, [issueState(20, OPEN), ...resumeOf5]);
    expect(r.result._meta, r.text).toEqual({ session_ends: true });
    const on20 = r.writes.find((w) => w.number === "20")?.body ?? "";
    const on5 = r.writes.find((w) => w.number === "5")?.body ?? "";
    expect(on20.split("\n")[0]).toBe(ON_20);
    expect(on5).toContain("<!-- atomaton:awaits=20 -->");
    expect(on5).toContain("The rest needs the fix.");
    expect(r.dispatched).toBe(false);

    // What was written is what the close reads back.
    const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
    try {
      const closed = runWithFakeGh(scriptPath("resume-waiting-issue.ts"), ["--number", "20"], {
        cwd: configDir,
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          issueState(20, COMPLETED),
          thread(20, [bot(on20, 1)]),
          issueState(5, OPEN),
          ...resumeOf5.slice(0, 1),
          thread(5, [bot(on5, 2), bot("<!-- atomaton:dispatch=atomaton -->", 900)]),
          ...resumeOf5.slice(1),
        ],
      });
      expect(closed.ghCalls.some((c) => c[0] === "workflow" && c.includes("number=5"))).toBe(true);
    } finally {
      removeTemp(configDir);
    }
  }, 30_000);

  test("the wait is still read when the summary leaves a code block open", async () => {
    const r = await wait(20, [issueState(20, OPEN), ...resumeOf5], "Blocked:\n```\nnever closed");
    expect(r.result._meta, r.text).toEqual({ session_ends: true });
    const on5 = r.writes.find((w) => w.number === "5")?.body ?? "";
    expect(AWAITS_TAG.readProse(on5)).toBe(20);
  }, 30_000);

  test("refuses an issue above the run's own in its tree, writing nothing", async () => {
    const r = await wait(1, [issueState(1, OPEN), ...parentChain(5, 3, 1)]);
    expect(r.result.isError, r.text).toBe(true);
    expect(r.text).toContain("is above #5");
    expect(r.writes).toEqual([]);
  }, 30_000);

  test("an issue that closes while the wait is being entered still resumes it", async () => {
    const r = await wait(20, [
      issueState(20, OPEN, { attempt: 1 }),
      issueState(20, COMPLETED),
      thread(20, [bot(ON_20, 1)]),
      issueState(5, OPEN),
      resumeOf5[0]!,
      thread(5, [bot(PARK, 2), bot("<!-- atomaton:dispatch=atomaton -->", 900)]),
      ...resumeOf5.slice(1),
    ]);
    expect(r.result._meta, r.text).toEqual({ session_ends: true });
    expect(r.dispatched).toBe(true);
  }, 30_000);

  for (const [what, issue, state, says] of [
    ["a completed issue", 20, COMPLETED, "merge_base_into_branch"],
    ["an issue closed without being completed", 20, { state: "closed", state_reason: "not_planned" }, "without being completed"],
    ["a pull request", 20, { state: "open", pull_request: {} }, "is a pull request"],
    ["the run's own issue", 5, OPEN, "itself"],
  ] as const) {
    test(`refuses ${what}, writing nothing`, async () => {
      const r = await wait(issue, [issueState(issue, state)]);
      expect(r.result.isError, r.text).toBe(true);
      expect(r.text).toContain(says);
      expect(r.writes).toEqual([]);
    });
  }
});
