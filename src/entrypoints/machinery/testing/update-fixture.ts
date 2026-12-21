import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { crc32 } from "node:zlib";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { ASSET_NAME, NOTICE_MARKER } from "../notify-new-release.ts";
import { RELEASE_MANIFEST } from "../../../domain/machinery/machinery-layout.ts";
import { PR_ENTRY_WORKFLOW } from "../../../domain/delivery/shipped-workflows.ts";
import { removeTemp, hermeticEnv, type FakeGhRule } from "./harness.ts";

/**
 * The update, end to end against a real git repository and a fake `gh`: the fixtures
 * `update-atomaton.test.ts` and `local/update.test.ts` share.
 */

/** Temp directories this file made, removed in one place rather than at every call site. */
const MADE: string[] = [];

/** Remove what `temp` made; each test file calls it from its own `afterAll`. */
export function cleanupTemps(): void {
  for (const dir of MADE) removeTemp(dir);
}

export function temp(prefix: string): string {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  MADE.push(dir);
  return dir;
}

/** A tree's files beyond the manifest itself. */
export type Tree = Record<string, string>;

export const CHECK = ".github/workflows/atomaton-check.yml";
export const GONE = ".github/workflows/atomaton-gone.yml";
export const BASE_FILES: Tree = { [CHECK]: "check: one\n", [GONE]: "gone: one\n" };
export const TARGET_FILES: Tree = { [CHECK]: "check: two\n" };
export const UPSTREAM_REPO = "yuma-seno/atomaton";

const manifestJson = (version: string, files: string[]): string =>
  JSON.stringify({ version, files: [RELEASE_MANIFEST, ...files] });

/** One zip archive of `entries` plus the manifest naming them, as the release carries them. */
export function zipOf(name: string, version: string, entries: Tree): string {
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
export function gitIn(dir: string, args: string[]): string {
  const r = spawnSync("git", args, { cwd: dir, encoding: "utf8", env: hermeticEnv() });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${r.stderr}`);
  return r.stdout;
}

/**
 * A checkout standing in for the adopted tree: the manifest and its files
 * committed on `main`, with a bare repository as `origin` the push can reach.
 */
export function fixtureRepo(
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
export function pushedTip(bare: string, branch: string): string | null {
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
export function rules(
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
        body: "<!-- atomaton:auto-merge=update -->",
      }),
    },
    // The provenance status the update job writes on its head (`domain/delivery/auto-merge.ts`).
    {
      match: ["commits/abc123/status"],
      stdout: JSON.stringify({
        sha: "abc123",
        statuses: [{ context: "atomaton/auto-merge", state: "success", creator: { login: "github-actions[bot]" } }],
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
