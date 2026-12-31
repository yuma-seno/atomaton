/**
 * git-network.ts — the git that talks to the remote, and so holds the token.
 *
 * The remote is not an argument: it is this repository on the server the job names
 * (`GITHUB_SERVER_URL` / `GITHUB_REPOSITORY`), never `origin` as the work tree's
 * `.git/config` spells it. The token travels in the environment of one process.
 * No config and no hook of the work tree is read by a process that holds it: such a
 * process runs on a git directory made here, which borrows the work tree's objects.
 *
 * Neutralising the tree's config item by item instead (`-c core.hooksPath=…`) is not
 * enough: a proxy, `insteadOf`, `sshCommand` or `include.path` would still be read.
 */
import { chmodSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { gitRun, retryGitRemoteRead, type RunResult } from "./gh.ts";

const TIMEOUT_MS = 10 * 60 * 1000;
const SHA = /^[0-9a-f]{40}([0-9a-f]{24})?$/;

/** This repository's address. Throws rather than falling back to anything the tree says. */
export function remoteUrl(): string {
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  if (repo === "") throw new Error("GITHUB_REPOSITORY is not set, so there is no remote git may be handed the token for.");
  return `${process.env.GITHUB_SERVER_URL || "https://github.com"}/${repo}`;
}

/**
 * The environment of a git that reads only `gitDir`'s own config, and can authenticate
 * to `remote`.
 */
export function isolatedGitEnv(gitDir: string, remote: string): Record<string, string> {
  const env: Record<string, string> = {};
  for (const [name, value] of Object.entries(process.env)) {
    if (value !== undefined && !name.startsWith("GIT_")) env[name] = value;
  }
  Object.assign(env, {
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: "/dev/null",
    GIT_DIR: gitDir,
    GIT_TERMINAL_PROMPT: "0",
  });
  // A step that may talk to the remote but must not call the API is given the token
  // under a name `gh` does not read.
  const token = process.env.ATOMATON_GIT_TOKEN || process.env.GH_TOKEN || "";
  if (token !== "" && remote.startsWith("https://")) {
    env.GIT_CONFIG_COUNT = "1";
    env.GIT_CONFIG_KEY_0 = `http.${new URL(remote).origin}/.extraheader`;
    env.GIT_CONFIG_VALUE_0 = `AUTHORIZATION: basic ${Buffer.from(`x-access-token:${token}`).toString("base64")}`;
  }
  return env;
}

export interface PrivateGitOptions {
  /** Variables added for this one process, such as `GIT_INDEX_FILE`. */
  env?: Record<string, string>;
  stdin?: string;
  /** Hand stdout back as written rather than trimmed. */
  raw?: boolean;
  /** Run in a worktree added from this repository, rather than on the repository itself. */
  cwd?: string;
}

export interface PrivateRunResult extends RunResult {
  /** stdout undecoded, for the commands whose answer is not text. */
  bytes: Buffer;
}

/** A git directory the machinery owns, with this repository as its `origin`. */
export interface PrivateRepo {
  readonly dir: string;
  git(args: readonly string[], options?: PrivateGitOptions): PrivateRunResult;
  dispose(): void;
}

/** Lend `repo` the objects of the work tree in the current directory, when there is one. */
function borrowWorkTree(repo: PrivateRepo): void {
  const common = gitRun("rev-parse", "--git-common-dir");
  if (common.code !== 0) return;
  const source = resolve(common.stdout);
  writeFileSync(join(repo.dir, "objects", "info", "alternates"), `${join(source, "objects")}\n`);
  try {
    // Only lines that are object names are copied, so a link planted here carries nothing over.
    const path = join(source, "shallow");
    if (statSync(path).isFile()) {
      const shallow = readFileSync(path, "utf8").split("\n").filter((line) => SHA.test(line));
      if (shallow.length > 0) writeFileSync(join(repo.dir, "shallow"), `${shallow.join("\n")}\n`);
    }
  } catch {
    // Not shallow.
  }
  // What the tree already has, so that a fetch transfers only what it lacks. Listed here
  // because git's own listing runs in the tree's repository, under its config
  // (`core.alternateRefsCommand` below turns that off).
  const listed = gitRun("for-each-ref", "--format=%(objectname)");
  const shas = [...new Set(listed.stdout.split("\n").filter((line) => SHA.test(line)))];
  if (shas.length === 0) return;
  const held = repo.git(["cat-file", "--batch-check=%(objectname)"], { stdin: `${shas.join("\n")}\n` });
  const updates = held.stdout.split("\n").filter((line) => SHA.test(line)).map((sha) => `create refs/have/${sha} ${sha}\n`);
  repo.git(["update-ref", "--stdin"], { stdin: updates.join("") });
}

/**
 * A new private git directory, removed by `dispose` or when the process exits.
 *
 * Readable by other users, so that the work tree's git can fetch from it. It never
 * holds the token: that is only ever in a process's environment.
 */
export function openPrivateRepo(): PrivateRepo {
  const url = remoteUrl();
  const dir = mkdtempSync(join(tmpdir(), "atomaton-git-"));
  const remove = () => rmSync(dir, { recursive: true, force: true });
  process.once("exit", remove);
  const repo: PrivateRepo = {
    dir,
    git(args, options = {}) {
      const env: Record<string, string> = { ...isolatedGitEnv(dir, url), ...options.env };
      if (options.cwd !== undefined) delete env.GIT_DIR;
      const proc = Bun.spawnSync({
        cmd: ["git", ...args],
        cwd: options.cwd ?? dir,
        env,
        stdin: options.stdin === undefined ? "ignore" : Buffer.from(options.stdin),
        stdout: "pipe",
        stderr: "pipe",
        timeout: TIMEOUT_MS,
      });
      const stdout = proc.stdout?.toString("utf8") ?? "";
      const stderr = proc.stderr?.toString("utf8").trim() ?? "";
      return {
        bytes: proc.stdout ?? Buffer.alloc(0),
        code: proc.exitedDueToTimeout ? 1 : (proc.exitCode ?? 1),
        stdout: options.raw ? stdout : stdout.trim(),
        stderr: proc.exitedDueToTimeout ? `${stderr}\ngit timed out after ${TIMEOUT_MS / 1000}s and was stopped`.trim() : stderr,
      };
    },
    dispose() {
      process.off("exit", remove);
      remove();
    },
  };
  const init = repo.git(["init", "--quiet", "--bare", "--template=", "--shared=0644", dir]);
  if (init.code !== 0) throw new Error(`could not create a private git directory: ${init.stderr}`);
  chmodSync(dir, 0o755);
  for (const [name, value] of [
    ["core.hooksPath", "/dev/null"],
    ["core.alternateRefsCommand", "true"],
    ["remote.origin.url", url],
    ["remote.origin.fetch", "+refs/heads/*:refs/remotes/origin/*"],
  ]) {
    repo.git(["config", name!, value!]);
  }
  return repo;
}

let data: { url: string; repo: PrivateRepo } | undefined;

/**
 * The one private repository this process keeps the data branches in (sessions,
 * workspaces, records, the dashboard). Those are no part of the work tree, so nothing
 * about them is read or written there.
 */
export function dataRepo(): PrivateRepo {
  const url = remoteUrl();
  if (data?.url !== url) data = { url, repo: openPrivateRepo() };
  return data.repo;
}

/** A private repository that also borrows the work tree of the current directory. */
export function openBorrowingRepo(): PrivateRepo {
  const repo = openPrivateRepo();
  borrowWorkTree(repo);
  return repo;
}

function split(args: readonly string[]): { flags: string[]; specs: { force: boolean; src: string; dst: string | undefined }[] } {
  return {
    flags: args.filter((arg) => arg.startsWith("-")),
    specs: args.filter((arg) => !arg.startsWith("-")).map((spec) => {
      const [src = "", dst] = spec.replace(/^\+/, "").split(":");
      return { force: spec.startsWith("+"), src, dst };
    }),
  };
}

/**
 * Fetch from the remote into the repository of the current directory. `args` are flags
 * (in their `--name=value` form) and refspecs; a refspec without a destination names a
 * branch, and updates its `refs/remotes/origin/` ref.
 *
 * In two steps: the private repository fetches from the remote with the token, then the
 * work tree fetches from the private repository without it.
 */
export function gitFetch(...args: string[]): RunResult {
  const { flags, specs } = split(args);
  const repo = openBorrowingRepo();
  try {
    const fetched = retryGitRemoteRead("fetch", () => repo.git([
      "fetch", "--no-tags", ...flags, "origin",
      ...specs.map((spec, i) => `+${spec.src}:refs/fetched/${i}`),
    ]));
    if (fetched.code !== 0) return fetched;
    // The private repository belongs to another user than the one fetching, and some git
    // versions' `upload-pack` refuses that. A `-c` on the fetch does not reach it: git
    // drops it from the environment of the `upload-pack` it starts. git hands this value
    // to a shell.
    const safe = `safe.directory=${repo.dir}`.replaceAll("'", `'\\''`);
    return gitRun(
      "fetch", "--no-tags", "--update-shallow", `--upload-pack=git -c '${safe}' upload-pack`, ...flags, repo.dir,
      ...specs.map((spec, i) => {
        const dst = spec.dst ?? `refs/remotes/origin/${spec.src.replace(/^refs\/heads\//, "")}`;
        return `${spec.force || spec.dst === undefined ? "+" : ""}refs/fetched/${i}:${dst}`;
      }),
    );
  } finally {
    repo.dispose();
  }
}

/**
 * Push to the remote. The sources are revisions of the repository of the current
 * directory; a refspec without a destination pushes the branch of that name. No ref of
 * the work tree is moved, so a caller that wants `origin/<branch>` updated says so.
 */
export function gitPush(...args: string[]): RunResult {
  const { flags, specs } = split(args);
  const refspecs: string[] = [];
  for (const spec of specs) {
    let sha = "";
    if (spec.src !== "") {
      const read = gitRun("rev-parse", "--verify", spec.src);
      if (read.code !== 0 || !SHA.test(read.stdout)) return { ...read, code: read.code || 1 };
      sha = read.stdout;
    }
    refspecs.push(`${spec.force ? "+" : ""}${sha}:${spec.dst ?? `refs/heads/${spec.src}`}`);
  }
  const repo = openBorrowingRepo();
  try {
    return repo.git(["push", ...flags, "origin", ...refspecs]);
  } finally {
    repo.dispose();
  }
}

/** `git ls-remote` against the remote; `args` are its flags and ref patterns. */
export function gitLsRemote(...args: string[]): RunResult {
  const repo = openPrivateRepo();
  try {
    return retryGitRemoteRead("ls-remote", () => repo.git([
      "ls-remote",
      ...args.filter((arg) => arg.startsWith("-")),
      remoteUrl(),
      ...args.filter((arg) => !arg.startsWith("-")),
    ]));
  } finally {
    repo.dispose();
  }
}
