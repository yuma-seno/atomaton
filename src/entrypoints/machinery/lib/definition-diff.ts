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
import { isAgentInstructionPath, isDefinitionPath } from "../../../domain/machinery/machinery-code.ts";

/** A size in both the units that limit a body: GitHub counts characters, the command line bytes. */
interface Size {
  readonly chars: number;
  readonly bytes: number;
}

/**
 * GitHub refuses a body or comment over 65536 characters, and `gh` takes one as a single
 * argument, which Linux caps at 131072 bytes — Japanese reaches that first. What is left
 * under the two goes to the fence, and in the pull request body to its other sections.
 */
const BODY_ROOM: Size = { chars: 40_000, bytes: 90_000 };
const COMMENT_ROOM: Size = { chars: 60_000, bytes: 120_000 };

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

/** Whether the two releases disagree about anything an agent is instructed by. */
export function changesAgentInstructions(from: ReadonlyMap<string, string>, to: ReadonlyMap<string, string>): boolean {
  return changedDefinitionPaths(from, to).some(isAgentInstructionPath);
}

/** A diff as the pull request carries it: what its body holds, then one string per comment. */
export interface SplitDiff {
  readonly body: string;
  readonly comments: readonly string[];
}

/** Where a diff may be cut, coarsest first: at a file, at a line, at a character. */
const CUTS: readonly ((piece: string) => readonly string[])[] = [
  (diff) => diff.split(/^(?=diff --git )/m),
  (file) => file.split(/(?<=\n)/),
  (line) => Array.from(line),
];

/**
 * Cut `diff` into what the body holds and what each comment holds. Joined in order they
 * are `diff` again. A piece is cut finer only when it would not fit a comment of its own,
 * or when nothing has gone into the body yet.
 */
export function splitDefinitionDiff(diff: string): SplitDiff {
  const parts: string[] = [];
  let current = "";
  let used: Size = { chars: 0, bytes: 0 };
  const fits = (size: Size, room: Size) => size.chars <= room.chars && size.bytes <= room.bytes;
  const add = (piece: string, level: number): void => {
    const size = { chars: piece.length, bytes: Buffer.byteLength(piece) };
    const total = { chars: used.chars + size.chars, bytes: used.bytes + size.bytes };
    if (fits(total, parts.length === 0 ? BODY_ROOM : COMMENT_ROOM)) {
      current += piece;
      used = total;
    } else if (current !== "" && fits(size, COMMENT_ROOM)) {
      parts.push(current);
      current = piece;
      used = size;
    } else {
      for (const finer of CUTS[level]!(piece)) add(finer, level + 1);
    }
  };
  for (const file of CUTS[0]!(diff)) add(file, 1);
  const [body = "", ...comments] = [...parts, current];
  return { body, comments };
}

/** `part` as a fenced diff, under a fence longer than any run of backticks inside it. */
export function fencedDiff(part: string): string {
  const longest = Math.max(2, ...[...part.matchAll(/`+/g)].map((run) => run[0].length));
  const fence = "`".repeat(longest + 1);
  // One newline only: a diff's blank context line is a line holding a space, and trimming would drop it.
  return `${fence}diff\n${part.replace(/\n$/, "")}\n${fence}`;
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
    return run.stdout?.toString("utf8") ?? "";
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
