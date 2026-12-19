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
  ModelsConfigError,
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
 * The `models.yaml` a run reads: the project's own in `atomatonDir` when it keeps one, else
 * the copy the release ships in `runtimeDir`. Whole file or nothing — rows of the two are
 * never merged, so a project that lists an agent owns that agent's rows and one that does not
 * list a file gets exactly what was shipped.
 *
 * Both directories are the machinery tree's (the default branch), never the checkout: what
 * decides which model runs must not be something a pull request supplied. Logs which file
 * was used. Throws `ModelsConfigError` when neither exists, i.e. a runtime that lost its own
 * file, so a caller reports it instead of crashing on a bare `ENOENT`.
 */
export function readResolvedModels(atomatonDir: string, runtimeDir: string): { config: ModelsConfig; file: string } {
  const own = join(atomatonDir, "models.yaml");
  const shipped = existsSync(own) ? undefined : join(runtimeDir, "models.yaml");
  const file = shipped ?? own;
  if (shipped !== undefined && !existsSync(shipped)) {
    throw new ModelsConfigError(shipped, [`${shipped} is missing (no models.yaml of its own and no shipped copy in the runtime)`]);
  }
  console.error(`models: using ${shipped === undefined ? file : `shipped defaults (${file})`}`);
  return { config: readModelsConfig(file), file };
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
export function modelsProblemsOf(atomatonDir: string, runtimeDir: string): string[] {
  return definitionProblems(readResolvedModels(atomatonDir, runtimeDir).config, readDefinitions(atomatonDir));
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

/**
 * Every agent definition under `atomatonDir`, composed with its first row into `outDir`, for
 * a check that reads a definition or starts its servers but runs no model. Which provider
 * has a secret is not that check's question, so the first row stands in for whichever row
 * a run would take. Returns the names written, sorted.
 *
 * The definitions on disk name no model, and atoma refuses to parse one that does not, so
 * a check that hands atoma the raw file fails on every definition before it asks anything.
 * Every such check composes through here rather than spelling the composition again: the
 * release-time copy that did not is what stopped v0.45.7 from publishing.
 *
 * Throws `ModelsConfigError` when `models.yaml` and the definitions disagree. Not only
 * for the message: a definition with no entry is not written, so a check that loops over
 * `outDir` would pass without having looked at it.
 */
export function writeDefinitionsForChecking(atomatonDir: string, runtimeDir: string, outDir: string): string[] {
  const { config, file } = readResolvedModels(atomatonDir, runtimeDir);
  const definitions = readDefinitions(atomatonDir);
  const problems = definitionProblems(config, definitions);
  if (problems.length > 0) throw new ModelsConfigError(file, problems);
  const agents = definitions.filter((d) => d.kind === "agent");
  writeComposedDefinitions(agents, config, outDir, (name) => firstRow(config, name));
  return agents.map((d) => d.name);
}
