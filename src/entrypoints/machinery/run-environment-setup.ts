#!/usr/bin/env bun
/**
 * run-environment-setup.ts — Run one stage of config.yaml's declared environment, each
 * command via `bash -c`, before the agent starts, so it never has to spend iterations/tool
 * calls doing one-off environment prep itself on a cold runner. No-ops quietly if the
 * stage has nothing configured.
 *
 *   --stage system   `environment.system_commands`, then the commands of each extra named
 *                    in `ATOMATON_EXTRAS` (a JSON array of `environment.extras` names; see
 *                    `plan-environment-extras.ts`). Run as this step's user, which has
 *                    sudo, in the tree the configuration came from: the default branch's.
 *   --stage project  `environment.setup_commands`, in the job's working tree, which in an
 *                    agent's run is the pull request's. Where `ATOMATON_UNTRUSTED_USER`
 *                    names a user, as that user: no sudo, and no way to write
 *                    `$GITHUB_ENV`, `$GITHUB_PATH` or `$HOME`. `ATOMATON_TOOL_CACHE`
 *                    then says where its caches go. Elsewhere the user is unchanged.
 *
 * The two are separate steps, so what the system stage writes to `$GITHUB_ENV` or
 * `$GITHUB_PATH` reaches the project stage.
 *
 * Mirrors GitHub Actions' own default `bash -e {0}` semantics: the first
 * failing command aborts immediately with its exit code.
 */
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { getExtras, loadConfig } from "../../adapters/runner/config.ts";
import { machineryRoot } from "../../adapters/runner/machinery.ts";
import { selectExtras } from "../../domain/delivery/environment-extras.ts";
import { grantTraversal, type TraversalOrigin } from "../../domain/machinery/tool-traversal.ts";
import { cacheEnvEntries } from "./lib/agent-env.ts";
import { defineScript } from "./lib/script-ref.ts";
import { sudoTraversalEffects } from "./lib/traversal-effects.ts";

export interface RunEnvironmentSetupArgs {
  stage: "system" | "project";
}

export const ref = defineScript<RunEnvironmentSetupArgs>(import.meta.url);

/** The files and tokens through which a step speaks to the runner; none is another user's. */
const RUNNER_ONLY = /^(GITHUB_(ENV|PATH|OUTPUT|STATE|STEP_SUMMARY)$|ACTIONS_)/;

interface Invocation {
  commands: string[];
  cwd?: string;
  argv: (command: string) => string[];
  env: Record<string, string | undefined>;
}

function systemStage(): Invocation {
  const names: string[] = JSON.parse(process.env.ATOMATON_EXTRAS || "[]");
  let extras;
  try {
    extras = selectExtras(getExtras().extras, names);
  } catch (error) {
    console.error(`::error::${(error as Error).message}`);
    process.exit(1);
  }
  return {
    commands: [...(loadConfig().environment?.system_commands ?? []), ...extras.flatMap((extra) => extra.commands)],
    cwd: machineryRoot(),
    argv: (command) => ["bash", "-c", command],
    env: process.env,
  };
}

function projectStage(): Invocation {
  const commands = loadConfig().environment?.setup_commands ?? [];
  const user = process.env.ATOMATON_UNTRUSTED_USER ?? "";
  if (user === "" || commands.length === 0) return { commands, argv: (command) => ["bash", "-c", command], env: process.env };

  // The user needs its way to whatever this step's PATH names; a runner's $HOME may be 750.
  const dirs = [process.cwd(), process.env.RUNNER_TEMP ?? "", ...(process.env.PATH ?? "").split(":")];
  const origins = dirs
    .filter((dir) => dir.startsWith("/") && existsSync(dir) && statSync(dir).isDirectory())
    .map((path): TraversalOrigin => ({ path, kind: "dir" }));
  grantTraversal(origins, [user], sudoTraversalEffects);

  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !RUNNER_ONLY.test(name)));
  const toolCache = process.env.ATOMATON_TOOL_CACHE;
  if (toolCache) Object.assign(env, Object.fromEntries(cacheEnvEntries(toolCache)));
  const wrapper = fileURLToPath(new URL("../tools/run_as_untrusted.sh", import.meta.url));
  console.log(`setup_commands run as ${user}, without sudo`);
  return { commands, argv: (command) => ["bash", wrapper, "bash", "-c", command], env };
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { stage: { type: "string" } } });
  if (values.stage !== "system" && values.stage !== "project") {
    console.error("usage: run-environment-setup.ts --stage system|project");
    process.exit(2);
  }
  const project = values.stage === "project";
  const { commands, cwd, argv, env } = project ? projectStage() : systemStage();
  if (commands.length === 0) {
    console.log(`No ${project ? "environment.setup_commands" : "environment.system_commands or extras"} configured; skipping.`);
    return;
  }
  for (const cmd of commands) {
    console.log(`Running environment setup command: ${cmd}`);
    const result = Bun.spawnSync({ cmd: argv(cmd), cwd, env, stdout: "inherit", stderr: "inherit" });
    if (result.exitCode !== 0) {
      console.error(`environment setup command failed (exit ${result.exitCode}): ${cmd}`);
      if (project && process.env.ATOMATON_UNTRUSTED_USER) {
        console.error(
          "::error::`environment.setup_commands` run without sudo and cannot write $HOME, $GITHUB_ENV or $GITHUB_PATH. " +
            "Move a line that needs one of those to `environment.system_commands`, which is read from the default branch.",
        );
      }
      process.exit(result.exitCode ?? 1);
    }
  }
}

if (import.meta.main) main();
