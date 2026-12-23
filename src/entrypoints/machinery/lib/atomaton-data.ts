/**
 * atomaton-data.ts — helpers for reading/writing per-agent session.json files
 * on the orphan `atomaton-data` git branch, this repo's persistent session
 * store (GitHub Actions runners have no other durable storage between runs).
 */
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readlinkSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { gitRun, gitRunWith } from "../../../adapters/github/gh.ts";
import { ARCHIVE_DIR, sessionDir, workspaceDir } from "../../../domain/machinery/data-layout.ts";

/**
 * The orphan branch this repository keeps its durable state on.
 *
 * One constant, because the name was written out fifteen times and a rename would
 * have to find every one — including the `origin/atomaton-data:path` refs, where a
 * missed copy reads a branch that no longer exists and silently finds nothing.
 */
export const DATA_BRANCH = "atomaton-data";

/** Path of a given agent's session file on the atomaton-data branch. */
export function sessionTargetPath(type: string, number: string | number, agent: string): string {
  return `${sessionDir(type, number)}/${agent}.json`;
}

export function nextArchiveSessionPath(
  type: string,
  number: string | number,
  agent: string,
  existingNames: readonly string[],
): string {
  const escapedAgent = agent.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const archivePattern = new RegExp(`^${escapedAgent}-(\\d+)\\.json$`);
  const nextNumber = existingNames
    .map((name) => archivePattern.exec(name))
    .filter((match): match is RegExpExecArray => match !== null)
    .reduce((max, match) => Math.max(max, Number(match[1])), 0) + 1;
  return `${sessionDir(type, number)}/${ARCHIVE_DIR}/${agent}-${nextNumber}.json`;
}

/**
 * What the store says about a session path.
 *
 * `absent` and `failed` were one `undefined`, and the difference is the whole reason
 * this type exists: a run that could not read `atomaton-data` restored nothing,
 * rebuilt a session from the thread alone, and then saved that over the real one.
 * "There is no session here" is a fact a run may start from; "I could not look" is
 * not, and the only safe answer to it is to stop.
 */
export type StoredSession =
  | { kind: "found"; content: string }
  | { kind: "absent" }
  | { kind: "failed"; why: string };

/**
 * Reads `targetPath`'s content from the `atomaton-data` branch's tip on
 * `origin`, WITHOUT checking out or otherwise disturbing the current
 * working tree/branch (just `git fetch` + `git show <ref>:<path>`).
 *
 * `ls-remote` comes first because a repository's first run has no branch yet, and
 * that is `absent`: a failed `fetch` on its own cannot tell "no branch" from "the
 * remote did not answer", and reading the second as the first is how a transient
 * failure erased a real session.
 */
export function restoreSession(targetPath: string): StoredSession {
  const head = gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH);
  if (head.code !== 0) {
    // 2 is git's own word for "--exit-code found no matching ref"; anything else is
    // the remote failing to answer, which is not an answer about this session.
    if (head.code === 2) return { kind: "absent" };
    return {
      kind: "failed",
      why: `could not reach ${DATA_BRANCH}: ${head.stderr || head.stdout || `git exited ${head.code}`}`,
    };
  }
  const fetched = gitRun("fetch", "origin", DATA_BRANCH, "--depth=1");
  if (fetched.code !== 0) {
    return {
      kind: "failed",
      why: `could not fetch ${DATA_BRANCH}: ${fetched.stderr || fetched.stdout || "(no output)"}`,
    };
  }
  const ref = `origin/${DATA_BRANCH}:${targetPath}`;
  if (gitRun("cat-file", "-e", ref).code !== 0) return { kind: "absent" };
  const shown = gitRun("show", ref);
  if (shown.code !== 0) {
    return {
      kind: "failed",
      why: `could not read ${ref}: ${shown.stderr || shown.stdout || "(no output)"}`,
    };
  }
  return { kind: "found", content: shown.stdout };
}


/**
 * What the store says about one directory of sessions.
 *
 * `StoredSession`'s distinction — there is none, or nobody could look — with the files'
 * paths in place of one file's content. A listing that failed is not an empty one, for
 * the reason that type names: a run that read one as empty rebuilds over the real thing.
 */
export type StoredSessionRefs =
  | { kind: "found"; refs: readonly string[] }
  | { kind: "failed"; why: string };

/**
 * The session files the ledger holds under `dir` — their paths, never their content.
 *
 * `restoreSession`'s second question without its second half. A judgment asking whether a
 * node has a session is not reading the session: the content is one run's memory, and
 * handing it to a judgment about the thread would put somebody else's transcript in front
 * of an answer about this node.
 *
 * The archive is not listed. An archived session is a memory a later run already
 * replaced, so a caller reading one as present would answer about nothing being held.
 */
export function listSessionRefs(dir: string): StoredSessionRefs {
  const head = gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH);
  if (head.code !== 0) {
    // 2 is git's own word for "--exit-code found no matching ref", the same reading
    // `restoreSession` makes: no branch yet is no session, anything else is not an answer.
    if (head.code === 2) return { kind: "found", refs: [] };
    return {
      kind: "failed",
      why: `could not reach ${DATA_BRANCH}: ${head.stderr || head.stdout || `git exited ${head.code}`}`,
    };
  }
  const fetched = gitRun("fetch", "origin", DATA_BRANCH, "--depth=1");
  if (fetched.code !== 0) {
    return { kind: "failed", why: `could not fetch ${DATA_BRANCH}: ${fetched.stderr || fetched.stdout || "(no output)"}` };
  }
  // The trailing slash is what makes `ls-tree` list the directory's ENTRIES; without it
  // the answer is the single entry that names the directory itself.
  const prefix = dir.endsWith("/") ? dir : `${dir}/`;
  const listed = gitRun("ls-tree", "--name-only", `origin/${DATA_BRANCH}`, "--", prefix);
  if (listed.code !== 0) {
    return { kind: "failed", why: `could not list ${prefix}: ${listed.stderr || listed.stdout || "(no output)"}` };
  }
  return {
    kind: "found",
    refs: listed.stdout
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.endsWith(".json")),
  };
}

/** `git` with something on its stdin, which `gitRun` has no way to supply. */
function gitPipe(input: string, ...args: string[]): { code: number; stdout: string; stderr: string } {
  const proc = Bun.spawnSync({ cmd: ["git", ...args], stdin: Buffer.from(input), stdout: "pipe", stderr: "pipe" });
  return {
    code: proc.exitCode ?? 1,
    stdout: proc.stdout ? proc.stdout.toString("utf8").trim() : "",
    stderr: proc.stderr ? proc.stderr.toString("utf8").trim() : "",
  };
}

/**
 * A reader of the files at the tip of `branch`, without disturbing the working tree.
 * Every read answers from the one commit that was the tip when this was called, so
 * files that were saved together are read together.
 *
 * `restoreSession` with the branch as a parameter, minus its three-way answer: an
 * index that is not there and an index that could not be read are both "rebuild it
 * from the API", so telling them apart would change what no caller does. Kept
 * separate rather than generalising that one, because its name is what tells a
 * reader which of the two stores they are looking at, and the two have opposite
 * rules about history.
 */
export function restoreFromBranch(branch: string): ((path: string) => string | undefined) | undefined {
  const fetched = gitRun("fetch", "origin", branch, "--depth=1");
  if (fetched.code !== 0) {
    // Silence here is what makes a rebuild loop invisible: the first save happens
    // into a branch that is not on origin yet, so a failed fetch is the ordinary
    // case the first time -- but so is a bad token or a rate limit, and without
    // what git said the two read the same. Logged, not reported: the standard
    // build then answers the search that is being asked, and the cost is paid the
    // next time. A WARN word is absent on purpose -- see `server-reports.test.ts`.
    console.error(`[atomaton-index] no stored index: git fetch ${branch} failed: ${fetched.stderr || fetched.stdout || "(no output)"}`);
    return undefined;
  }
  const tip = gitRun("rev-parse", "--verify", `origin/${branch}^{commit}`);
  if (tip.code !== 0) return undefined;
  return (path) => {
    const shown = gitRun("show", `${tip.stdout}:${path}`);
    return shown.code === 0 ? shown.stdout : undefined;
  };
}

/**
 * Write files as the ONLY commit on `branch`, discarding whatever was there.
 *
 * For data that is rewritten whole, whose old versions are worth nothing, and which
 * can be rebuilt if it is lost. The issue search index is all three -- see
 * `adapters/github/issue-index.ts` for what keeping its history cost before this existed.
 *
 * # Why this does not share `commitDataChanges`
 *
 * `commitDataChanges` reads the tip's tree in because it edits a tree it must preserve.
 * There is nothing to preserve here: the commit has no parent and only these files, so it
 * is blobs, a tree and a commit -- without an index or a second copy of anything on disk.
 * That also means it cannot disturb the agent's own checkout, which at this point in a
 * run may hold uncommitted work.
 *
 * # Why the force-push is safe here and would not be on `atomaton-data`
 *
 * Nothing else is on this branch. A force-push that loses a concurrent write loses
 * one refresh of an index that the next call rebuilds from `?since=`; the same
 * force-push on `atomaton-data` would drop a session that nothing can reconstruct.
 *
 * # What it returns
 *
 * Undefined when the branch is written and pushed. Otherwise the reason the save
 * did not happen: which git call failed and what git said. A `false` return kept
 * the answer for the caller and threw the diagnosis away -- a search server that
 * could not save printed a warning without a cause, and every report of it since
 * has had to be investigated from the outside (issue #849). The reason is bounded
 * to the plumbing's own stderr: no content and no credential travels either way.
 */
export function saveAsOnlyCommit(
  branch: string,
  files: ReadonlyMap<string, string>,
  commitMessage: string,
): string | undefined {
  // commit-tree takes the committer from config, which is not set in a fresh checkout.
  gitRun("config", "user.email", "action@github.com");
  gitRun("config", "user.name", "GitHub Actions");

  let entries = "";
  for (const [path, content] of files) {
    const blob = gitPipe(content, "hash-object", "-w", "--stdin");
    if (blob.code !== 0) return `could not hash-object ${path}: ${blob.stderr || blob.stdout || "(no output)"}`;
    entries += `100644 blob ${blob.stdout}\t${path}\n`;
  }
  const tree = gitPipe(entries, "mktree");
  if (tree.code !== 0) return `could not mktree for ${[...files.keys()].join(", ")}: ${tree.stderr || tree.stdout || "(no output)"}`;
  // No parent: the branch is one commit, now and after every later save.
  const commit = gitPipe(commitMessage, "commit-tree", tree.stdout);
  if (commit.code !== 0) return `could not commit-tree: ${commit.stderr || commit.stdout || "(no output)"}`;

  const pushed = gitRun("push", "--force", "origin", `${commit.stdout}:refs/heads/${branch}`);
  if (pushed.code !== 0) {
    return `could not push ${commit.stdout.slice(0, 12)} to refs/heads/${branch}: ${pushed.stderr || pushed.stdout || "(no output)"}`;
  }
  return undefined;
}
function gitIn(cwd: string, ...args: string[]): { code: number; stdout: string; stderr: string } {
  const proc = Bun.spawnSync({ cmd: ["git", ...args], cwd, stdout: "pipe", stderr: "pipe" });
  return {
    code: proc.exitCode ?? 1,
    stdout: proc.stdout ? proc.stdout.toString("utf8").trim() : "",
    stderr: proc.stderr ? proc.stderr.toString("utf8").trim() : "",
  };
}

/**
 * How often a push to `atomaton-data` is tried. Every rejected round means another writer's
 * push landed, so this many writers at once all get through.
 */
const PUSH_ATTEMPTS = 10;

/** Random, so writers rejected by the same push do not all come back at the same instant. */
function pushBackoff(attempt: number): void {
  if (attempt < PUSH_ATTEMPTS) Bun.sleepSync(Math.random() * Math.min(attempt, 5) * 1000);
}

/** What one commit on `atomaton-data` changes. Paths are relative to the branch's root. */
export interface DataChanges {
  writes?: readonly { path: string; content: string }[];
  /** A path that is already gone is not an error. */
  deletes?: readonly string[];
}

/**
 * Who a commit on `atomaton-data` is by, passed per process rather than written to the
 * checkout's config: the job's own `git` calls after this one should not change author.
 */
const DATA_IDENTITY: Record<string, string> = {
  GIT_AUTHOR_NAME: "GitHub Actions",
  GIT_AUTHOR_EMAIL: "action@github.com",
  GIT_COMMITTER_NAME: "GitHub Actions",
  GIT_COMMITTER_EMAIL: "action@github.com",
};

const DATA_REFSPEC = `+refs/heads/${DATA_BRANCH}:refs/remotes/origin/${DATA_BRANCH}`;

/**
 * How a job fetches the tip it commits on.
 *
 * A checkout that already holds `origin/atomaton-data` -- the runner, which restored its
 * session from it -- fetches as it always has: only what is new since. A checkout that
 * does not -- every small job that only records its own API calls -- takes the tip's
 * commit and trees and none of its files: the branch is hundreds of megabytes of
 * sessions and workspaces, which a job that adds one small file has no use for, and
 * which a full fetch took minutes to download at the end of a five-minute job (#2136).
 *
 * The filtered fetch leaves `remote.origin.partialclonefilter` set, which would make every
 * later fetch of another ref in the same job leave its files behind too. It is unset
 * again. The checkout stays a partial clone all the same -- the `promisor` flag and
 * `repositoryformatversion = 1` remain -- because that is what lets git treat the files
 * it skipped as fetchable rather than as corruption: a later command that reads one of
 * them downloads that one file then.
 */
function dataFetcher(): () => { code: number; stdout: string; stderr: string } {
  if (gitRun("rev-parse", "--verify", "--quiet", `refs/remotes/origin/${DATA_BRANCH}`).code === 0) {
    return () => gitRun("fetch", "origin", DATA_REFSPEC);
  }
  return () => {
    const fetched = gitRun("fetch", "--depth=1", "--filter=blob:none", "origin", DATA_REFSPEC);
    gitRun("config", "--unset", "remote.origin.partialclonefilter");
    return fetched;
  };
}

/**
 * Applies `changes` to the `atomaton-data` branch as ONE commit and pushes it, retrying
 * on push races (parallel jobs each write their own paths, but all push to the SAME
 * branch, so a race is expected, not exceptional). A retry applies the same changes to
 * the new tip, so a caller that rewrites a file from what it read must be that file's
 * only writer.
 *
 * Built out of plumbing on a temporary index -- the tip's tree read in, the changes
 * written over it, a tree and a commit made from that -- so nothing is checked out: the
 * CURRENT checkout, which may hold the agent's own uncommitted work at this point in the
 * job, is never touched, and the branch's other files never have to be on disk. `write-tree
 * --missing-ok` is what keeps them off it: without it, git downloads every file the
 * filtered fetch skipped just to confirm it exists. Writing over a path that already
 * exists does download that path's old version (git reads it while staging), and a
 * delete may too; a job that only adds its own new file downloads nothing.
 *
 * Undefined when the changes are pushed (or the branch already matched them). Otherwise
 * why they were not, the shape `saveAsOnlyCommit` answers with and for the same reason:
 * the caller's notice has to be able to say what failed. The reason is bounded to git's
 * own stderr: no file content and no credential travels either way.
 */
export function commitDataChanges(changes: DataChanges, commitMessage: string): string | undefined {
  const exists = () => gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH).code === 0;
  if (!exists()) {
    // 4b825dc6... is Git's canonical empty-tree SHA (never changes).
    const commit = gitRunWith(
      { env: DATA_IDENTITY },
      "commit-tree",
      "4b825dc642cb6eb9a060e54bf8d69288fbee4904",
      "-m",
      `init: ${DATA_BRANCH} session store`,
    );
    // An empty commit id would make the push below `:refs/heads/atomaton-data` -- a delete.
    if (commit.code !== 0 || commit.stdout === "") {
      return `could not commit-tree: ${commit.stderr || commit.stdout || "(no output)"}`;
    }
    const created = gitRun("push", "origin", `${commit.stdout}:refs/heads/${DATA_BRANCH}`);
    // Another first writer may have created it in between, which is as good.
    if (created.code !== 0 && !exists()) {
      return `could not create ${DATA_BRANCH}: ${created.stderr || created.stdout || "(no output)"}`;
    }
  }

  const fetchTip = dataFetcher();
  const indexDir = mkdtempSync(join(tmpdir(), "atomaton-data-index-"));
  const index = { env: { ...DATA_IDENTITY, GIT_INDEX_FILE: join(indexDir, "index") } };
  const tip = `refs/remotes/origin/${DATA_BRANCH}`;
  let why: string | undefined;
  try {
    for (let attempt = 1; attempt <= PUSH_ATTEMPTS; attempt++) {
      const fetched = fetchTip();
      if (fetched.code !== 0) {
        why = `could not fetch ${DATA_BRANCH}: ${fetched.stderr || fetched.stdout || "(no output)"}`;
        // The first fetch failing says the remote cannot be read at all. A later one is a
        // writer that is already racing, and a hiccup then is worth another round.
        if (attempt === 1) return why;
        console.error(`Fetch attempt ${attempt} failed -- retrying...`);
        pushBackoff(attempt);
        continue;
      }
      const read = gitRunWith(index, "read-tree", tip);
      if (read.code !== 0) return `could not read ${DATA_BRANCH}: ${read.stderr || read.stdout || "(no output)"}`;

      // `--index-info` takes every path from the branch's root wherever the job's cwd is;
      // `--force-remove <path>` would take a delete relative to the cwd. Mode 0 removes.
      const entries: string[] = [];
      for (const { path, content } of changes.writes ?? []) {
        const blob = gitRunWith({ env: {}, stdin: content }, "hash-object", "-w", "--stdin");
        if (blob.code !== 0) return `could not hash-object ${path}: ${blob.stderr || blob.stdout || "(no output)"}`;
        entries.push(`100644 ${blob.stdout}\t${path}`);
      }
      for (const path of changes.deletes ?? []) entries.push(`0 ${"0".repeat(40)}\t${path}`);
      if (entries.length > 0) {
        const staged = gitRunWith({ ...index, stdin: `${entries.join("\n")}\n` }, "update-index", "--index-info");
        if (staged.code !== 0) return `could not stage the changes: ${staged.stderr || staged.stdout || "(no output)"}`;
      }

      const tree = gitRunWith(index, "write-tree", "--missing-ok");
      if (tree.code !== 0) return `could not write-tree: ${tree.stderr || tree.stdout || "(no output)"}`;
      if (tree.stdout === gitRun("rev-parse", `${tip}^{tree}`).stdout) return undefined;

      const commit = gitRunWith(index, "commit-tree", tree.stdout, "-p", tip, "-m", commitMessage);
      // As above: an empty commit id would make the push a delete of the branch.
      if (commit.code !== 0 || commit.stdout === "") return `could not commit-tree: ${commit.stderr || commit.stdout || "(no output)"}`;

      const pushed = gitRun("push", "origin", `${commit.stdout}:refs/heads/${DATA_BRANCH}`);
      if (pushed.code === 0) return undefined;
      why = `could not push to ${DATA_BRANCH}: ${pushed.stderr || pushed.stdout || "(no output)"}`;

      console.error(`Push attempt ${attempt} failed (concurrent push) -- refetching and retrying...`);
      pushBackoff(attempt);
    }
  } finally {
    try {
      rmSync(indexDir, { recursive: true, force: true });
    } catch {
      // Nothing about the save depends on it, and the operating system cleans /tmp up.
    }
  }

  return why ?? `could not commit to ${DATA_BRANCH}`;
}

/**
 * Fetch the tip of `atomaton-data` to read files from, the way `commitDataChanges` fetches
 * it to write: in a checkout that does not hold the branch yet, its commit and trees and
 * none of its files. `readDataFiles` then downloads the few files a reader wants.
 *
 * `absent` when the branch does not exist yet -- a repository whose jobs have kept
 * nothing -- which a reader takes as empty rather than as a failure.
 */
export function fetchDataTip(): { kind: "fetched" } | { kind: "absent" } | { kind: "failed"; why: string } {
  const fetched = dataFetcher()();
  if (fetched.code === 0) return { kind: "fetched" };
  // 2 is ls-remote's "no such ref"; anything else is the remote not answering.
  if (gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH).code === 2) return { kind: "absent" };
  return { kind: "failed", why: `could not fetch ${DATA_BRANCH}: ${fetched.stderr || fetched.stdout || "(no output)"}` };
}

/** `git` with bytes in and bytes out, for the object batches whose contents are not lines. */
function gitBytes(args: string[], stdin: string, env: Record<string, string> = {}): { code: number; stdout: Buffer; stderr: string } {
  const proc = Bun.spawnSync({ cmd: ["git", ...args], stdin: Buffer.from(stdin), stdout: "pipe", stderr: "pipe", env: { ...process.env, ...env } });
  return { code: proc.exitCode ?? 1, stdout: proc.stdout ?? Buffer.alloc(0), stderr: proc.stderr ? proc.stderr.toString("utf8").trim() : "" };
}

/** How many objects one fetch asks for: an argv, so not unbounded. */
const FETCH_BATCH = 500;

/**
 * The files under `pathspecs` at the fetched tip of `atomaton-data`, with their contents.
 *
 * After `fetchDataTip`'s filtered fetch none of the files is here. Reading them one at a
 * time would download them one at a time -- one request each, and a collection reads
 * dozens -- so the missing ones are asked for in one fetch by object id first. The ids are
 * found missing with lazy fetching off (`GIT_NO_LAZY_FETCH`), or the check itself would
 * download them one by one. A batch that fails is not the end: the read after it still
 * downloads each missing file as it reaches it, only slower.
 */
export function readDataFiles(pathspecs: readonly string[]): { files: { path: string; content: string }[] } | { why: string } {
  const tip = `refs/remotes/origin/${DATA_BRANCH}`;
  const listed = gitRun("ls-tree", "-r", "-z", tip, "--", ...pathspecs);
  if (listed.code !== 0) return { why: `could not list ${pathspecs.join(" ")}: ${listed.stderr || listed.stdout || "(no output)"}` };
  const entries = listed.stdout
    .split("\0")
    .filter((line) => line !== "")
    .map((line) => {
      const [meta = "", path = ""] = line.split("\t");
      return { oid: meta.split(" ")[2] ?? "", type: meta.split(" ")[1], path };
    })
    .filter((e) => e.type === "blob");
  if (entries.length === 0) return { files: [] };
  const oids = entries.map((e) => e.oid);

  const check = gitBytes(["cat-file", "--batch-check"], `${oids.join("\n")}\n`, { GIT_NO_LAZY_FETCH: "1" });
  const missing = check.stdout
    .toString("utf8")
    .split("\n")
    .filter((line) => line.endsWith(" missing"))
    .map((line) => line.split(" ")[0]!);
  for (let i = 0; i < missing.length; i += FETCH_BATCH) {
    const fetched = gitRun(
      "-c",
      "fetch.negotiationAlgorithm=noop",
      "fetch",
      "--no-tags",
      "--no-write-fetch-head",
      "--recurse-submodules=no",
      "origin",
      ...missing.slice(i, i + FETCH_BATCH),
    );
    if (fetched.code !== 0) console.error(`Could not fetch ${DATA_BRANCH}'s files in one batch; reading them one by one: ${fetched.stderr || fetched.stdout}`);
  }

  const read = gitBytes(["cat-file", "--batch"], `${oids.join("\n")}\n`);
  if (read.code !== 0) return { why: `could not read ${pathspecs.join(" ")}: ${read.stderr || "(no output)"}` };
  const files: { path: string; content: string }[] = [];
  let at = 0;
  for (const { oid, path } of entries) {
    const eol = read.stdout.indexOf(0x0a, at);
    const header = read.stdout.subarray(at, eol).toString("utf8").split(" ");
    if (eol < 0 || header[0] !== oid || header[1] !== "blob") return { why: `could not read ${path}: ${header.join(" ")}` };
    const size = Number(header[2]);
    files.push({ path, content: read.stdout.subarray(eol + 1, eol + 1 + size).toString("utf8") });
    at = eol + 1 + size + 1;
  }
  return { files };
}

/** `commitDataChanges` for one session file. */
export function saveSession(targetPath: string, content: string, commitMessage: string): string | undefined {
  return commitDataChanges({ writes: [{ path: targetPath, content }] }, commitMessage);
}

/**
 * Preserve a session before recovery as the next numbered archive entry.
 * Number allocation happens inside the retrying atomaton-data worktree so two
 * recoveries racing on the same context cannot select the same archive path.
 */
export function archiveSession(
  type: string,
  number: string | number,
  agent: string,
  content: string,
): string | undefined {
  if (gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH).code !== 0) return undefined;

  gitRun("fetch", "origin", DATA_BRANCH);
  const worktreeDir = mkdtempSync(join(tmpdir(), "atomaton-data-archive-wt-"));
  gitRun("worktree", "add", worktreeDir, `origin/${DATA_BRANCH}`);

  let archivedPath: string | undefined;
  try {
    gitIn(worktreeDir, "config", "user.email", "action@github.com");
    gitIn(worktreeDir, "config", "user.name", "GitHub Actions");

    for (let attempt = 1; attempt <= PUSH_ATTEMPTS; attempt++) {
      gitIn(worktreeDir, "fetch", "origin", DATA_BRANCH);
      gitIn(worktreeDir, "reset", "--hard", `origin/${DATA_BRANCH}`);

      const archiveDir = join(worktreeDir, sessionDir(type, number), ARCHIVE_DIR);
      mkdirSync(archiveDir, { recursive: true });
      const relativePath = nextArchiveSessionPath(type, number, agent, readdirSync(archiveDir));
      const fullPath = join(worktreeDir, relativePath);
      if (existsSync(fullPath)) continue;

      writeFileSync(fullPath, content);
      gitIn(worktreeDir, "add", relativePath);
      gitIn(worktreeDir, "commit", "-m", `session: archive ${agent} on ${type} ${number}`);

      if (gitIn(worktreeDir, "push", "origin", `HEAD:${DATA_BRANCH}`).code === 0) {
        archivedPath = relativePath;
        break;
      }

      console.error(`Archive push attempt ${attempt} failed -- retrying with the latest ${DATA_BRANCH} branch.`);
      pushBackoff(attempt);
    }
  } finally {
    gitRun("worktree", "remove", "--force", worktreeDir);
    rmSync(worktreeDir, { recursive: true, force: true });
  }

  return archivedPath;
}


// ── The agent's scratch workspace ─────────────────────────────────────────────
//
// A directory rather than a file, and the difference is why these two functions
// exist alongside the session pair above.
//
// `restoreSession` reads with `git show <ref>:<path>`, which only works on a blob.
// `saveSession` writes one file into a real worktree. A workspace is a tree of
// whatever the agent chose to leave there, so both halves need the tree form.
//
// See `domain/work/workspace.ts` for what the directory is FOR and why it is a
// directory instead of a pair of evacuate/retrieve tools.

/** Where a root issue's workspace lives on the atomaton-data branch. */
export function workspaceTargetPrefix(rootIssue: string | number): string {
  return workspaceDir(rootIssue);
}

/**
 * Unpack `prefix` from the atomaton-data branch into `destDir`.
 *
 * `git archive | tar -x` rather than a sparse checkout: it needs no worktree, no
 * index and no branch switch, which is the same property that makes
 * `restoreSession` safe to call in the middle of a run.
 *
 * The returned tree id is the id of the workspace prefix's tree at the branch tip the
 * unpack read from, or undefined when nothing was stored -- the ordinary case on the
 * first run for an issue, not a failure. The save step carries it back: when the
 * prefix's tree has changed by then, a concurrent sibling's save happened while this
 * run worked, and the save must merge that sibling's files instead of replacing the
 * prefix whole.
 *
 * The PREFIX's tree rather than the branch tip: the same run's session save pushes to
 * `atomaton-data` between restore and save -- the save steps run in that order -- so
 * the tip always moves and a tip comparison would fire the merge on every run, which
 * would resurrect files the agent deleted. Only a change to the workspace itself is
 * a sibling's save.
 */
export function restoreWorkspace(prefix: string, destDir: string): { restored: boolean; tree?: string } {
  if (gitRun("fetch", "origin", DATA_BRANCH, "--depth=1").code !== 0) return { restored: false };
  // `cat-file -e` on a tree tells us whether anything was ever saved, and keeps a
  // missing workspace from looking like a failed extraction.
  if (gitRun("cat-file", "-e", `origin/${DATA_BRANCH}:${prefix}`).code !== 0) return { restored: false };

  // Read after the fetch, before the archive, so it describes the tree restored.
  const tree = gitRun("rev-parse", `origin/${DATA_BRANCH}:${prefix}`).stdout;

  mkdirSync(destDir, { recursive: true });
  const archive = Bun.spawnSync({
    cmd: ["git", "archive", "--format=tar", `origin/${DATA_BRANCH}:${prefix}`],
    stdout: "pipe",
    stderr: "pipe",
  });
  if (archive.exitCode !== 0) {
    console.error(`[atomaton-data] git archive failed: ${archive.stderr.toString().trim()}`);
    return { restored: false };
  }
  const extract = Bun.spawnSync({
    cmd: ["tar", "-x", "-C", destDir],
    stdin: archive.stdout,
    stdout: "pipe",
    stderr: "pipe",
  });
  if (extract.exitCode !== 0) {
    console.error(`[atomaton-data] tar failed: ${extract.stderr.toString().trim()}`);
    return { restored: false };
  }
  return { restored: true, tree };
}

/** A copied directory: writable, because the worktree it is staged from is removed again. */
const DIRECTORY_MODE = 0o755;
/** A copied file. Permissions are not what the snapshot carries; the execute bit is. */
const FILE_MODE = 0o644;
/** The same, for a source file that has an execute bit for somebody. */
const EXECUTABLE_FILE_MODE = 0o755;

/**
 * Copy the tree at `source` into the (empty) directory `destination`, returning the
 * paths that were left out because this user cannot read them.
 *
 * ## Why not `cpSync`
 *
 * `cpSync` fails the whole tree on the first file it cannot read. The workspace is
 * written by the tool user and saved by the runner -- two identities, one directory --
 * so a file the agent's tools created 0600 is unreadable to the copy, and every other
 * file in the workspace is lost with it. A path that cannot be read is skipped and
 * named instead; the rest of the tree is worth more than any one of them.
 *
 * ## Why `.git` is not copied
 *
 * Committing a directory that holds a `.git` records it as a gitlink -- one entry,
 * no contents -- so it does not preserve a clone's history, it makes the whole
 * directory restore as an empty one. Measured, on a workspace holding one clone:
 *
 *     .git copied   160000 commit <sha>   workspace/issue-7/data-branch
 *                   -> restored as an empty `data-branch/`
 *     .git skipped  100644 blob <sha>     workspace/issue-7/data-branch/README.md
 *                   -> restored as the files the agent had
 *
 * Leaving it out is the version that keeps what the agent left.
 *
 * ## Why the modes are normalized
 *
 * `git add` records 100644 or 100755 and nothing else, so the modes on disc matter only
 * to the worktree staging them: a read-only directory cannot be removed when the next
 * push attempt starts over, and a 000 file cannot be read by the `git` doing the add.
 * The execute bit is carried because that one survives the commit.
 *
 * Returns undefined when `source` itself cannot be read. That is not a partial tree to
 * save: staging an empty one over the previous snapshot would delete it, and a stale
 * workspace is worth far more to the next run than none.
 */
function copyWorkspace(source: string, destination: string): string[] | undefined {
  const skipped: string[] = [];

  /** Walks `from` into `to`. False when `from` could not be listed at all. */
  const copy = (from: string, to: string): boolean => {
    let entries;
    try {
      entries = readdirSync(from, { withFileTypes: true });
    } catch {
      skipped.push(relative(source, from) || ".");
      return false;
    }
    // Created only once its contents are known: a directory this user cannot list is
    // left out whole rather than committed as an empty one, which the next run would
    // restore as a directory that had lost everything in it.
    mkdirSync(to, { recursive: true });
    chmodSync(to, DIRECTORY_MODE);

    for (const entry of entries) {
      // Unprefixed and exact: `notes/.gitignore` is an ordinary file, and a `.git` that
      // is a FILE rather than a directory is a worktree's pointer into one.
      if (entry.name === ".git") continue;
      const sourcePath = join(from, entry.name);
      const targetPath = join(to, entry.name);
      try {
        if (entry.isDirectory()) {
          copy(sourcePath, targetPath);
        } else if (entry.isSymbolicLink()) {
          // Git stores a symlink as one, so this is the copy that keeps it: reading
          // through the link would put a copy of somebody else's file in the snapshot.
          symlinkSync(readlinkSync(sourcePath), targetPath);
        } else if (entry.isFile()) {
          copyFileSync(sourcePath, targetPath);
          const executable = (statSync(sourcePath).mode & 0o111) !== 0;
          chmodSync(targetPath, executable ? EXECUTABLE_FILE_MODE : FILE_MODE);
        } else {
          // A fifo or a socket. Nothing to carry, and reading one blocks.
          skipped.push(relative(source, sourcePath));
        }
      } catch {
        // Unreadable, or it went away between the listing and the copy. Either way the
        // rest of the tree is worth more than this one path -- and a file the copy
        // stopped halfway through is not a shorter version of it, so it does not stay.
        rmSync(targetPath, { recursive: true, force: true });
        skipped.push(relative(source, sourcePath));
      }
    }
    return true;
  };

  return copy(source, destination) ? skipped : undefined;
}

/**
 * Replace `prefix` on the atomaton-data branch with the contents of `sourceDir`.
 *
 * Replace, not merge. A file the agent deleted has to be gone next run, or the
 * workspace becomes a place where deletions do not take -- the same silent shape
 * `unzip -o` produced for `.github/` back when it was rebuilt rather than
 * merged. `git add --all <prefix>` after removing
 * the old tree stages the deletions along with the additions.
 *
 * The retry loop is `commitDataChanges`'s, for the same reason: sibling agents on
 * decomposed issues push to this branch concurrently, and a rejected push means
 * someone else got there first rather than that anything is wrong.
 */
export function saveWorkspace(
  prefix: string,
  sourceDir: string,
  commitMessage: string,
  // The id of the workspace prefix's tree at the tip this run's restore read from.
  // Defined and the prefix's tree has changed since: a concurrent sibling saved, and
  // the save is the union rather than a replacement -- the loop below carries the
  // sibling's files this run never saw. Undefined or unchanged: replace whole, so the
  // agent's deletions take effect. The PREFIX's tree, not the branch tip -- the tip
  // moves on every run because this run's own session save pushes first.
  restoredTree?: string,
): boolean {
  if (!existsSync(sourceDir)) return true;
  if (gitRun("ls-remote", "--exit-code", "origin", DATA_BRANCH).code !== 0) {
    // No branch yet means no session has ever been saved either. Leave creating it
    // to `saveSession`, which runs in the same job: a workspace with no session is
    // not a state worth bringing into existence.
    console.error(`[${DATA_BRANCH}] ${DATA_BRANCH} does not exist yet; skipping workspace save`);
    return false;
  }

  gitRun("fetch", "origin", DATA_BRANCH);
  const worktreeDir = mkdtempSync(join(tmpdir(), "atomaton-data-ws-"));
  gitRun("worktree", "add", worktreeDir, `origin/${DATA_BRANCH}`);

  let saved = false;
  try {
    gitIn(worktreeDir, "config", "user.email", "action@github.com");
    gitIn(worktreeDir, "config", "user.name", "GitHub Actions");

    for (let attempt = 1; attempt <= PUSH_ATTEMPTS; attempt++) {
      gitIn(worktreeDir, "fetch", "origin", DATA_BRANCH);
      gitIn(worktreeDir, "reset", "--hard", `origin/${DATA_BRANCH}`);

      const target = join(worktreeDir, prefix);
      rmSync(target, { recursive: true, force: true });
      mkdirSync(dirname(target), { recursive: true });
      const skipped = copyWorkspace(sourceDir, target);
      if (skipped === undefined) {
        console.error(`[${DATA_BRANCH}] cannot read ${sourceDir}; leaving the previous workspace snapshot alone`);
        break;
      }
      // A warning annotation rather than a log line: the save itself succeeds, so
      // nothing else in the job says a file the agent left will not be there next run.
      for (const path of skipped) {
        console.error(
          `::warning::workspace snapshot: left ${path} out, because the user saving it cannot read it`,
        );
      }
      // A sibling saved while this run was working: its run restored the same snapshot
      // this one did, wrote its own files, and saved whole -- so its files are not in
      // this run's copy, and a plain replace would delete them. Measured on palm #252:
      // designer saved 43 v3 files at 08:18, engineer's save at 08:27 removed every
      // one, because engineer had restored the 08:07 snapshot and never had the v3
      // files to carry forward. Bring the stored tree's paths this run's copy does not
      // hold back into the staged tree -- the union -- rather than dropping them.
      //
      // The comparison is the PREFIX's tree id, not the branch tip: this run's own
      // session save pushed to `atomaton-data` in the step before this one, so the tip
      // has always moved by here and a tip comparison would fire on every run --
      // resurrecting every file the agent deleted. Only a change to the workspace
      // tree itself is a sibling's save. When nothing else touched the prefix, the
      // staged tree is this run's whole workspace and replace semantics hold.
      //
      // Known limit, stated rather than hidden: when a sibling DID save mid-run, the
      // paths it holds are brought back wholesale, so a file this run deleted from a
      // path the sibling still carries comes back too. A true three-way merge would
      // need the path list at restore time carried alongside the tree id, which is
      // more state in the workflow outputs than the defect has so far earned.
      //
      // `-z` and the NUL split: git quotes unusual pathnames without it, and a quoted
      // `"\346\227\245..."` matches nothing in `existsSync` and nothing in `checkout` --
      // the sibling's non-ASCII files would be exactly the ones dropped. A checkout
      // that fails is warned, not silent, so a dropped path has a place to be read.
      const currentTree = gitIn(worktreeDir, "rev-parse", `HEAD:${prefix}`);
      if (restoredTree !== undefined && currentTree.code === 0 && currentTree.stdout !== restoredTree) {
        console.error(`[${DATA_BRANCH}] the workspace moved while this run worked (a sibling saved); merging its files in`);
        const listed = gitIn(worktreeDir, "ls-tree", "-r", "-z", "--name-only", "HEAD", "--", prefix);
        for (const stored of listed.stdout.split("\0").filter(Boolean)) {
          if (existsSync(join(worktreeDir, stored))) continue;
          // `checkout HEAD --` rather than a re-copy, so a symlink or the execute bit
          // is restored exactly as git holds it.
          const back = gitIn(worktreeDir, "checkout", "HEAD", "--", stored);
          if (back.code !== 0) {
            console.error(
              `::warning::workspace snapshot: could not bring back ${stored}: ${back.stderr || back.stdout || "(no output)"}`,
            );
          }
        }
      }
      // Clear the index's entries for the prefix before staging the new tree.
      //
      // `git add --all` alone is not enough, and the reason is measured rather than
      // theoretical: a directory committed with a `.git` in it went in as a GITLINK, and
      // at that path the worktree holds an empty directory rather than a file. Staging
      // over it does not notice the files copied beneath -- the index keeps the gitlink
      // and everything under it is dropped silently, which is the same empty-directory
      // restore the `.git` skip exists to prevent, reached from the other side. One such
      // entry is on `atomaton-data` now. `--ignore-unmatch` because a prefix nobody has
      // saved yet is the ordinary first run.
      gitIn(worktreeDir, "rm", "-r", "--cached", "--quiet", "--ignore-unmatch", "--", prefix);
      gitIn(worktreeDir, "add", "--all", "--", prefix);

      if (gitIn(worktreeDir, "diff", "--cached", "--quiet").code === 0) {
        saved = true;
        break;
      }

      gitIn(worktreeDir, "commit", "-m", commitMessage);

      if (gitIn(worktreeDir, "push", "origin", `HEAD:${DATA_BRANCH}`).code === 0) {
        saved = true;
        break;
      }

      console.error(`[${DATA_BRANCH}] workspace push attempt ${attempt} failed (concurrent push) -- retrying`);
      pushBackoff(attempt);
    }
  } finally {
    gitRun("worktree", "remove", "--force", worktreeDir);
    rmSync(worktreeDir, { recursive: true, force: true });
  }

  return saved;
}
