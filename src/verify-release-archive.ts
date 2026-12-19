#!/usr/bin/env bun
/**
 * verify-release-archive.ts — the release asset is exactly what its manifest says.
 *
 * ## The gap it closes
 *
 * `src/build-dist.ts` walks `dist/` and writes the manifest from it last, and
 * `publish-release.sh` zips `dist/.github` afterwards and publishes that. Nothing
 * between those two moments looks at both files, so "the archive holds what the
 * manifest lists" held only while the build's ORDER kept it true. A file a build step
 * stopped copying, a step that writes after the manifest, and a zip taken before the
 * manifest was rewritten all reach an adopter as a release that unpacks into
 * something else, and none of them shows up as a failure anywhere: the consumer
 * tolerates a manifest path the archive lacks (`lib/release-files.ts` reads it as
 * absent), so a file missing from the asset is silence.
 *
 * ## What it checks — all of it, every run
 *
 * - the manifest parses as UTF-8 JSON and carries a version and a list of paths;
 * - the manifest's version is the tag being published, `v` included;
 * - the archive's file entries and the manifest's list are the same set, with the
 *   missing paths and the extra paths each named;
 * - the manifest the archive CARRIES is byte-identical to the one this check was
 *   handed. That is the staleness check, and the set comparison cannot stand in for
 *   it: a zip taken before the manifest was rewritten agrees about the paths it
 *   happens to contain;
 * - every entry is UTF-8 text and holds no NUL byte. That is a property of the
 *   deliverable — it is text an adopter diffs, merges and reviews — and it is
 *   asserted only on the producing side. The consumer keeps reading whatever an
 *   earlier release shipped;
 * - every workflow in the archive holds only expressions GitHub Actions can parse.
 *   The bytes being the build's own is not enough: a generated file can be exactly
 *   what this checkout built and still be one GitHub refuses at load, which starts a
 *   run with zero jobs and no log line naming the expression. #1361 is what that cost
 *   — a deploy workflow holding `fromJSON(...) * 6`, an operator the expression
 *   language does not have, which could not be dispatched at all;
 * - every entry's bytes are the bytes the build holds at the same path, with the
 *   two sizes named. The manifest is the build's own inventory, so it cannot notice
 *   an asset taken from a DIFFERENT tree: a zip rewritten after it was taken, or a
 *   member that came back re-encoded, agrees about every path and is still not what
 *   this checkout built. #1328 is the measured cost — a release whose YAML came back
 *   hard-wrapped at 500 characters, invalid to every YAML parser, published with
 *   nothing reporting it. The sizes are printed because a re-wrap is a few bytes
 *   longer at the same path, not a different file.
 *
 * Each finding is printed as a `::error::` line, so CI annotates the path it is
 * about, and any finding fails the run. A clean asset prints nothing at all: the
 * absence of output is the pass.
 *
 * ## Why it does not ship
 *
 * It runs at publish time, from this checkout, against the artifact this checkout is
 * about to publish. An adopter never builds a release; they receive one, and the
 * manifest that came with it is the only inventory they have.
 *
 * Usage:
 *   bun src/verify-release-archive.ts --tag v0.1.0 \
 *     --manifest dist/.github/atomaton-release.json --archive atomaton-delivery.zip \
 *     --dist dist
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { RELEASE_MANIFEST } from "./domain/machinery/machinery-layout.ts";
import type { ReleaseManifest } from "./domain/machinery/release-manifest.ts";
import {
  WORKFLOW_PATH,
  workflowConditionProblems,
  workflowExpressionProblems,
} from "./domain/delivery/workflow-expressions.ts";
import { zipRawEntries } from "./entrypoints/machinery/lib/zip-read.ts";

/** Everything the check is given: the tag, the manifest's bytes, the archive's entries, the build's. */
export interface ReleaseArchive {
  /** The tag being published, `v` included — the name the release will carry. */
  readonly tag: string;
  /** The manifest file's bytes, exactly as the build wrote them. */
  readonly manifest: Uint8Array;
  /** The archive's file entries, name → bytes as the archive holds them. */
  readonly entries: Map<string, Uint8Array>;
  /** The tree the archive was taken from, keyed as the archive keys it. */
  readonly built: Map<string, Uint8Array>;
}

/**
 * Every file under `root`, keyed the way the archive keys them: `root`-relative and
 * POSIX, so `dist/.github/config.yaml` is `.github/config.yaml` on every platform.
 *
 * Exported because the tests assemble a release the way `publish-release.sh` does and
 * then have to hand the check the same three things it is handed there; a second
 * walk of the tree in the test would be this file's idea of `dist/` rather than the
 * one it reads.
 */
export function readTree(root: string): Map<string, Uint8Array> {
  const files = new Map<string, Uint8Array>();
  const collect = (dir: string, prefix: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const at = join(dir, entry.name);
      const name = prefix === "" ? entry.name : `${prefix}/${entry.name}`;
      if (entry.isDirectory()) collect(at, name);
      else files.set(name, readFileSync(at));
    }
  };
  collect(root, "");
  return files;
}

/**
 * Everything wrong with the archive — one line per finding, empty when the asset is
 * what the manifest says it is.
 *
 * Pure, and given bytes rather than paths: the caller reads the three files, so the
 * check itself can be run against a fixture without writing one to disk first.
 */
export function verify({ tag, manifest, entries, built }: ReleaseArchive): string[] {
  const parsed = parseManifest(manifest);
  if ("why" in parsed) return [parsed.why];
  const { version, files } = parsed;

  const problems: string[] = [];

  if (version !== tag) {
    problems.push(`${RELEASE_MANIFEST} names ${version} and this release is ${tag}`);
  }

  const carried = entries.get(RELEASE_MANIFEST);
  if (carried === undefined) {
    problems.push(`the archive carries no ${RELEASE_MANIFEST}`);
  } else if (Buffer.compare(carried, manifest) !== 0) {
    problems.push(
      `${RELEASE_MANIFEST} inside the archive is not the manifest checked here: the archive was taken before the manifest it ships was written`,
    );
  }

  const listed = new Set(files);
  for (const path of listed) {
    if (!entries.has(path)) problems.push(`${path} is in ${RELEASE_MANIFEST} and not in the archive`);
  }
  for (const path of entries.keys()) {
    if (!listed.has(path)) problems.push(`${path} is in the archive and not in ${RELEASE_MANIFEST}`);
  }

  // Content, not only the inventory: an asset taken from a tree other than this one
  // agrees about every path and is still not what was built. Only the archive's side
  // needs naming — a path the build has and the archive lacks is already a finding
  // above, because the manifest is the build's own list.
  for (const [path, bytes] of entries) {
    const atBuild = built.get(path);
    if (atBuild === undefined) {
      problems.push(`${path} is in the archive and not in the build`);
    } else if (Buffer.compare(bytes, atBuild) !== 0) {
      problems.push(
        `${path} in the archive is not the bytes the build holds (archive ${bytes.length} B, build ${atBuild.length} B)`,
      );
    }
  }

  for (const [path, bytes] of entries) {
    try {
      new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      problems.push(`${path} is not UTF-8 text`);
      continue;
    }
    if (bytes.includes(0)) problems.push(`${path} contains a NUL byte`);
  }

  // Bytes that are the build's own and a file GitHub still will not load: the expression
  // layer is inside the text, so the byte comparison above cannot see it and a YAML
  // parser accepts the whole file. Each finding carries the line it sits on, which is
  // the one thing a person needs in order to fix it.
  for (const [path, bytes] of entries) {
    if (!WORKFLOW_PATH.test(path)) continue;
    const text = Buffer.from(bytes).toString("utf8");
    problems.push(...workflowExpressionProblems(path, text), ...workflowConditionProblems(path, text));
  }

  return problems;
}

/** The manifest's two fields, or the reason it does not have them. */
function parseManifest(bytes: Uint8Array): ReleaseManifest | { why: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch (error) {
    return { why: `${RELEASE_MANIFEST} is not UTF-8 JSON: ${(error as Error).message}` };
  }
  if (typeof parsed !== "object" || parsed === null) {
    return { why: `${RELEASE_MANIFEST} is not a JSON object` };
  }
  const { version, files } = parsed as { version?: unknown; files?: unknown };
  if (typeof version !== "string") {
    return { why: `${RELEASE_MANIFEST} carries no version string` };
  }
  if (!Array.isArray(files) || files.some((path) => typeof path !== "string")) {
    return { why: `${RELEASE_MANIFEST} carries no list of paths` };
  }
  return { version, files };
}

/** Print each finding as a workflow annotation; a run with none of them exits 0, silently. */
function report(problems: string[]): void {
  for (const problem of problems) console.log(`::error::${problem}`);
  if (problems.length > 0) process.exitCode = 1;
}

function main(): void {
  const usage =
    "usage: verify-release-archive.ts --tag v0.1.0 --manifest <path> --archive <path> --dist <path>";

  let values: { tag?: string; manifest?: string; archive?: string; dist?: string };
  try {
    ({ values } = parseArgs({
      args: Bun.argv.slice(2),
      options: {
        tag: { type: "string" },
        manifest: { type: "string" },
        archive: { type: "string" },
        dist: { type: "string" },
      },
      strict: true,
    }));
  } catch (error) {
    return report([`${(error as Error).message}; ${usage}`]);
  }

  const tag = values.tag ?? "";
  const manifestPath = values.manifest ?? "";
  const archivePath = values.archive ?? "";
  const distPath = values.dist ?? "";
  const absent = [
    !tag && "--tag",
    !manifestPath && "--manifest",
    !archivePath && "--archive",
    !distPath && "--dist",
  ].filter(Boolean);
  if (absent.length > 0) {
    return report([`${absent.join(", ")} must be given; ${usage}`]);
  }

  let manifest: Buffer;
  try {
    manifest = readFileSync(manifestPath);
  } catch (error) {
    return report([`could not read the manifest at ${manifestPath}: ${(error as Error).message}`]);
  }

  // Required rather than optional, so a caller that forgets it fails here instead of
  // publishing an asset nothing compared to the build.
  let built: Map<string, Uint8Array>;
  try {
    built = readTree(distPath);
  } catch (error) {
    return report([`could not read the build at ${distPath}: ${(error as Error).message}`]);
  }

  const archive = zipRawEntries(archivePath);
  if ("why" in archive) return report([archive.why]);

  return report(verify({ tag, manifest, entries: archive.entries, built }));
}

if (import.meta.main) main();
