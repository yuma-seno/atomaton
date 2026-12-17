/**
 * models.ts — read `models.yaml` and the definitions it covers from a tree, and write the
 * composed definitions atoma is given.
 *
 * The rules are `domain/machinery/models-config.ts`'s. A caller that must not stop on a
 * missing file (a tree that keeps no definitions) catches `ENOENT` itself.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  composeDefinition,
  definitionProblems,
  parseModelsConfig,
  type DefinitionFile,
  type ModelRow,
  type ModelsConfig,
} from "../../domain/machinery/models-config.ts";

/** `models.yaml` at `path`. Throws `ModelsConfigError`, or `ENOENT` when the file is not there. */
export function readModelsConfig(path: string): ModelsConfig {
  return parseModelsConfig(readFileSync(path, "utf8"), path);
}

/**
 * Every definition under a `.github/atomaton`-shaped directory: `agent-definitions/<name>.md`
 * and `delegates/<name>/agent.md`. A directory that is not there holds none.
 */
export function readDefinitions(atomatonDir: string): DefinitionFile[] {
  const found: DefinitionFile[] = [];
  const agentsDir = join(atomatonDir, "agent-definitions");
  if (existsSync(agentsDir)) {
    for (const file of readdirSync(agentsDir).sort()) {
      if (!file.endsWith(".md")) continue;
      const path = join(agentsDir, file);
      found.push({ name: file.slice(0, -".md".length), path, kind: "agent", text: readFileSync(path, "utf8") });
    }
  }
  const delegatesDir = join(atomatonDir, "delegates");
  if (existsSync(delegatesDir)) {
    for (const entry of readdirSync(delegatesDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const path = join(delegatesDir, entry.name, "agent.md");
      if (entry.isDirectory() && existsSync(path)) found.push({ name: entry.name, path, kind: "delegate", text: readFileSync(path, "utf8") });
    }
  }
  return found;
}

/** The problems between `models.yaml` and the definitions of one tree, `[]` when consistent. */
export function modelsProblemsOf(atomatonDir: string): string[] {
  const definitions = readDefinitions(atomatonDir);
  return definitionProblems(readModelsConfig(join(atomatonDir, "models.yaml")), definitions);
}

/**
 * Write every agent definition of `definitions` composed into `outDir`, so atoma finds the
 * ones a definition's `knows_about` names beside it.
 *
 * `pick` says which row each one runs. The agent being started takes the first row with a
 * secret; the others are only parsed, never run, so they take their first row and a run is
 * not stopped by a sibling it does not need.
 */
export function writeComposedDefinitions(
  definitions: readonly DefinitionFile[],
  config: ModelsConfig,
  outDir: string,
  pick: (name: string) => ModelRow,
): void {
  mkdirSync(outDir, { recursive: true });
  for (const definition of definitions) {
    const entry = config.agents[definition.name];
    if (entry === undefined) continue;
    writeFileSync(join(outDir, `${definition.name}.md`), composeDefinition(definition, entry.vision, pick(definition.name)));
  }
}

/** The row an agent that is only parsed, not run, is given: its first. */
export function firstRow(config: ModelsConfig, name: string): ModelRow {
  return config.agents[name]!.models[0]!;
}
