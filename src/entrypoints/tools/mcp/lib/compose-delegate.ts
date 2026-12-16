/**
 * compose-delegate.ts — the definition a delegate's sub-run is started with.
 *
 * A delegate's `agent.md` may name a `tier` instead of a provider and model, as every
 * other definition does, so it goes through the same composition before `atoma run`
 * sees it. The composed text is written beside the sub-run's other temporary files and
 * its path is what `--agent-def` takes. `compose` is a parameter so a test can replace
 * the composition and watch what the launch is given.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { composeAgentDefinition } from "../../../../domain/machinery/compose-agent-def.ts";
import type { ModelOverrides, ProviderTable } from "../../../../domain/machinery/provider-models.ts";

export interface DelegateCompose {
  /** The delegate's name: the key of `models.agents`. */
  name: string;
  agentFile: string;
  /** A directory this sub-run owns; the composed definition is written there. */
  dir: string;
  /** Names of the provider credentials the sub-run is handed. */
  credentials: readonly string[];
  atomaProvider?: string;
  table: ProviderTable;
  overrides: ModelOverrides;
}

export function writeComposedDelegate(input: DelegateCompose, compose = composeAgentDefinition): string {
  const composed = compose(readFileSync(input.agentFile, "utf8"), input.table, input.overrides, {
    agent: input.name,
    atomaProvider: input.atomaProvider,
    credentials: input.credentials,
  });
  const path = join(input.dir, "agent.md");
  writeFileSync(path, composed.text);
  return path;
}

/** The `atoma run` arguments for one sub-run, after the definition is composed. */
export function subRunArgv(opts: {
  agentDef: string;
  credentialsFile: string;
  toolsFile: string;
  maxRuntimeSecs: number;
}): string[] {
  return [
    "atoma", "run",
    "--agent-def", opts.agentDef,
    "--credentials-file", opts.credentialsFile,
    "--tools-file", opts.toolsFile,
    "--max-runtime-secs", String(opts.maxRuntimeSecs),
    "--output", "json",
  ];
}
