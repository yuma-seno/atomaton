#!/usr/bin/env bun
/**
 * release-verify-entry.ts — which program does the release this tree names appoint to
 * judge a tree's `.github/atomaton/`?
 *
 * ## The question this answers, and why it is asked of the release
 *
 * The second-stage update check (#1375) judges the `.github/atomaton/` an update pull
 * request would merge, and the only machinery that can judge it is the machinery of the
 * release it took: the default branch's validator is the older one, and a key or a layout
 * the newer release added is exactly what it does not know. The entry is therefore the
 * RELEASE's program, and the release says where it is — `ReleaseManifest.verify`, written
 * by `build-dist.ts` into the manifest inside the asset.
 *
 * It is read out of the asset and not out of the pull request's tree, and that is the
 * whole security argument of this step. The tree's own `.github/atomaton-release.json` is
 * a file the pull request carries: a tree free to write that field is a tree free to name
 * a harmless program as its verifier and go green having checked nothing. The asset is
 * bound to its tag (the version inside it, and `publish-release.sh` refuses a tag that
 * disagrees), and the pull request's say in it is which tag to read — a claim the first
 * stage has already held against the head's machinery, byte for byte. The path this
 * step writes is therefore the release's, not the tree's.
 *
 * ## Why the path still has to be checked
 *
 * Naming a program is not the same as being allowed to run it. The second stage runs the
 * bytes at that path out of the directory this step extracts the asset into, never out of the
 * pull request's tree. The path must still be one of the release's CODE paths — under
 * [`RUNTIME_ROOT`], which the first stage compared with the asset — so a manifest cannot
 * name a data file or a workflow as its judge, and it must be in the asset: a manifest naming
 * a program its own archive does not carry is a release whose verifier cannot be run at all,
 * and "the program is missing" is not a verdict about the tree. Both are refused, never passed.
 *
 * ## What this step does not do
 *
 * It does not run anything. It writes the release's runtime root and manifest into `--dir`,
 * in the job that holds the release download, and the program's own execution happens in the
 * job below, which has `contents: read` and no secret of any kind and receives the directory
 * as an artifact. See `verify-followed-definitions.ts`.
 *
 * Usage:
 *   release-verify-entry.ts --root pr-head --entry /tmp/atomaton-verify-entry.txt --dir /tmp/release
 *
 * Exit 0 writes the entry's path, one line. Exit 1 is a refusal, and every refusal is
 * printed: a stage that cannot say which program to run must not be able to look like a
 * stage that had nothing to run.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { RELEASE_MANIFEST, RUNTIME_ROOT } from "../../domain/machinery/machinery-layout.ts";
import { releaseFiles, type ReleaseFiles } from "./lib/release-files.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ReleaseVerifyEntryArgs {
  /** The pull request's own tree, as the workflow checked it out. */
  root: string;
  /** File to write the entry's path into, one line. */
  entry: string;
  /** Directory to write the release's runtime root and manifest into. */
  dir: string;
}

export const ref = defineScript<ReleaseVerifyEntryArgs>(import.meta.url);

/** The release a tree says it is, or why that cannot be read. */
function claimedVersion(root: string): { version: string } | { why: string } {
  const path = join(root, RELEASE_MANIFEST);
  if (!existsSync(path)) return { why: `${path} is missing, so the tree cannot say which release it took` };
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    return { why: `${path} could not be parsed: ${(error as Error).message}` };
  }
  const version = typeof parsed === "object" && parsed !== null ? (parsed as { version?: unknown }).version : undefined;
  if (typeof version !== "string" || version.trim() === "") return { why: `${path} carries no release version` };
  return { version: version.trim() };
}

/**
 * The entry the release names, or why there is none to run.
 *
 * `release` is a parameter so a test can stand in for the download, and so nothing
 * outside this function decides where the release comes from.
 */
export function verificationEntry(
  root: string,
  release: (tag: string) => { files: ReleaseFiles } | { why: string } = releaseFiles,
): { entry: string; files: ReleaseFiles } | { why: string } {
  const claimed = claimedVersion(root);
  if ("why" in claimed) return claimed;

  const assets = release(claimed.version);
  if ("why" in assets) return { why: assets.why };

  // The release's own answer, and the only one that counts: see this file's header for why
  // the tree's copy of the manifest is not consulted.
  const named = assets.files.manifest.verify;
  if (named === undefined) {
    return {
      why:
        `${claimed.version}'s release manifest names no verification entry, so nothing can judge ` +
        `this tree's definitions: the release predates the field, or ships no program for it`,
    };
  }

  // Only the paths the first stage compared. Anything else is code the pull request wrote
  // or edited, and running it here would let the pull request choose its judge.
  if (!named.startsWith(`${RUNTIME_ROOT}/`)) {
    return {
      why:
        `${claimed.version}'s release names ${named} as its verification entry, which is not under ` +
        `${RUNTIME_ROOT}: the first stage compares that root and .github/workflows, so it has proved ` +
        `nothing about this path`,
    };
  }

  if (!assets.files.files.has(named)) {
    return { why: `${claimed.version}'s release names ${named} as its verification entry and its asset does not carry it` };
  }

  return { entry: named, files: assets.files };
}

/**
 * Write what the second stage runs — the release's runtime root and its manifest, which is how
 * that code answers "which release am I" — into `dir`, from the asset's contents.
 *
 * Only those two, and only paths that stay inside `dir`: the manifest lists the asset's files,
 * and a listed path is data until it has been checked.
 */
export function extractRelease(files: ReleaseFiles, dir: string): void {
  const target = resolve(dir);
  for (const [path, content] of files.files) {
    if (path !== RELEASE_MANIFEST && !path.startsWith(`${RUNTIME_ROOT}/`)) continue;
    const to = resolve(target, path);
    if (relative(target, to).startsWith("..")) continue;
    mkdirSync(dirname(to), { recursive: true });
    writeFileSync(to, content);
  }
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { root: { type: "string" }, entry: { type: "string" }, dir: { type: "string" } },
  });

  const root = values.root?.trim() ?? "";
  const out = values.entry?.trim() ?? "";
  const dir = values.dir?.trim() ?? "";
  if (!root || !out || !dir) {
    console.error("usage: release-verify-entry.ts --root <tree> --entry <file> --dir <directory>");
    process.exit(1);
  }

  const answered = verificationEntry(root);
  if ("why" in answered) {
    console.error(`[atomaton-release-verify-entry] no verification entry: ${answered.why}`);
    process.exit(1);
  }

  extractRelease(answered.files, dir);
  writeFileSync(out, `${answered.entry}\n`);
  console.log(`[atomaton-release-verify-entry] the release names ${answered.entry} as its verification entry`);
}

if (import.meta.main) main();
