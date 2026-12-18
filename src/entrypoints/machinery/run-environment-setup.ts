#!/usr/bin/env bun
/**
 * run-environment-setup.ts — Run each command in config.yaml's
 * `environment.setup_commands` (if any), then the commands of each extra named in
 * `ATOMATON_EXTRAS` (a JSON array of `environment.extras` names; see
 * `plan-environment-extras.ts`), via `bash -c`, before the agent starts, so it never
 * has to spend iterations/tool calls doing one-off environment prep itself on a cold
 * runner. No-ops quietly if nothing is configured.
 *
 * Mirrors GitHub Actions' own default `bash -e {0}` semantics: the first
 * failing command aborts immediately with its exit code.
 */
import { getExtras, loadConfig } from "../../adapters/runner/config.ts";
import { selectExtras } from "../../domain/delivery/environment-extras.ts";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript(import.meta.url);

function main(): void {
  const names: string[] = JSON.parse(process.env.ATOMATON_EXTRAS || "[]");
  let extras;
  try {
    extras = selectExtras(getExtras().extras, names);
  } catch (error) {
    console.error(`::error::${(error as Error).message}`);
    process.exit(1);
  }
  const commands = [...(loadConfig().environment?.setup_commands ?? []), ...extras.flatMap((extra) => extra.commands)];
  if (commands.length === 0) {
    console.log("No environment.setup_commands configured; skipping.");
    return;
  }
  for (const cmd of commands) {
    console.log(`Running environment setup command: ${cmd}`);
    const result = Bun.spawnSync({ cmd: ["bash", "-c", cmd], stdout: "inherit", stderr: "inherit" });
    if (result.exitCode !== 0) {
      console.error(`environment setup command failed (exit ${result.exitCode}): ${cmd}`);
      process.exit(result.exitCode ?? 1);
    }
  }
}

if (import.meta.main) main();
