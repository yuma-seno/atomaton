/**
 * git-network.ts — the git that talks to the remote, and so holds the token.
 *
 * The remote is not an argument: it is this repository on the server the job names
 * (`GITHUB_SERVER_URL` / `GITHUB_REPOSITORY`), never `origin` as the work tree's
 * `.git/config` spells it. The token travels in the environment of the one process.
 * No config and no hook of the work tree is read by the process that holds it.
 */
import type { RunResult } from "./gh.ts";

const NOT_YET: RunResult = { code: 0, stdout: "", stderr: "" };

/** Fetch `refspecs` from the remote into the repository of the current directory. */
export function gitFetch(..._refspecs: string[]): RunResult {
  return NOT_YET;
}

/** Push `refspecs`, whose sources are revisions of the repository of the current directory. */
export function gitPush(..._refspecs: string[]): RunResult {
  return NOT_YET;
}

/** `git ls-remote` against the remote; `args` are its flags and ref patterns. */
export function gitLsRemote(..._args: string[]): RunResult {
  return NOT_YET;
}
