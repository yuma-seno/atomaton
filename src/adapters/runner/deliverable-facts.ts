/**
 * deliverable-facts.ts — the two directory listings `configProblems` judges a config
 * against, read from a tree.
 *
 * Both were local functions in `validate-deliverable.ts` until `loadConfig` began
 * validating too. The same two questions now have a caller at the read boundary and a
 * caller on a pull request, and two spellings of "which agents exist here" is how a
 * config comes to be valid on one and not the other — the class of defect this whole
 * check exists for.
 *
 * Directories rather than a root, because the two callers resolve their tree
 * deliberately differently: `validate-deliverable.ts` takes `--root` as data and
 * spells the paths under it itself, never asking the deployed layout where the tree
 * it is judging keeps its files. The boundary in `config.ts` is the one that resolves
 * its own tree, and it does that with `machineryPath`.
 */
import { existsSync, readdirSync } from "node:fs";

/** Agent names in `agentDir`, one per `<name>.md`, sorted so two reports read alike. */
export function agentNamesIn(agentDir: string): string[] {
  if (!existsSync(agentDir)) return [];
  return readdirSync(agentDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -".md".length))
    .sort();
}

/** File names in `workflowDir`, `.yml` and `.yaml` alike — a dispatch accepts either. */
export function workflowFilesIn(workflowDir: string): string[] {
  if (!existsSync(workflowDir)) return [];
  return readdirSync(workflowDir).filter((file) => file.endsWith(".yml") || file.endsWith(".yaml"));
}
