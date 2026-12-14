#!/usr/bin/env bun
/**
 * verify-update.ts — take this checkout's release with the release before it, in CI.
 *
 * ## The stop this exists for
 *
 * v0.42.1 moved `defaults.yaml` from `atomaton-runtime/tools/` to the runtime root.
 * The update's plan deleted the old path from every tree that had not touched it, and
 * the check that gates the update pull request read it out of that same tree: the
 * check runs the DEFAULT branch's `validate-deliverable.ts` against the pull request's
 * tree, and the version doing the reading was the previous release's, which spells the
 * path the release had just stopped shipping. It died with
 *
 *     could not write the tools file from config.yaml: ENOENT ... /tools/defaults.yaml
 *
 * so the required check never went green. The delivered ruleset has no bypass, so no
 * adopter could merge the update, and every one of them needed a ruleset edit and a
 * hand merge to take the release. Nothing anywhere had run that pair -- the previous
 * release's machinery, the new release's tree -- before the release existed, which is
 * the whole of what this script adds.
 *
 * ## What is simulated, and what is not
 *
 * It runs the latest published release's own `validate-deliverable.ts` against the
 * tree `dist/` would publish, in a scratch directory. The tree is not composed by
 * applying the update: a tree that is exactly the previous release has nothing for the
 * plan to decide, so what the update pull request would hold IS this release's tree.
 * The subject of the simulation is the other half -- that release's machinery reading
 * it -- and that is the part that ran for the first time on adopter repositories.
 *
 * The previous release's *workflows* are not run. Neither GitHub nor this script can
 * start them here, so the deliverable validation is the one entry point that runs as
 * the workflows run it: from the previous release's checkout, with the tree under
 * review passed as `--root`. A stall that only the old workflows' own plumbing could
 * produce is not this check's.
 *
 * ## Why the tree's manifest is stamped with the previous version
 *
 * The release being published has no asset yet -- that is what "before the release"
 * means -- and `validate-deliverable.ts` answers `cannot check` (exit 2) for a tree
 * claiming a release it cannot download. Stamping the claim to the previous release
 * makes it judge the tree by the rules compiled into itself, which is how it treats a
 * tree of its own release, and which does not change a single read of the tree
 * underneath: the tools file it failed to write in v0.42.1 is written from the tree
 * under `--root` either way. What that leaves unmeasured is the cross-release
 * declaration fetch these very trees will exercise once the asset exists; every
 * pull request of this release runs it against the published asset on its own.
 *
 * ## Why `atoma` is a stub
 *
 * The binary on a runner is the current one, never the previous release's, so its
 * verdict says nothing about the pair being simulated, and the agent-definition half
 * of the validation is `atomaton-validate-pr.yml`'s on every pull request of this
 * release. The stub answers success, so the run reaches the reads that ARE the
 * subject: the previous release's own paths, against a tree that no longer has them.
 *
 * ## A failure to read is a failure
 *
 * No readable previous release, no `validate-deliverable.ts` in it, a `dist/` that was
 * never built: each is reported as an error and fails the run. "Could not check" is
 * not "consistent" -- the same rule `validate-deliverable.ts` holds itself to -- and a
 * gate that passes when it did not run is cover that is not.
 *
 * A tree that is exactly the latest release has nothing to take and says so. That is
 * true right after a release and lasts until the first change under `src/`.
 *
 * Usage:
 *   verify-update.ts [--dist dist] [--from vX.Y.Z]
 */
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import { latestReleaseTag, releaseFiles, type ReleaseFiles } from "./entrypoints/machinery/lib/release-files.ts";
import { RELEASE_MANIFEST } from "./domain/machinery/machinery-layout.ts";
import { buildManifest, type ReleaseManifest } from "./domain/machinery/release-manifest.ts";

/** The tree `dist/` holds, keyed the way a release keys it: `.github/...`. */
export interface Candidate {
  /** The release the tree claims to be, as `build-dist.ts` wrote it. */
  readonly version: string;
  readonly files: ReadonlyMap<string, string>;
}

/** What one simulation found. `problems` empty means the update can be taken. */
export interface Outcome {
  /**
   * One line per reason the previous release cannot take this tree. Each is printed
   * as a `::error::`, so CI annotates it and a release stops before it publishes.
   */
  readonly problems: readonly string[];
  /** Worth saying when nothing is wrong: what ran, or that there was nothing to take. */
  readonly notice?: string;
}

/** Every file under `dir`, keyed `prefix/name` with POSIX separators. */
function walk(dir: string, prefix: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const here = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) walk(join(dir, entry.name), here, out);
    else out.push(here);
  }
  return out;
}

/** The candidate tree, or the reason it is not there to simulate. */
export function candidateTree(dist: string): Candidate | { why: string } {
  const shipped = join(dist, ".github");
  if (!existsSync(shipped)) {
    return { why: `${shipped} does not exist: \`bun run synth\` writes it, and nothing can be simulated without it` };
  }
  const manifestPath = join(dist, RELEASE_MANIFEST);
  if (!existsSync(manifestPath)) {
    return { why: `${join(dist, RELEASE_MANIFEST)} does not exist, so this tree cannot say which release it is` };
  }
  let version: string;
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf8")) as Partial<ReleaseManifest>;
    if (typeof parsed.version !== "string" || parsed.version === "") {
      return { why: `${manifestPath} carries no version` };
    }
    version = parsed.version;
  } catch (error) {
    return { why: `${manifestPath} could not be parsed: ${(error as Error).message}` };
  }
  const files = new Map<string, string>();
  for (const path of walk(shipped, ".github")) files.set(path, readFileSync(join(dist, path), "utf8"));
  return { version, files };
}

/**
 * The tree the previous release's check is run against: this release's, claiming to be
 * the previous one.
 *
 * Nothing else is changed. The stamp is the one fact the simulation invents, and the
 * header says why.
 */
export function intakeTree(candidate: Candidate, claimed: string): Map<string, string> {
  const files = new Map(candidate.files);
  files.set(RELEASE_MANIFEST, `${JSON.stringify(buildManifest(claimed, candidate.files.keys()), null, 2)}\n`);
  return files;
}

/** Where the previous release keeps its deliverable validation, or null when it ships none. */
function validationScript(files: ReadonlyMap<string, string>): string | null {
  for (const path of files.keys()) {
    if (path.endsWith("/scripts/validate-deliverable.ts")) return path;
  }
  return null;
}

function writeTree(dir: string, files: ReadonlyMap<string, string>): void {
  for (const [path, content] of files) {
    const at = join(dir, path);
    mkdirSync(dirname(at), { recursive: true });
    writeFileSync(at, content);
  }
}

/** What the previous release's own check said. */
interface Verdict {
  readonly problems: readonly string[];
}

/**
 * Run `from`'s `validate-deliverable.ts` the way its workflow runs it: from that
 * release's own checkout, with the tree under review passed as `--root`.
 *
 * The three exit codes are the script's own, and they are kept apart because they mean
 * different things to a person: 1 is the tree, 2 is the check, anything else is a crash
 * and is relayed verbatim.
 */
function runPreviousCheck(from: string, previous: ReleaseFiles, intake: ReadonlyMap<string, string>): Verdict {
  const script = validationScript(previous.files);
  if (script === null) {
    return { problems: [`${from} ships no \`scripts/validate-deliverable.ts\`, so there is no check to run this tree with`] };
  }

  const dir = mkdtempSync(join(tmpdir(), "verify-update-"));
  try {
    const previousTree = join(dir, "previous");
    const intakeDir = join(dir, "intake");
    writeTree(previousTree, previous.files);
    writeTree(intakeDir, intake);

    // The stub the header accounts for. `atoma validate` is asked once per agent
    // definition in the tree; this answers what a runner's own binary cannot answer
    // about the pair.
    const atoma = join(dir, "atoma");
    writeFileSync(atoma, "#!/bin/sh\nexit 0\n");
    chmodSync(atoma, 0o755);

    const report = join(dir, "report.txt");
    const cannotCheck = join(dir, "cannot-check.txt");
    const run = spawnSync(
      "bun",
      [
        "run",
        script,
        "--root", intakeDir,
        "--atoma", atoma,
        "--report", report,
        "--cannot-check", cannotCheck,
      ],
      { cwd: previousTree, encoding: "utf8" },
    );

    // Both files are written on every path the script takes, and an ABSENT one means
    // the step never ran -- so an absent file is a crash even when the exit code looks
    // like a verdict.
    const readOr = (path: string): string => (existsSync(path) ? readFileSync(path, "utf8") : "");
    const lines = (text: string): string[] => text.split("\n").map((line) => line.trim()).filter(Boolean);

    if (run.status === 0) {
      const found = lines(readOr(report));
      return found.length === 0 ? { problems: [] } : { problems: found.map((line) => `${from}'s check reports: ${line}`) };
    }
    if (run.status === 1) {
      const found = lines(readOr(report));
      const said = found.length > 0 ? found : lines(run.stderr);
      return { problems: said.map((line) => `${from}'s check reports: ${line}`) };
    }
    if (run.status === 2) {
      const reason = lines(readOr(cannotCheck)).join(" ") || lines(run.stderr).join(" ") || "no reason given";
      return { problems: [`${from}'s check could not be performed on this tree: ${reason}`] };
    }
    const detail = lines(`${run.stderr}\n${run.stdout}`).slice(0, 5).join(" / ");
    return { problems: [`${from}'s check exited ${run.status ?? "on a signal"}: ${detail || "no output"}`] };
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
  }
}

/**
 * The whole check: read both ends, then run the previous release's own validation
 * against the tree this checkout would publish.
 *
 * The two readers are parameters so that the fixtures a test builds can stand in for a
 * released asset and for GitHub's answer about which release is latest, and so that
 * nothing outside this function decides where either comes from.
 */
export function verifyUpdate(opts: {
  dist: string;
  from?: string;
  release?: (tag: string) => { files: ReleaseFiles } | { why: string };
  latest?: () => string | null;
}): Outcome {
  const candidate = candidateTree(opts.dist);
  if ("why" in candidate) return { problems: [candidate.why] };

  const from = opts.from ?? (opts.latest ?? latestReleaseTag)();
  if (from === null) {
    return {
      problems: [
        "could not read which release is the latest, so there is no previous release's machinery to simulate: " +
          "`gh api` needs GH_TOKEN (the workflow's `github.token` is enough), and `--from vX.Y.Z` names the release without it",
      ],
    };
  }
  const to = candidate.version;
  if (from === to) {
    return { problems: [], notice: `nothing to take: this tree is ${to} itself, the latest release` };
  }

  const previous = (opts.release ?? releaseFiles)(from);
  if ("why" in previous) {
    return { problems: [`could not read ${from}, so the pair this checks could not be assembled: ${previous.why}`] };
  }

  const verdict = runPreviousCheck(from, previous.files, intakeTree(candidate, from));
  if (verdict.problems.length > 0) return { problems: verdict.problems };
  return { problems: [], notice: `${from}'s own deliverable validation passes on ${to}'s tree: the update can be taken` };
}

/** Print the outcome as workflow annotations; a run with no problems exits 0. */
function report(outcome: Outcome): void {
  for (const problem of outcome.problems) console.log(`::error::${problem}`);
  if (outcome.problems.length === 0 && outcome.notice) console.log(`::notice::${outcome.notice}`);
  if (outcome.problems.length > 0) process.exitCode = 1;
}

function main(): void {
  const usage = "usage: verify-update.ts [--dist dist] [--from vX.Y.Z]";

  let values: { dist?: string; from?: string };
  try {
    ({ values } = parseArgs({
      args: Bun.argv.slice(2),
      options: { dist: { type: "string" }, from: { type: "string" } },
      strict: true,
    }));
  } catch (error) {
    return report({ problems: [`${(error as Error).message}; ${usage}`] });
  }

  const from = values.from?.trim() || undefined;
  report(verifyUpdate({ dist: values.dist?.trim() || "dist", from }));
}

if (import.meta.main) main();
