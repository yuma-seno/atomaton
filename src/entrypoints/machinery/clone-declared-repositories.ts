#!/usr/bin/env bun
/**
 * clone-declared-repositories.ts — fetch the `repositories:` list of the defaults
 * file before the agent starts.
 *
 * ## What it is for
 *
 * A run that wants to consult another repository — `awesome-atomaton`, say — should
 * find it already on disk rather than spend a turn cloning it, and should find it at
 * the same path every time. The list is data in `defaults.yaml` so the set is
 * changed by editing a list, not by editing a workflow step.
 *
 * ## Why a failure never fails the run
 *
 * The repository is a convenience; the run is the work. A network outage, a renamed
 * repository or a machine without `git` would otherwise cost an entire turn over
 * something the agent can also do without. Every failure is a `::warning::` and the
 * run continues, which is also why `main` is wrapped in one catch rather than each
 * step being guarded separately: the guarantee is about the exit code, so it is made
 * in the one place the exit code is decided.
 *
 * ## No credentials
 *
 * `git clone` over https against a public repository, and `GIT_TERMINAL_PROMPT=0` so
 * a repository that is NOT public fails immediately instead of waiting on a prompt
 * nothing can answer. Nothing here reads `GITHUB_TOKEN`: a token in this step would
 * be a credential handed to a fetch whose whole point is that it needs none.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { declaredRepositories } from "../../domain/machinery/declared-repositories.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface CloneDeclaredRepositoriesArgs {
  /** The defaults file. Passed rather than derived: the caller knows which tree it trusts. */
  defaults: string;
  /** Where each entry's `path` is created. Outside the work tree, so nothing commits it. */
  dest: string;
}

export const ref = defineScript<CloneDeclaredRepositoriesArgs>(import.meta.url);

/** The one host these come from: a slug cannot name a different one. */
function cloneUrl(repo: string): string {
  return `https://github.com/${repo}.git`;
}

/** A warning annotation. Newlines would end it, leaving the rest as ordinary log text. */
function warn(message: string): void {
  console.error(`::warning::${message.replace(/\s*\n\s*/g, " ")}`);
}

function main(): void {
  let values: CloneDeclaredRepositoriesArgs;
  try {
    const parsed = parseArgs({
      args: Bun.argv.slice(2),
      options: { defaults: { type: "string" }, dest: { type: "string" } },
    });
    if (!parsed.values.defaults || !parsed.values.dest) {
      warn("clone-declared-repositories: --defaults and --dest are both required; nothing was cloned.");
      return;
    }
    values = { defaults: parsed.values.defaults, dest: parsed.values.dest };
  } catch (error) {
    // A flag this script does not know is the shape a workflow from a newer release
    // has against an older script, and it is not a reason to lose the run either.
    warn(`clone-declared-repositories: ${(error as Error).message}; nothing was cloned.`);
    return;
  }

  if (!existsSync(values.defaults)) {
    warn(`clone-declared-repositories: ${values.defaults} does not exist; nothing was cloned.`);
    return;
  }

  const { repositories, problems } = declaredRepositories(values.defaults, (path) => readFileSync(path, "utf8"));
  for (const problem of problems) warn(problem);

  if (repositories.length === 0) {
    console.log("No repositories declared; nothing to clone.");
    return;
  }

  mkdirSync(values.dest, { recursive: true });

  for (const entry of repositories) {
    const target = join(values.dest, entry.path);
    if (existsSync(target)) {
      console.log(`Already present, not cloning again: ${target}`);
      continue;
    }
    console.log(`Cloning ${entry.repo} -> ${target}`);
    const clone = Bun.spawnSync({
      cmd: ["git", "clone", "--depth", "1", cloneUrl(entry.repo), target],
      // Piped rather than inherited: the first line of git's complaint is what names
      // the cause (a 404, a DNS failure, a directory that appeared meanwhile), and it
      // is folded into one warning line rather than four.
      stdout: "pipe",
      stderr: "pipe",
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    });
    if (clone.exitCode === 0) continue;
    const said = (clone.stderr.toString() || clone.stdout.toString()).trim().split("\n")[0] ?? "";
    warn(`clone of ${entry.repo} failed (git exited ${clone.exitCode}), so the run continues without it: ${said}`);
  }
}

if (import.meta.main) {
  try {
    main();
  } catch (error) {
    warn(`clone-declared-repositories: ${(error as Error).message}; the run continues without the declared clones.`);
  }
}
