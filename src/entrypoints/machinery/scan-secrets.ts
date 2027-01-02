#!/usr/bin/env bun
/**
 * scan-secrets.ts — scan this branch's own commits for leaked credentials.
 *
 * Shipped as a default check, and it is the one kind of verification a template
 * can hand every adopter: a credential is a credential in every language, so
 * this needs to know nothing about what the project is written in. The commands
 * beside it in `checks.jobs` are the project's own and only the project can
 * write them.
 *
 * ## Why this branch's commits and not the history
 *
 * An old finding is not something this pull request can fix, and failing every
 * pull request over one teaches people to ignore the check — which costs more
 * than the check was ever worth. Scan history deliberately, by hand, when you
 * want to know. This exists to stop a credential being added today.
 *
 * That is also what makes it safe to turn on by default in a repository that
 * already has years of commits behind it. It cannot fire on anything that was
 * already there.
 *
 * ## Why the latest gitleaks rather than a pinned one
 *
 * The value of a secret scanner is its rule set, and pinning freezes it at
 * whatever was current the day someone wrote the number down. A project that
 * would rather review each update can pin it here.
 *
 * The tag is read from where `releases/latest` on github.com redirects, not from the
 * API: the API's rate limit failed this check whatever the branch held (#2105).
 *
 * ## When it cannot run, it fails
 *
 * A required check is read as a verdict: green means this branch was looked at and
 * had nothing in it. So every way of not looking ends in `::error::` and a non-zero
 * exit — no base to compare against, a fetch that failed, no merge base, gitleaks
 * itself unreachable. The reason the old shape gave for passing is right and is kept:
 * "GitHub was busy" is not "this pull request added a credential". It is carried
 * inside the failure line rather than used to avoid one, so the reader of a red check
 * is told that nothing was scanned instead of being told nothing at all.
 *
 * "Nothing to scan" is a different answer, and it is measured rather than assumed: a
 * range that adds no commit passes, with the count in the log. That is what keeps a
 * dispatch on the base branch green while an unmeasurable range stays red
 * (`adapters/github/branch-reads.ts` states the rule — not finding and not being able
 * to look are different answers, and only one of them means go ahead).
 *
 * ## The history it needs, from a checkout of one commit
 *
 * The check job checks out `fetch-depth: 1`, so when the checkout is shallow this
 * fetches the history it reads into a temporary bare git directory outside the work
 * tree (borrowing the work tree's objects via `alternates`): the commit graph of HEAD
 * and of the base, without file contents (`--filter=blob:none`), then the contents of
 * the commits in the range. The work tree's `.git/config`, `.git/shallow`, and objects
 * are left untouched so it does not become a partial clone. A shallow checkout whose
 * history could not be fetched fails: a merge base found in part of the history can
 * name the wrong range.
 *
 * On a private repository a check has no token to fetch with, so the workflow runs
 * `--fetch-only` before anything of the pull request's runs; that run leaves the
 * temporary git directory behind (with no token in it) for the scan after it to read
 * and then remove.
 *
 * Usage:
 *   scan-secrets.ts                the scan
 *   scan-secrets.ts --fetch-only   only fetch what the scan reads, with the token in
 *                                  `ATOMATON_FETCH_TOKEN`
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { gitRun, gitRunWith, type RunResult } from "../../adapters/github/gh.ts";
import { baseBranch as repositoryBaseBranch } from "../../adapters/github/branch-reads.ts";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript(import.meta.url);

/** The branch this work is measured against, or the reason nobody could name one. */
export type BaseRead =
  | { readonly known: true; readonly branch: string }
  | { readonly known: false; readonly why: string };

/**
 * The commits this branch adds, or the reason they could not be worked out.
 *
 * `known: false` is a measurement that did not happen, never a range that turned out
 * to be empty. An empty branch — a dispatch on the base itself — is `known: true`
 * with a range whose commit count is zero, and only the count tells the two apart.
 */
export type RangeRead =
  | { readonly known: true; readonly range: string }
  | { readonly known: false; readonly why: string };

/**
 * What the scan reaches, so its decisions can be replayed without a checkout, a
 * `git` history or a network.
 *
 * The defaults are the real ones; a test hands in answers for one failure path and
 * leaves every other behaviour untouched.
 */
export interface ScanDeps {
  /** `git`, run in the checkout being scanned. */
  readonly git: (...args: string[]) => RunResult;
  /** `curl`, asked where the latest gitleaks release redirects to. */
  readonly curl: (...args: string[]) => RunResult;
  /** A command with stdout and stderr inherited; its exit code. */
  readonly run: (cmd: string[], env?: NodeJS.ProcessEnv) => number;
  /** Where `GITHUB_BASE_REF` is read. */
  readonly env: NodeJS.ProcessEnv;
  /** The project's own base, when the event named none. */
  readonly projectBase: () => BaseRead;
  /** One line of the log the check leaves behind. */
  readonly out: (line: string) => void;
  /** One workflow command (`::error::…`) or diagnostic. */
  readonly err: (line: string) => void;
}

/**
 * The branch this work is measured against, or the reason nobody could say.
 *
 * The pull request's own base when the event carried one — that is the fact this
 * particular run is about, and it outranks any setting. Then the project's base
 * (`repositoryBaseBranch`): `base_branch` from config.yaml, or origin's default
 * branch when nobody set one, which is the relationship read in one place for every
 * caller.
 */
export function baseBranch(env: NodeJS.ProcessEnv, projectBase: () => BaseRead): BaseRead {
  const fromEvent = (env.GITHUB_BASE_REF ?? "").trim();
  if (fromEvent) return { known: true, branch: fromEvent };
  const project = projectBase();
  // A check with no token cannot ask a private origin for its default branch, so the
  // workflow hands the name in.
  const fromWorkflow = (env.ATOMATON_DEFAULT_BRANCH ?? "").trim();
  if (!project.known && fromWorkflow) return { known: true, branch: fromWorkflow };
  return project;
}

const SHA = /^[0-9a-f]{40}([0-9a-f]{24})?$/;

const isShallow = (git: ScanDeps["git"]): boolean => git("rev-parse", "--is-shallow-repository").stdout.trim() !== "false";

function scratchRepoPath(env: NodeJS.ProcessEnv, gitCommonDir: string): string {
  const root = env.TMPDIR || tmpdir();
  const key = createHash("sha256").update(gitCommonDir).digest("hex").slice(0, 16);
  return join(root, `atomaton-scan-git-${key}`);
}

type ScratchRepoRead =
  | {
      readonly known: true;
      readonly git: ScanDeps["git"];
      readonly env: NodeJS.ProcessEnv;
      readonly dispose: () => void;
    }
  | { readonly known: false; readonly why: string };

/**
 * Prepare a bare git directory outside the work tree so shallow history and
 * `--filter=blob:none` never write `promisor`, `partialclonefilter`, or objects into it.
 */
function openScratchRepo(git: ScanDeps["git"], env: NodeJS.ProcessEnv, branch: string): ScratchRepoRead {
  const cannotFetch = "the history could not be fetched and the checkout is shallow, so there is no range to scan";
  const top = git("rev-parse", "--show-toplevel");
  const common = git("rev-parse", "--path-format=absolute", "--git-common-dir");
  const headRead = git("rev-parse", "HEAD");
  if (top.code !== 0 || common.code !== 0 || headRead.code !== 0) return { known: false, why: cannotFetch };
  const head = headRead.stdout.trim();
  if (!SHA.test(head)) return { known: false, why: cannotFetch };

  const workTree = realpathSync(top.stdout.trim());
  const gitCommonDir = realpathSync(common.stdout.trim());
  const dir = scratchRepoPath(env, gitCommonDir);
  const scratchGit: ScanDeps["git"] = (...args) => git("--git-dir", dir, ...args);
  const dispose = () => rmSync(dir, { recursive: true, force: true });

  // Reuse a scratch repo left by `--fetch-only` only when it is complete and for the same HEAD.
  if (existsSync(dir)) {
    const complete = !isShallow(scratchGit);
    const sameHead = scratchGit("rev-parse", "HEAD").stdout.trim() === head;
    if (complete && sameHead) {
      return {
        known: true,
        git: scratchGit,
        env: { GIT_DIR: dir, GIT_WORK_TREE: workTree },
        dispose,
      };
    }
    dispose();
  }

  const origin = git("config", "--get", "remote.origin.url");
  if (origin.code !== 0 || !origin.stdout.trim()) return { known: false, why: cannotFetch };

  const init = git("init", "--quiet", "--bare", "--template=", dir);
  if (init.code !== 0) return { known: false, why: cannotFetch };

  try {
    writeFileSync(join(dir, "objects", "info", "alternates"), `${join(gitCommonDir, "objects")}\n`);
    const shallowPath = join(gitCommonDir, "shallow");
    if (existsSync(shallowPath)) {
      // Only lines that are object names are copied, matching git-network.ts.
      const lines = readFileSync(shallowPath, "utf8").split("\n").filter((line) => SHA.test(line));
      if (lines.length > 0) writeFileSync(join(dir, "shallow"), `${lines.join("\n")}\n`);
    }
    for (const [name, value] of [
      ["core.hooksPath", "/dev/null"],
      ["core.alternateRefsCommand", "true"],
      ["remote.origin.url", origin.stdout.trim()],
    ]) {
      if (scratchGit("config", name!, value!).code !== 0) {
        dispose();
        return { known: false, why: cannotFetch };
      }
    }
    const baseRefspec = `+refs/heads/${branch}:refs/remotes/origin/${branch}`;
    const fetched = scratchGit(
      "fetch", "--quiet", "--no-tags", "--filter=blob:none", "--unshallow", "origin", baseRefspec, head,
    );
    if (fetched.code !== 0 || scratchGit("update-ref", "--no-deref", "HEAD", head).code !== 0) {
      dispose();
      return { known: false, why: cannotFetch };
    }
  } catch {
    dispose();
    return { known: false, why: cannotFetch };
  }

  return {
    known: true,
    git: scratchGit,
    env: { GIT_DIR: dir, GIT_WORK_TREE: workTree },
    dispose,
  };
}

/** The commits this branch adds, as a range gitleaks can be pointed at. */
export function branchRange(base: BaseRead, git: ScanDeps["git"]): RangeRead {
  // A pull request sets GITHUB_BASE_REF; a dispatch -- the agent path -- does not,
  // and the branches start from what this project calls its base.
  //
  // This used to read `GITHUB_BASE_REF || ATOMATON_BASE_BRANCH || "main"`. Nothing
  // sets `ATOMATON_BASE_BRANCH` and nothing documents it: it was `ATOMA_BASE_BRANCH`
  // before the rename and survived the audit as a name with no writer. And `"main"`
  // was a guess standing in for a value this repository already holds -- on a project
  // whose base is `develop`, every dispatched scan computed its range against a branch
  // the work does not come from, and either found nothing or scanned the wrong commits.
  if (!base.known) return { known: false, why: base.why };

  let tip = "FETCH_HEAD";
  if (git("fetch", "--quiet", "origin", base.branch).code !== 0) {
    // No token to fetch with: the copy of the base fetched before will do.
    tip = `refs/remotes/origin/${base.branch}`;
    if (git("rev-parse", "--verify", "--quiet", tip).code !== 0) {
      return { known: false, why: `could not fetch '${base.branch}' from origin, so there is no range to scan` };
    }
  }
  if (isShallow(git)) {
    return { known: false, why: `the history could not be fetched and the checkout is shallow, so there is no range to scan` };
  }
  const mergeBase = git("merge-base", tip, "HEAD");
  if (mergeBase.code !== 0 || !mergeBase.stdout.trim()) {
    return { known: false, why: `git found no merge base with '${base.branch}', so there is no range to scan` };
  }
  return { known: true, range: `${mergeBase.stdout.trim()}..HEAD` };
}

const LATEST_RELEASE = "https://github.com/gitleaks/gitleaks/releases/latest";

/**
 * The one redirect that names a release. The tag's characters are limited because it
 * goes into the download's shell command.
 */
const RELEASE_REDIRECT = /^https:\/\/github\.com\/gitleaks\/gitleaks\/releases\/tag\/(v[0-9A-Za-z._-]+)$/;

function curl(...args: string[]): RunResult {
  const result = Bun.spawnSync({ cmd: ["curl", ...args], stdout: "pipe", stderr: "pipe" });
  return { code: result.exitCode ?? 1, stdout: result.stdout.toString(), stderr: result.stderr.toString() };
}

function run(cmd: string[], env?: NodeJS.ProcessEnv): number {
  const { ATOMATON_FETCH_TOKEN: _, ...baseEnv } = process.env;
  const childEnv = env ? { ...baseEnv, ...env } : baseEnv;
  return Bun.spawnSync({ cmd, stdout: "inherit", stderr: "inherit", env: childEnv }).exitCode ?? 1;
}

/**
 * The one line a scan that did not run leaves: what did not happen, that it is not a
 * verdict on this branch, and what would let it run. The distinction is carried inside
 * the failure rather than used to avoid one — a required check that stays green when
 * it never looked is the shape this check exists to refuse.
 */
function didNotRun(deps: ScanDeps, cause: string): number {
  deps.err(
    `::error::${cause}; the scan did not run, so nothing was looked at and nothing was found — ` +
      "this is not a credential in this branch. Re-run this check to scan the branch.",
  );
  return 1;
}

/**
 * Scan the branch and answer the exit code the job should end with. `fetchOnly` stops
 * once everything the scan reads has been fetched.
 */
export function scanSecrets(deps: ScanDeps, { fetchOnly = false } = {}): number {
  const base = baseBranch(deps.env, deps.projectBase);
  if (!base.known) return didNotRun(deps, base.why);

  let scanGit = deps.git;
  let gitleaksEnv: NodeJS.ProcessEnv | undefined;
  let dispose: (() => void) | undefined;
  let keep = false;

  if (isShallow(deps.git)) {
    const opened = openScratchRepo(deps.git, deps.env, base.branch);
    if (!opened.known) return didNotRun(deps, opened.why);
    scanGit = opened.git;
    gitleaksEnv = opened.env;
    dispose = opened.dispose;
  }

  try {
    const range = branchRange(base, scanGit);
    if (!range.known) return didNotRun(deps, range.why);

    deps.out(`Scanning ${range.range}`);
    const counted = scanGit("rev-list", "--count", range.range);
    const commits = counted.code === 0 ? Number.parseInt(counted.stdout, 10) : Number.NaN;
    if (!Number.isInteger(commits)) return didNotRun(deps, "could not count the commits this branch adds");
    if (commits === 0) {
      deps.out("0 commits: nothing this branch adds");
      keep = fetchOnly;
      return 0;
    }

    // The same walk gitleaks makes. In a checkout without file contents it fetches them,
    // and one it cannot fetch fails here rather than inside gitleaks.
    if (scanGit("log", "--format=", "-p", "-U0", "--output=/dev/null", range.range).code !== 0) {
      return didNotRun(deps, "could not read the contents of this branch's commits");
    }
    if (fetchOnly) {
      keep = true;
      return 0;
    }

    // No `-L`: the redirect is what is asked for, not the page behind it.
    const latest = deps.curl("-sSf", "-o", "/dev/null", "-w", "%{redirect_url}", LATEST_RELEASE);
    if (latest.code !== 0) {
      deps.err(latest.stderr.trim());
      return didNotRun(deps, `could not resolve the latest gitleaks release (curl exited ${latest.code})`);
    }
    const redirect = latest.stdout.trim();
    const tag = RELEASE_REDIRECT.exec(redirect)?.[1];
    if (!tag) {
      return didNotRun(deps, `could not resolve the latest gitleaks release (redirected to '${redirect}', not to a release tag)`);
    }
    const url = `https://github.com/gitleaks/gitleaks/releases/download/${tag}/gitleaks_${tag.replace(/^v/, "")}_linux_x64.tar.gz`;

    // `pipefail` is what makes a failed `curl` fail the download: without it the pipeline
    // reports `tar`'s exit code, so a body that never arrived unpacks to nothing and a
    // half-downloaded binary reads as a success.
    if (deps.run(["bash", "-c", `set -o pipefail; curl -sSfL "${url}" | tar -xz -C /tmp gitleaks`]) !== 0) {
      return didNotRun(deps, `could not download gitleaks ${tag}`);
    }

    const found = deps.run(
      ["/tmp/gitleaks", "git", `--log-opts=${range.range}`, "--redact", "--verbose", "--no-banner", "."],
      gitleaksEnv,
    );
    if (found !== 0) {
      deps.err("::error::gitleaks found a credential in this branch's commits. The output above says where.");
      return found;
    }
    return 0;
  } finally {
    if (!keep) dispose?.();
  }
}

/**
 * `git`, holding the token when `ATOMATON_FETCH_TOKEN` carries one: through each child's
 * environment, so nothing is written to the checkout and nothing is in argv. Handed to
 * the child explicitly, because `Bun.spawnSync` does not see a later `process.env`.
 */
function gitWithToken(env: NodeJS.ProcessEnv): ScanDeps["git"] {
  const token = env.ATOMATON_FETCH_TOKEN;
  if (!token) return gitRun;
  const auth = {
    GIT_CONFIG_COUNT: "1",
    GIT_CONFIG_KEY_0: `http.${env.GITHUB_SERVER_URL ?? "https://github.com"}/.extraheader`,
    GIT_CONFIG_VALUE_0: `AUTHORIZATION: basic ${Buffer.from(`x-access-token:${token}`).toString("base64")}`,
  };
  return (...args) => gitRunWith({ env: auth }, ...args);
}

function main(): void {
  const { values } = parseArgs({ options: { "fetch-only": { type: "boolean" } } });
  const status = scanSecrets(
    {
      git: gitWithToken(process.env),
      curl,
      run,
      env: process.env,
      projectBase: repositoryBaseBranch,
      out: (line) => console.log(line),
      err: (line) => console.error(line),
    },
    { fetchOnly: values["fetch-only"] },
  );
  if (status !== 0) process.exit(status);
}

if (import.meta.main) main();
