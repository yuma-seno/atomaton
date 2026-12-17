/**
 * overwrite-history.ts — a real git history that ends in an update's overwrite.
 *
 * The follow-up's whole question is "what did this tree have one commit before the
 * overwrite", so its tests cannot be built from a map of files: they need the commits.
 * This builds them — the tree as an adopter had it, then the release written over it with
 * the two trailers `update-atomaton.ts` writes — and hands back the two releases the
 * comparison downloads, so no test needs a network.
 *
 * Shared by `overwritten-paths.test.ts` and `update-follow-up.test.ts`, which ask the
 * same question at two levels: what the replaced paths are, and what the issue says about
 * them.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { RELEASE_MANIFEST } from "../../../domain/machinery/machinery-layout.ts";
import type { ReleaseManifest } from "../../../domain/machinery/release-manifest.ts";
import { hermeticEnv } from "./harness.ts";

/** Files a test's two releases ship, path → content, without their manifest entries. */
export type Tree = Record<string, string>;

/** What the release the tree came from ships, and what the one it took ships. */
export const BASE_PATHS: Tree = {
  ".github/workflows/atomaton-check.yml": "check: one\n",
  ".github/atomaton/config.yaml": "merge: {}\n",
  ".github/atomaton/gone.md": "the release's copy\n",
  ".github/atomaton/kept.md": "unchanged by both releases\n",
};
export const TARGET_PATHS: Tree = {
  ".github/workflows/atomaton-check.yml": "check: two\n",
  ".github/atomaton/config.yaml": "merge: {}\n",
  ".github/atomaton/added.md": "a new upstream file\n",
  ".github/atomaton/kept.md": "unchanged by both releases\n",
};

function manifestJson(version: string, paths: Tree): string {
  const files = [RELEASE_MANIFEST, ...Object.keys(paths)].sort();
  return JSON.stringify({ version, files } satisfies ReleaseManifest);
}

/** Each release's files, the manifest among them, exactly as its asset carries them. */
export const BASE: Tree = { ...BASE_PATHS, [RELEASE_MANIFEST]: manifestJson("v0.1.0", BASE_PATHS) };
export const TARGET: Tree = { ...TARGET_PATHS, [RELEASE_MANIFEST]: manifestJson("v0.2.0", TARGET_PATHS) };

export interface FixtureRelease {
  readonly manifest: ReleaseManifest;
  readonly files: Map<string, string>;
}

function releaseOf(version: string, files: Tree): FixtureRelease {
  return { manifest: { version, files: Object.keys(files).sort() }, files: new Map(Object.entries(files)) };
}

export const V1 = releaseOf("v0.1.0", BASE);
export const V2 = releaseOf("v0.2.0", TARGET);

/** The release lookup both fixtures answer with, refusing any other tag. */
export function releases(tag: string): FixtureRelease | { why: string } {
  if (tag === "v0.1.0") return V1;
  if (tag === "v0.2.0") return V2;
  return { why: `no release named ${tag} in this fixture` };
}

function gitIn(root: string, args: readonly string[]): string {
  const run = Bun.spawnSync({ cmd: ["git", "-C", root, ...args], stdout: "pipe", stderr: "pipe", env: hermeticEnv() });
  if ((run.exitCode ?? 1) !== 0) throw new Error(`git ${args.join(" ")}: ${run.stderr?.toString("utf8") ?? ""}`);
  return run.stdout?.toString("utf8") ?? "";
}

function put(root: string, path: string, content: string): void {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), content);
}

function commit(root: string, message: string): void {
  gitIn(root, ["add", "-A"]);
  gitIn(root, ["-c", "user.name=t", "-c", "user.email=t@example.test", "commit", "-q", "-m", message]);
}

const OVERWRITE_MESSAGE =
  "Overwrite the delivery tree\n\n" +
  "The delivery tree, overwritten by the update machinery.\n\n" +
  "Atomaton-Overwrite: v0.2.0\nAtomaton-From: v0.1.0\n";

export interface HistoryOptions {
  /**
   * What the adopter did to the tree before the overwrite: one file edited, two deleted
   * (one the new release still ships, one it dropped), and a file of its own where the
   * new release adds one. `false` leaves the tree exactly as the old release had it.
   */
  readonly adopter?: boolean | "definitions-only";
  /** The overwrite commit's message. The default carries both trailers. */
  readonly message?: string;
}

/** A temp directory holding the history. The caller removes it, or leaves it to the OS. */
export function overwriteHistory(options: HistoryOptions = {}): string {
  const root = mkdtempSync(join(tmpdir(), "atomaton-overwrite-history-"));
  gitIn(root, ["init", "-q", "-b", "main"]);
  for (const [path, content] of Object.entries(BASE)) put(root, path, content);
  if (options.adopter !== false) {
    // "definitions-only": the edits every customised repository has, none of them in the machinery.
    if (options.adopter !== "definitions-only") put(root, ".github/workflows/atomaton-check.yml", "check: customised here\n");
    rmSync(join(root, ".github/atomaton/gone.md"));
    rmSync(join(root, ".github/atomaton/kept.md"));
    put(root, ".github/atomaton/added.md", "this repository's own file\n");
  }
  commit(root, "the tree as this repository had it");

  // The overwrite: the target release's files, path for path.
  for (const [path, content] of Object.entries(TARGET)) put(root, path, content);
  commit(root, options.message ?? OVERWRITE_MESSAGE);
  return root;
}
