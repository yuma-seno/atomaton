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
 * ## Why the program is run out of the release, not out of the pull request's tree
 *
 * The first stage proved that the head's machinery paths are the release's bytes. That is
 * not what makes running the head's copy safe, and this stage does not rely on it: the
 * release's program judges a tree by rules that live in the program, so whoever chooses the
 * program chooses the verdict, and `bun` also reads `bunfig.toml` from the working directory
 * and will preload whatever that names. A stage that ran anything from the pull request's
 * tree would depend on every refusal of the first stage staying complete.
 *
 * So nothing here is executed from the tree under judgement. The release's runtime root and
 * manifest arrive in a directory of their own (`--release-dir`), written by the job that
 * downloaded the release asset (`release-verify-entry.ts --dir`) and handed over as an
 * artifact; the entry is run from there with `--root` pointed at the head tree. What
 * executes is the asset's own code; what it reads is the tree under judgement, and `pr-head`
 * appears only as that data argument.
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
 * - nor is a run that could not be started at all: a release directory that is missing, or
 *   an entry it does not carry.
 *
 * Usage:
 *   verify-followed-definitions.ts --root pr-head --entry <path> --release-dir DIR --report FILE
 *
 * `--report` is written on every path: empty means the definitions were judged and found
 * consistent, and an ABSENT one means this script never ran.
 */
import { BUN_ISOLATION_FLAGS } from "../../domain/machinery/bun-isolation.ts";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import { defineScript } from "./lib/script-ref.ts";

export interface VerifyFollowedDefinitionsArgs {
  /** The tree under judgement, as the workflow checked it out. */
  root: string;
  /** The verification entry the release names, repository-relative. */
  entry: string;
  /** The directory the release's runtime root and manifest were extracted into. */
  "release-dir": string;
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
  /** Set when the release's program could not be found, so nothing was run at all. */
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
  releaseDir: string,
  run: (entry: string, root: string, releaseDir: string) => EntryRun,
): { problems: string[] } {
  if (entry === "") {
    return {
      problems: ["no verification entry was named for this tree, so the definitions it carries were not judged"],
    };
  }
  if (releaseDir === "") {
    return {
      problems: ["no directory holding the release's program was named, so the release's verifier was not run"],
    };
  }

  const ran = run(entry, root, releaseDir);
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

/** Run the release's entry out of the directory its asset was extracted into, against the tree under judgement. */
function spawnFromRelease(entry: string, root: string, releaseDir: string): EntryRun {
  const refuse = (refused: string): EntryRun => ({ refused, status: null, stdout: "", stderr: "", reported: null, cannotCheck: null });

  const program = resolve(releaseDir, entry);
  // The entry is a value the release's manifest named, but it still reaches a path join:
  // one that climbs out of the release directory would run something that is not the release's.
  if (relative(resolve(releaseDir), program).startsWith("..")) {
    return refuse(`the verification entry ${entry} is outside the release directory, so it is not the release's program`);
  }
  if (!existsSync(program)) {
    return refuse(`the release directory does not carry ${entry}, so the release's verifier cannot be run`);
  }

  // The answers go to a directory of their own rather than into the release's, which is
  // read-only input to this stage.
  const out = mkdtempSync(join(tmpdir(), "atomaton-followed-"));
  try {
    const report = join(out, "report.txt");
    const cannotCheck = join(out, "cannot-check.txt");
    // `cwd` is the release directory, so `bun`'s own config discovery and the program's answer
    // to "which release am I" both come from the release's bytes; `--root` is the tree under
    // judgement, which is the only thing that is not.
    const proc = Bun.spawnSync({
      cmd: ["bun", ...BUN_ISOLATION_FLAGS, "run", program, "--root", resolve(root), "--report", report, "--cannot-check", cannotCheck],
      cwd: resolve(releaseDir),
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
      rmSync(out, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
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
      "release-dir": { type: "string" },
      report: { type: "string" },
    },
  });

  const root = values.root?.trim() ?? "";
  const report = values.report?.trim() ?? "";
  if (!root || !report) {
    console.error("usage: verify-followed-definitions.ts --root <tree> --entry <path> --release-dir <dir> --report <file>");
    process.exit(1);
  }

  const found = followedDefinitions(root, values.entry?.trim() ?? "", values["release-dir"]?.trim() ?? "", spawnFromRelease);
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
