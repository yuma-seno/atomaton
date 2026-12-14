#!/usr/bin/env bun
/**
 * verify-update-overwrite.ts — is an update pull request's machinery the machinery of
 * the release it overwrote from, byte for byte?
 *
 * ## The problem this replaces
 *
 * An update pull request's tree comes from a release the default branch's machinery
 * does not know. Its agent definitions, its config and its skills are judged by
 * `validate-deliverable.ts` running the OLDER validator, which cannot read what the
 * newer release added — so every update stops, and the alternative was a branch-name
 * exemption any pull request could claim.
 *
 * This answers the one question the base machinery CAN answer about such a tree
 * without reading its definitions: would the code it deploys be the release's code,
 * unchanged? Where yes, the definitions do not need validating — they are the
 * release's own, and they are the second stage's to judge (`#1375`). Where no, the
 * pull request is refused, naming the differing paths.
 *
 * ## Which pull request is an update
 *
 * Not the branch name. The tree's `.github/atomaton-release.json` names a release
 * different from the one the base branch is — the same comparison
 * `validate-deliverable.ts` makes to decide whose config rules judge a tree. A tree
 * that names the base's own release is an ordinary pull request, and nothing here
 * applies to it: it keeps the deliverable check, exactly as before.
 *
 * Claiming a release is not enough on its own, which is the point of the commit
 * below. An ordinary pull request can edit that file to say anything.
 *
 * ## The commit, not the head
 *
 * `update-atomaton.ts` writes the tree as a whole-file overwrite, in one commit whose
 * message carries `Atomaton-Overwrite: <tag>`. That commit's TREE is what is compared
 * here — not the branch's head. The follow-up work that restores a project's local
 * differences lands on top of it (`#1374`, `#1375`), so a head comparison would turn
 * red the moment the first follow-up commit arrives, which is why the criterion is
 * pinned to the moment the overwrite was made.
 *
 * The trailer's tag must be the release the tree claims. Without that, a pull request
 * could name a release whose machinery it does carry in the commit while telling the
 * rest of the machinery it is a newer one.
 *
 * And the commit has to be the BRANCH's own: every commit the base branch already
 * carries is excluded from the search. A merged update leaves its overwrite commit in
 * the default branch's history for good, so after the first release that lands this way
 * every later branch inherits one — and a pull request claiming that older tag, with no
 * overwrite of its own, would otherwise be exempted against a tree it never wrote, free
 * to edit `.github/atomaton/` afterwards. Excluding what the base carries is the whole
 * of what makes "the commit that overwrote this tree" mean this tree.
 *
 * ## What is compared, and against what
 *
 * Every path the release ships under [`MACHINERY_CODE_ROOTS`] — the code that runs:
 * the runtime and the workflows — is read out of the overwrite commit's tree and
 * compared with the release asset's own member, byte for byte. The release is
 * downloaded by tag from `UPSTREAM_REPOSITORY` through `lib/release-files.ts`, the
 * one reader of a release archive, and its manifest must name that tag for the
 * comparison to mean anything.
 *
 * The list of paths comes from THAT RELEASE, never from the tree being judged: a tree
 * that chose which of its files are compared would choose none.
 *
 * The comparison is one-directional — every path the release ships must be present
 * and identical. A file of the project's own under those directories is not a
 * difference: `.github/workflows/release.yml` is this repository's own and no release
 * ships it, so set equality would refuse every update pull request there ever is.
 *
 * ## Nothing here can end in green by not knowing
 *
 * No trailer in the branch's own history, a base or a history that cannot be read, an
 * asset that cannot be downloaded, a manifest that names another tag, an asset with no
 * machinery paths in it, a path its manifest names and its archive does not carry: each
 * is a refusal carrying its reason. The one direction this check may never take is
 * "could not establish, so pass" — that is what a pull request claiming an update it
 * did not make would be counting on.
 *
 * ## Usage
 *
 *   verify-update-overwrite.ts --root pr-head --base . --report FILE --exempt FILE
 *
 * Exit 0 means the question was answered: either an ordinary pull request (both files
 * empty, the deliverable check runs as always) or an exempted one (`--exempt` carries
 * the sentence, and the deliverable check does not run). Exit 1 means refused, with
 * one problem per line in `--report`.
 *
 * Both files are written on both exits and on the "could not read the base's own
 * manifest" path too: an absent file means the step never ran, which the caller reads
 * as a broken job rather than as a verdict. A non-zero exit WITH an empty report is
 * that same case — the script failed without saying why — and the caller fails the job
 * on it instead of posting a wordless red.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { MACHINERY_CODE_ROOTS, isMachineryCodePath } from "../../domain/machinery/machinery-code.ts";
import { RELEASE_MANIFEST } from "../../domain/machinery/machinery-layout.ts";
import { readLocalManifest, releaseFiles, type ReleaseFiles } from "./lib/release-files.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface VerifyUpdateOverwriteArgs {
  /** The pull request's tree: a checkout of its head branch, history included. */
  root?: string;
  /**
   * The default branch's checkout, whose HEAD is the base — the commits the pull request
   * is judged against and the ones it cannot inherit a trailer from.
   */
  base?: string;
  /** Where to write the refusal, one problem per line. Written empty when there is none. */
  report?: string;
  /** Where to write why the deliverable check does not apply. Written empty when it does. */
  exempt?: string;
  /**
   * Where to write the SHA of the commit the exemption rests on. Written empty otherwise.
   *
   * The second stage (#1375) runs the release's verifier out of THAT commit's tree rather
   * than out of the branch's head, because that commit is the tree this comparison proved.
   * A follow-up commit can rewrite any module under the runtime root, and a stage that ran
   * the head's copy would be running bytes nobody compared — chosen, in effect, by the pull
   * request it is judging. So the commit this check resolved is the one thing the stage
   * below cannot work out for itself.
   */
  commit?: string;
}

export const ref = defineScript<VerifyUpdateOverwriteArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[verify-update-overwrite] ${message}`);
}

/** The trailer the overwrite commit carries, naming the release whose tree it wrote. */
export const OVERWRITE_TRAILER = "Atomaton-Overwrite";

/** A release as this check needs it: its files by tag, or the reason it has none. */
export type ReleaseLookup = (tag: string) => ReleaseFiles | { why: string };

/**
 * `lib/release-files.ts`'s answer, unwrapped.
 *
 * Its own call shape — `{ files } | { why }` — carries the archive's manifest beside the
 * files it belongs to, which is a distinction the one caller here does not need: this
 * reads both, or refuses.
 */
function downloadRelease(tag: string): ReleaseFiles | { why: string } {
  const read = releaseFiles(tag);
  return "why" in read ? read : read.files;
}

/** What this check decided, and never a fourth thing. */
export type OverwriteVerdict =
  /** An ordinary pull request: same release as the base, so the deliverable check runs. */
  | { readonly kind: "ordinary"; readonly version: string }
  /** An update whose commit holds the release's machinery exactly: the check does not apply. */
  | { readonly kind: "exempted"; readonly tag: string; readonly commit: string; readonly paths: number }
  /** Refused, with the paths or the reason there is nothing to compare. */
  | { readonly kind: "refused"; readonly problems: readonly string[] };

/**
 * A refusal, naming every path that differs and never a sample of them.
 *
 * The verdict's sentence counts the list, and a reader who has to fix the tree needs
 * all of it: a cap here would make the count a lie in one place and the omissions
 * invisible in the other.
 */
function refused(problems: readonly string[]): OverwriteVerdict {
  return { kind: "refused", problems };
}

/**
 * The release a tree's manifest names.
 *
 * Written here rather than imported from `validate-deliverable.ts`, which reads the
 * same file for the same kind of decision. Two reasons: that module is a script, and
 * `build-dist.ts` bundles each script separately with its own `import.meta.url` inside
 * it (`lib/script-ref.ts` says what that does to a `ref`); and this is the eight lines
 * of "read a version", which is not what the other script would be imported for.
 */
function versionOf(root: string): { version: string } | { why: string } {
  const path = join(root, RELEASE_MANIFEST);
  if (!existsSync(path)) {
    return { why: `${path} is missing, so whether this pull request is an update cannot be decided` };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    return { why: `${path} could not be parsed: ${(error as Error).message}` };
  }
  const version = typeof parsed === "object" && parsed !== null ? (parsed as { version?: unknown }).version : undefined;
  if (typeof version !== "string" || version.trim() === "") {
    return { why: `${path} carries no release version, so whether this pull request is an update cannot be decided` };
  }
  return { version: version.trim() };
}

/** One `git` invocation against the pull request's tree. */
function git(root: string, args: readonly string[]): { code: number; bytes: Buffer; text: string; stderr: string } {
  const run = Bun.spawnSync({ cmd: ["git", "-C", root, ...args], stdout: "pipe", stderr: "pipe" });
  return {
    code: run.exitCode ?? 1,
    bytes: run.stdout ?? Buffer.alloc(0),
    text: run.stdout?.toString("utf8") ?? "",
    stderr: run.stderr?.toString("utf8") ?? "",
  };
}

/** `git` failing is a refusal with the commands's own words, not a stack trace. */
function gitOrFail(root: string, args: readonly string[], what: string): { stdout: string } | { why: string } {
  const result = git(root, args);
  if (result.code !== 0) {
    return { why: `could not ${what}: ${result.stderr.trim() || `git exited ${result.code}`}` };
  }
  return { stdout: result.text };
}

/**
 * The newest commit in the branch's history carrying the overwrite trailer.
 *
 * Newest first, because the trailer is what `update-atomaton.ts` writes once at the
 * moment of the overwrite, and a branch re-overwritten has the newer mark. The value
 * is git's own trailer parse (`%(trailers:key=...)`), not a scan of the message for
 * the string, so a commit that merely mentions the trailer in prose — this script's
 * own subject, say — is not mistaken for one that carries it.
 *
 * The checkout must carry the branch's history: `atomaton-validate-pr.yml` asks for a
 * full clone of the pull request's tree for this read, and a shallow one would answer
 * "no such commit" about every genuine update.
 */
function overwriteCommitOf(root: string, baseHead: string): { commit: string; tag: string } | { why: string } {
  const read = gitOrFail(
    root,
    [
      "log",
      "--no-color",
      `--format=%H%x1f%(trailers:key=${OVERWRITE_TRAILER},valueonly)`,
      "HEAD",
      // `--not` rather than `baseHead..HEAD` for what it says: everything reachable from
      // the base is the base's, and everything else is the branch's own work.
      "--not",
      baseHead,
    ],
    "read the pull request's own history",
  );
  if ("why" in read) return read;
  for (const line of read.stdout.split("\n")) {
    const separator = line.indexOf("\x1f");
    if (separator < 0) continue;
    const commit = line.slice(0, separator).trim();
    const tag = line.slice(separator + 1).trim();
    if (commit !== "" && tag !== "") return { commit, tag };
  }
  return {
    why:
      `the branch carries no commit of its own with an \`${OVERWRITE_TRAILER}: <tag>\` trailer, so it is not an ` +
      "update this check can exempt: the machinery it deploys has not been shown to be any release's",
  };
}

/**
 * Every machinery file in a commit's tree, as path → blob id.
 *
 * Read with `ls-tree` rather than by checking the commit out: the working tree holds
 * the pull request's head, and what this compares is a tree that is not checked out
 * anywhere. One listing answers both halves of the comparison — a release path with no
 * entry here is a path the overwrite did not write.
 */
function machineryBlobs(root: string, commit: string): { blobs: Map<string, string> } | { why: string } {
  const listed = gitOrFail(
    root,
    ["ls-tree", "-r", "-z", commit, "--", ...MACHINERY_CODE_ROOTS],
    `list the machinery in ${commit.slice(0, 12)}'s tree`,
  );
  if ("why" in listed) return listed;
  const blobs = new Map<string, string>();
  for (const entry of listed.stdout.split("\0")) {
    if (entry === "") continue;
    const tab = entry.indexOf("\t");
    if (tab < 0) continue;
    const objectId = entry.slice(0, tab).split(" ")[2];
    if (objectId === undefined) continue;
    blobs.set(entry.slice(tab + 1), objectId);
  }
  return { blobs };
}

export interface VerifyOverwriteInput {
  /** The pull request's tree: a checkout of its head branch, history included. */
  readonly root: string;
  /** The default branch's checkout: whose HEAD is the base, and its commits are not the branch's. */
  readonly baseRoot: string;
  /** The release the default branch's machinery is, from its own manifest. */
  readonly baseVersion: string;
  /** Where a release's files come from. Injected so the comparison is testable without a network. */
  readonly release?: ReleaseLookup;
}

/**
 * Decide what this pull request's tree is, and whether the deliverable check applies.
 *
 * `root` is data throughout: nothing under it is executed, and the paths compared are
 * the release's. `git` reads its objects; nothing writes to it.
 */
export function verifyOverwrite(input: VerifyOverwriteInput): OverwriteVerdict {
  const release = input.release ?? downloadRelease;

  const claimed = versionOf(input.root);
  if ("why" in claimed) return refused([claimed.why]);
  if (claimed.version === input.baseVersion) return { kind: "ordinary", version: claimed.version };

  // What the base carries, read from the base's own checkout. A base that cannot be read
  // refuses: without it, "the commit that overwrote this tree" cannot be told from a
  // commit the branch inherited, and the whole exemption rests on that difference.
  const baseHead = gitOrFail(input.baseRoot, ["rev-parse", "HEAD"], "read the base branch's head");
  if ("why" in baseHead) return refused([baseHead.why]);

  const overwrite = overwriteCommitOf(input.root, baseHead.stdout.trim());
  if ("why" in overwrite) return refused([overwrite.why]);

  const tag = claimed.version;
  if (overwrite.tag !== tag) {
    return refused([
      `the overwrite commit ${overwrite.commit.slice(0, 12)} says \`${OVERWRITE_TRAILER}: ${overwrite.tag}\`, ` +
        `and the tree's ${RELEASE_MANIFEST} says ${tag}: the machinery was not shown to be ${tag}'s`,
    ]);
  }

  const assets = release(tag);
  if ("why" in assets) return refused([assets.why]);
  // The manifest inside the asset is the only copy that cannot lag, and it is what
  // binds the bytes to the tag they were downloaded by. An asset naming another release
  // is not a weaker answer, it is no answer.
  if (assets.manifest.version !== tag) {
    return refused([`${tag}'s release asset says it is ${assets.manifest.version}, so its files are not ${tag}'s`]);
  }

  // The release's own list of what it ships, not the archive reader's contents: that map
  // holds only the members the archive turned out to carry, so a path the manifest names
  // and the archive lacks would silently narrow the comparison — the one direction this
  // check may not take. A named path with no member is refused, by name, below.
  //
  // Sorted so two refusals list the same paths in the same order.
  const listed = [...assets.manifest.files].filter(isMachineryCodePath).sort();
  if (listed.length === 0) {
    return refused([
      `${tag}'s release asset carries no machinery code under ${MACHINERY_CODE_ROOTS.join(" or ")}, ` +
        "so there is nothing to hold the tree against",
    ]);
  }
  const shipped: { path: string; content: string }[] = [];
  const unreadable = listed.filter((path) => {
    const content = assets.files.get(path);
    if (content === undefined) return true;
    shipped.push({ path, content });
    return false;
  });
  if (unreadable.length > 0) {
    return refused(
      unreadable.map(
        (path) => `${path} is in ${tag}'s release manifest and not in its asset, so there is nothing to compare it with`,
      ),
    );
  }

  const tree = machineryBlobs(input.root, overwrite.commit);
  if ("why" in tree) return refused([tree.why]);

  const differing: string[] = [];
  for (const { path, content } of shipped) {
    const objectId = tree.blobs.get(path);
    if (objectId === undefined) {
      differing.push(`${path} is not in the overwrite commit's tree, and ${tag}'s release ships it`);
      continue;
    }
    const blob = git(input.root, ["cat-file", "blob", objectId]);
    if (blob.code !== 0) {
      return refused([`could not read ${path} out of the overwrite commit: ${blob.stderr.trim() || `git exited ${blob.code}`}`]);
    }
    // Bytes, not decoded text: the release's copy is read as a string because that is
    // how the archive reader hands it over, and an archive published by this repository
    // carries text only. Re-encoding it here is what makes the comparison the one the
    // rule states -- a path that is one byte off is a path that is refused.
    if (!blob.bytes.equals(Buffer.from(content, "utf8"))) {
      differing.push(`${path} differs from ${tag}'s release`);
    }
  }
  if (differing.length > 0) return refused(differing);

  return { kind: "exempted", tag, commit: overwrite.commit, paths: listed.length };
}

/** Write `lines` to `path`, one per line and empty when there are none. */
function writeReport(path: string | undefined, lines: readonly string[]): void {
  if (path) writeFileSync(path, lines.map((line) => `${line}\n`).join(""));
}

/** The sentence saying why the deliverable check does not apply, as `--exempt` holds it. */
export function exemptionSentence(verdict: { tag: string; commit: string; paths: number }): string {
  return (
    `the machinery this pull request carries is ${verdict.tag}'s, byte for byte ` +
    `(${verdict.paths} path(s), in the overwrite commit ${verdict.commit.slice(0, 12)})`
  );
}

/**
 * The two files this check writes, from its verdict.
 *
 * Kept apart from the writing so the contract the caller reads — empty report and empty
 * exemption mean the deliverable check runs, and only a refusal fills the report — is
 * stated once, in a form a test can read.
 */
export function reportsFor(verdict: OverwriteVerdict): { problems: string[]; exempt: string[] } {
  if (verdict.kind === "refused") return { problems: [...verdict.problems], exempt: [] };
  if (verdict.kind === "ordinary") return { problems: [], exempt: [] };
  return { problems: [], exempt: [exemptionSentence(verdict)] };
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      root: { type: "string" },
      base: { type: "string" },
      report: { type: "string" },
      exempt: { type: "string" },
      commit: { type: "string" },
    },
  });
  const root = values.root?.trim() || ".";
  const baseRoot = values.base?.trim() || ".";

  // The base is this process's own tree: `atomaton-validate-pr.yml` runs this script
  // from the default branch checkout, and that is the only tree whose release may
  // decide which pull requests are updates. Read through the same helper the update
  // machinery uses, so "which release is this tree" has one answer here too.
  const base = readLocalManifest();
  const verdict = "why" in base
    ? refused([`the base's own ${RELEASE_MANIFEST} could not be read: ${base.why}`])
    : verifyOverwrite({ root, baseRoot, baseVersion: base.manifest.version });

  const { problems, exempt } = reportsFor(verdict);
  writeReport(values.report, problems);
  writeReport(values.exempt, exempt);
  writeReport(values.commit, verdict.kind === "exempted" ? [verdict.commit] : []);

  if (verdict.kind === "refused") {
    log(`refused (${verdict.problems.length} problem(s))`);
    for (const problem of verdict.problems) log(`  ${problem}`);
    process.exit(1);
  }
  if (verdict.kind === "ordinary") {
    log(`ordinary pull request at ${verdict.version}: the deliverable check applies`);
    return;
  }
  log(`exempted: ${exempt[0] ?? ""}`);
}

if (import.meta.main) main();
