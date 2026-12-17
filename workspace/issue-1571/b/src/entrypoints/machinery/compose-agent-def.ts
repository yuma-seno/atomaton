#!/usr/bin/env bun
/**
 * compose-agent-def.ts — write the agent definition atoma will actually be given.
 *
 * Reads the machinery's definition, the shipped provider table and the project's
 * `models:` overrides, all from the machinery tree (the default branch), never the
 * checkout: on a pull request run the checkout IS the pull request, and what decides
 * which model runs must not be something it supplied. `domain/machinery/compose-agent-def.ts`
 * holds the rules; this is the reading, the writing and the log line.
 *
 * Stops the job with exit 1 when no model can be chosen, before the environment is
 * built. The step that calls it writes the path into `$GITHUB_ENV` for the launches.
 */
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";
import { AGENT_DEFINITIONS_DIR, CONFIG_FILE, PROVIDERS_FILE } from "../../domain/machinery/machinery-layout.ts";
import { ComposeError, composeAgentDefinition } from "../../domain/machinery/compose-agent-def.ts";
import {
  parseModelOverrides,
  parseProviderTable,
  ProviderModelsError,
} from "../../domain/machinery/provider-models.ts";
import { readConfigFile } from "../../adapters/runner/config.ts";
import { machineryPath } from "../../adapters/runner/machinery.ts";
import { requireFlags } from "./lib/flags.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ComposeAgentDefArgs {
  agent: string;
  /** The credentials this run holds, by name, comma separated. May be empty. */
  present: string;
  out: string;
}

export const ref = defineScript<ComposeAgentDefArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { agent: { type: "string" }, present: { type: "string" }, out: { type: "string" } },
  });
  requireFlags("compose-agent-def", ["agent", "present", "out"], values);
  const agent = values.agent!;

  try {
    const read = readConfigFile(machineryPath(CONFIG_FILE));
    if (read.status === "broken") throw new ComposeError(`${read.path}: ${read.reason}`);
    const section = read.status === "read" ? (read.config as { models?: unknown } | null)?.models : undefined;

    const table = parseProviderTable(readFileSync(machineryPath(PROVIDERS_FILE), "utf8"), PROVIDERS_FILE);
    const overrides = parseModelOverrides(section, `${CONFIG_FILE} models`);
    const compose = (name: string, using: typeof overrides) =>
      composeAgentDefinition(readFileSync(machineryPath(`${AGENT_DEFINITIONS_DIR}/${name}.md`), "utf8"), table, using, {
        agent: name,
        atomaProvider: process.env.ATOMA_PROVIDER?.trim() || undefined,
        credentials: values.present!.split(",").filter((entry) => entry !== ""),
      });
    const composed = compose(agent, overrides);

    // atoma looks for the definitions named in `knows_about` beside the one it is given,
    // so the composed file goes into a copy of the whole directory, not alone.
    mkdirSync(dirname(values.out!), { recursive: true });
    cpSync(machineryPath(AGENT_DEFINITIONS_DIR), dirname(values.out!), { recursive: true });
    writeFileSync(values.out!, composed.text);

    // The definitions it names are parsed too, and a definition that names only a tier
    // does not parse as it is, so each is composed beside it. One this provider has no
    // model for is never run from here, only read, so it takes this agent's model rather
    // than stopping a run that does not need it.
    for (const file of readdirSync(machineryPath(AGENT_DEFINITIONS_DIR))) {
      const name = file.replace(/\.md$/, "");
      if (name === file || name === agent) continue;
      let sibling;
      try {
        sibling = compose(name, overrides);
      } catch (error) {
        if (!(error instanceof ComposeError)) throw error;
        sibling = compose(name, { ...overrides, agents: { ...overrides.agents, [name]: { model: composed.model } } });
      }
      writeFileSync(join(dirname(values.out!), file), sibling.text);
    }
    console.error(`compose-agent-def: ${agent} runs provider ${composed.provider}, model ${composed.model} (${composed.origin})`);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      console.error(`::error::${(error as Error).message}. The machinery tree is missing a file the composition reads.`);
      process.exit(1);
    }
    if (error instanceof ComposeError || error instanceof ProviderModelsError) {
      console.error(`::error::${error.message}. Stopped before the environment was built, so no runner was spent on it.`);
      process.exit(1);
    }
    throw error;
  }
}

if (import.meta.main) main();
