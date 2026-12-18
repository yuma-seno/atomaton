/**
 * git-read.ts — the two `git` calls the update lane makes about a tree it did not write.
 *
 * Both readers of an overwrite — the first-stage check that compares the machinery, and
 * `validate-pull-request.ts`, which recomputes what the overwrite replaced — ask git the
 * same shape of question about the same trailer, and each needs the answer as bytes: a
 * blob compared as a decoded string is a comparison that normalises what it was asked to
 * compare. So the wrapper returns the `Buffer` and lets the caller decode when it means
 * text.
 *
 * Read-only throughout. Nothing here writes to the tree; `git -C root` is the only thing
 * either caller passes.
 */

/** The trailer the overwrite commit carries, naming the release whose tree it wrote. */
export const OVERWRITE_TRAILER = "Atomaton-Overwrite";

/**
 * Its pair: the release the tree came from.
 *
 * This is the one the local differences are recomputed against — an overwrite says what
 * it became; only this says what it was, and so what it replaced.
 */
export const FROM_TRAILER = "Atomaton-From";

/**
 * One line per path the push refused to delete for want of permission, on the same
 * commit. Absent when no deletion was refused.
 */
export const REFUSED_TRAILER = "Atomaton-Refused";

export interface GitRun {
  readonly code: number;
  readonly bytes: Buffer;
  readonly text: string;
  readonly stderr: string;
}

/** One `git` invocation against a tree. */
export function git(root: string, args: readonly string[]): GitRun {
  const run = Bun.spawnSync({ cmd: ["git", "-C", root, ...args], stdout: "pipe", stderr: "pipe" });
  return {
    code: run.exitCode ?? 1,
    bytes: run.stdout ?? Buffer.alloc(0),
    text: run.stdout?.toString("utf8") ?? "",
    stderr: run.stderr?.toString("utf8") ?? "",
  };
}

/** `git` failing is a refusal with the command's own words, not a stack trace. */
export function gitOrFail(root: string, args: readonly string[], what: string): { stdout: string } | { why: string } {
  const result = git(root, args);
  if (result.code !== 0) {
    return { why: `could not ${what}: ${result.stderr.trim() || `git exited ${result.code}`}` };
  }
  return { stdout: result.text };
}

/**
 * The trailer `key` on `commit`, or "" when it carries none.
 *
 * Read through git's own trailer parser rather than scanning the message, so a commit
 * that merely mentions the trailer in prose is not mistaken for one that carries it.
 */
export function trailerOf(root: string, commit: string, key: string): string {
  return trailersOf(root, commit, key).join("\n");
}

/** Every value of the trailer `key` on `commit`, one per line it appears on. */
export function trailersOf(root: string, commit: string, key: string): string[] {
  const read = git(root, ["log", "-1", `--format=%(trailers:key=${key},valueonly)`, commit]);
  return read.code === 0 ? read.text.split("\n").map((line) => line.trim()).filter((line) => line !== "") : [];
}
