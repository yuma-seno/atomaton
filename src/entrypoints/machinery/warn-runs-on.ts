#!/usr/bin/env bun
/**
 * warn-runs-on.ts — say, on a pull request, what the runner variables are doing.
 *
 * `runs-on` takes `ATOMATON_RUNS_ON` through `fromJSON`, so a value that is not JSON
 * fails every workflow at start-up, where nothing explains it. And a public repository
 * ignores the variables altogether, which is silent too. This prints a `::warning::`
 * for each, and for an explicit `runs_on` naming a self-hosted label on a public
 * repository -- the one case where the project's own file asks for what the gate refuses
 * the variable. It never fails: a warning that stops a pull request is a second outage.
 *
 * Usage (values arrive as environment, from `vars`):
 *   ATOMATON_RUNS_ON=... ATOMATON_RUNS_ON_AGENT=... ATOMATON_RUNS_ON_WATCH=... \
 *   REPO_PRIVATE=true|false warn-runs-on.ts --config pr-head/.github/atomaton/config.yaml
 */
import { parseArgs } from "node:util";
import { readConfigFile } from "../../adapters/runner/config.ts";
import { resolveRunsOn } from "../../domain/delivery/runner-label.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface WarnRunsOnArgs {
  /** The tree's `config.yaml`. */
  config: string;
}

export const ref = defineScript<WarnRunsOnArgs>(import.meta.url);

const VARIABLES = ["ATOMATON_RUNS_ON", "ATOMATON_RUNS_ON_AGENT", "ATOMATON_RUNS_ON_WATCH"] as const;

/** Every `runs_on` a project wrote on a `checks.jobs` or `deploy.*` entry. */
function explicitRunsOn(config: unknown): { where: string; value: unknown }[] {
  const found: { where: string; value: unknown }[] = [];
  const root = (config ?? {}) as { checks?: { jobs?: unknown }; deploy?: Record<string, unknown> };
  const scan = (where: string, list: unknown) => {
    if (!Array.isArray(list)) return;
    list.forEach((entry, i) => {
      const value = (entry as { runs_on?: unknown } | null)?.runs_on;
      if (value !== undefined) found.push({ where: `${where}[${i}]`, value });
    });
  };
  scan("checks.jobs", root.checks?.jobs);
  for (const [key, list] of Object.entries(root.deploy ?? {})) scan(`deploy.${key}`, list);
  return found;
}

/** The warnings for these variables and this tree, as plain sentences. */
export function runsOnWarnings(
  env: Readonly<Record<string, string | undefined>>,
  isPrivate: boolean,
  config: unknown,
): string[] {
  const warnings: string[] = [];
  for (const name of VARIABLES) {
    const raw = env[name];
    if (!raw) continue;
    // `fromJSON` needs an array; a bare label is a valid `runs_on` in config.yaml but not here.
    const problems = raw.trim().startsWith("[") ? resolveRunsOn(raw).problems : ['it must be a JSON array such as ["self-hosted","linux"]'];
    for (const problem of problems) {
      warnings.push(`repository variable ${name} is invalid: ${problem}. Every workflow that reads it fails to start.`);
    }
    if (!isPrivate) {
      warnings.push(`repository variable ${name} is set but ignored: this repository is public, so every job runs on ubuntu-latest.`);
    }
  }
  if (!isPrivate) {
    for (const { where, value } of explicitRunsOn(config)) {
      const labels = resolveRunsOn(value).labels;
      if (labels.some((label) => label.toLowerCase() === "self-hosted")) {
        warnings.push(`${where}.runs_on names a self-hosted runner in a public repository: a stranger's pull request could run on it.`);
      }
    }
  }
  return warnings;
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { config: { type: "string" } } });
  if (!values.config) {
    console.error("usage: warn-runs-on.ts --config config.yaml");
    process.exit(2);
  }
  const read = readConfigFile(values.config);
  const config = read.status === "read" ? read.config : undefined;
  for (const warning of runsOnWarnings(process.env, process.env.REPO_PRIVATE === "true", config)) {
    console.log(`::warning::${warning}`);
  }
}

if (import.meta.main) main();
