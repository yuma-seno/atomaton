/**
 * definition-diff.ts — what a release changes in the definitions, as a diff.
 *
 * An update never writes the definitions (`docs/setup/update.md`); the
 * adopter decides what of the release's change to take. So the pull request shows the
 * change from the two release archives alone — never this tree, whose definitions are the
 * adopter's own and would turn the diff into a comparison of the adopter with a release.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { isDefinitionPath } from "../../../domain/machinery/machinery-code.ts";

/** A pull request body holds 65536 characters; the rest of the body needs room. */
const MAX_DIFF_CHARS = 40_000;

function writeSide(root: string, files: ReadonlyMap<string, string>): void {
  for (const [path, content] of files) {
    if (!isDefinitionPath(path)) continue;
    const target = join(root, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
}

/** The definition paths the two releases disagree about, sorted: what `definitionDiff` shows, as a list. */
export function changedDefinitionPaths(
  from: ReadonlyMap<string, string>,
  to: ReadonlyMap<string, string>,
): string[] {
  const paths = new Set([...from.keys(), ...to.keys()]);
  return [...paths].filter((path) => isDefinitionPath(path) && from.get(path) !== to.get(path)).sort();
}

/** A diff as the pull request carries it: what its body holds, then one string per comment. */
export interface SplitDiff {
  readonly body: string;
  readonly comments: readonly string[];
}

export function splitDefinitionDiff(_diff: string): SplitDiff {
  return { body: "", comments: [] };
}

/**
 * The unified diff of the definitions from `from` to `to`, or "" when they are the same.
 *
 * `git diff --no-index` rather than a diff written here: the reader of a pull request
 * knows its format, and it handles added and removed files.
 */
export function definitionDiff(
  from: ReadonlyMap<string, string>,
  to: ReadonlyMap<string, string>,
): string {
  const work = mkdtempSync(join(tmpdir(), "definition-diff-"));
  try {
    writeSide(join(work, "old"), from);
    writeSide(join(work, "new"), to);
    mkdirSync(join(work, "old"), { recursive: true });
    mkdirSync(join(work, "new"), { recursive: true });
    const run = Bun.spawnSync({
      cmd: ["git", "diff", "--no-index", "--no-color", "--no-prefix", "old", "new"],
      cwd: work,
      stdout: "pipe",
      stderr: "pipe",
    });
    // Exit 1 is "they differ"; anything above is git failing.
    if ((run.exitCode ?? 2) > 1) {
      throw new Error(`git diff failed: ${run.stderr?.toString("utf8").trim() ?? ""}`);
    }
    const text = run.stdout?.toString("utf8") ?? "";
    return text.length > MAX_DIFF_CHARS
      ? `${text.slice(0, MAX_DIFF_CHARS)}\n… (diff truncated at ${MAX_DIFF_CHARS} characters)\n`
      : text;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
