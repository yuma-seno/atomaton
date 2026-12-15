/**
 * child-pull-request.ts — the check on the pull request the update opened.
 *
 * An update takes a release's machinery onto the update branch, and opens a second pull
 * request, stacked on it, carrying the definitions merged three ways (#1434). That merge
 * may conflict, so the paths it could not settle ride in the FIRST commit's message
 * trailer — written by `stackedCommitMessage`, read here. Without this reader a clean
 * merge and a conflicted one are the same branch, and the markers the merge committed
 * are invisible to the one check that was asked to look for them.
 *
 * ## Four problems, and why each is a problem
 *
 * **No readable record.** The record is written once, by the machinery, and nothing on
 * the branch rewrites it: a resolver commits ABOVE it and the first commit stays where it
 * is. A first commit with no record therefore means the history was rewritten (a squash,
 * a rebase, a commit made by hand where the machinery's should be) or the record was
 * never written. Reading either as "nothing conflicted" would pass a branch nobody can
 * say anything about, so every way the record can be missing or malformed is a problem
 * and never an empty list (#1435).
 *
 * **A listed path still carrying markers.** Only the paths the record lists are read: a
 * marker elsewhere is not this merge's, and the whole-tree scan
 * (`lib/conflict-markers.ts`) already reports it in its own words without deciding
 * anything. Here the record and the tree are put beside each other, and a path that says
 * it conflicted and still holds both ends of one is a branch waiting for a person rather
 * than one that failed.
 *
 * **A first commit that is not the machinery's.** The record is a claim, and who made the
 * claim is the part that cannot be self-asserted: a branch whose first commit anyone can
 * write is a branch whose conflict list anyone can write, and the check on it would then
 * be reading the author's own word for what to look at. [`MACHINERY_COMMIT_NAME`] is the
 * identity the update commits as.
 *
 * **A diff that touches the machinery.** The code that judges this pull request is the
 * base branch's, and on a definitions pull request the base is the update branch, whose
 * machinery is the release's byte for byte. A child that could change those files would
 * be judging itself — [`isOverwrittenByUpdate`], which is machinery code plus the release
 * ledger, is the line.
 *
 * ## What is not here
 *
 * The definitions themselves. Whether a merged `config.yaml` or agent definition holds
 * together is the second stage's question, answered with the release's own verifier and
 * handed over as `--definitions-report` (#1375). This module answers only what the
 * branch's own history can, so the two never become two answers to one question.
 */
import { isOverwrittenByUpdate } from "../../../domain/machinery/machinery-code.ts";
import { git, trailerOf } from "./git-read.ts";
import {
  CONFLICTS_TRAILER,
  MACHINERY_COMMIT_EMAIL,
  MACHINERY_COMMIT_NAME,
  MERGE_BASE_TRAILER,
  NO_CONFLICTS,
} from "./stacked-update.ts";

/** What a stacked branch's first commit says about the merge that made it. */
export interface ChildTrailers {
  /** The release this tree was on: the three-way merge's base. */
  readonly mergeBase: string;
  /** The paths the merge left conflicting; empty for a clean merge. */
  readonly conflicts: readonly string[];
}

/** The value lines git returned for `key`, one per trailer line, trimmed. */
function trailerValues(root: string, commit: string, key: string): string[] {
  const value = trailerOf(root, commit, key);
  return value === "" ? [] : value.split("\n").map((line) => line.trim());
}

/**
 * Read [`ChildTrailers`] out of `commit`, or null when the record is broken.
 *
 * Through git's own trailer parser rather than by scanning the message, so a paragraph of
 * prose that happens to mention a trailer is not a record. A repeated key is how one path
 * per line is written, and git returns every value of it; a path cannot hold a newline, so
 * the split is exact.
 *
 * Null covers every way the record can be broken, because the reader's only safe direction
 * is "refuse": no merge-base line, no conflicts line, an empty value on either, a `none`
 * line standing beside real paths, and a merge base that is two values. The caller turns a
 * null into a red check; it must never turn one into "clean merge".
 */
export function readChildTrailers(root: string, commit: string): ChildTrailers | null {
  const [mergeBase, ...furtherBases] = trailerValues(root, commit, MERGE_BASE_TRAILER);
  const conflicts = trailerValues(root, commit, CONFLICTS_TRAILER);
  // One merge base, and it is a version: two would be two releases in one record.
  if (mergeBase === undefined || mergeBase === "" || furtherBases.length > 0) return null;
  if (conflicts.length === 0) return null;
  if (conflicts.includes(NO_CONFLICTS)) {
    return conflicts.length === 1 ? { mergeBase, conflicts: [] } : null;
  }
  if (conflicts.some((path) => path === "")) return null;
  return { mergeBase, conflicts: [...new Set(conflicts)].sort() };
}

/** What the check is given about one pull request. */
export interface ChildPullRequest {
  /** The pull request's own checkout — the tree git reads history out of. */
  readonly root: string;
  /** The base branch's head: the commit the child branch was cut from. Empty is unreadable. */
  readonly base: string;
  /** The pull request's head commit. */
  readonly head: string;
  /** The files the checkout carries markers in, from `findConflictMarkers`. */
  readonly markers: readonly string[];
}

/** The short SHA a message names, because the full one is forty characters of noise. */
function short(sha: string): string {
  return sha.slice(0, 7);
}

/**
 * The ways this pull request is not the definitions pull request the machinery wrote.
 *
 * Empty means the branch carries the record it should, nothing the record lists is still
 * conflicted, and the diff stays on the definitions' side of the line. Anything else is a
 * red check, in sentences a person can act on: each names the path or the commit it is
 * about.
 *
 * The base is read through `merge-base` rather than used as given. Where the update branch
 * has not moved — the ordinary case, the child cut from its head minutes earlier — that is
 * the base commit itself. Where it has, the literal `base..head` would list whichever of
 * the child's commits came after a commit it has nothing to do with, and the "first commit
 * of the branch" would be somebody else's.
 */
export function childPullRequestProblems(request: ChildPullRequest): string[] {
  const { root, base, head } = request;
  if (base.trim() === "" || head.trim() === "") {
    return [
      "the pull request's own commits could not be read (its base or head SHA is missing), " +
        "so the record of what the merge conflicted on was not checked",
    ];
  }

  const fork = git(root, ["merge-base", base, head]);
  const forkSha = fork.code === 0 ? fork.text.trim() : "";
  if (forkSha === "") {
    return [
      `the commit this branch was cut from (${short(base)}) is not in this pull request's ` +
        "checkout, so the record of what the merge conflicted on could not be found",
    ];
  }

  const own = git(root, ["rev-list", "--reverse", `${forkSha}..${head}`]);
  if (own.code !== 0) {
    return [
      `the commits above ${short(forkSha)} could not be read ` +
        `(${(own.stderr.trim() || `git exited ${own.code}`).split("\n")[0]}), so the record of what the merge ` +
        "conflicted on could not be found",
    ];
  }
  const first = own.text.split("\n").map((line) => line.trim()).filter(Boolean)[0] ?? "";
  if (first === "") {
    return [
      "this branch carries no commit of its own above the branch it was cut from, so the " +
        "record of what the merge conflicted on is nowhere",
    ];
  }

  const problems: string[] = [];
  const record = readChildTrailers(root, first);
  if (record === null) {
    problems.push(
      `the first commit of this branch (${short(first)}) carries no readable ` +
        `${MERGE_BASE_TRAILER}/${CONFLICTS_TRAILER} record, so what the merge conflicted on is unknown`,
    );
  } else {
    for (const path of record.conflicts) {
      if (request.markers.includes(path)) {
        problems.push(`\`${path}\` is listed as conflicted and still carries conflict markers`);
      }
    }
  }

  const author = git(root, ["log", "-1", "--format=%an%n%ae", first]);
  const [name = "", email = ""] = author.code === 0 ? author.text.split("\n").map((line) => line.trim()) : [];
  if (name !== MACHINERY_COMMIT_NAME || email !== MACHINERY_COMMIT_EMAIL) {
    problems.push(
      `the first commit of this branch (${short(first)}) was made by ` +
        `${name === "" ? "nobody this checkout can name" : `\`${name} <${email}>\``}, not by the ` +
        `machinery (\`${MACHINERY_COMMIT_NAME}\`), so its conflict list is not the merge's own word`,
    );
  }

  // `--no-renames` on purpose: with renames detected a move out of the machinery is one
  // line naming the path it landed on, and the machinery path it left — the one this
  // check exists for — is not in the list at all.
  const changed = git(root, ["diff", "--name-only", "--no-renames", `${forkSha}...${head}`]);
  if (changed.code !== 0) {
    problems.push(
      `what this branch changes could not be read ` +
        `(${(changed.stderr.trim() || `git exited ${changed.code}`).split("\n")[0]}), so it is not known ` +
        "whether it touches the machinery",
    );
  } else {
    for (const path of changed.text.split("\n").map((line) => line.trim()).filter(Boolean)) {
      if (isOverwrittenByUpdate(path)) {
        problems.push(
          `\`${path}\` is the machinery's, and a definitions pull request may not change the code ` +
            "that judges it",
        );
      }
    }
  }

  return problems;
}
