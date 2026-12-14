#!/usr/bin/env bun
/**
 * verify-followed-definitions.ts — run a release's own verifier against the tree that
 * took it, in a job that holds nothing.
 *
 * ## What this is the second half of
 *
 * An update pull request overwrites the delivery tree with a release's, and the first
 * stage (`verify-update-overwrite.ts`, #1373) refuses it unless every path the release
 * ships as CODE — everything under `.github/atomaton-runtime/` and
 * `.github/workflows/` — is that release's bytes, exactly. When that holds, the ordinary
 * deliverable check is waived: the definitions in the tree are the release's, and the
 * validator on the default branch is the older release and cannot read them.
 *
 * That waiver is a hole by itself. A pull request whose machinery is the release's can
 * still edit `.github/atomaton/` afterwards — the follow-up commits #1374 opens an issue
 * for — and nothing in the waiver looks at what those commits wrote. This is what looks:
 * the release's own verifier, against the tree as it now stands.
 *
 * ## Why the program is a path in the tree
 *
 * The entry comes from the release manifest, read out of the release asset by
 * `release-verify-entry.ts` — never spelled here, and never taken from the tree's own
 * claim. It is run from the pull request's checkout because that checkout is the tree
 * under judgement and, for the paths that matter, its bytes are the asset's by the first
 * stage's own finding. Nothing in this job can reach a release to check that again, and
 * that is the point of the job: `contents: read`, no `GH_TOKEN`, no secret slot at all, so
 * a program from a release can be run without the release being able to reach what the
 * rest of the pipeline holds.
 *
 * ## The interface a release's entry must keep
 *
 * Fixed here, because a program and its caller have to agree on something and this is the
 * shape a deliverable check already has in this tree (#1185). Started from the tree's
 * root:
 *
 *     <entry> --root . --report FILE --cannot-check FILE
 *
 * exit 0 consistent, 1 problems (one per line in `--report`), 2 could not be checked (the
 * reason in `--cannot-check`). Read as the answer it is, with the rules that keep each of
 * them from being read as a pass:
 *
 * - exit 2 is NOT a pass. A release whose verifier cannot judge its own tree has
 *   established nothing about it, and "nothing was established" must never read as
 *   "nothing was wrong".
 * - an exit that is not one of the three is NOT a pass either. A program that crashed, or
 *   was not there to run, is reported as what it is rather than as a verdict about the
 *   definitions.
 * - an exit 0 with no `--report` written is NOT a pass. Nothing distinguishes a program
 *   that judged the tree from one that never started, and the empty report a consistent
 *   tree produces is a file the program writes, not the absence of a file.
 *
 * Usage:
 *   verify-followed-definitions.ts --root pr-head --entry <manifest path> --report FILE
 *
 * Both files are written on every path: `--report` empty means the definitions were judged
 * and found consistent, and an ABSENT one means this script never ran.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { defineScript } from "./lib/script-ref.ts";

export interface VerifyFollowedDefinitionsArgs {
  /** The tree under judgement, as the workflow checked it out. */
  root: string;
  /** The verification entry the release names, repository-relative. */
  entry: string;
  /** File to write the problems into, one per line. Written empty when there are none. */
  report: string;
}

export const ref = defineScript<VerifyFollowedDefinitionsArgs>(import.meta.url);

/** What running the entry produced, as the three facts this script reads. */
export interface EntryRun {
  /** The entry's exit code, or null when a signal ended it. */
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
  /** The entry's own problem list, as it wrote it — absent when it wrote none. */
  readonly reported: string | null;
  /** The entry's reason it could not check, when it said so. */
  readonly cannotCheck: string | null;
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
 * "could not check", a crash, a report that never appeared, an entry that is not there —
 * is a reason the pull request cannot go green, and each says which of those it is so a
 * reader can act.
 */
export function followedDefinitions(
  root: string,
  entry: string,
  run: (entry: string, root: string) => EntryRun,
): { problems: string[] } {
  if (entry === "") {
    return {
      problems: ["no verification entry was named for this tree, so the definitions it carries were not judged"],
    };
  }
  if (!existsSync(join(root, entry))) {
    return { problems: [`the release's verification entry ${entry} is not in this tree, so nothing could judge its definitions`] };
  }

  const ran = run(entry, root);
  const said = lines(ran.reported ?? "");

  // Exit 0 is the verdict, and the report it was asked for is the trace that the verdict
  // was reached by running. Exit 0 with a list is the entry disagreeing with itself, and
  // the lines are what a reader acts on, so they are what is reported.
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

/** Run the entry the way a release's verifier is asked, from the tree's own root. */
function spawnEntry(entry: string, root: string): EntryRun {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-definitions-"));
  try {
    const report = join(dir, "report.txt");
    const cannotCheck = join(dir, "cannot-check.txt");
    const proc = Bun.spawnSync({
      cmd: ["bun", "run", entry, "--root", ".", "--report", report, "--cannot-check", cannotCheck],
      cwd: root,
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
    options: { root: { type: "string" }, entry: { type: "string" }, report: { type: "string" } },
  });

  const root = values.root?.trim() ?? "";
  const report = values.report?.trim() ?? "";
  if (!root || !report) {
    console.error("usage: verify-followed-definitions.ts --root <tree> --entry <path> --report <file>");
    process.exit(1);
  }

  const found = followedDefinitions(root, values.entry?.trim() ?? "", spawnEntry);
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
