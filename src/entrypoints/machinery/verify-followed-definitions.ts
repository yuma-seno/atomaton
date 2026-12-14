#!/usr/bin/env bun
/**
 * verify-followed-definitions.ts — run a release's own verifier, from the release's own
 * bytes, against the tree an update pull request has become.
 *
 * ## What this is the second half of
 *
 * An update pull request overwrites the delivery tree with a release's, and the first stage
 * (`verify-update-overwrite.ts`, #1373) refuses it unless every path the release ships as
 * CODE — everything under `.github/atomaton-runtime/` and `.github/workflows/` — is that
 * release's bytes, exactly. When that holds, the ordinary deliverable check is waived: the
 * definitions in the tree are the release's, and the validator on the default branch is the
 * older release and cannot read them.
 *
 * That waiver is a hole by itself. A pull request whose machinery is the release's can still
 * edit `.github/atomaton/` afterwards — the follow-up commits #1374 opens an issue for — and
 * nothing in the waiver looks at what those commits wrote. This is what looks.
 *
 * ## Why the program is run out of the overwrite commit, not out of the head
 *
 * The bytes the first stage proved are the OVERWRITE COMMIT's tree. The branch's head is not
 * that tree: the follow-up commits sit on top of it, and nothing stops one of them from
 * rewriting `.github/atomaton-runtime/scripts/validate-deliverable.ts`, or a module it
 * imports, into a program that writes an empty report and exits 0.
 *
 * That is not a hypothetical shape. The release's program judges a tree by rules that live
 * in the program, so whoever chooses the program chooses the verdict; a stage that ran the
 * head's copy would let the pull request under judgement do exactly that. Nor is it only the
 * entry: `bun` reads `bunfig.toml` from the working directory and will preload whatever that
 * names, so a head-tree file that never reaches the entry can still decide what it says.
 *
 * So the entry is extracted FROM the overwrite commit into a directory of its own — the
 * runtime root and the release's manifest, which is what the program reads to know its own
 * version — and run from there, with `--root` pointed at the head tree. What executes is the
 * archive's own code by the first stage's finding; what it reads is the tree under
 * judgement. `--overwrite` is that commit, resolved and published by the first stage, which
 * is the only thing in the pipeline that resolves it.
 *
 * ## The interface a release's entry must keep
 *
 * Fixed here, because a program and its caller have to agree on something, and this is the
 * shape a deliverable check already has in this tree (#1185):
 *
 *     <entry> --root DIR --report FILE --cannot-check FILE
 *
 * exit 0 consistent, 1 problems (one per line in `--report`), 2 could not be checked (the
 * reason in `--cannot-check`). Read as the answer it is, with the rules that keep each of
 * them from being read as a pass:
 *
 * - exit 2 is NOT a pass. A release whose verifier cannot judge the tree has established
 *   nothing about it, and "nothing was established" must never read as "nothing was wrong".
 * - an exit that is not one of the three is NOT a pass either. A program that crashed is
 *   reported as what it is rather than as a verdict about the definitions.
 * - an exit 0 with no `--report` written is NOT a pass. Nothing distinguishes a program that
 *   judged the tree from one that never started, and the empty report a consistent tree
 *   produces is a file the program writes, not the absence of a file.
 * - nor is a run that could not be started at all: a commit this clone does not hold, an
 *   extraction that failed, an entry the extract does not carry.
 *
 * Usage:
 *   verify-followed-definitions.ts --root pr-head --entry <path> --overwrite <sha> --report FILE
 *
 * `--report` is written on every path: empty means the definitions were judged and found
 * consistent, and an ABSENT one means this script never ran.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { RELEASE_MANIFEST, RUNTIME_ROOT } from "../../domain/machinery/machinery-layout.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface VerifyFollowedDefinitionsArgs {
  /** The tree under judgement, as the workflow checked it out. */
  root: string;
  /** The verification entry the release names, repository-relative. */
  entry: string;
  /** The commit whose machinery the first stage proved, as a SHA. */
  overwrite: string;
  /** File to write the problems into, one per line. Written empty when there are none. */
  report: string;
}

export const ref = defineScript<VerifyFollowedDefinitionsArgs>(import.meta.url);

/** What running the entry produced, as the facts this script reads. */
export interface EntryRun {
  /** The entry's exit code, or null when a signal ended it. */
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
  /** The entry's own problem list, as it wrote it — absent when it wrote none. */
  readonly reported: string | null;
  /** The entry's reason it could not check, when it said so. */
  readonly cannotCheck: string | null;
  /** Set when the proved bytes could not be produced, so nothing was run at all. */
  readonly refused?: string;
}

function lines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

const readOrNull = (path: string): string | null => (existsSync(path) ? readFileSync(path, "utf8") : null);

/**
 * What the release's verifier said about the tree, as problems it found.
 *
 * Empty means it judged the tree and found nothing. Everything else — a problem line, a
 * "could not check", a crash, a report that never appeared, bytes that could not be produced
 * — is a reason the pull request cannot go green, and each says which of those it is so a
 * reader can act.
 */
export function followedDefinitions(
  root: string,
  entry: string,
  overwrite: string,
  run: (entry: string, root: string, overwrite: string) => EntryRun,
): { problems: string[] } {
  if (entry === "") {
    return {
      problems: ["no verification entry was named for this tree, so the definitions it carries were not judged"],
    };
  }
  if (overwrite === "") {
    return {
      problems: [
        "no overwrite commit was named, so there are no bytes this tree's machinery was proved to be: " +
          "the release's verifier was not run",
      ],
    };
  }

  const ran = run(entry, root, overwrite);
  if (ran.refused !== undefined) return { problems: [ran.refused] };

  const said = lines(ran.reported ?? "");

  // Exit 0 is the verdict, and the report it was asked for is the trace that the verdict was
  // reached by running. Exit 0 with a list is the entry disagreeing with itself, and the
  // lines are what a reader acts on, so they are what is reported.
  if (ran.status === 0) {
    return ran.reported === null
      ? {
          problems: [
            "the release's verification entry exited 0 without writing its answer, so nothing says the definitions were judged",
          ],
        }
      : { problems: said };
  }
  if (ran.status === 1) {
    const found = said.length > 0 ? said : lines(ran.stderr).map((line) => `the release's check reports: ${line}`);
    return { problems: found.length > 0 ? found : ["the release's check exited 1 without saying what it found"] };
  }
  if (ran.status === 2) {
    const reason = lines(ran.cannotCheck ?? "").join(" ") || lines(ran.stderr).join(" ") || "no reason given";
    return { problems: [`the release's own check could not judge this tree: ${reason}`] };
  }
  const detail = lines(`${ran.stderr}\n${ran.stdout}`).slice(0, 5).join(" / ");
  return {
    problems: [
      `the release's verification entry exited ${ran.status ?? "on a signal"} without a verdict` +
        `${detail ? `: ${detail}` : ""}`,
    ],
  };
}

/** One `git` in a tree, as the extraction needs it: no shell, no interpolation. */
function git(root: string, args: string[]): { code: number | null; out: string; err: string } {
  const proc = Bun.spawnSync({ cmd: ["git", "-C", root, ...args], stdout: "pipe", stderr: "pipe" });
  return {
    code: proc.exitCode,
    out: proc.stdout ? proc.stdout.toString("utf8") : "",
    err: proc.stderr ? proc.stderr.toString("utf8") : "",
  };
}

/**
 * The overwrite commit's runtime root and manifest, in a directory of their own.
 *
 * Two paths and not the whole tree: the runtime root is the release's code, and the manifest
 * is how that code answers "which release am I" — `validate-deliverable.ts` reads it from its
 * own directory to decide whether it must fetch another release's declaration, so without it
 * the extracted program could not run at all.
 */
function extractProved(overwrite: string, root: string, dir: string): { dir: string } | { refused: string } {
  // A SHA and nothing else: it reaches a command line, so a trailer that carried a ref
  // expression or a path must not become one here.
  if (!/^[0-9a-f]{7,40}$/.test(overwrite)) {
    return { refused: `the overwrite commit ${JSON.stringify(overwrite)} is not a commit id, so nothing can be run from it` };
  }
  const known = git(root, ["cat-file", "-e", `${overwrite}^{commit}`]);
  if (known.code !== 0) {
    return {
      refused:
        `the overwrite commit ${overwrite} is not in this clone, so the bytes the first stage compared cannot be run: ` +
        `${lines(known.err).join(" ") || "git could not read it"}`,
    };
  }
  const archive = join(dir, "proved.tar");
  const made = git(root, ["archive", "--format=tar", "-o", archive, overwrite, RUNTIME_ROOT, RELEASE_MANIFEST]);
  if (made.code !== 0) {
    return { refused: `the overwrite commit's runtime could not be extracted: ${lines(made.err).join(" ") || `git exited ${made.code}`}` };
  }
  const untar = Bun.spawnSync({ cmd: ["tar", "-xf", archive, "-C", dir], stdout: "pipe", stderr: "pipe" });
  if (untar.exitCode !== 0) {
    const err = untar.stderr ? untar.stderr.toString("utf8") : "";
    return { refused: `the overwrite commit's runtime could not be unpacked: ${lines(err).join(" ") || `tar exited ${untar.exitCode}`}` };
  }
  return { dir };
}

/** Run the release's entry out of the proved bytes, against the tree under judgement. */
function spawnProved(entry: string, root: string, overwrite: string): EntryRun {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-proved-"));
  try {
    const proved = extractProved(overwrite, root, dir);
    if ("refused" in proved) return { refused: proved.refused, status: null, stdout: "", stderr: "", reported: null, cannotCheck: null };

    const program = join(proved.dir, entry);
    if (!existsSync(program)) {
      return {
        refused: `the overwrite commit ${overwrite} does not carry ${entry}, so the release's verifier is not in the tree that was proved`,
        status: null,
        stdout: "",
        stderr: "",
        reported: null,
        cannotCheck: null,
      };
    }

    const report = join(proved.dir, "report.txt");
    const cannotCheck = join(proved.dir, "cannot-check.txt");
    // `cwd` is the extracted tree, so `bun`'s own config discovery and the program's answer to
    // "which release am I" both come from the proved bytes; `--root` is the tree under
    // judgement, which is the only thing that is not.
    const proc = Bun.spawnSync({
      cmd: ["bun", "run", program, "--root", resolve(root), "--report", report, "--cannot-check", cannotCheck],
      cwd: proved.dir,
      stdout: "pipe",
      stderr: "pipe",
    });
    return {
      status: proc.exitCode,
      stdout: proc.stdout ? proc.stdout.toString("utf8") : "",
      stderr: proc.stderr ? proc.stderr.toString("utf8") : "",
      reported: readOrNull(report),
      cannotCheck: readOrNull(cannotCheck),
    };
  } finally {
    try {
      rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
    } catch {
      // The OS owns a temp directory it will not let go of.
    }
  }
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      root: { type: "string" },
      entry: { type: "string" },
      overwrite: { type: "string" },
      report: { type: "string" },
    },
  });

  const root = values.root?.trim() ?? "";
  const report = values.report?.trim() ?? "";
  if (!root || !report) {
    console.error("usage: verify-followed-definitions.ts --root <tree> --entry <path> --overwrite <sha> --report <file>");
    process.exit(1);
  }

  const found = followedDefinitions(root, values.entry?.trim() ?? "", values.overwrite?.trim() ?? "", spawnProved);
  writeFileSync(report, found.problems.map((problem) => `${problem}\n`).join(""));

  if (found.problems.length === 0) {
    console.log(`[atomaton-verify-followed-definitions] the definitions in ${root} are consistent.`);
    return;
  }
  console.error(`[atomaton-verify-followed-definitions] ${found.problems.length} problem(s) in ${root}:`);
  for (const problem of found.problems) console.error(`  - ${problem}`);
  process.exit(1);
}

if (import.meta.main) main();
