/**
 * rescue.ts — keeping an unfinished run's work tree on a branch of its own, and putting
 * it back before the next run's agent starts. The names and the wording are
 * `domain/work/rescue.ts`; this is the git half.
 *
 * ## Saving never runs git inside the work tree's repository
 *
 * The work tree's `.git` is writable by the user the shell and third-party servers run
 * as, and saving happens as the runner, holding a token, while the agent is running. A
 * `core.fsmonitor` or a hook written into that repository would run with both. So every
 * git command of a save uses a git directory of the machinery's own, pointed at the work
 * tree with `GIT_WORK_TREE`, and what it needs from the repository (`HEAD`, `MERGE_HEAD`,
 * the index, the shallow list) is read as plain files that must not be links. It borrows
 * the objects through `alternates`, which carries no configuration.
 *
 * Nothing of the work tree's `HEAD`, index or files changes on a save.
 *
 * No save looks inside a submodule or nested repository either: for a gitlink already in
 * the index, `git add` runs `git status` in that directory, which reads ITS `.git/config`.
 * So gitlinks are left out of the add, and changes to them are not saved.
 *
 * ## Restoring is ordinary git
 *
 * It runs before any agent has run in the job, on the checkout the job just made. Only
 * what talks to the remote goes through `git-network.ts`, which holds the token.
 */
import { workTreeGit } from "../../../adapters/github/work-tree-git.ts";
import { gitFetch, gitLsRemote, isolatedGitEnv, remoteUrl } from "../../../adapters/github/git-network.ts";
import {
  closeSync,
  constants,
  existsSync,
  fstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readSync,
  realpathSync,
  lstatSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import {
  parseSnapshotMessage,
  pathList,
  snapshotMessage,
  type SnapshotMeta,
} from "../../../domain/work/rescue.ts";

/** GitHub refuses a push holding a blob over 100 MB, and would refuse the whole snapshot with it. */
const MAX_BLOB_BYTES = 90 * 1024 * 1024;
const GIT_TIMEOUT_MS = 180_000;
const ZERO = "0".repeat(40);
const GITLINK = "160000";
const WORKFLOWS_DIR = ".github/workflows/";

interface Result {
  code: number;
  stdout: string;
  stderr: string;
}

interface State {
  worktree: string;
  branch: string;
  runId: string;
  /** The commit the checkout was on when the run began. A later one may be unpushed work. */
  startHead: string;
  /** Set when the restore failed: the branch holds work this run does not, and must not be written. */
  disabled: boolean;
}

interface Saved {
  key: string;
  outcome: "saved" | "cleared";
  skipped: string[];
}

export type SyncResult =
  | { readonly outcome: "saved"; readonly skipped: readonly string[] }
  | { readonly outcome: "cleared" }
  | { readonly outcome: "off" }
  | { readonly outcome: "failed"; readonly why: string };

export type RestoreResult =
  | { readonly outcome: "nothing" }
  | {
      readonly outcome: "restored";
      readonly runId: string;
      readonly files: number;
      readonly conflicts: readonly string[];
      readonly merging: boolean;
      readonly skipped: readonly string[];
    }
  | { readonly outcome: "failed"; readonly why: string };

const statePath = (dir: string): string => join(dir, "state.json");
const savedPath = (dir: string): string => join(dir, "saved.json");

/** What the result comment appends. Written by these steps and read by the comment writers. */
export const notePath = (dir: string): string => join(dir, "note.md");

function readJson<T>(path: string): T | undefined {
  try {
    return JSON.parse(readFileSync(path, "utf8")) as T;
  } catch {
    return undefined;
  }
}

export function rescueState(dir: string): { branch: string; disabled: boolean } | undefined {
  return readJson<State>(statePath(dir));
}

/** `git`, with no `GIT_*` inherited, so nothing outside this call can aim it elsewhere. */
function git(args: string[], options: { cwd: string; env?: Record<string, string>; stdin?: string }): Result {
  const env: Record<string, string> = {};
  for (const [name, value] of Object.entries(process.env)) {
    if (value !== undefined && !name.startsWith("GIT_")) env[name] = value;
  }
  const proc = Bun.spawnSync(["git", ...args], {
    cwd: options.cwd,
    env: { ...env, GIT_TERMINAL_PROMPT: "0", ...options.env },
    stdin: options.stdin === undefined ? "ignore" : new TextEncoder().encode(options.stdin),
    timeout: GIT_TIMEOUT_MS,
  });
  return { code: proc.exitCode ?? 1, stdout: proc.stdout.toString(), stderr: proc.stderr.toString() };
}

/** `git` on the work tree, without the token and as the user its `.git` may run programs as. */
function treeGit(args: string[], options: { cwd: string; env?: Record<string, string>; stdin?: string }): Result {
  const { cmd, env } = workTreeGit(args, { GIT_TERMINAL_PROMPT: "0", ...options.env });
  const proc = Bun.spawnSync(cmd, {
    cwd: options.cwd,
    env,
    stdin: options.stdin === undefined ? "ignore" : new TextEncoder().encode(options.stdin),
    timeout: GIT_TIMEOUT_MS,
  });
  return { code: proc.exitCode ?? 1, stdout: proc.stdout.toString(), stderr: proc.stderr.toString() };
}

function must(result: Result, what: string): string {
  if (result.code !== 0) throw new Error(`${what}: ${(result.stderr || result.stdout).trim()}`);
  return result.stdout;
}

const fields = (output: string): string[] => output.split("\0").filter((part) => part !== "");

type Entries = Map<string, { mode: string; sha: string }>;

/** `ls-files -s -z` or `ls-tree -r -z` output, by path. */
function entriesOf(output: string): Entries {
  return new Map(
    fields(output).map((line) => {
      const tab = line.indexOf("\t");
      const [mode, second, third] = line.slice(0, tab).split(" ");
      return [line.slice(tab + 1), { mode: mode!, sha: second === "blob" || second === "commit" ? third! : second! }];
    }),
  );
}

/** `update-index --index-info` input giving each path what `entries` has for it, or removing it. */
function indexInfo(paths: Iterable<string>, entries: Entries): string {
  return [...paths]
    .map((path) => {
      const entry = entries.get(path);
      return entry === undefined ? `0 ${ZERO}\t${path}\0` : `${entry.mode} ${entry.sha} 0\t${path}\0`;
    })
    .join("");
}

const pathOfStage = (line: string): string => line.slice(line.indexOf("\t") + 1);

// ── Reading the work tree's repository as files ────────────────────────────────

/**
 * A file under the work tree's `.git`, or `undefined`. A path that resolves anywhere else
 * is refused: what is read here can end up in a pushed commit, so a link to
 * `/proc/self/environ` would publish the token.
 */
function readRepoFile(worktree: string, relative: string): Uint8Array | undefined {
  const expected = join(realpathSync(worktree), ".git", relative);
  try {
    if (realpathSync(expected) !== expected) return undefined;
    const fd = openSync(expected, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
      const stat = fstatSync(fd);
      if (!stat.isFile()) return undefined;
      const bytes = new Uint8Array(stat.size);
      let offset = 0;
      while (offset < stat.size) {
        const read = readSync(fd, bytes, offset, stat.size - offset, offset);
        if (read <= 0) break;
        offset += read;
      }
      return bytes.subarray(0, offset);
    } finally {
      closeSync(fd);
    }
  } catch {
    return undefined;
  }
}

const readRepoText = (worktree: string, relative: string): string | undefined => {
  const bytes = readRepoFile(worktree, relative);
  return bytes === undefined ? undefined : new TextDecoder().decode(bytes);
};

const shaLines = (text: string | undefined): string[] =>
  (text ?? "").split("\n").map((line) => line.trim()).filter((line) => /^[0-9a-f]{40}$/.test(line));

function readHead(worktree: string): string {
  const head = (readRepoText(worktree, "HEAD") ?? "").trim();
  if (/^[0-9a-f]{40}$/.test(head)) return head;
  const ref = /^ref: (refs\/[^\s]+)$/.exec(head)?.[1];
  if (ref !== undefined && !ref.split("/").includes("..")) {
    const loose = shaLines(readRepoText(worktree, ref))[0];
    if (loose !== undefined) return loose;
    const packed = (readRepoText(worktree, "packed-refs") ?? "").split("\n").find((line) => line.endsWith(` ${ref}`));
    const sha = shaLines(packed?.split(" ")[0])[0];
    if (sha !== undefined) return sha;
  }
  throw new Error("could not read HEAD of the work tree");
}

// ── The machinery's own git directory ──────────────────────────────────────────

function privateGit(dir: string, state: State) {
  const gitDir = join(dir, "repo", ".git");
  const env: Record<string, string> = {
    ...isolatedGitEnv(gitDir, remoteUrl()),
    GIT_WORK_TREE: state.worktree,
    GIT_AUTHOR_NAME: "atomaton",
    GIT_AUTHOR_EMAIL: "atomaton@users.noreply.github.com",
    GIT_COMMITTER_NAME: "atomaton",
    GIT_COMMITTER_EMAIL: "atomaton@users.noreply.github.com",
  };
  return (args: string[], options: { stdin?: string; index?: string } = {}): Result =>
    git(["-c", "core.hooksPath=/dev/null", ...args], {
      cwd: dir,
      env: { ...env, GIT_INDEX_FILE: options.index ?? join(dir, "index") },
      stdin: options.stdin,
    });
}

type Git = ReturnType<typeof privateGit>;

function preparePrivateRepo(dir: string, state: State): Git {
  const gitDir = join(dir, "repo", ".git");
  if (!existsSync(gitDir)) {
    must(git(["init", "--quiet", "--template=", join(dir, "repo")], { cwd: dir }), "git init");
  }
  mkdirSync(join(gitDir, "objects", "info"), { recursive: true });
  mkdirSync(join(gitDir, "info"), { recursive: true });
  writeFileSync(join(gitDir, "objects", "info", "alternates"), `${join(state.worktree, ".git", "objects")}\n`);
  const shallow = shaLines(readRepoText(state.worktree, "shallow"));
  if (shallow.length > 0) writeFileSync(join(gitDir, "shallow"), `${shallow.join("\n")}\n`);
  writeFileSync(join(gitDir, "info", "exclude"), readRepoText(state.worktree, "info/exclude") ?? "");
  return privateGit(dir, state);
}

/** The unmerged entries of the work tree's index, read from a copy of it. */
function unmergedEntries(dir: string, worktree: string, run: Git): string[] {
  const bytes = readRepoFile(worktree, "index");
  if (bytes === undefined) return [];
  const copy = join(dir, "worktree-index");
  writeFileSync(copy, bytes);
  return fields(must(run(["ls-files", "-u", "-z"], { index: copy }), "reading unmerged entries"));
}

interface Change {
  oldMode: string;
  newMode: string;
  oldSha: string;
  newSha: string;
  path: string;
}

function changesIn(run: Git, head: string, index: string): Change[] {
  const parts = fields(must(run(["diff-index", "--cached", "--raw", "-z", "--no-renames", "--no-abbrev", head], { index }), "git diff-index"));
  const changes: Change[] = [];
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const [oldMode, newMode, oldSha, newSha] = parts[i]!.slice(1).split(" ");
    changes.push({ oldMode: oldMode!, newMode: newMode!, oldSha: oldSha!, newSha: newSha!, path: parts[i + 1]! });
  }
  return changes;
}

/** Put these paths back to what `HEAD` holds, in `index` only. */
function revertInIndex(run: Git, index: string, changes: readonly Change[]): void {
  if (changes.length === 0) return;
  const info = changes
    .map((c) => (c.oldMode === "000000" ? `0 ${ZERO}\t${c.path}\0` : `${c.oldMode} ${c.oldSha} 0\t${c.path}\0`))
    .join("");
  must(run(["update-index", "-z", "--index-info"], { index, stdin: info }), "git update-index");
}

/** What the branch cannot take: nested repositories, and files too large to push. */
function unpushable(run: Git, changes: readonly Change[]): Change[] {
  const nested = changes.filter((c) => c.oldMode === "000000" && c.newMode === GITLINK);
  const files = changes.filter((c) => c.newMode !== "000000" && c.newMode !== GITLINK);
  if (files.length === 0) return nested;
  const sizes = must(
    run(["cat-file", "--batch-check=%(objectsize)"], { stdin: `${files.map((c) => c.newSha).join("\n")}\n` }),
    "git cat-file",
  ).split("\n");
  return [...nested, ...files.filter((_, i) => Number(sizes[i]) > MAX_BLOB_BYTES)];
}

function remoteTips(run: Git, ...refs: string[]): Map<string, string> {
  const out = must(run(["ls-remote", remoteUrl(), ...refs]), "git ls-remote");
  return new Map(
    out.split("\n").filter(Boolean).map((line) => {
      const [sha, ref] = line.split("\t");
      return [ref!, sha!];
    }),
  );
}

function deleteBranch(run: Git, state: State): void {
  const ref = `refs/heads/${state.branch}`;
  if (!remoteTips(run, ref).has(ref)) return;
  must(run(["push", "--quiet", remoteUrl(), `:${ref}`]), `deleting ${state.branch}`);
}

/**
 * Make the branch match the work tree: push a snapshot when there is work no other branch
 * holds, and delete the branch when there is none.
 */
export function syncRescue(dir: string): SyncResult {
  const state = readJson<State>(statePath(dir));
  if (state === undefined || state.disabled) return { outcome: "off" };
  try {
    return sync(dir, state);
  } catch (error) {
    return { outcome: "failed", why: error instanceof Error ? error.message : String(error) };
  }
}

function sync(dir: string, state: State): SyncResult {
  const run = preparePrivateRepo(dir, state);
  const head = readHead(state.worktree);
  const mergeHeads = shaLines(readRepoText(state.worktree, "MERGE_HEAD"));
  // A killed predecessor's lock would refuse every later add. This directory has one writer at a time.
  for (const lock of ["index.lock", "snapshot-index.lock"]) rmSync(join(dir, lock), { force: true });

  // The index is kept between calls for its stat cache, and re-read only when HEAD moves.
  const headMarker = join(dir, "index-head");
  if (!existsSync(headMarker) || readFileSync(headMarker, "utf8") !== head) {
    must(run(["read-tree", head]), "git read-tree");
    writeFileSync(headMarker, head);
  }
  const gitlinks = [...entriesOf(must(run(["ls-files", "-s", "-z"]), "git ls-files"))]
    .filter(([, entry]) => entry.mode === GITLINK)
    .map(([path]) => `:(exclude,literal)${path}`);
  const added = run(["add", "-A", "--ignore-errors", "--pathspec-from-file=-", "--pathspec-file-nul"], {
    stdin: [".", ...gitlinks].map((spec) => `${spec}\0`).join(""),
  });
  const unreadable = [...added.stderr.matchAll(/unable to index file '?(.+?)'?$/gm)].map((m) => m[1]!);
  if (added.code !== 0 && unreadable.length === 0) must(added, "git add");

  const index = join(dir, "snapshot-index");
  writeFileSync(index, readFileSync(join(dir, "index")));
  const excluded = unpushable(run, changesIn(run, head, index));
  revertInIndex(run, index, excluded);
  // A nested repository this add found must not stay in the kept index as a gitlink.
  revertInIndex(run, join(dir, "index"), excluded.filter((c) => c.newMode === GITLINK));
  const skipped = [...unreadable, ...excluded.map((c) => c.path)];
  const tree = must(run(["write-tree"], { index }), "git write-tree").trim();
  const unmerged = mergeHeads.length > 0 ? unmergedEntries(dir, state.worktree, run) : [];

  const key = JSON.stringify([head, tree, mergeHeads, unmerged, skipped]);
  const last = readJson<Saved>(savedPath(dir));
  if (last?.key === key) {
    return last.outcome === "saved" ? { outcome: "saved", skipped: last.skipped } : { outcome: "cleared" };
  }

  const headTree = must(run(["rev-parse", `${head}^{tree}`]), "git rev-parse").trim();
  const dirty =
    tree !== headTree ||
    mergeHeads.length > 0 ||
    skipped.length > 0 ||
    // A commit made in this run that no branch holds: a push that was refused leaves one.
    (head !== state.startHead && ![...remoteTips(run).values()].includes(head));

  if (!dirty) {
    deleteBranch(run, state);
    writeFileSync(savedPath(dir), JSON.stringify({ key, outcome: "cleared", skipped } satisfies Saved));
    return { outcome: "cleared" };
  }

  const push = (snapshotTree: string, notSaved: readonly string[]): Result => {
    const meta: SnapshotMeta = { head, mergeHeads, unmerged, skipped: notSaved, runId: state.runId };
    const parents = [head, ...mergeHeads].flatMap((p) => ["-p", p]);
    const commit = must(run(["commit-tree", snapshotTree, ...parents, "-F", "-"], { stdin: snapshotMessage(meta) }), "git commit-tree").trim();
    return run(["push", "--quiet", "--force", remoteUrl(), `${commit}:refs/heads/${state.branch}`]);
  };
  let notSaved = skipped;
  let pushed = push(tree, notSaved);
  // The job's token may not write workflow files. The rest is still worth keeping.
  if (pushed.code !== 0 && /workflow/i.test(pushed.stderr)) {
    const workflows = changesIn(run, head, index).filter((c) => c.path.startsWith(WORKFLOWS_DIR));
    if (workflows.length > 0) {
      revertInIndex(run, index, workflows);
      notSaved = [...skipped, ...workflows.map((c) => c.path)];
      pushed = push(must(run(["write-tree"], { index }), "git write-tree").trim(), notSaved);
    }
  }
  must(pushed, `pushing ${state.branch}`);
  writeFileSync(savedPath(dir), JSON.stringify({ key, outcome: "saved", skipped: notSaved } satisfies Saved));
  return { outcome: "saved", skipped: notSaved };
}

/** The run finished: its work is delivered or deliberately left, so the branch goes. */
export function discardRescue(dir: string): SyncResult {
  const state = readJson<State>(statePath(dir));
  if (state === undefined || state.disabled) return { outcome: "off" };
  try {
    deleteBranch(preparePrivateRepo(dir, state), state);
    return { outcome: "cleared" };
  } catch (error) {
    return { outcome: "failed", why: error instanceof Error ? error.message : String(error) };
  }
}

// ── Restoring ──────────────────────────────────────────────────────────────────

/**
 * Put the branch's snapshot back into the work tree as uncommitted changes, and open the
 * rescue for this run. The branch is left in place: until this run has pushed a snapshot
 * of its own it is the only copy, and a runner lost in between would lose the work.
 */
export function restoreRescue(args: { dir: string; worktree: string; branch: string; runId: string }): RestoreResult {
  const { dir, branch, runId } = args;
  const worktree = resolve(args.worktree);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const at = (...a: string[]): Result => treeGit(a, { cwd: worktree });
  // The network adapter borrows the objects of the current directory's repository.
  process.chdir(worktree);
  const state: State = {
    worktree,
    branch,
    runId,
    startHead: must(at("rev-parse", "HEAD"), "git rev-parse HEAD").trim(),
    disabled: false,
  };
  let result: RestoreResult;
  try {
    result = apply(dir, worktree, branch, state.startHead);
  } catch (error) {
    result = { outcome: "failed", why: error instanceof Error ? error.message : String(error) };
    state.disabled = true;
  }
  writeFileSync(statePath(dir), JSON.stringify(state));
  return result;
}

/**
 * The snapshot of a merge under way holds `HEAD`'s version of every path it could not
 * take, and the merge commit would keep that, silently undoing what was merged in. Those
 * paths, and submodules, get what merging the two commits gives instead.
 */
function fillFromMerge(dir: string, worktree: string, snapshot: string, meta: SnapshotMeta) {
  const at = (...a: string[]): Result => treeGit(a, { cwd: worktree });
  const [incoming, ...more] = meta.mergeHeads;
  if (incoming === undefined) return { tree: `${snapshot}^{tree}`, unmerged: meta.unmerged, conflicts: [] };
  if (more.length > 0) throw new Error("the run ended merging more than one commit");
  const auto = at("merge-tree", "--write-tree", "--no-messages", "-z", meta.head, incoming);
  if (auto.code !== 0 && auto.code !== 1) must(auto, "git merge-tree");
  const [autoTree, ...stages] = fields(auto.stdout);
  const listed = (tree: string): Entries => entriesOf(must(at("ls-tree", "-r", "-z", tree), "git ls-tree"));
  const merged = listed(autoTree!);
  const paths = new Set(meta.skipped);
  for (const [path, entry] of [...listed(meta.head), ...merged]) if (entry.mode === GITLINK) paths.add(path);

  // Inside the tree's own `.git`, where the user its git runs as can write.
  const env = { GIT_INDEX_FILE: join(worktree, ".git", "atomaton-restore-index") };
  const onIndex = (args: string[], stdin?: string): string => must(treeGit(args, { cwd: worktree, env, stdin }), `git ${args[0]}`);
  onIndex(["read-tree", snapshot]);
  if (paths.size > 0) onIndex(["update-index", "-z", "--index-info"], indexInfo(paths, merged));
  const conflicted = stages.filter((line) => paths.has(pathOfStage(line)));
  return {
    tree: onIndex(["write-tree"]).trim(),
    unmerged: [...meta.unmerged.filter((line) => !paths.has(pathOfStage(line))), ...conflicted],
    conflicts: [...new Set(conflicted.map(pathOfStage))],
  };
}

function apply(dir: string, worktree: string, branch: string, head: string): RestoreResult {
  const at = (...a: string[]): Result => treeGit(a, { cwd: worktree });
  const ref = `refs/heads/${branch}`;
  const listed = gitLsRemote("--exit-code", ref);
  if (listed.code === 2) return { outcome: "nothing" };
  must(listed, "git ls-remote");
  const local = "refs/atomaton/rescue";
  must(gitFetch("--quiet", `+${ref}:${local}`), `fetching ${branch}`);
  const meta = parseSnapshotMessage(must(at("log", "-1", "--format=%B", local), "git log"));
  if (meta === undefined) throw new Error(`the tip of ${branch} is not a snapshot`);

  // A shallow checkout may not reach the commit the two sides share.
  const unrelated = [head, ...meta.mergeHeads].some((other) => at("merge-base", other, meta.head).code !== 0);
  if (unrelated && at("rev-parse", "--is-shallow-repository").stdout.trim() === "true") {
    must(gitFetch("--quiet", "--unshallow", `${head}:refs/atomaton/rescue-head`, `+${ref}:${local}`), "deepening the checkout");
  }
  const filled = fillFromMerge(dir, worktree, local, meta);
  // One parent, so the merge base is where the run stood and never the merge it was bringing in.
  const side = must(
    treeGit(["commit-tree", filled.tree, "-p", meta.head, "-m", "rescue"], {
      cwd: worktree,
      env: {
        GIT_AUTHOR_NAME: "atomaton",
        GIT_AUTHOR_EMAIL: "atomaton@users.noreply.github.com",
        GIT_COMMITTER_NAME: "atomaton",
        GIT_COMMITTER_EMAIL: "atomaton@users.noreply.github.com",
      },
    }),
    "git commit-tree",
  ).trim();
  const merged = at("merge-tree", "--write-tree", "--no-messages", "--name-only", "-z", head, side);
  if (merged.code !== 0 && merged.code !== 1) must(merged, "git merge-tree");
  const [tree, ...conflicts] = fields(merged.stdout);

  const parts = fields(must(at("diff-tree", "-r", "-z", "--no-renames", "--name-status", head, tree!), "git diff-tree"));
  const removed: string[] = [];
  const written: string[] = [];
  for (let i = 0; i + 1 < parts.length; i += 2) (parts[i] === "D" ? removed : written).push(parts[i + 1]!);
  for (const path of removed) removePath(join(worktree, path));
  if (written.length > 0) {
    must(
      treeGit(["--literal-pathspecs", "checkout", tree!, "--pathspec-from-file=-", "--pathspec-file-nul"], {
        cwd: worktree,
        stdin: written.map((path) => `${path}\0`).join(""),
      }),
      "git checkout",
    );
  }
  must(at("reset", "--quiet"), "git reset");

  const merging = restoreMerge(worktree, head, { ...meta, unmerged: filled.unmerged }, tree!, [...removed, ...written]);
  return {
    outcome: "restored",
    runId: meta.runId,
    files: removed.length + written.length,
    conflicts: [...new Set([...conflicts, ...filled.conflicts])],
    merging,
    skipped: meta.skipped,
  };
}

/** A removed submodule is a directory, which goes only when nothing is in it. */
function removePath(path: string): void {
  try {
    if (lstatSync(path).isDirectory()) rmdirSync(path);
    else rmSync(path);
  } catch {
    // Already gone, or a directory with content.
  }
}

/** Put a merge that was under way back, so its next commit still has both parents. */
function restoreMerge(worktree: string, head: string, meta: SnapshotMeta, tree: string, changed: readonly string[]): boolean {
  const at = (...a: string[]): Result => treeGit(a, { cwd: worktree });
  const open = meta.mergeHeads.filter((sha) => at("merge-base", "--is-ancestor", sha, head).code !== 0);
  if (open.length === 0) return false;
  for (const sha of open) must(at("cat-file", "-e", `${sha}^{commit}`), `the merged commit ${sha}`);

  const gitDir = join(worktree, ".git");
  mkdirSync(dirname(join(gitDir, "MERGE_HEAD")), { recursive: true });
  writeFileSync(join(gitDir, "MERGE_HEAD"), `${open.join("\n")}\n`);
  writeFileSync(join(gitDir, "MERGE_MSG"), "Merge the base branch\n");
  writeFileSync(join(gitDir, "MERGE_MODE"), "");

  // Staged, because `add -A` would not pick these up from the files: a submodule's commit,
  // and a file the merge brought in that an ignore rule matches.
  const after = entriesOf(must(at("ls-tree", "-r", "-z", tree), "git ls-tree"));
  const before = entriesOf(must(at("ls-tree", "-r", "-z", head), "git ls-tree"));
  const gitlinks = changed.filter((path) => (after.get(path) ?? before.get(path))?.mode === GITLINK);
  if (gitlinks.length > 0) {
    must(treeGit(["update-index", "-z", "--index-info"], { cwd: worktree, stdin: indexInfo(gitlinks, after) }), "git update-index");
  }
  const added = changed.filter((path) => !before.has(path) && after.has(path) && !gitlinks.includes(path));
  if (added.length > 0) {
    must(
      treeGit(["--literal-pathspecs", "add", "--intent-to-add", "--force", "--pathspec-from-file=-", "--pathspec-file-nul"], {
        cwd: worktree,
        stdin: added.map((path) => `${path}\0`).join(""),
      }),
      "git add",
    );
  }

  // The unresolved paths stay unresolved, so a commit still has to declare each of them.
  const entries = new Map<string, string[]>();
  for (const entry of meta.unmerged) {
    const match = /^(\d{6}) ([0-9a-f]{40}) ([123])\t([\s\S]+)$/.exec(entry);
    if (match === null || at("cat-file", "-e", match[2]!).code !== 0) continue;
    entries.set(match[4]!, [...(entries.get(match[4]!) ?? []), entry]);
  }
  if (entries.size > 0) {
    const info = [...entries].flatMap(([path, stages]) => [`0 ${ZERO}\t${path}`, ...stages]).map((line) => `${line}\0`);
    must(treeGit(["update-index", "-z", "--index-info"], { cwd: worktree, stdin: info.join("") }), "git update-index");
  }
  return true;
}

// ── What a person and the next agent are told ──────────────────────────────────

const runName = (runId: string): string => (runId === "" ? "an earlier run" : `run ${runId}`);

/** The result comment's line about what was put back. */
export function restoreNote(result: RestoreResult, branch: string): string {
  if (result.outcome === "nothing") return "";
  if (result.outcome === "failed") {
    return `⚠️ _The work saved on \`${branch}\` could not be put back into the work tree. The branch is left as it is, and this run's uncommitted work is not being saved._`;
  }
  const conflicts = result.conflicts.length > 0 ? ` Conflicts: ${pathList(result.conflicts)}.` : "";
  return `♻️ _This run started with the uncommitted work of ${runName(result.runId)}, restored from \`${branch}\` (${result.files} files).${conflicts}_`;
}

/** What the agent is told before it starts. */
export function restoreNotice(result: RestoreResult, branch: string): string | undefined {
  if (result.outcome === "nothing") return undefined;
  if (result.outcome === "failed") {
    return (
      `An earlier run left uncommitted work on \`${branch}\`, and it could not be put into the work tree ` +
      `(${result.why.slice(0, 500)}). Your own uncommitted work is not being saved this run, so commit early. ` +
      "Say in your report that the branch is still there."
    );
  }
  const lines = [
    `The work tree already holds the uncommitted work of ${runName(result.runId)}, which ended before it finished ` +
      `(${result.files} files, restored as uncommitted changes). Read \`git status\` and \`git diff\` before writing anything.`,
  ];
  if (result.conflicts.length > 0) {
    lines.push(
      `The branch had moved on, and these conflict: ${pathList(result.conflicts, 50)}. Resolve the markers ` +
        "(a binary file holds this branch's version, without markers).",
    );
  }
  if (result.merging) lines.push("A merge was under way and still is: `commit_and_push` closes it.");
  if (result.skipped.length > 0) {
    const held = result.merging ? " They hold what the merge itself gives, without the earlier run's edits." : "";
    lines.push(`Not saved, so not restored: ${pathList(result.skipped, 50)}.${held}`);
  }
  return lines.join("\n");
}

/** The result comment's line about what was saved. Empty when there was nothing to say. */
export function saveNote(result: SyncResult, branch: string): string {
  if (result.outcome === "saved") {
    const skipped = result.skipped.length > 0 ? ` Not saved: ${pathList(result.skipped)}.` : "";
    return `💾 _This run did not finish. Its uncommitted work is saved on \`${branch}\`, and the next run of this agent here starts with it.${skipped}_`;
  }
  if (result.outcome === "failed") {
    return `⚠️ _This run's uncommitted work could not be saved at the end. \`${branch}\` holds the last snapshot taken while it ran, if there was one._`;
  }
  return "";
}
