#!/usr/bin/env bun
/**
 * verify-update-overwrite.ts — is an update pull request's machinery the machinery of
 * the release it overwrote from, byte for byte, with workflows GitHub would load?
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
 * Not the branch name. The tree's `.github/atomaton-release.json` names a release, and
 * this is an update only when that release is neither the default branch's nor the one
 * the branch was cut from. A tree naming either is an ordinary pull request, and
 * nothing here applies to it: it keeps the deliverable check, exactly as before.
 *
 * The second comparison is what a branch cut before the newest release needs (#1426).
 * The default branch moves ahead on every release, so a stacked or long-open branch is
 * behind it by construction while having changed nothing about which release it is —
 * judged against the default branch alone, every such branch read as an update that
 * lied about its machinery. "The release the branch was cut from" is the manifest at
 * the merge base of the tree and the pull request's own base branch; the merge base
 * rather than the base's tip, because the base can take a release after the cut, and a
 * tip comparison would refuse the child for its parent's step.
 *
 * An ordinary pull request can edit that file to say anything, so the claim alone decides
 * nothing: what decides is the comparison below.
 *
 * ## What is compared, and against what
 *
 * The tree's HEAD, not a commit the branch marked as its overwrite. Whatever the branch's history, the tree that
 * would be deployed is the head, and the criterion is about that tree: a project's
 * definitions may change after the overwrite (the follow-up work edits them), but the
 * machinery may not. Nothing about HOW the tree came to be is asked, so no commit marker
 * is needed: a head whose machinery is a genuine newer release's, byte for byte, is safe
 * whoever wrote it.
 *
 * Four conditions, all required:
 *
 * 1. The release is NEWER than the base's. The baseline is the default branch's own
 *    manifest, never the tree's, and the release is downloaded by tag from
 *    `UPSTREAM_REPOSITORY` through `lib/release-files.ts`, the one reader of a release
 *    archive; its manifest must name that tag. Without "newer", a pull request carrying an
 *    old release's machinery — one with a known hole — would be as exempt as a new one.
 * 2. Everything the release ships under [`MACHINERY_CODE_ROOTS`] is in the head, identical,
 *    and nothing else the machinery owns is: no extra file under the runtime root, and no
 *    extra `atomaton-*` workflow. A file the release does not ship is code nobody compared.
 *    A project's own workflow (`.github/workflows/release.yml`) is not the machinery's
 *    namespace and is not a difference.
 * 3. The files a runtime reads from around the code it runs — `bunfig.toml`, `package.json`,
 *    `tsconfig*.json`, `.env*` and the like, at the repository root and in `.github/`, where
 *    bun looks them up from the script's directory — are the BASE's, unchanged. A matching
 *    runtime run with a planted preload is not the release's behaviour. A project's own
 *    `package.json` is legitimate, so it is the difference from the base that is refused.
 * 4. GitHub would load the release's workflow files, as far as `workflow-load.ts` can tell.
 *    A genuine release can ship one it refuses, and nothing else reads it before the merge.
 *    The check doing the reading is the installed release's, not the incoming one's.
 *
 * The list of paths comes from THAT RELEASE and from this script, never from the tree being
 * judged: a tree that chose which of its files are compared would choose none.
 *
 * This script reads the tree through git, and writes to its clone in one case: the validate
 * job checks the tree out one commit deep, so where the tree's manifest and the default
 * branch's do not name the same release, the history is fetched before anything reads it.
 * The working tree is not touched. Keeping later jobs from running the tree's
 * scripts is the workflow's: the second stage runs the release's program out of a directory
 * extracted from the asset (`release-verify-entry.ts`), so conditions 2 and 3 are not what
 * stands between the pull request and its own judge.
 *
 * ## Nothing here can end in green by not knowing
 *
 * A claimed release that is not newer than the base's (or whose tag cannot be ordered), a
 * history that cannot be read, an asset that is not there, a manifest that names
 * another tag, an asset with no machinery paths in it, a path its manifest names and its
 * archive does not carry: each is a refusal carrying its reason. A history or an asset
 * whose fetch did not finish is `unfetched` instead, which is not a pass either. The one direction this
 * check may never take is "could not establish, so pass".
 *
 * The release the branch was cut from is the one read here that may fail without being a
 * refusal: it can only ever add the "ordinary" answer, so a read that did not happen
 * falls back to the default branch's comparison, with the reason in the log.
 *
 * ## Usage
 *
 *   verify-update-overwrite.ts --root pr-head --base . --repo owner/name --number N \
 *                              --report FILE --exempt FILE --unfetched FILE
 *
 * Exit 0 means the question was answered: either an ordinary pull request (all files
 * empty, the deliverable check runs as always) or an exempted one (`--exempt` carries
 * the sentence, and the deliverable check does not run). Exit 1 means refused, with
 * one problem per line in `--report`, or not judged, with the fetch that did not finish in
 * `--unfetched`.
 *
 * All three files are written on both exits and on the "could not read the base's own
 * manifest" path too: an absent file means the step never ran, which the caller reads
 * as a broken job rather than as a verdict. A non-zero exit with nothing written is
 * that same case — the script failed without saying why — and the caller fails the job
 * on it instead of posting a wordless red.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { ghRead } from "../../adapters/github/gh.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { workflowLoadProblems } from "../../domain/delivery/workflow-load.ts";
import { REFUSED_WORKFLOW } from "../../domain/work/pr-validation.ts";
import { MACHINERY_CODE_ROOTS, isMachineryCodePath } from "../../domain/machinery/machinery-code.ts";
import { RELEASE_MANIFEST, RUNTIME_ROOT } from "../../domain/machinery/machinery-layout.ts";
import { git, gitOrFail } from "./lib/git-read.ts";
import {
  readLocalManifest,
  releaseFiles,
  type ReleaseFailure,
  type ReleaseFiles,
  type ReleaseLookup,
} from "./lib/release-files.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface VerifyUpdateOverwriteArgs {
  /** The pull request's tree: a checkout of its head branch, history included. */
  root?: string;
  /**
   * The default branch's checkout, whose HEAD is the base — the commits the pull request
   * is judged against and the ones it cannot inherit a trailer from.
   */
  base?: string;
  /**
   * The pull request, as `owner/name` and a number, for the one fact this cannot read out
   * of a checkout: which branch it was cut from.
   *
   * Both or neither. Absent, the release the branch was cut from is not read and the
   * default branch's comparison decides alone, which is what this check did before the
   * cut-from read existed.
   */
  repo?: string;
  number?: string;
  /** Where to write the refusal, one problem per line. Written empty when there is none. */
  report?: string;
  /** Where to write why the deliverable check does not apply. Written empty when it does. */
  exempt?: string;
  /** Where to write which fetch did not finish. Written empty when every one did. */
  unfetched?: string;
}

export const ref = defineScript<VerifyUpdateOverwriteArgs>(import.meta.url);

function log(message: string): void {
  console.error(`[verify-update-overwrite] ${message}`);
}

export type { ReleaseLookup } from "./lib/release-files.ts";

/**
 * `lib/release-files.ts`'s answer, unwrapped.
 *
 * Its own call shape — `{ files } | { why }` — carries the archive's manifest beside the
 * files it belongs to, which is a distinction the one caller here does not need: this
 * reads both, or refuses.
 */
function downloadRelease(tag: string): ReleaseFiles | ReleaseFailure {
  const read = releaseFiles(tag);
  return "why" in read ? read : read.files;
}

/** What this check decided, and never a fifth thing. */
export type OverwriteVerdict =
  /** An ordinary pull request: same release as the base, so the deliverable check runs. */
  | { readonly kind: "ordinary"; readonly version: string }
  /** An update whose head holds the release's machinery exactly: the check does not apply. */
  | { readonly kind: "exempted"; readonly tag: string; readonly commit: string; readonly paths: number }
  /** Refused, with the paths or the reason there is nothing to compare. */
  | { readonly kind: "refused"; readonly problems: readonly string[] }
  /** A fetch did not finish, so the tree was not judged: no defect of it, and no pass. */
  | { readonly kind: "unfetched"; readonly why: string };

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
 * The release a manifest's JSON names.
 *
 * Split from `versionOf` because the manifest is read from two places now — the working
 * tree's copy, and the copy committed at the merge base — and "which version does this
 * text say" is the one thing both mean.
 */
function versionIn(text: string, from: string): { version: string } | { why: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    return { why: `${from} could not be parsed: ${(error as Error).message}` };
  }
  const version = typeof parsed === "object" && parsed !== null ? (parsed as { version?: unknown }).version : undefined;
  if (typeof version !== "string" || version.trim() === "") {
    return { why: `${from} carries no release version, so whether this pull request is an update cannot be decided` };
  }
  return { version: version.trim() };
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
  return versionIn(readFileSync(path, "utf8"), path);
}

/**
 * The release the pull request's branch was cut from, or the reason it could not be read.
 *
 * The seam a test passes in place of the network, the way `--release`'s is: this is the
 * one input that comes from GitHub rather than from a tree on disk.
 */
export type CutFromLookup = () => { version: string } | { why: string };

/**
 * Where two histories part, as GitHub computes it.
 *
 * Asked of the API rather than of git, because the base branch's recent commits are not
 * necessarily in the pull request's clone. No fetch of the base is needed: a merge base is an
 * ancestor of the head by definition, so the head's history ([`fetchHistory`]) holds it.
 */
function mergeBaseOf(repo: string, base: string, head: string): { sha: string } | { why: string } {
  const what = `gh api repos/${repo}/compare/${base}...${head} (their merge base)`;
  const read = ghRead("api", `repos/${repo}/compare/${base}...${head}`, "--jq", ".merge_base_commit.sha");
  if (read.code !== 0) return { why: `${what}: ${read.stderr || read.stdout || `gh exited ${read.code}`}` };
  const sha = read.stdout.trim();
  if (!/^[0-9a-f]{40}$/.test(sha)) return { why: `${what}: gh printed no commit` };
  return { sha };
}

/**
 * The release the pull request's branch was cut from: the manifest at its merge base with
 * the branch it is based on.
 *
 * `gh` names the base commit; `gh` then names where the two histories part; git reads the
 * manifest out of that commit, which the head's history holds. Every step answers `why`
 * rather than a guess — a base branch that was deleted, a fork's base, a history that does
 * not reach the commit all end here as a reason the caller logs and falls back on.
 */
function cutFromRelease(root: string, repo: string, number: string): { version: string } | { why: string } {
  const id = Number(number);
  if (!Number.isInteger(id) || id <= 0) return { why: `"${number}" is not a pull request number` };

  // The base's commit rather than its name: a name can point somewhere else by the time
  // the second read lands, and the merge base of two named commits is one answer.
  const pr = readPullRequest<{ baseRefOid?: string }>(repo, id, ["baseRefOid"]);
  if (!pr.known) return { why: pr.why };
  const base = (pr.value.baseRefOid ?? "").trim();
  if (base === "") return { why: `#${id}'s base commit could not be read, so its branch's release is unknown` };

  const head = gitOrFail(root, ["rev-parse", "HEAD"], "read the pull request's head");
  if ("why" in head) return head;

  const mergeBase = mergeBaseOf(repo, base, head.stdout.trim());
  if ("why" in mergeBase) return mergeBase;

  const at = `${RELEASE_MANIFEST} at the merge base ${mergeBase.sha.slice(0, 12)}`;
  const shown = git(root, ["show", `${mergeBase.sha}:${RELEASE_MANIFEST}`]);
  if (shown.code !== 0) {
    return { why: `${at} could not be read: ${shown.stderr.trim() || `git exited ${shown.code}`}` };
  }
  return versionIn(shown.text, at);
}

/**
 * Bring in the head's history when the clone is shallow. A complete clone is left alone:
 * git refuses `--unshallow` on one.
 */
function fetchHistory(root: string): { why: string } | undefined {
  const shallow = gitOrFail(root, ["rev-parse", "--is-shallow-repository"], "tell whether the pull request's clone is shallow");
  if ("why" in shallow) return shallow;
  if (shallow.stdout.trim() !== "true") return undefined;
  const head = gitOrFail(root, ["rev-parse", "HEAD"], "read the pull request's head");
  if ("why" in head) return head;
  const fetched = gitOrFail(
    root,
    ["fetch", "--unshallow", "--no-tags", "origin", head.stdout.trim()],
    "fetch the pull request's history",
  );
  return "why" in fetched ? fetched : undefined;
}

/**
 * The newer-than comparison on two release tags, `vMAJOR.MINOR.PATCH` with an optional
 * `-prerelease`. Anything else cannot be ordered, and an order nobody can read is not
 * "newer": the caller refuses it.
 *
 * A prerelease is older than the same version without one, and two prereleases of one
 * version are not ordered at all, which refuses rather than guesses.
 */
export function isNewerRelease(candidate: string, than: string): boolean | { why: string } {
  const parse = (tag: string) => /^v?(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/.exec(tag.trim());
  const a = parse(candidate);
  const b = parse(than);
  if (!a || !b) return { why: `"${candidate}" and "${than}" are not both release tags of the form vX.Y.Z, so which is newer cannot be told` };
  for (let i = 1; i <= 3; i++) {
    const diff = Number(a[i]) - Number(b[i]);
    if (diff !== 0) return diff > 0;
  }
  return a[4] === undefined && b[4] !== undefined;
}

/**
 * The files a runtime reads from around the code it runs, by name.
 *
 * bun takes `bunfig.toml` from the working directory and `package.json`, `tsconfig` and
 * `.env*` from the script's directory upward, so a copy at the repository root or in
 * `.github/` changes what the machinery does without touching a byte under its roots.
 */
const AMBIENT_CONFIG = /^(\.?bunfig\.toml|package\.json|(ts|js)config(\..+)?\.json|\.npmrc|\.env(\..+)?|bun\.lockb?|node_modules)$/;
const AMBIENT_DIRS = ["", ".github"] as const;

/** The ambient config entries of a commit, as path → `mode type blob`. */
function ambientConfig(root: string, rev: string): { entries: Map<string, string> } | { why: string } {
  const entries = new Map<string, string>();
  for (const dir of AMBIENT_DIRS) {
    const listed = gitOrFail(root, ["ls-tree", "-z", rev, ...(dir === "" ? [] : [`${dir}/`])], `list ${dir || "the repository root"} in ${rev.slice(0, 12)}`);
    if ("why" in listed) return listed;
    for (const entry of listed.stdout.split("\0")) {
      const tab = entry.indexOf("\t");
      if (tab < 0) continue;
      const path = entry.slice(tab + 1);
      if (AMBIENT_CONFIG.test(path.split("/").pop() ?? "")) entries.set(path, entry.slice(0, tab));
    }
  }
  return { entries };
}

/** Whether `path` is in a namespace the machinery owns, so a file there the release lacks is a difference. */
function isMachineryOwned(path: string): boolean {
  return path.startsWith(`${RUNTIME_ROOT}/`) || path.startsWith(".github/workflows/atomaton-");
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
  /** The default branch's checkout: its HEAD is the base, and the ambient config the pull request is held to. */
  readonly baseRoot: string;
  /** The release the default branch's machinery is, from its own manifest. */
  readonly baseVersion: string;
  /**
   * The release at the merge base with the pull request's own base branch — the one the
   * branch was cut from. Injected for the same reason `release` is: it is a read of
   * GitHub, and the decision it feeds is what a test is about.
   */
  readonly cutFrom?: CutFromLookup;
  /** Where a release's files come from. Injected so the comparison is testable without a network. */
  readonly release?: ReleaseLookup;
}

/**
 * Decide what this pull request's tree is, and whether the deliverable check applies.
 *
 * `root` is data throughout: nothing under it is executed, and the paths compared are
 * the release's. `git` reads its objects; the one write is [`fetchHistory`]'s.
 */
export function verifyOverwrite(input: VerifyOverwriteInput): OverwriteVerdict {
  const release = input.release ?? downloadRelease;

  const claimed = versionOf(input.root);
  if ("why" in claimed) return refused([claimed.why]);
  if (claimed.version === input.baseVersion) return { kind: "ordinary", version: claimed.version };

  // The answer above needs no history. The cut-from read below does, and so does the
  // follow-up issue an exemption leads to. A failed fetch ends here: falling through would
  // refuse an ordinary branch as a downgrade, and refusing would call the tree at fault.
  const history = fetchHistory(input.root);
  if (history) return { kind: "unfetched", why: history.why };

  // The release the branch was cut from: a tree that still names it changed nothing about
  // which release it is, however far behind the default branch the branch itself is.
  //
  // This read can only ever answer "ordinary", and a read that did not happen falls
  // through to the comparison below rather than past it — the reason goes to the log,
  // because a fallback nobody can see is a check nobody can tell was not made.
  const cutFrom: { version: string } | { why: string } = input.cutFrom
    ? input.cutFrom()
    : { why: "no pull request was named, so its base branch was not read" };
  if ("version" in cutFrom) {
    if (cutFrom.version === claimed.version) return { kind: "ordinary", version: claimed.version };
    log(`the branch was cut from ${cutFrom.version}, and the tree names ${claimed.version}`);
  } else {
    log(`the release the branch was cut from was not read, so only the default branch's is compared: ${cutFrom.why}`);
  }

  const tag = claimed.version;
  // Older than the base is a downgrade, and equal was answered above: the machinery of an
  // old release with a known hole must not pass for an update.
  const newer = isNewerRelease(tag, input.baseVersion);
  if (typeof newer === "object") return refused([newer.why]);
  if (!newer) {
    return refused([`${tag} is not newer than the base's ${input.baseVersion}, so this pull request would downgrade the machinery`]);
  }

  const assets = release(tag);
  if ("why" in assets) return assets.unfetched ? { kind: "unfetched", why: assets.why } : refused([assets.why]);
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

  const head = gitOrFail(input.root, ["rev-parse", "HEAD"], "read the pull request's head");
  if ("why" in head) return refused([head.why]);
  const commit = head.stdout.trim();

  const tree = machineryBlobs(input.root, commit);
  if ("why" in tree) return refused([tree.why]);

  const differing: string[] = [];
  for (const { path, content } of shipped) {
    const objectId = tree.blobs.get(path);
    if (objectId === undefined) {
      differing.push(`${path} is not in the pull request's tree, and ${tag}'s release ships it`);
      continue;
    }
    const blob = git(input.root, ["cat-file", "blob", objectId]);
    if (blob.code !== 0) {
      return refused([`could not read ${path} out of the pull request's tree: ${blob.stderr.trim() || `git exited ${blob.code}`}`]);
    }
    // Bytes, not decoded text: the release's copy is read as a string because that is
    // how the archive reader hands it over, and an archive published by this repository
    // carries text only. Re-encoding it here is what makes the comparison the one the
    // rule states -- a path that is one byte off is a path that is refused.
    if (!blob.bytes.equals(Buffer.from(content, "utf8"))) {
      differing.push(`${path} differs from ${tag}'s release`);
    }
  }
  const shippedPaths = new Set(listed);
  for (const path of [...tree.blobs.keys()].sort()) {
    if (isMachineryOwned(path) && !shippedPaths.has(path)) {
      differing.push(`${path} is in the pull request's tree, and ${tag}'s release does not ship it`);
    }
  }

  const proposed = ambientConfig(input.root, commit);
  if ("why" in proposed) return refused([proposed.why]);
  const baseHead = gitOrFail(input.baseRoot, ["rev-parse", "HEAD"], "read the base branch's head");
  if ("why" in baseHead) return refused([baseHead.why]);
  const current = ambientConfig(input.baseRoot, baseHead.stdout.trim());
  if ("why" in current) return refused([current.why]);
  for (const path of [...new Set([...proposed.entries.keys(), ...current.entries.keys()])].sort()) {
    if (proposed.entries.get(path) !== current.entries.get(path)) {
      differing.push(`${path} differs from the base's: a runtime reads it from around the machinery, so it is part of what runs`);
    }
  }
  if (differing.length > 0) return refused(differing);

  // Reached only with the tree's workflows equal to the release's, so these are the tree's.
  const unloadable = workflowLoadProblems(shipped);
  if (unloadable.length > 0) {
    return refused(unloadable.map((problem) => `${tag}${REFUSED_WORKFLOW}${problem}`));
  }

  return { kind: "exempted", tag, commit, paths: listed.length };
}

/** Write `lines` to `path`, one per line and empty when there are none. */
function writeReport(path: string | undefined, lines: readonly string[]): void {
  if (path) writeFileSync(path, lines.map((line) => `${line}\n`).join(""));
}

/** The sentence saying why the deliverable check does not apply, as `--exempt` holds it. */
export function exemptionSentence(verdict: { tag: string; commit: string; paths: number }): string {
  return (
    `the machinery this pull request carries is ${verdict.tag}'s, byte for byte ` +
    `(${verdict.paths} path(s), at ${verdict.commit.slice(0, 12)})`
  );
}

/**
 * The three files this check writes, from its verdict.
 *
 * Kept apart from the writing so the contract the caller reads — three empty files mean the
 * deliverable check runs, only a refusal fills the report, and only a fetch that did not
 * finish fills `unfetched` — is stated once, in a form a test can read.
 */
export function reportsFor(verdict: OverwriteVerdict): { problems: string[]; exempt: string[]; unfetched: string[] } {
  const none = { problems: [], exempt: [], unfetched: [] };
  if (verdict.kind === "refused") return { ...none, problems: [...verdict.problems] };
  if (verdict.kind === "unfetched") return { ...none, unfetched: [verdict.why.replace(/\s+/g, " ")] };
  if (verdict.kind === "ordinary") return none;
  return { ...none, exempt: [exemptionSentence(verdict)] };
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      root: { type: "string" },
      base: { type: "string" },
      repo: { type: "string" },
      number: { type: "string" },
      report: { type: "string" },
      exempt: { type: "string" },
      unfetched: { type: "string" },
    },
  });
  const root = values.root?.trim() || ".";
  const baseRoot = values.base?.trim() || ".";
  const repo = values.repo?.trim() ?? "";
  const number = values.number?.trim() ?? "";

  // The base is this process's own tree: `atomaton-validate-pr.yml` runs this script
  // from the default branch checkout, and that is the only tree whose release may
  // decide which pull requests are updates. Read through the same helper the update
  // machinery uses, so "which release is this tree" has one answer here too.
  const base = readLocalManifest();
  const verdict = "why" in base
    ? refused([`the base's own ${RELEASE_MANIFEST} could not be read: ${base.why}`])
    : verifyOverwrite({
      root,
      baseRoot,
      baseVersion: base.manifest.version,
      ...(repo && number ? { cutFrom: () => cutFromRelease(root, repo, number) } : {}),
    });

  const { problems, exempt, unfetched } = reportsFor(verdict);
  writeReport(values.report, problems);
  writeReport(values.exempt, exempt);
  writeReport(values.unfetched, unfetched);

  if (verdict.kind === "refused") {
    log(`refused (${verdict.problems.length} problem(s))`);
    for (const problem of verdict.problems) log(`  ${problem}`);
    process.exit(1);
  }
  if (verdict.kind === "unfetched") {
    log(`not judged, a fetch did not finish: ${verdict.why}`);
    process.exit(1);
  }
  if (verdict.kind === "ordinary") {
    log(`ordinary pull request at ${verdict.version}: the deliverable check applies`);
    return;
  }
  log(`exempted: ${exempt[0] ?? ""}`);
}

if (import.meta.main) main();
