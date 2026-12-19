#!/usr/bin/env bun
/**
 * compose-agent-def.ts — write the agent definitions atoma will actually be given.
 *
 * Reads `models.yaml` and the definitions from the machinery tree (the default branch),
 * never the checkout: on a pull request run the checkout IS the pull request, and what
 * decides which model runs must not be something it supplied. `domain/machinery/models-config.ts`
 * holds the rules; this is the reading, the writing and the log line.
 *
 * Stops the job with exit 1 when `models.yaml` and the definitions disagree, or when no row
 * of the agent has its secret, before the environment is built. The step that calls it
 * writes the path into `$GITHUB_ENV` for the launches.
 */
import { dirname } from "node:path";
import { parseArgs } from "node:util";
import { RUNTIME_ROOT, USER_ROOT } from "../../domain/machinery/machinery-layout.ts";
import { definitionProblems, ModelsConfigError, SelectionError, selectRow } from "../../domain/machinery/models-config.ts";
import { firstRow, readDefinitions, readResolvedModels, writeComposedDefinitions } from "../../adapters/runner/models.ts";
import { machineryPath } from "../../adapters/runner/machinery.ts";
import { requireFlags } from "./lib/flags.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ComposeAgentDefArgs {
  agent: string;
  /** The credentials this run holds, by name, comma separated. May be empty. */
  present: string;
  /** The composed definition of `agent`; its siblings are written beside it. */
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
  const credentials = values.present!.split(",").filter((entry) => entry !== "");
  const atomatonDir = machineryPath(USER_ROOT);

  try {
    const { config, file } = readResolvedModels(atomatonDir, machineryPath(RUNTIME_ROOT));
    const definitions = readDefinitions(atomatonDir);
    const problems = definitionProblems(config, definitions);
    if (problems.length > 0) throw new ModelsConfigError(file, problems);
    const entry = config.agents[agent];
    if (entry === undefined) throw new SelectionError(`agent '${agent}' has no entry in ${file}`);

    const row = selectRow(agent, entry, credentials);
    const agents = definitions.filter((d) => d.kind === "agent");
    writeComposedDefinitions(agents, config, dirname(values.out!), (name) =>
      name === agent ? row : firstRow(config, name),
    );
    console.error(`compose-agent-def: ${agent} runs provider ${row.provider}, model ${row.model}`);
  } catch (error) {
    if (error instanceof ModelsConfigError || error instanceof SelectionError) {
      console.error(`::error::${error.message}. Stopped before the environment was built, so no runner was spent on it.`);
      process.exit(1);
    }
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      console.error(`::error::${(error as Error).message}. The machinery tree is missing a file the composition reads.`);
      process.exit(1);
    }
    throw error;
  }
}

if (import.meta.main) main();
