import { afterAll, describe, expect, test } from "bun:test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { updateBranchFor } from "../machinery/update-atomaton.ts";
import { ASSET_NAME } from "../machinery/notify-new-release.ts";
import { ghBodyOf, hermeticEnv, runWithFakeGh, type FakeGhRule } from "../machinery/testing/harness.ts";
import {
  BASE_FILES, CHECK, TARGET_FILES, cleanupTemps, fixtureRepo, gitIn, pushedTip, rules, zipOf, type Tree,
} from "../machinery/testing/update-fixture.ts";

/**
 * The update a person runs from their own checkout, against a real git repository and a
 * fake `gh`: what it refuses before writing anything, and that what it opens is what the
 * workflow's update opens.
 */
afterAll(cleanupTemps);

const BRANCH = updateBranchFor("v0.2.0");
const SCOPES = "HTTP/2.0 200 OK\nX-Oauth-Scopes: read:org, repo, workflow\n\n{}";

/** What `gh` answers for the login: a token, its scopes, and which repository this is. */
function login(overrides: { token?: FakeGhRule; user?: FakeGhRule } = {}): FakeGhRule[] {
  return [
    overrides.token ?? { match: ["auth", "token"], stdout: "login-token\n" },
    overrides.user ?? { match: ["api", "-i", "user"], stdout: SCOPES },
    { match: ["repo", "view", "nameWithOwner"], stdout: "owner/repo\n" },
  ];
}

const run = (
  dir: string,
  options: { rules?: FakeGhRule[]; args?: string[]; latest?: string; openPr?: number; closedPr?: number; target?: Tree; env?: Record<string, string> } = {},
) =>
  runWithFakeGh(join(process.cwd(), "src/entrypoints/local/update.ts"), options.args ?? [], {
    cwd: dir,
    rules: [...(options.rules ?? login()), ...rules(options.latest ?? "v0.2.0", options)],
    // The local entrance reads the login, never the update token.
    env: { ATOMATON_UPDATE_TOKEN: "", ...options.env },
  });

const git = (dir: string, args: string[]): string => gitIn(dir, args).trim();
const writes = (calls: string[][]): string[][] =>
  calls.filter((call) => (call[0] === "pr" && call[1] !== "list" && call[1] !== "view") || call[0] === "issue");

describe("stops before writing anything", () => {
  /** What "nothing written" means here: no branch pushed, no pull request, this checkout as it was. */
  function expectUntouched(dir: string, bare: string, calls: string[][]): void {
    expect(pushedTip(bare, BRANCH)).toBeNull();
    expect(writes(calls)).toEqual([]);
    expect(git(dir, ["status", "--porcelain"])).toBe("");
    expect(git(dir, ["rev-parse", "--abbrev-ref", "HEAD"])).toBe("main");
  }

  test("a dirty working tree", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    writeFileSync(join(dir, "mine.txt"), "uncommitted\n");
    const r = run(dir);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("working tree is not clean");
    expect(pushedTip(bare, BRANCH)).toBeNull();
    expect(writes(r.ghCalls)).toEqual([]);
  });

  test("gh is not logged in", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, { rules: login({ token: { match: ["auth", "token"], code: 1, stdout: "" } }) });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("gh auth login");
    expectUntouched(dir, bare, r.ghCalls);
  });

  test("the login has no workflow scope, and the way to add it is named", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, {
      rules: login({ user: { match: ["api", "-i", "user"], stdout: "HTTP/2.0 200 OK\nX-Oauth-Scopes: read:org, repo\n\n{}" } }),
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("gh auth refresh -h github.com -s workflow");
    expectUntouched(dir, bare, r.ghCalls);
  });

  test("the tree is already on the latest release", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.2.0");
    const r = run(dir);
    expect(r.status).toBe(0);
    expect(r.stderr).toContain("already on v0.2.0");
    expectUntouched(dir, bare, r.ghCalls);
  });

  test("a pull request for this release is already open, and its address is shown", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, { openPr: 7 });
    expect(r.status).toBe(0);
    expect(r.stderr).toContain("https://github.com/owner/repo/pull/7");
    expectUntouched(dir, bare, r.ghCalls);
  });

  test("the remote work branch holds a tree this run did not produce", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    gitIn(dir, ["switch", "-q", "-c", BRANCH]);
    writeFileSync(join(dir, CHECK), "check: resolved by hand\n");
    gitIn(dir, ["-c", "user.name=resolver", "-c", "user.email=resolver@example.test", "commit", "-q", "-am", "by hand"]);
    gitIn(dir, ["push", "--quiet", "origin", BRANCH]);
    gitIn(dir, ["switch", "-q", "main"]);
    const tip = pushedTip(bare, BRANCH);

    const r = run(dir);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("holds a tree this run did not produce");
    expect(pushedTip(bare, BRANCH), "the branch is left as the person made it").toBe(tip);
    expect(writes(r.ghCalls).filter((call) => call[1] === "create" || call[1] === "edit")).toEqual([]);
    expect(git(dir, ["rev-parse", "--abbrev-ref", "HEAD"])).toBe("main");
  });
});

describe("a run that goes through", () => {
  /** A checkout on a branch of its own, one commit ahead of what origin's `main` holds. */
  function onAFeatureBranch() {
    const fixture = fixtureRepo(BASE_FILES, "v0.1.0");
    gitIn(fixture.dir, ["switch", "-q", "-c", "feature"]);
    writeFileSync(join(fixture.dir, "wip.txt"), "work in progress\n");
    gitIn(fixture.dir, ["add", "-A"]);
    gitIn(fixture.dir, ["-c", "user.name=me", "-c", "user.email=me@example.test", "commit", "-q", "-m", "wip"]);
    return fixture;
  }

  test("opens the pull request on the workflow's branch, from origin's base, with the workflow's trailers", () => {
    const { dir, bare } = onAFeatureBranch();
    const r = run(dir);
    expect(r.status).toBe(0);

    expect(pushedTip(bare, BRANCH), "the work branch is on origin").not.toBeNull();
    const shown = (format: string): string =>
      spawnSync("git", ["--git-dir", bare, "log", "-1", `--format=${format}`, BRANCH], {
        encoding: "utf8",
        env: hermeticEnv(),
      }).stdout;
    expect(shown("%(trailers)")).toContain("Atomaton-Overwrite: v0.2.0");
    expect(shown("%(trailers)")).toContain("Atomaton-From: v0.1.0");
    expect(shown("%an").trim()).toBe("atomaton[bot]");
    // Cut from origin's base, so the work in progress on `feature` is not in the update.
    const parent = spawnSync("git", ["--git-dir", bare, "rev-parse", `${BRANCH}^`], { encoding: "utf8", env: hermeticEnv() });
    expect(parent.stdout.trim()).toBe(spawnSync("git", ["--git-dir", bare, "rev-parse", "main"], { encoding: "utf8", env: hermeticEnv() }).stdout.trim());

    const created = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create");
    expect(created).toHaveLength(1);
    expect(created[0]).toContain(BRANCH);
    expect(r.stderr).toContain("https://github.com/owner/repo/pull/9");
  });

  test("a release that changes a skill is judged by the same trailers, and the body says a person merges", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, { target: { ...TARGET_FILES, ".github/atomaton/skills/testing/SKILL.md": "new upstream\n" } });
    expect(r.status).toBe(0);
    const message = spawnSync("git", ["--git-dir", bare, "log", "-1", "--format=%(trailers)", BRANCH], { encoding: "utf8", env: hermeticEnv() }).stdout;
    expect(message).toContain("Atomaton-From: v0.1.0");
    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    expect(createIndex).toBeGreaterThanOrEqual(0);
    expect(ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex])).toContain("`engineer` is started");
  });

  test("stops at the pull request: no waiting for checks, no merge", () => {
    const { dir } = onAFeatureBranch();
    const r = run(dir);
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "pr" && (call[1] === "merge" || call[1] === "checks"))).toEqual([]);
  });

  test("leaves the checkout on the branch it was on, untouched", () => {
    const { dir } = onAFeatureBranch();
    const before = git(dir, ["rev-parse", "HEAD"]);
    const r = run(dir);
    expect(r.status).toBe(0);
    expect(git(dir, ["rev-parse", "--abbrev-ref", "HEAD"])).toBe("feature");
    expect(git(dir, ["rev-parse", "HEAD"])).toBe(before);
    expect(git(dir, ["status", "--porcelain"])).toBe("");
  });

  test("fetches with the person's own environment, so a key held by ssh-agent reaches origin", () => {
    const { dir, bare } = onAFeatureBranch();
    // Stands in for ssh: it connects only when it can reach the agent, and serves locally.
    const ssh = join(dir, "..", "fake-ssh.sh");
    writeFileSync(ssh, '[ -n "$SSH_AUTH_SOCK" ] || { echo "Permission denied (publickey)." >&2; exit 255; }\nfor last; do :; done\nexec sh -c "$last"\n');
    gitIn(dir, ["config", "core.sshCommand", `sh ${ssh}`]);
    gitIn(dir, ["remote", "set-url", "origin", `ssh://person.test${bare}`]);
    const r = run(dir, { env: { SSH_AUTH_SOCK: "/agent.sock" } });
    expect(r.stderr).not.toContain("could not fetch");
    expect(r.status).toBe(0);
  });

  test("--to takes the release it names instead of the latest", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const older: FakeGhRule = {
      match: ["v0.2.0", "release", "download", "-D"],
      writes: [{ name: ASSET_NAME, from: zipOf("v0.2.0.zip", "v0.2.0", TARGET_FILES) }],
    };
    const r = run(dir, { args: ["--to", "v0.2.0"], latest: "v0.3.0", rules: [older, ...login()] });
    expect(r.status).toBe(0);
    expect(r.ghCalls.some((call) => call.includes(BRANCH))).toBe(true);
  });
});
