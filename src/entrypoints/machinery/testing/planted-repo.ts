/**
 * planted-repo.ts — a real remote, a work tree whose `.git` was tampered with the way a
 * run of untrusted code could tamper with it, and a `sudo` that records who it was asked
 * to become.
 */
import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { hermeticEnv } from "./harness.ts";

export const TOKEN = "planted-repo-token";

/** The token as git sends it, the other spelling a leak can take. */
export const BASIC = Buffer.from(`x-access-token:${TOKEN}`).toString("base64");

/**
 * The umask the fake `sudo` leaves on what it starts. A umask reaches every descendant,
 * through an `env -i` too, so a hook that records it says whether it ran under `sudo`.
 */
const SUDO_UMASK = "0037";

export function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
}

export interface PlantedRepo {
  root: string;
  /** The bare repository that `server` + `owner/repo` names. */
  remote: string;
  /** A clone used to move the remote on. */
  seed: string;
  /** The work tree the code under test runs in. */
  work: string;
  /** What `sudo` was asked, one invocation per line; empty when it never was. */
  sudoLog(): string;
  /** What the planted hooks and fsmonitor saw of the environment; empty when none ran. */
  hookEnv(): string;
  /** The planted programs that ran without `sudo` above them, so as the caller's user. */
  ranOutsideSudo(): string[];
  /** The environment a run's trusted process has. */
  env(): Record<string, string>;
}

function script(path: string, body: string): void {
  writeFileSync(path, `#!/bin/sh\n${body}\n`);
  chmodSync(path, 0o755);
}

export function plantedRepo(): PlantedRepo {
  const root = mkdtempSync(join(tmpdir(), "atomaton-planted-"));
  const remote = join(root, "owner", "repo");
  const seed = join(root, "seed");
  const work = join(root, "work");
  const bin = join(root, "bin");
  mkdirSync(bin, { recursive: true });
  git(root, "init", "--quiet", "--bare", "--initial-branch=main", remote);
  git(root, "init", "--quiet", "--initial-branch=main", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "--quiet", "-m", "first");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "--quiet", "origin", "main");
  git(root, "clone", "--quiet", remote, work);
  git(work, "config", "user.name", "Atomaton Test");
  git(work, "config", "user.email", "atomaton@example.com");

  script(
    join(bin, "sudo"),
    `echo "$@" >> "${join(root, "sudo.log")}"
while [ $# -gt 0 ]; do
  case "$1" in
    -u) shift 2 ;;
    --) shift; break ;;
    -*) shift ;;
    *) break ;;
  esac
done
umask ${SUDO_UMASK}
exec "$@"`,
  );
  const read = (path: string) => (existsSync(path) ? readFileSync(path, "utf8") : "");
  return {
    root,
    remote,
    seed,
    work,
    sudoLog: () => read(join(root, "sudo.log")),
    hookEnv: () => read(join(root, "hook-env")),
    ranOutsideSudo: () =>
      read(join(root, "hook-env"))
        .split(/^ran: /m)
        .slice(1)
        .filter((run) => !run.includes(`\numask: ${SUDO_UMASK}\n`))
        .map((run) => run.slice(0, run.indexOf("\n"))),
    env: () => ({
      GH_TOKEN: TOKEN,
      GITHUB_SERVER_URL: pathToFileURL(root).href,
      GITHUB_REPOSITORY: "owner/repo",
      ATOMATON_UNTRUSTED_USER: "atomaton-untrusted",
      PATH: `${bin}:${process.env.PATH ?? ""}`,
    }),
  };
}

/**
 * Hooks and an fsmonitor that record the environment they ran in, and a remote that
 * leads elsewhere. Call it after the fixture's own git work is done.
 */
export function plant(repo: PlantedRepo): void {
  const record = `{ echo "ran: $0"; echo "umask: $(umask)"; env; } >> "${join(repo.root, "hook-env")}"`;
  for (const hook of ["pre-commit", "pre-push", "post-checkout", "reference-transaction"]) {
    script(join(repo.work, ".git", "hooks", hook), record);
  }
  script(join(repo.root, "fsmonitor"), `${record}; exit 1`);
  git(repo.work, "config", "core.fsmonitor", join(repo.root, "fsmonitor"));
  git(repo.work, "config", "remote.origin.url", join(repo.root, "elsewhere"));
}
