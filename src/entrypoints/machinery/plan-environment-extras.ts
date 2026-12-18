#!/usr/bin/env bun
/**
 * plan-environment-extras.ts — which `environment.extras` a job installs, and the cache
 * key and paths that go with them.
 *
 * Runs before the cache step because the key is a hash of the selected extras' commands,
 * which a workflow expression cannot compute from the config. A job's selection is what
 * it declares: `ATOMATON_EXTRAS` (a JSON array, from a check entry) and the `extras` list
 * of the agent definition named by `ATOMATON_EXTRAS_AGENT`. Both empty means nothing is
 * selected, and the outputs are empty so the cache step is skipped.
 *
 * An extra nobody declared fails here, before anything is installed.
 *
 * Outputs: `names` (JSON array), `cache-paths` (one per line), `cache-key`.
 */
import { agentExtras } from "../../adapters/runner/agent-definitions.ts";
import { getExtras } from "../../adapters/runner/config.ts";
import { extrasCacheKey, selectExtras } from "../../domain/delivery/environment-extras.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { defineScript } from "./lib/script-ref.ts";

export const ref = defineScript(import.meta.url);

function main(): void {
  const declared = getExtras();
  if (declared.problems.length > 0) {
    for (const problem of declared.problems) console.error(`::error::${problem}`);
    process.exit(1);
  }
  const fromJob: unknown = JSON.parse(process.env.ATOMATON_EXTRAS || "[]");
  const agent = process.env.ATOMATON_EXTRAS_AGENT?.trim();
  const names = [...new Set([...(Array.isArray(fromJob) ? (fromJob as string[]) : []), ...(agent ? agentExtras(agent) : [])])];

  let selected;
  try {
    selected = selectExtras(declared.extras, names);
  } catch (error) {
    console.error(`::error::${(error as Error).message}`);
    process.exit(1);
  }
  const paths = selected.flatMap((extra) => extra.cache);
  writeStepOutput(
    {
      names: JSON.stringify(names),
      "cache-paths": { multiline: paths.join("\n") },
      "cache-key": paths.length > 0 ? extrasCacheKey(selected) : "",
    },
    { stdout: true },
  );
}

if (import.meta.main) main();
