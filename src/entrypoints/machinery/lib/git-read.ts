/**
 * git-read.ts — the `git` reads the update lane makes about a tree it did not write.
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

/** `commit`, confirmed to be a commit this repository holds, as its full id. */
export function commitId(root: string, commit: string): { id: string } | { why: string } {
  const read = gitOrFail(root, ["rev-parse", "--verify", `${commit}^{commit}`], `find the commit ${commit}`);
  return "why" in read ? read : { id: read.stdout.trim() };
}

/** Every file path `commit` carries under `directory`. */
export function committedPaths(root: string, commit: string, directory: string): { paths: string[] } | { why: string } {
  // `-z`: without it git quotes a path holding non-ASCII bytes, and the quoted form names no file.
  const listed = gitOrFail(root, ["ls-tree", "-r", "-z", "--name-only", commit, directory], `list ${commit}'s ${directory} files`);
  return "why" in listed ? listed : { paths: listed.stdout.split("\0").filter((path) => path !== "") };
}

/**
 * Every requested path's content in `commit`, as git holds it.
 *
 * The one reader of "what this repository has" for a comparison with a release. The files on
 * disk are not that: a checkout converts them on the way out (`core.autocrlf`, `.gitattributes`
 * filters), so a tree nobody edited would differ from the release everywhere.
 *
 * A path is absent from the map only where git answers `missing` for it in a commit that
 * exists. Anything else that keeps a path from being read is a `why`: counted as absent it
 * would be reported as a file this repository changed.
 *
 * One `cat-file --batch` for the whole list rather than one spawn per path: the list is a
 * release's file list, a few hundred long. Bytes are decoded because the release's own copy
 * is a string (`lib/release-files.ts`), and both sides have to be compared as the same kind
 * of thing.
 */
export function treeContents(root: string, commit: string, paths: Iterable<string>): Map<string, string> | { why: string } {
  // Asked first: `cat-file` answers `missing` for every path of a commit that does not exist.
  const found = commitId(root, commit);
  if ("why" in found) return found;
  const requests = [...paths].map((path) => ({ path, object: `${found.id}:${path}` }));
  const contents = new Map<string, string>();
  if (requests.length === 0) return contents;
  const run = Bun.spawnSync({
    cmd: ["git", "-C", root, "cat-file", "--batch"],
    stdin: Buffer.from(requests.map(({ object }) => `${object}\n`).join(""), "utf8"),
    stdout: "pipe",
    stderr: "pipe",
  });
  const failed = (reason: string) => ({ why: `could not read ${found.id.slice(0, 12)}'s tree: ${reason}` });
  if (run.exitCode !== 0) return failed(run.stderr?.toString("utf8").trim() || `git exited ${run.exitCode}`);
  const out = run.stdout ?? Buffer.alloc(0);
  let cursor = 0;
  for (const { path, object } of requests) {
    const headerEnd = out.indexOf(0x0a, cursor);
    if (headerEnd < 0) return failed(`git's answer ends before ${path}`);
    const header = out.subarray(cursor, headerEnd).toString("utf8");
    cursor = headerEnd + 1;
    if (header === `${object} missing`) continue;
    const size = /^[0-9a-f]+ blob (\d+)$/.exec(header)?.[1];
    if (size === undefined) return failed(`git answered \`${header}\` for ${path}`);
    const length = Number(size);
    // The content is followed by one newline, so a whole answer reaches past `length`.
    if (cursor + length >= out.length) return failed(`git's answer is cut off inside ${path}`);
    contents.set(path, out.subarray(cursor, cursor + length).toString("utf8"));
    cursor += length + 1;
  }
  return contents;
}
