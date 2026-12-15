import { afterAll, describe, expect, test } from "bun:test";
import { crc32 } from "node:zlib";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { NOTICE_MARKER } from "./notify-new-release.ts";
import { updateBranchFor, updateTitle, pushArgs, branchDisagreementComment } from "./update-atomaton.ts";
import { definitionsBranchFor } from "./lib/update-branch.ts";
import { stackedTitle } from "./lib/stacked-update.ts";
import { updateTokenFromEnv } from "../../adapters/github/update-token.ts";
import { RELEASE_MANIFEST } from "../../domain/machinery/machinery-layout.ts";
import { PR_ENTRY_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { ASSET_NAME } from "./notify-new-release.ts";
import { removeTemp, runWithFakeGh, scriptPath, hermeticEnv, commentWrites, type FakeGhRule } from "./testing/harness.ts";
import { declinedUpdateMarker } from "./lib/declined-update.ts";

/**
 * The update, end to end against a real git repository and a fake `gh`.
 *
 * Everything the script does is either a write into a tree, a git command, or a
 * `gh` call — so the fixture is all three: a checkout whose files exist, an origin
 * that is a real bare repository the push can land in (measured afterwards by
 * asking the bare repo for the branch), and a `gh` that answers the reads the run
 * makes. Nothing about the push or the commit is mocked; only GitHub's API is.
 */

/** Temp directories this file made, removed in one place rather than at every call site. */
const MADE: string[] = [];
afterAll(() => {
  for (const dir of MADE) removeTemp(dir);
});

function temp(prefix: string): string {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  MADE.push(dir);
  return dir;
}

/** A tree's files beyond the manifest itself. */
type Tree = Record<string, string>;

const CHECK = ".github/workflows/atomaton-check.yml";
const GONE = ".github/workflows/atomaton-gone.yml";
const BASE_FILES: Tree = { [CHECK]: "check: one\n", [GONE]: "gone: one\n" };
const TARGET_FILES: Tree = { [CHECK]: "check: two\n" };
const UPSTREAM_REPO = "yuma-seno/atomaton";

const manifestJson = (version: string, files: string[]): string =>
  JSON.stringify({ version, files: [RELEASE_MANIFEST, ...files] });

/** One zip archive of `entries` plus the manifest naming them, as the release carries them. */
function zipOf(name: string, version: string, entries: Tree): string {
  const listed = Object.keys(entries);
  const members = new Map<string, string>([
    [RELEASE_MANIFEST, `${manifestJson(version, listed)}\n`],
    ...Object.entries(entries),
  ]);
  const bytes: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const [entry, content] of members) {
    const data = Buffer.from(content, "utf8");
    const nameBytes = Buffer.from(entry, "utf8");
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt32LE(crc32(data), 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBytes.length, 26);
    bytes.push(local, nameBytes, data);
    const header = Buffer.alloc(46);
    header.writeUInt32LE(0x02014b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(20, 6);
    header.writeUInt32LE(crc32(data), 16);
    header.writeUInt32LE(data.length, 20);
    header.writeUInt32LE(data.length, 24);
    header.writeUInt16LE(nameBytes.length, 28);
    header.writeUInt32LE(offset, 42);
    central.push(header, nameBytes);
    offset += local.length + nameBytes.length + data.length;
  }
  const directory = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(members.size, 8);
  eocd.writeUInt16LE(members.size, 10);
  eocd.writeUInt32LE(directory.length, 12);
  eocd.writeUInt32LE(offset, 16);
  const path = join(temp("update-asset-"), name);
  writeFileSync(path, Buffer.concat([...bytes, directory, eocd]));
  return path;
}

/** `git` in `dir`, throwing when it fails — the fixtures must stand, not degrade. */
function gitIn(dir: string, args: string[]): string {
  const r = spawnSync("git", args, { cwd: dir, encoding: "utf8", env: hermeticEnv() });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${r.stderr}`);
  return r.stdout;
}

/**
 * A checkout standing in for the adopted tree: the manifest and its files
 * committed on `main`, with a bare repository as `origin` the push can reach.
 */
function fixtureRepo(
  entries: Tree,
  version: string,
  config = "base_branch: main\ndeploy: {}\n",
): { dir: string; bare: string } {
  const dir = temp("update-repo-");
  for (const [path, content] of Object.entries(entries)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  mkdirSync(dirname(join(dir, RELEASE_MANIFEST)), { recursive: true });
  writeFileSync(join(dir, RELEASE_MANIFEST), `${manifestJson(version, Object.keys(entries))}\n`);
  // The configuration the machinery reads in a real adopted tree. It is in
  // neither release, so the plan must never propose touching it -- a path in
  // neither release is invisible to the plan, and this is that property under a
  // file the run itself reads through another door.
  mkdirSync(dirname(join(dir, ".github/atomaton/config.yaml")), { recursive: true });
  writeFileSync(join(dir, ".github/atomaton/config.yaml"), config);
  gitIn(dir, ["-c", "init.defaultBranch=main", "init"]);
  gitIn(dir, ["add", "-A"]);
  gitIn(dir, ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-m", "seed"]);
  const bare = join(temp("update-origin-"), "origin.git");
  gitIn(dir, ["clone", "--bare", "--quiet", dir, bare]);
  gitIn(dir, ["remote", "add", "origin", bare]);
  return { dir, bare };
}

/** The branch's tip in the bare origin, or null when it was never pushed. */
function pushedTip(bare: string, branch: string): string | null {
  const r = spawnSync("git", ["--git-dir", bare, "rev-parse", `refs/heads/${branch}`], {
    encoding: "utf8",
    env: hermeticEnv(),
  });
  return r.status === 0 ? r.stdout.trim() : null;
}

/**
 * The `gh` answers an update run makes, in the order the rules must stand.
 *
 * Order is load-bearing: the run's PR body QUOTES the words its own calls are
 * matched by ("merge" appears throughout a body), so a specific rule must come
 * before a loose one — `pr create` before `pr merge`, `issue close` before
 * `issue comment` (a close carries a `--comment` flag).
 */
function rules(
  latest: string,
  options: {
    base?: Tree;
    target?: Tree;
    baseTag?: string;
    downloadFail?: "base" | "target" | "both";
    /** The number of this repository's own pull request standing OPEN on the branch. */
    openPr?: number;
    /** The number of one a person closed without merging — a declined version. */
    closedPr?: number;
    /** The number of one that was merged: applied, so not a decline. */
    mergedPr?: number;
    notice?: number;
    defaultBranch?: string;
    /** True for the one release whose default branch does not hold the entry workflow. */
    noPrEntry?: boolean;
  } = {},
): FakeGhRule[] {
  const baseTag = options.baseTag ?? "v0.1.0";
  const fail = options.downloadFail;
  const download = (tag: string, entries: Tree): FakeGhRule =>
    fail === "both" || fail === (tag === baseTag ? "base" : "target")
      ? { match: [tag, "release", "download", "-D"], code: 1, stdout: "no such asset" }
      : {
          match: [tag, "release", "download", "-D"],
          writes: [{ name: ASSET_NAME, from: zipOf(`${tag}.zip`, tag, entries) }],
        };
  return [
    { match: [`repos/${UPSTREAM_REPO}/releases/latest`], stdout: latest },
    download(baseTag, options.base ?? BASE_FILES),
    download(latest, options.target ?? TARGET_FILES),
    // Whether the default branch already holds the workflow that hands a pull request
    // to validation. Answered "yes" by default, which is every update after the release
    // that adds it; the one release it does not is its own test below. Listed before the
    // generic repository rule, whose needle this URL also contains.
    options.noPrEntry
      ? { match: [`contents/.github/workflows/${PR_ENTRY_WORKFLOW}`], code: 1, stdout: JSON.stringify({ message: "Not Found" }) }
      : { match: [`contents/.github/workflows/${PR_ENTRY_WORKFLOW}`], stdout: JSON.stringify({ type: "file" }) },
    // The merge gate's own reads, which `executeMerge` gathers on the way to the same
    // `gh pr merge` this script used to call. Listed before the generic
    // `repos/owner/repo` rule below, which every one of these URLs also contains —
    // answering that with a branch name is what a `check-runs` read chokes on — and
    // before the rollup poll, whose needle would answer them all.
    //
    // A bot-authored pull request, which is the release's shape and one of the two
    // the machinery may merge. The update's own is authored by the token's owner; the
    // identity read answers that case, and it is not reached here.
    {
      match: ["pr", "view", "isDraft,author"],
      stdout: JSON.stringify({
        isDraft: false,
        author: { is_bot: true, login: "github-actions[bot]" },
        state: "OPEN",
        headRefOid: "abc123",
        headRefName: "atomaton/update-v0.2.0",
        baseRefName: "main",
        title: "Update to v0.2.0",
        labels: [],
        body: "",
      }),
    },
    { match: ["pr", "view", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
    // The head's own verdict: a pull request the machinery merges has passed
    // `atomaton-check` on the head it merges (`decideMergeReadiness`), and a rule keyed on
    // the commit answers every head in this fixture alike unless a case overrides it.
    {
      match: ["check-runs"],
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
    { match: ["actions/runs?head_sha="], stdout: JSON.stringify({ workflow_runs: [] }) },
    { match: ["rules/branches/"], stdout: "[]" },
    { match: ["/files"], stdout: "" },
    { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { parent: null } } } }) },
    { match: [`repos/owner/repo`], stdout: options.defaultBranch ?? "main" },
    {
      match: ["pr", "list"],
      // A body is an argv element like any other, and `match` is a substring test: a
      // pull request body carrying the word this rule is named by would answer the
      // `pr create` that posted it. Measured, on a body that said "list" once.
      notMatch: ["--body"],
      stdout: JSON.stringify(
        options.openPr
          ? [{ number: options.openPr, state: "OPEN", isCrossRepository: false }]
          : options.closedPr
            ? [{ number: options.closedPr, state: "CLOSED", isCrossRepository: false }]
            : options.mergedPr
              ? [{ number: options.mergedPr, state: "MERGED", isCrossRepository: false }]
              : [],
      ),
    },
    { match: ["pr", "create"], stdout: `https://example.test/owner/repo/pull/9` },
    { match: ["pr", "edit"], stdout: "" },
    // The rollup poll: the required check exists, so the wait ends on its first
    // attempt. The answer is the projection `readPullRequest` returns, not a
    // jq'd count -- the read goes through the one module that reads a pull
    // request, and the filter is `lib/wait-for-required-check.ts`'s.
    { match: ["pr", "view"], stdout: JSON.stringify({ statusCheckRollup: [{ name: "atomaton-check" }] }) },
    { match: ["pr", "checks"], stdout: "" },
    { match: ["pr", "merge"], stdout: "" },
    {
      match: ["issue", "list", `"Atomaton release" in:title`],
      stdout: JSON.stringify(
        options.notice
          ? [{ number: options.notice, state: "OPEN", body: `${NOTICE_MARKER}\nAtomaton release v0.1.0 is available.` }]
          : [],
      ),
    },
    { match: ["issue", "close"], stdout: "" },
    { match: ["issue", "comment"], stdout: "" },
  ];
}

/**
 * The two modes, as the trees that declare them.
 *
 * `pr-agent` names `engineer`; `pr` names nobody, because nothing would be read.
 */
const PR_AGENT = "base_branch: main\ndeploy: {}\nupdate:\n  on_new_release: pr-agent\nagents:\n  on_update_conflict: engineer\n";

const run = (
  dir: string,
  extraArgs: string[] = [],
  env: Record<string, string> = {},
  options: {
    notice?: number;
    noPrEntry?: boolean;
    openPr?: number;
    closedPr?: number;
    mergedPr?: number;
    /** The releases' own trees, for a test whose release ships something in particular. */
    base?: Tree;
    target?: Tree;
  } = {},
  // Prepended, because the rules for a dispatch are MORE specific than the ones
  // above: a `gh api .../issues/9/comments` call would otherwise match the generic
  // `issue comment` rule, whose match is two substrings that argv carries inside one
  // path segment.
  extraRules: FakeGhRule[] = [],
) =>
  runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo", ...extraArgs], {
    cwd: dir,
    rules: [...extraRules, ...rules("v0.2.0", options)],
    env,
  });

describe("a run that cannot start", () => {
  test("no token is a red run that touches nothing", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("ATOMATON_UPDATE_TOKEN");
    expect(r.ghCalls.filter((call) => call[0] === "pr" || call[0] === "issue")).toEqual([]);
  });

  test("a dirty working tree is refused before anything is written", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    writeFileSync(join(dir, CHECK), "a person's uncommitted edit\n");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("not clean");
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list")).toEqual([]);
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).toBeNull();
  });

  test("a checkout with no manifest is refused, rather than reading as up to date", () => {
    const bare = temp("update-bare-nothing-");
    const r = run(bare, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("cannot say which release it came from");
  });

  test("an unreadable target release is a red run, not an empty one", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
      rules: rules("v0.2.0", { downloadFail: "target" }),
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("the target release (v0.2.0) could not be read");
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list")).toEqual([]);
  });
});

describe("a run that is already settled", () => {
  test("the tree is on the release asked for: nothing is done, nothing is called", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.2.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    // The one read it makes is the latest release's tag; no write follows.
    expect(r.ghCalls.filter((call) => call[0] === "pr" || call[0] === "issue")).toEqual([]);
  });
});

describe("a clean update", () => {
  test("applies the plan, pushes the branch, opens the pull request, merges after the checks", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    // The tree now holds the target's content, and the dropped file is gone.
    expect(readFileSync(join(dir, CHECK), "utf8")).toBe("check: two\n");
    expect(existsSync(join(dir, GONE))).toBe(false);

    // The branch reached the origin, and its commit is the machinery's.
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).not.toBeNull();

    const created = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create");
    expect(created).toHaveLength(1);
    const create = created[0] ?? [];
    expect(create).toContain("--head");
    expect(create).toContain(updateBranchFor("v0.2.0"));
    expect(create).toContain(updateTitle("v0.2.0"));

    // The merge is the script's own, made after the checks it waited for: the
    // rollup was polled for the required check's existence, the checks were
    // watched, and the merge carries no `--auto` -- the script does not depend
    // on the repository having auto-merge enabled, because the wait is one it
    // can make itself.
    const viewed = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "view");
    expect(viewed.length).toBeGreaterThan(0);
    const watched = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "checks");
    expect(watched).toHaveLength(1);
    const merged = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "merge");
    expect(merged).toHaveLength(1);
    expect(merged[0]).not.toContain("--auto");
    // The merge is made as the update token -- the identity that opened the pull
    // request -- so its push is real, and `deploy.on_merge` runs on its own. No
    // dispatch follows a clean update: the repository's ordinary chain does the
    // deploying, the way a person's merge would.
    expect(r.ghCalls.filter((call) => call[0] === "workflow")).toEqual([]);
  });

  /**
   * A fork holds branches of its own, and `atomaton/update-<tag>` in somebody's fork is
   * the same name as this repository's. The read that looks for an existing pull request
   * matches on that name, so before it asked whose branch it was, this run rewrote a
   * stranger's title and body and merged it. Now the fork's pull request is not an
   * answer, and the run opens its own.
   */
  test("a fork's pull request on the same branch is neither rewritten nor merged", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, {}, [
      { match: ["pr", "list"], stdout: JSON.stringify([{ number: 12, state: "OPEN", isCrossRepository: true }]) },
    ]);
    expect(r.status).toBe(0);
    expect(r.stderr, "the pull request it passed over is named").toContain("#12");

    const pr = r.ghCalls.filter((call) => call[0] === "pr");
    expect(pr.filter((call) => call[1] === "edit"), "somebody else's pull request is not rewritten").toEqual([]);
    const merges = pr.filter((call) => call[1] === "merge");
    expect(merges, "and not merged").toHaveLength(1);
    expect(merges[0]).not.toContain("12");

    const created = pr.filter((call) => call[1] === "create");
    expect(created, "its own is opened instead").toHaveLength(1);
    expect(created[0]).toContain(updateBranchFor("v0.2.0"));
  });

  /**
   * Two runs for one release is this script's ordinary case — the release applies it
   * inline and the notice dispatches the same update — so the run that reads first can
   * still be applying, committing and pushing when the other one's pull request appears
   * on the branch. The edit-or-open decision is therefore taken from a read of its own at
   * the point of use: reusing the answer from the top of the run opens a second pull
   * request, which GitHub refuses.
   */
  test("a pull request the other run opened while this one pushed is edited, not duplicated", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, {}, [
      // The first read is the declined question, answered before the other run got there.
      { match: ["pr", "list"], attempt: 1, stdout: "[]" },
      // The second is the decision itself, answered after it did.
      {
        match: ["pr", "list"],
        attempt: 2,
        stdout: JSON.stringify([{ number: 9, state: "OPEN", isCrossRepository: false }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(
      r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create"),
      "the pull request the other run opened stands",
    ).toEqual([]);
    const edited = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "edit");
    expect(edited).toHaveLength(1);
    expect(edited[0]).toContain("9");
  });

  /** The other half of that read: this repository's own pull request is updated in place. */
  test("the pull request this repository already has is edited, not opened again", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 9 });
    expect(r.status).toBe(0);

    const edited = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "edit");
    expect(edited).toHaveLength(1);
    expect(edited[0]).toContain("9");
    expect(edited[0]).toContain(updateTitle("v0.2.0"));
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toEqual([]);
  });
});

/**
 * A version a person declined by closing its pull request (#1227).
 *
 * The close is the only trace that decision leaves on GitHub, so a run that reads only
 * the OPEN pull requests sees a branch nobody has touched and takes the release again.
 * Both halves of the update lane read `prOnHead` now, which answers the close
 * separately; what these pin is that this half acts on it -- nothing is applied,
 * pushed, opened or started, and the person is told why where they will look.
 */
describe("a version whose pull request a person closed", () => {
  /** A comment on the thread: the machinery's own unless it is written as somebody's. */
  type ThreadComment = string | { body: string; by: "person" };

  /**
   * The read of the source thread that decides whether the news was already said.
   *
   * The author matters now (#1262): whether the marker is a record or a quotation is
   * exactly who wrote it, so only a `by: "person"` body is a person's.
   */
  const thread = (threadComments: ThreadComment[]): FakeGhRule => ({
    match: ["api", "repos/owner/repo/issues/42/comments"],
    stdout: JSON.stringify(
      threadComments.map((comment, index) => {
        const byPerson = typeof comment !== "string";
        return { id: index + 1, body: byPerson ? comment.body : comment, user: { type: byPerson ? "User" : "Bot" } };
      }),
    ),
  });

  /** The comment this run posted, or undefined when it posted none. */
  const comments = (calls: string[][]): string[][] => calls.filter((call) => call[0] === "issue" && call[1] === "comment");

  test("nothing is applied, pushed, opened or started", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([])]);
    expect(r.status).toBe(0);

    expect(readFileSync(join(dir, CHECK), "utf8"), "the tree the person closed the pull request on is left alone").toBe(
      "check: one\n",
    );
    expect(pushedTip(bare, updateBranchFor("v0.2.0")), "and no commit is pushed onto its branch").toBeNull();
    expect(
      r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list"),
      "no pull request is opened, rewritten or merged over a declined version",
    ).toEqual([]);
    expect(r.ghCalls.filter((call) => call[0] === "workflow"), "and no update is started").toEqual([]);
    expect(r.stderr).toContain("#12");
    expect(r.stderr).toContain("declined");
  });

  /**
   * The reason and the next step, once. The hourly notice is what would post the same
   * sentence every hour, and the marker is what the next run finds and stands down on.
   */
  test("the reason and the next step are said once on the thread that asked", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const first = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([])]);
    expect(first.status).toBe(0);

    const said = comments(first.ghCalls);
    expect(said, "one comment, on the thread that asked").toHaveLength(1);
    expect(said[0]).toContain("42");
    const body = said[0]?.[said[0].indexOf("--body") + 1] ?? "";
    expect(body).toContain(declinedUpdateMarker("v0.2.0"));
    expect(body, "which pull request was closed").toContain("#12");
    expect(body, "and what taking it anyway looks like").toContain("reopen");

    const again = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([body])]);
    expect(again.status).toBe(0);
    expect(comments(again.ghCalls), "the same state is not the same news twice").toEqual([]);
  });

  /**
   * The marker is a record only where the MACHINERY wrote it (#1262).
   *
   * This repository's threads quote the wire format constantly. Read off the raw body, a
   * person's quotation of the marker counted as this run's own notice, so the dedupe
   * fired and the person the decline was addressed to was never told. Both ways of
   * quoting it are here: fenced, which the tag readers step over, and in prose, which
   * the shaping strips.
   */
  test("a person quoting the marker does not stand in for the notice", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const said: ThreadComment[] = [
      { body: ["The notice reads:", "", "```", declinedUpdateMarker("v0.2.0"), "```"].join("\n"), by: "person" },
      { body: `Does ${declinedUpdateMarker("v0.2.0")} mean the release is not taken?`, by: "person" },
    ];
    const r = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread(said)]);
    expect(r.status).toBe(0);
    expect(comments(r.ghCalls), "the machinery had not said it, so this run says it").toHaveLength(1);
  });

  /**
   * A thread carrying the form nothing could read — `update-declined` before it was a
   * registered tag — is told once more, because that marker is not evidence the person
   * ever got the sentence. From there the marker this run writes counts, which is where
   * the cost of registering the tag stops.
   */
  test("a thread carrying only the old wire form is told once more", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const legacy = "<!-- atomaton:update-declined:v0.2.0 -->\nv0.2.0 was declined here.";
    const r = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([legacy])]);
    expect(r.status).toBe(0);
    expect(comments(r.ghCalls)).toHaveLength(1);
  });

  /** With nobody asking, the open notice is the thread the machinery already keeps. */
  test("with no thread asking, it is said on the open notice", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12, notice: 7 }, [
      { match: ["api", "repos/owner/repo/issues/7/comments"], stdout: "[]" },
    ]);
    expect(r.status).toBe(0);
    const said = comments(r.ghCalls);
    expect(said).toHaveLength(1);
    expect(said[0]).toContain("7");
    expect(said[0]?.[said[0].indexOf("--body") + 1] ?? "").toContain(declinedUpdateMarker("v0.2.0"));
  });

  /**
   * The last venue, and the one this configuration always has: `update.on_new_release:
   * pr-agent` writes no notice while a pull request stands, so an update started from
   * the Actions button (no `--source`) has nowhere else to put the reason. The pull
   * request the person closed is the thread they are looking at.
   */
  test("with neither a thread nor a notice, it is said on the pull request that was closed", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [
      { match: ["api", "repos/owner/repo/issues/12/comments"], stdout: "[]" },
    ]);
    expect(r.status).toBe(0);
    const said = comments(r.ghCalls);
    expect(said).toHaveLength(1);
    expect(said[0]).toContain("12");
    expect(said[0]?.[said[0].indexOf("--body") + 1] ?? "").toContain(declinedUpdateMarker("v0.2.0"));
  });

  /**
   * A merge is the release APPLIED, not a decline, so it decides nothing about the
   * version. The tree is still on the old release in this fixture, which is the state a
   * merged pull request whose merge did not land would leave.
   */
  test("a merged pull request is not a decline", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { mergedPr: 12 });
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toHaveLength(1);
  });

  /**
   * The way back in, with no state of its own: a reopened pull request IS an open one,
   * and the run resumes on it exactly as it does on one it never closed.
   */
  test("reopening the pull request resumes the update on it", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 12 });
    expect(r.status).toBe(0);
    const edited = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "edit");
    expect(edited).toHaveLength(1);
    expect(edited[0]).toContain("12");
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toEqual([]);
  });
});

describe("a clean update continued", () => {
  // The release that cannot be started by an event, and the reason `apply-to-self`
  // does not get to report success over an unmergeable pull request. `pull_request_target`
  // runs the default branch's copy of its workflow, so the release that adds that
  // workflow cannot be handed over by it -- and the same pull request removes the
  // `pull_request` trigger that used to do the job. Nothing fires, the required check
  // never registers, and the wait times out with the tree still on the old release.
  //
  // The dispatch is validation rather than the check workflow, because validation is
  // what writes the mirrored context a ruleset reads.
  test("the release that adds the entry workflow dispatches validation itself", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { noPrEntry: true });
    expect(r.status).toBe(0);

    const sent = r.ghCalls.filter((call) => call[0] === "workflow" && call[1] === "run");
    expect(sent, "one hand-off, for the pull request this run opened").toHaveLength(1);
    expect(sent[0]).toContain("atomaton-validate-pr.yml");
    expect(sent[0]).toContain("number=9");
    expect(sent[0]).toContain(`branch=${updateBranchFor("v0.2.0")}`);
    // The read that decides it, named so the test fails if the decision moves to a
    // different question -- a version number, or the pull request's own tree.
    expect(r.ghCalls.filter((call) => call.join(" ").includes(`contents/.github/workflows/${PR_ENTRY_WORKFLOW}`))).toHaveLength(1);
  });

  test("a notice standing open is closed, with the pull request named", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);
    const closed = r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "close");
    expect(closed).toHaveLength(1);
    const close = closed[0] ?? [];
    expect(close).toContain("12");
    const comment = close[close.indexOf("--comment") + 1] ?? "";
    expect(comment).toContain(NOTICE_MARKER);
    expect(comment).toContain("#9");
  });

  test("the pull request body reports the plan, and the leftovers it did not touch", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    const body = (r.ghCalls.find((call) => call[0] === "pr" && call[1] === "create") ?? [])[
      (r.ghCalls.find((call) => call[0] === "pr" && call[1] === "create") ?? []).indexOf("--body") + 1
    ] ?? "";
    expect(body, "a tree with no local difference loses nothing").toContain(
      "Nothing of this repository's stood in the way",
    );
    expect(body).toContain(`\`${GONE}\``);
  });
});

/**
 * The one stop this version has: a tree that differs from the release it came from.
 *
 * The update overwrites the delivery tree with the release's own files, so it cannot
 * tell the repository's words from the release's — and until the work that preserves
 * them lands, applying over them would delete them with no trace. So the run refuses
 * before it writes anything, and the paths are the report.
 */
/**
 * What an overwrite replaces is reported, not refused (#1374).
 *
 * The update overwrites the delivery tree with the release's own files, so a path this
 * repository had written itself cannot survive the copy. Refusing the whole plan over
 * one, as this run used to, left an adopting tree unable to take any release at all —
 * including the release that fixes its update path. So the release is taken, the paths
 * are named in the pull request, and the follow-up issue the first-stage check opens
 * hands them back. The half that must still wait is the merge: it is the restoring
 * commits that finish this pull request, not the run's own check.
 */
describe("an update that replaces content this repository wrote", () => {
  test("the overwrite applies, the pull request names the path, and nothing merges yet", () => {
    const { dir, bare } = fixtureRepo({ ...BASE_FILES, [CHECK]: "check: customised by the adopter\n" }, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    // The overwrite happened: the release's copy is what the tree holds now, and the
    // commit is the machinery's on the update branch.
    expect(readFileSync(join(dir, CHECK), "utf8")).toBe("check: two\n");
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).not.toBeNull();

    const created = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create");
    expect(created).toHaveLength(1);
    const create = created[0] ?? [];
    const body = create[create.indexOf("--body") + 1] ?? "";
    expect(body).toContain(`\`${CHECK}\``);
    expect(body, "the kind of difference is part of what is reported").toContain("upstream modified");
    expect(body).toContain("Machinery paths this overwrite replaced");
    expect(body).toContain("opens one follow-up issue");
    expect(body, "the body does not promise a merge this run will not make").toContain("does not merge itself");

    // The merge is the follow-up's, not this run's: nothing is merged, and the notice
    // stays open because the release is on a branch rather than on the base branch.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "merge")).toEqual([]);
    expect(r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "close")).toEqual([]);
    expect(r.stderr, "the log says why it stands").toContain("stands unmerged");
  });

  /**
   * The second kind of difference, and the one easiest to get wrong: a deletion. The
   * overwrite puts the release's copy back, which is why this path is in the list — the
   * tree deliberately does not have it, and the follow-up is where that is decided.
   */
  test("a path this tree deleted is replaced too, and named", () => {
    // The tree deleted `GONE`; both releases still ship it, unchanged, so the release
    // being taken has nothing to say about the path and the tree alone decided it.
    const keptOnly: Tree = { [CHECK]: "check: one\n" };
    const target: Tree = { [CHECK]: "check: two\n", [GONE]: "gone: one\n" };
    // The tree lacks `GONE`, which its own release shipped, and the target still ships it.
    const { dir, bare } = fixtureRepo(keptOnly, "v0.1.0");
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
      rules: rules("v0.2.0", { base: BASE_FILES, target, notice: 12 }),
    });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).not.toBeNull();
    expect(existsSync(join(dir, GONE)), "the overwrite put the release's copy back").toBe(true);

    const created = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create");
    const create = created[0] ?? [];
    const body = create[create.indexOf("--body") + 1] ?? "";
    expect(body).toContain(`\`${GONE}\``);
  });

  /**
   * The thread that asked hears the state it is actually in.
   *
   * `--source` is the thread a `!upgrade` came from, and the note this run leaves there
   * used to say "once the checks pass, it can merge" for every unmerged pull request.
   * On this pull request that is the one piece of advice that undoes the change: the
   * merge waits for the commits the follow-up issue asks for, and a person who merges
   * first puts the release on the base branch with this repository's own words still
   * missing.
   */
  test("the thread that asked is told the merge waits for the restoring commits", () => {
    const { dir } = fixtureRepo({ ...BASE_FILES, [CHECK]: "check: customised by the adopter\n" }, "v0.1.0");
    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    const writes = commentWrites(r.ghCalls);
    const asked = writes.find((write) => write.number === "31")?.body ?? "";
    expect(asked).toContain("does not merge itself yet");
    expect(asked).toContain("follow-up issue");
    expect(asked, "the sentence that would undo the follow-up").not.toContain("once they pass, it can merge");
  });

  /**
   * And the notice hears it too, which is the half an `!upgrade` on the notice itself
   * loses: there `--source` IS the notice, so the source thread is skipped as a
   * duplicate and the replaced paths would otherwise reach nobody. The hourly
   * re-dispatch re-posts the same body, so the report is deduped by its words.
   */
  test("the notice is told once, however often the update is re-dispatched", () => {
    // Two dispatches of one release are two checkouts of the tree it is applied to, not
    // one tree run twice: the first run takes the release, and a second run in the same
    // checkout is an update with nothing to do.
    const first = fixtureRepo({ ...BASE_FILES, [CHECK]: "customised\n" }, "v0.1.0");
    const began = run(first.dir, ["--source", "12"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(began.status).toBe(0);
    const said = commentWrites(began.ghCalls).find((write) => write.number === "12")?.body ?? "";
    expect(said).toContain("does not merge itself yet");

    const again = fixtureRepo({ ...BASE_FILES, [CHECK]: "customised\n" }, "v0.1.0");
    const second = run(again.dir, ["--source", "12"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/12/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: said }]),
      },
    ]);
    expect(second.status).toBe(0);
    expect(
      commentWrites(second.ghCalls).filter((write) => write.number === "12"),
      "the notice already says it",
    ).toEqual([]);
  });

  /**
   * `update.on_new_release: pr-agent` is read where the follow-up issue is opened, not
   * here: this run has no issue and no pull request the agent could be started on
   * before the overwrite commit exists. What this pins is that the update run itself
   * starts nobody — a dispatch from here would be a second answer to the same question.
   */
  test("`pr-agent` starts nobody here; the follow-up issue is where an agent is named", () => {
    const { dir } = fixtureRepo({ ...BASE_FILES, [CHECK]: "customised by the adopter\n" }, "v0.1.0", PR_AGENT);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "workflow")).toEqual([]);
  });
});

/**
 * The two trailers the first-stage check reads (#1373).
 *
 * `Atomaton-Overwrite` names the release this tree became, `Atomaton-From` the one it
 * came from; together they pick an overwrite commit out of a branch's history, and
 * `Atomaton-From` is the release whose asset the local differences are recomputed
 * against. Read back through git's own trailer parser, because the next reader is git.
 */
describe("the overwrite commit", () => {
  test("names both releases, as trailers git can read", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    const trailers = spawnSync(
      "git",
      ["--git-dir", bare, "log", "-1", "--format=%(trailers)", updateBranchFor("v0.2.0")],
      { encoding: "utf8", env: hermeticEnv() },
    ).stdout;
    expect(trailers).toContain("Atomaton-Overwrite: v0.2.0");
    expect(trailers).toContain("Atomaton-From: v0.1.0");
  });
});

describe("an update that is nothing but a name", () => {
  test("a target whose contents match the tree's release changes nothing and opens nothing", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    // The target zip's manifest names the same release the tree came from, so the
    // plan is empty however the tag is spelled.
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
      rules: [
        { match: ["repos/yuma-seno/atomaton/releases/latest"], stdout: "v0.2.0" },
        { match: ["v0.1.0", "release", "download", "-D"], writes: [{ name: ASSET_NAME, from: zipOf("base.zip", "v0.1.0", BASE_FILES) }] },
        { match: ["v0.2.0", "release", "download", "-D"], writes: [{ name: ASSET_NAME, from: zipOf("target.zip", "v0.1.0", BASE_FILES) }] },
        { match: ["repos/owner/repo"], stdout: "main" },
      ],
    });
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "pr" || call[0] === "issue")).toEqual([]);
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).toBeNull();
  });
});

/**
 * The branch the push lands on, read before it is written.
 *
 * One release can be noticed twice — the release workflow applies it inline and the
 * notice dispatches the same update — and both runs commit the same tree under
 * different commits. The push is a `--force`, so without reading the branch first the
 * second run replaces the first's commit, and a resolver's commit on that branch with
 * it. That is a tree nobody can tell apart and a commit nobody can use: a run checked
 * out on the losing one has no way to publish. #1026 measured it.
 */
describe("the branch the push lands on", () => {
  const BRANCH = updateBranchFor("v0.2.0");

  /**
   * A checkout whose update branch already carries a commit this run cannot reproduce.
   *
   * A resolver's work on the branch — the one tree the plan will never produce again —
   * so every run against this fixture stands down at the remote head.
   */
  function branchHoldingAResolversCommit(): { dir: string; bare: string; tip: string } {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    gitIn(dir, ["switch", "-q", "-c", BRANCH]);
    writeFileSync(join(dir, CHECK), "check: resolved by hand\n");
    gitIn(dir, [
      "-c", "user.name=resolver", "-c", "user.email=resolver@example.test",
      "commit", "-q", "-am", "resolve the collision",
    ]);
    gitIn(dir, ["push", "--quiet", "origin", BRANCH]);
    gitIn(dir, ["switch", "-q", "main"]);
    const tip = pushedTip(bare, BRANCH);
    if (tip === null) throw new Error("the fixture's resolver commit is not on the branch");
    return { dir, bare, tip };
  }

  test("a second run for the same release stands down instead of replacing the first commit", () => {
    // Two checkouts of the same tree, as the two entrances have: the trees are
    // identical and the commits that apply them are not.
    const first = fixtureRepo(BASE_FILES, "v0.1.0");
    expect(run(first.dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }).status).toBe(0);
    const tip = pushedTip(first.bare, BRANCH);
    expect(tip).not.toBeNull();

    const second = fixtureRepo(BASE_FILES, "v0.1.0");
    // The two entrances run in their own checkouts, so their base commits are never the
    // same object even when the tree is: amend keeps the tree and moves the commit.
    gitIn(second.dir, [
      "-c", "user.name=fixture", "-c", "user.email=fixture@example.test",
      "commit", "-q", "--amend", "-m", "seed, second checkout",
    ]);
    gitIn(second.dir, ["remote", "set-url", "origin", first.bare]);
    const r = run(second.dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    // The shape that made the force-push destructive: same tree, different commit.
    expect(gitIn(second.dir, ["rev-parse", "HEAD"]).trim()).not.toBe(tip ?? "");
    expect(gitIn(second.dir, ["rev-parse", "HEAD^{tree}"]).trim()).toBe(
      gitIn(first.dir, ["rev-parse", "HEAD^{tree}"]).trim(),
    );

    expect(pushedTip(first.bare, BRANCH), "the first run's commit is still the branch").toBe(tip);
    expect(r.stderr).toContain("standing down");

    // The stand-down is at the push, not at the pull request: the same tree is already
    // on its way, so this run carries on to the pull request and its checks.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toHaveLength(1);
  });

  test("a branch carrying a commit this run did not make is left alone", () => {
    const { dir, bare, tip } = branchHoldingAResolversCommit();

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, BRANCH), "the resolver's commit is still the branch").toBe(tip);
    expect(r.stderr).toContain("holds a tree this run did not produce");
    // Nothing describes a tree the branch does not hold: no pull request was opened
    // or rewritten from this run's plan.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && (call[1] === "create" || call[1] === "edit"))).toEqual([]);
  });

  /**
   * Where a stood-down run says why (#1202).
   *
   * It pushes nothing, opens nothing and merges nothing, so the log used to be the only
   * record — and nobody watching the update reads an Actions log. The reason and the next
   * step go to the thread that asked, else the notice, else nowhere.
   */
  test("the thread that asked is told the reason and the next step", () => {
    const { dir } = branchHoldingAResolversCommit();

    // A notice stands open as well, so a run that told it instead of the thread that asked
    // is a run this test sees.
    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    const writes = commentWrites(r.ghCalls);
    expect(writes.map((write) => write.number)).toEqual(["31"]);
    expect(writes[0]?.body).toContain("holds a tree this run did not produce");
    expect(writes[0]?.body, "and what a person does about it").toContain(`Deleting \`${BRANCH}\``);
    // Nothing stands on this branch, so the delete really is the clean slate the old
    // advice promised -- and the comment says which condition makes it one.
    expect(writes[0]?.body).toContain("while nothing has been opened on the branch");
  });

  test("with nobody asking, the open notice is told instead", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    const writes = commentWrites(r.ghCalls);
    expect(writes.map((write) => write.number)).toEqual(["12"]);
    expect(writes[0]?.body).toContain("holds a tree this run did not produce");
    expect(writes[0]?.body).toContain(`Deleting \`${BRANCH}\``);
    expect(writes[0]?.body).toContain("while nothing has been opened on the branch");
  });

  /**
   * The advice and the decline rule, in the order a person follows them (#1227's review).
   *
   * A stand-down used to end with "delete the branch and run the update again". That is
   * no longer a retry when a pull request stands on the branch: deleting it closes the
   * pull request, and a close without a merge is how the update now reads "this version
   * was declined". So the advice would end the version it was trying to re-apply, and the
   * branch it sends the person to delete is one the update never creates again.
   *
   * This pins both halves: the stand-down names the way that works (finish it on the
   * branch) and says what a delete costs, and the run after the delete reads the closed
   * pull request and leaves the version alone rather than re-applying it.
   */
  test("a stood-down branch whose pull request stands is not reset by deleting it", () => {
    const { dir, bare, tip } = branchHoldingAResolversCommit();
    const standing = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 4 });
    expect(standing.status).toBe(0);
    expect(pushedTip(bare, BRANCH), "a standing pull request does not make the branch this run's").toBe(tip);

    const said = commentWrites(standing.ghCalls);
    expect(said.map((write) => write.number)).toEqual(["31"]);
    const body = said[0]?.body ?? "";
    expect(body).toContain("holds a tree this run did not produce");
    // The way that works, named: finish it on the branch and merge the pull request that
    // is standing on it, by hand.
    expect(body).toContain("merge #4");
    expect(body, "and why the delete is not a retry here").toContain(`Deleting \`${BRANCH}\` is not a reset`);
    expect(body).toContain("closes #4");
    expect(body, "the advice that would end the version is not given").not.toContain("run the update again");

    // A person does what that advice used to say. GitHub closes the pull request with the
    // branch, and the closed pull request is the answer the next run gets.
    gitIn(dir, ["push", "--quiet", "origin", "--delete", BRANCH]);
    expect(pushedTip(bare, BRANCH)).toBeNull();

    const next = fixtureRepo(BASE_FILES, "v0.1.0");
    gitIn(next.dir, ["remote", "set-url", "origin", bare]);
    const after = run(next.dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 4 }, [
      { match: ["api", "repos/owner/repo/issues/31/comments"], stdout: "[]" },
    ]);
    expect(after.status).toBe(0);
    expect(pushedTip(bare, BRANCH), "a declined version does not get its branch back").toBeNull();
    expect(
      after.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list"),
      "and no pull request is opened over it",
    ).toEqual([]);
    expect(after.stderr).toContain("declined");

    // The news a person gets afterwards is the decline, not another round of the same
    // stand-down: this is what the delete turned out to mean.
    const told = commentWrites(after.ghCalls);
    expect(told).toHaveLength(1);
    expect(told[0]?.body).toContain("was declined here: pull request #4 was closed without being merged");
  });

  test("with neither, nothing is posted and the log is the whole of it", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    expect(commentWrites(r.ghCalls)).toEqual([]);
    expect(r.stderr).toContain("holds a tree this run did not produce");
  });

  /**
   * The notice re-dispatches this update hourly while the branch stands, and without a
   * check the same report lands every hour on the thread a person is already reading
   * (#1223). The thread is read before the write, and the identical words already on it
   * are the report — the second run posts nothing.
   */
  test("the same stand-down is not posted a second time onto the thread that asked", () => {
    const { dir } = branchHoldingAResolversCommit();
    // No pull request stands in this fixture, so the words are the no-pull-request ones.
    const said = branchDisagreementComment("v0.2.0", BRANCH, 0);

    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/31/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: said }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls), "the report is already on #31").toEqual([]);
  });

  test("the same stand-down is not posted a second time onto the notice either", () => {
    const { dir } = branchHoldingAResolversCommit();
    // No pull request stands in this fixture, so the words are the no-pull-request ones.
    const said = branchDisagreementComment("v0.2.0", BRANCH, 0);

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/12/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: said }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls), "the report is already on #12").toEqual([]);
  });

  /** The check reads the words, not the thread: different words are a different report. */
  test("a stand-down whose words are not on the thread yet is still posted", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/31/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: "a different comment entirely" }]),
      },
    ]);
    expect(r.status).toBe(0);
    const writes = commentWrites(r.ghCalls);
    expect(writes.map((write) => write.number)).toEqual(["31"]);
    expect(writes[0]?.body).toContain("holds a tree this run did not produce");
  });

  /**
   * A thread that cannot be read is answered anyway: the report reaching a person is
   * worth more than the dedupe is, and the next hour's run still dedupes what this one
   * posts.
   */
  test("a thread that cannot be read is answered, rather than the report being dropped", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      { match: ["api", "repos/owner/repo/issues/31/comments"], code: 1, stderr: "gh: Not Found (HTTP 403)" },
    ]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls).map((write) => write.number)).toEqual(["31"]);
    expect(r.stderr).toContain("could not read #31");
  });

  test("a branch the origin does not hold yet is pushed, as it always was", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, BRANCH)).toBe(gitIn(dir, ["rev-parse", "HEAD"]).trim());
  });

  test("an origin that cannot be read is a red run, not a push over what it holds", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    // Not a missing branch: the remote itself is unreadable, so what the branch holds
    // is unknown — and a ref this run could not read is not one it may replace.
    gitIn(dir, ["remote", "set-url", "origin", join(dir, "not-a-repository.git")]);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(`could not read ${BRANCH} from origin`);
    expect(pushedTip(bare, BRANCH)).toBeNull();
    // The `pr list` read is the run's first question now (a declined version is not
    // applied at all), so what this pins is that no pull request was WRITTEN.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list")).toEqual([]);
  });
});

/**
 * The push argv, asserted as argv.
 *
 * The fixture above pushes to a bare repository over a file path, which takes the
 * other branch of `pushArgs` and cannot see a credential at all. Which credentials
 * a push carries is decided entirely in the argv, so that is what these read:
 * a checkout's `http.https://github.com/.extraheader` is reset, or it authenticates
 * the push as the run's own token and a `contents: read` job gets a 403.
 */
describe("the push argv", () => {
  const BRANCH = "atomaton/update-v0.24.0";
  // Through the boundary, not as a literal: `pushArgs` takes the update lane's own type,
  // because a push made as the workflow's token starts no `push` event at all.
  const TOKEN = updateTokenFromEnv({ ATOMATON_UPDATE_TOKEN: "ATOMATON_TOKEN" });
  if (TOKEN === null) throw new Error("the fixture secret is empty");

  test("a GitHub https remote is pushed with the update token, the checkout's header reset", () => {
    expect(pushArgs("https://github.com/owner/repo", TOKEN, BRANCH)).toEqual([
      "-c",
      "http.extraheader=",
      "-c",
      "http.https://github.com/.extraheader=",
      "push",
      "--force",
      "https://x-access-token:ATOMATON_TOKEN@github.com/owner/repo",
      `HEAD:refs/heads/${BRANCH}`,
    ]);
  });

  test("a `.git` suffix is not carried into the URL the token is put in", () => {
    expect(pushArgs("https://github.com/owner/repo.git", TOKEN, BRANCH)).toContain(
      "https://x-access-token:ATOMATON_TOKEN@github.com/owner/repo",
    );
  });

  test("a remote that is not GitHub https keeps the checkout's own credentials", () => {
    // A test's file remote, and an SSH remote the checkout already carries: the
    // update token is not this run's to add there, and no header is reset.
    for (const url of ["/tmp/atomaton-fixture/remote.git", "git@github.com:owner/repo.git"]) {
      expect(pushArgs(url, TOKEN, BRANCH, false)).toEqual([
        "push",
        url,
        `HEAD:refs/heads/${BRANCH}`,
      ]);
    }
  });

  /**
   * The premise the whole stacked branch rests on, as argv (#1434): the machinery
   * never force-pushes it. What is on that branch may be a resolver's commit, and a
   * forced push would take it out from under the check that just read it — a loss no
   * test of the merge itself could see, because the merge would still be correct.
   *
   * The update branch keeps its `--force` (a branch nobody has filled, from a plan two
   * runs compute the same), so both answers are pinned here. This is the shape the
   * stacked push is made with: `pushBranch(branch, token, false)`, which is
   * `update-atomaton.ts`'s only call with a third argument.
   */
  test("the stacked branch is pushed without `--force`, and the update branch with it", () => {
    for (const url of ["https://github.com/owner/repo", "https://github.com/owner/repo.git", "/tmp/remote.git"]) {
      expect(pushArgs(url, TOKEN, BRANCH, false), "the stacked branch is never forced").not.toContain("--force");
      expect(pushArgs(url, TOKEN, BRANCH), "the update branch is").toContain("--force");
    }
  });
});

/** `git` against the bare origin: what a branch there actually carries. */
function bareGit(bare: string, args: string[]): string {
  const r = spawnSync("git", ["--git-dir", bare, ...args], { encoding: "utf8", env: hermeticEnv() });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")} in ${bare} failed: ${r.stderr}`);
  return r.stdout;
}

/** A release that ships a definition file, and the tree on the release the update starts from. */
const SKILL = ".github/atomaton/skills/demo/SKILL.md";
const DEFINITION_BASE: Tree = { ...BASE_FILES, [SKILL]: "one\n" };
const DEFINITION_TARGET: Tree = { [CHECK]: "check: two\n", [SKILL]: "two\n" };

/** The `pr create` whose `--head` is `head`, or [] when none was made. */
function createFor(calls: string[][], head: string): string[] {
  return (
    calls.find(
      (call) => call[0] === "pr" && call[1] === "create" && call[call.indexOf("--head") + 1] === head,
    ) ?? []
  );
}

/** The number the fixture gives the definitions' pull request, so the two are distinguishable. */
const STACKED_PR = 10;

/** The head the fixture says the definitions' branch carries. */
const STACKED_HEAD = "def456";

/**
 * What the machinery reads when it judges the definitions' pull request.
 *
 * It is a pull request into a branch that is not the default one, which is the whole
 * reason it is fixtured apart from the update's own: no ruleset covers that base, so the
 * only thing it is judged on is the check on its head, and its base has to answer as the
 * update branch for the pair's order to be what the test measures.
 *
 * Prepended to the shared rules, before them, because both pull requests are opened by
 * `gh pr create` and the first matching rule wins.
 */
function stackedRules(check: "success" | "failure" | "none" = "success"): FakeGhRule[] {
  const checkRuns =
    check === "none"
      ? []
      : [
          {
            name: "atomaton-check",
            status: "completed",
            conclusion: check,
            external_id: "",
            completed_at: "2026-01-01T00:00:00Z",
          },
        ];
  return [
    // The run opens two pull requests, and the first is the definitions' one. Keyed on the
    // call rather than on `--head`, because the update's own body names the stacked branch
    // and a body is an argv element like any other.
    { match: ["pr", "create"], attempt: 1, stdout: `https://example.test/owner/repo/pull/${STACKED_PR}` },
    { match: ["pr", "create"], attempt: 2, stdout: "https://example.test/owner/repo/pull/9" },
    {
      match: ["pr", "view", String(STACKED_PR), "isDraft,author"],
      stdout: JSON.stringify({
        isDraft: false,
        author: { is_bot: true, login: "github-actions[bot]" },
        state: "OPEN",
        headRefOid: STACKED_HEAD,
        headRefName: definitionsBranchFor("v0.2.0"),
        baseRefName: updateBranchFor("v0.2.0"),
        title: stackedTitle("v0.2.0"),
        labels: [],
        body: "",
      }),
    },
    { match: ["pr", "view", String(STACKED_PR), "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
    { match: [`commits/${STACKED_HEAD}/check-runs`], stdout: JSON.stringify({ check_runs: checkRuns }) },
    { match: [`actions/runs?head_sha=${STACKED_HEAD}`], stdout: JSON.stringify({ workflow_runs: [] }) },
  ];
}

/** The pull request numbers this run merged, in the order it merged them. */
function mergedNumbers(calls: string[][]): string[] {
  return calls.filter((call) => call[0] === "pr" && call[1] === "merge").map((call) => call[2] ?? "");
}

/**
 * The definitions half of an update (#1431, #1434).
 *
 * What a release ships is the machinery's and this project's at once, with opposite
 * owners: the update branch replaces the first and must not touch the second. So the
 * definitions are merged three ways onto a branch stacked on the update branch, and the
 * two pull requests reach the default branch in that order. Everything below is measured
 * against a real git origin — the commits, their parents and their trailers are the
 * record the child pull request's check reads (#1435), so nothing here may be a mock.
 */
describe("the definitions a release brings", () => {
  test("are merged onto a branch stacked on the update branch, never onto it", () => {
    const { dir, bare } = fixtureRepo(DEFINITION_BASE, "v0.1.0");
    const r = run(
      dir,
      [],
      { ATOMATON_UPDATE_TOKEN: "tok" },
      { base: DEFINITION_BASE, target: DEFINITION_TARGET },
      stackedRules(),
    );
    expect(r.status).toBe(0);

    const updateTip = pushedTip(bare, updateBranchFor("v0.2.0")) ?? "";
    const stackedTip = pushedTip(bare, definitionsBranchFor("v0.2.0")) ?? "";
    expect(updateTip, "the update branch is pushed").not.toBe("");
    expect(stackedTip, "and so is the branch the definitions are on").not.toBe("");

    // The acceptance criterion, measured: the update branch's tree holds this project's
    // definition, byte for byte, and the stacked branch holds the release's.
    expect(bareGit(bare, ["show", `${updateTip}:${SKILL}`])).toBe("one\n");
    expect(bareGit(bare, ["show", `${stackedTip}:${SKILL}`])).toBe("two\n");

    // The trailers ride on the branch's own first commit — the one whose parent is the
    // update branch's head — which is the only commit guaranteed to be the machinery's.
    const own = bareGit(bare, ["rev-list", "--reverse", `${updateTip}..${stackedTip}`])
      .trim()
      .split("\n");
    expect(own, "exactly one commit above the update branch").toHaveLength(1);
    expect(bareGit(bare, ["rev-parse", `${stackedTip}^`]).trim()).toBe(updateTip);
    const message = bareGit(bare, ["log", "-1", "--format=%B", stackedTip]);
    expect(message).toContain("Atomaton-Merge-Base: v0.1.0");
    expect(message, "a clean merge says so rather than leaving the line out").toContain(
      "Atomaton-Conflicts: none",
    );

    // The stacked pull request is opened against the update branch, which is what makes
    // it a stacked one.
    const stacked = createFor(r.ghCalls, definitionsBranchFor("v0.2.0"));
    expect(stacked.length, "the stacked pull request was opened").toBeGreaterThan(0);
    expect(stacked[stacked.indexOf("--base") + 1]).toBe(updateBranchFor("v0.2.0"));

    // The order they reach the default branch in (#1436), measured from the calls: the
    // definitions' pull request merges into the update branch first, and the update's own
    // pull request only after that — judged on the head that merge left, whose check has
    // passed by then. Anything else would put the release's machinery on the default
    // branch with this tree's definitions still on a side branch.
    expect(mergedNumbers(r.ghCalls), "the definitions first, then the update").toEqual([
      String(STACKED_PR),
      "9",
    ]);
    expect(r.stderr).toContain("merged the definitions' pull request #" + STACKED_PR);

    // And the pull request on the definitions says so, because that is where a reader of it
    // is: who merges it, on what, and what follows.
    const stackedBody = (() => {
      const created = r.ghCalls.find(
        (call) =>
          call[0] === "pr" && call[1] === "create" && call[call.indexOf("--head") + 1] === definitionsBranchFor("v0.2.0"),
      );
      return created?.[created.indexOf("--body") + 1] ?? "";
    })();
    expect(stackedBody).toContain("The machinery merges this pull request into");
    expect(stackedBody).toContain("then merges into the default branch");
  });

  /**
   * The same flow with nothing having validated the definitions' head — a conflicted merge
   * whose markers are still there, a resolver who has not pushed, a check still running.
   *
   * One refusal covers all three, and that is the design: the machinery merges only a head
   * `atomaton-check` has passed, and the pair comes back to this same call once it has. The
   * test is on the refusal because it is the state a conflicted merge starts in: the
   * markers are committed, the check on them is red, and nothing merges until a resolver
   * turns it green.
   */
  test("a definitions pull request nothing has validated is not merged, and neither is the update", () => {
    const { dir } = fixtureRepo(DEFINITION_BASE, "v0.1.0");
    const r = run(
      dir,
      [],
      { ATOMATON_UPDATE_TOKEN: "tok" },
      { base: DEFINITION_BASE, target: DEFINITION_TARGET },
      stackedRules("none"),
    );
    expect(r.status, r.stderr).toBe(0);
    expect(mergedNumbers(r.ghCalls), "nothing merged").toEqual([]);
    expect(r.stderr).toContain("the head commit carries no \"atomaton-check\" run");
    expect(r.stderr).toContain("stands unmerged");
  });

  test("a release whose definitions this tree already holds stacks nothing", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, definitionsBranchFor("v0.2.0"))).toBeNull();
    expect(createFor(r.ghCalls, definitionsBranchFor("v0.2.0"))).toEqual([]);
    // The update itself is unchanged: one pull request, and it merges on its own check.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "merge")).toHaveLength(1);
  });

  test("a second run rewrites neither the stacked branch nor its pull request", () => {
    const { dir, bare } = fixtureRepo(DEFINITION_BASE, "v0.1.0");
    const options = { base: DEFINITION_BASE, target: DEFINITION_TARGET };
    const first = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, options);
    expect(first.status).toBe(0);
    const stackedTip = pushedTip(bare, definitionsBranchFor("v0.2.0"));

    const again = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, options);
    expect(again.status).toBe(0);
    expect(pushedTip(bare, definitionsBranchFor("v0.2.0")), "the same branch, the same commit").toBe(
      stackedTip,
    );
    expect(
      pushedTip(bare, definitionsBranchFor("v0.2.0", 2)),
      "the update is idempotent: a re-run does not rebuild what already sits on this head",
    ).toBeNull();
    expect(createFor(again.ghCalls, definitionsBranchFor("v0.2.0"))).toEqual([]);
  });

  test("a merge path that resolves outside the tree is refused before anything is written", () => {
    // `isDefinitionPath` answers which side of the update a path belongs to, and it
    // answers by prefix — so this path is a definition path and lands outside the
    // checkout. The release's manifest is the only place it can come from, which is why
    // the check is on the resolved destination and is made before the branch is cut.
    const escape = ".github/atomaton/skills/../../../../atomaton-escape.md";
    const { dir, bare } = fixtureRepo(DEFINITION_BASE, "v0.1.0");
    const r = run(
      dir,
      [],
      { ATOMATON_UPDATE_TOKEN: "tok" },
      { base: DEFINITION_BASE, target: { ...DEFINITION_TARGET, [escape]: "written somewhere else\n" } },
    );
    expect(r.status, r.stderr).toBe(0);

    // Nothing happened anywhere: no branch here, no branch on the origin, no file
    // outside the tree, and the tree exactly as the run's own commit left it.
    expect(pushedTip(bare, definitionsBranchFor("v0.2.0"))).toBeNull();
    expect(gitIn(dir, ["status", "--porcelain"]).trim(), "the tree holds nothing uncommitted").toBe("");
    expect(existsSync(join(dir, "..", "atomaton-escape.md")), "nothing escaped the checkout").toBe(false);

    // And the body says which path, and that this is a "nothing was written" stop.
    const body = createFor(r.ghCalls, updateBranchFor("v0.2.0"));
    const text = body[body.indexOf("--body") + 1] ?? "";
    expect(text).toContain("resolves outside the tree");
    expect(text).toContain("Nothing was written, pushed or opened");
    expect(r.stderr).toContain("resolves outside the tree");
  });

  test("a branch pushed without its pull request says so, rather than saying nothing happened", () => {
    const { dir, bare } = fixtureRepo(DEFINITION_BASE, "v0.1.0");
    const r = run(
      dir,
      [],
      { ATOMATON_UPDATE_TOKEN: "tok" },
      { base: DEFINITION_BASE, target: DEFINITION_TARGET },
      [
        // Only the stacked pull request fails to open, and it is named by its title: the
        // update branch's own `pr create` carries this branch's name in its body, so a
        // rule matching the branch would answer both.
        { match: ["pr", "create", stackedTitle("v0.2.0")], code: 1, stderr: "boom" },
      ],
    );
    expect(r.status, r.stderr).toBe(0);

    // The state a person resumes from: the branch is on the origin, and there is no
    // pull request on it. Saying "nothing was written" here would send them to re-run
    // the whole update for a branch that is already there.
    expect(pushedTip(bare, definitionsBranchFor("v0.2.0")), "the branch is on the origin").not.toBeNull();
    const body = createFor(r.ghCalls, updateBranchFor("v0.2.0"));
    const text = body[body.indexOf("--body") + 1] ?? "";
    expect(text).toContain("could not open the stacked pull request");
    expect(text).toContain("no pull request was opened on it");
    expect(text).not.toContain("Nothing was written, pushed or opened");
  });

  test("a conflict is committed with the markers, and listed in the trailer", () => {
    const { dir, bare } = fixtureRepo({ ...DEFINITION_BASE, [SKILL]: "ours\n" }, "v0.1.0");
    const r = run(
      dir,
      [],
      { ATOMATON_UPDATE_TOKEN: "tok" },
      { base: DEFINITION_BASE, target: DEFINITION_TARGET },
      // The check on a branch carrying markers is red — that is what the markers are for —
      // so this is the state the pair is in until a resolver's commit turns it green.
      stackedRules("failure"),
    );
    expect(r.status).toBe(0);
    expect(mergedNumbers(r.ghCalls), "a conflicted definitions merge is not merged").toEqual([]);
    const stackedTip = pushedTip(bare, definitionsBranchFor("v0.2.0")) ?? "";
    expect(stackedTip).not.toBe("");
    const message = bareGit(bare, ["log", "-1", "--format=%B", stackedTip]);
    expect(message).toContain(`Atomaton-Conflicts: ${SKILL}`);
    expect(bareGit(bare, ["show", `${stackedTip}:${SKILL}`])).toContain("<<<<<<< ours");

    // The request names the path, and says who was started for it. The fixture's
    // config.yaml names nobody (`agents.on_update_conflict` is unset), so the honest
    // state is a pull request standing for a person — the one the body must not dress
    // up as resolved. That a named agent is started is `dispatchUpdateConflictAgent`'s
    // own contract (`adapters/actions`), not this run's to re-measure through a fake
    // that cannot read back the marker it posts.
    const stacked = createFor(r.ghCalls, definitionsBranchFor("v0.2.0"));
    expect(stacked[stacked.indexOf("--body") + 1] ?? "").toContain(SKILL);
    expect(r.stderr).toContain("no agent is named for it");
  });
});
