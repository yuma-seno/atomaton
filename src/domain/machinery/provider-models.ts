/**
 * provider-models.ts — what the provider table and a project's overrides are allowed to say.
 *
 * Pure: text or an already-parsed value in, a typed value or a `ProviderModelsError` out.
 * Reading the files and deciding which model a run gets is the caller's; this only
 * refuses what could never be a model setting, so that the mistake is named when the
 * file is read rather than as a provider's 404 at the first request.
 *
 * Two inputs, two readers:
 *
 *   - `parseProviderTable` — the shipped `providers.yaml` (`PROVIDERS_FILE`).
 *   - `parseModelOverrides` — the `models:` section of a project's `config.yaml`:
 *
 *         models:
 *           tiers:   { fast: some/model }          # a tier, for every agent
 *           agents:  { engineer: { tier: deep } }  # one agent: another tier,
 *                    { reviewer: { model: x/y } }  #   or a model outright
 *
 * An override is not scoped to a provider: model names are one provider's spelling, so
 * a project that holds credentials for several and overrides a tier has to pick a name
 * all of them accept, or select the provider with `ATOMA_PROVIDER` first.
 *
 * A tier a provider has no model for is valid here and refused by whoever needs it, which
 * is the only place that knows the agent. An unknown tier, an empty model name and a
 * field nobody reads are refused here, because no caller could make them mean anything.
 */
import { z } from "zod";

/**
 * `free` is the shared no-charge model, below `fast`: a request cap shared by every agent,
 * so only a definition that says `tier: free` gets it, and it is never a fallback for
 * another tier.
 */
export const TIERS = ["deep", "standard", "fast", "free"] as const;
export type Tier = (typeof TIERS)[number];

/** The values `provider:` takes in the core (docs/agents/reference.md). */
export const PROVIDERS = [
  "openai",
  "openai-responses",
  "openrouter",
  "openrouter-responses",
  "orcarouter",
  "orcarouter-responses",
  "anthropic",
  "github-copilot",
  "claude-code",
  "antigravity",
  "codex",
] as const;
export type ProviderName = (typeof PROVIDERS)[number];

export interface ProviderEntry {
  models: Partial<Record<Tier, string>>;
  extra_headers?: Record<string, string>;
  extra_body?: Record<string, unknown>;
}
export type ProviderTable = Partial<Record<ProviderName, ProviderEntry>>;

export interface AgentOverride {
  tier?: Tier;
  model?: string;
}
export interface ModelOverrides {
  tiers: Partial<Record<Tier, string>>;
  agents: Record<string, AgentOverride>;
}

/** Every problem found, one line each, so a file with three mistakes is fixed in one pass. */
export class ProviderModelsError extends Error {
  constructor(
    readonly source: string,
    readonly problems: string[],
  ) {
    super(`${source}: ${problems.join("; ")}`);
    this.name = "ProviderModelsError";
  }
}

const model = z.string().trim().min(1, "a model name cannot be empty");
const tier = z.enum(TIERS);
const tierModels = z.record(tier, model);

const entrySchema = z
  .object({
    models: tierModels,
    extra_headers: z.record(z.string()).optional(),
    extra_body: z.record(z.unknown()).optional(),
  })
  .strict();

const tableSchema = z.record(z.enum(PROVIDERS), entrySchema);

const overridesSchema = z
  .object({
    tiers: tierModels.default({}),
    agents: z
      .record(
        z.string().min(1),
        z
          .object({ tier: tier.optional(), model: model.optional() })
          .strict()
          .refine((o) => o.tier !== undefined || o.model !== undefined, "set `tier` or `model`"),
      )
      .default({}),
  })
  .strict();

function check<T>(source: string, schema: z.ZodType<T, z.ZodTypeDef, unknown>, value: unknown): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  throw new ProviderModelsError(
    source,
    result.error.issues.map((i) => `${i.path.join(".") || "(top level)"}: ${i.message}`),
  );
}

/** The shipped table, from the text of `providers.yaml`. */
export function parseProviderTable(text: string, source = "providers.yaml"): ProviderTable {
  let parsed: unknown;
  try {
    parsed = Bun.YAML.parse(text);
  } catch (e) {
    throw new ProviderModelsError(source, [`not valid YAML: ${(e as Error).message}`]);
  }
  return check(source, tableSchema, parsed) as ProviderTable;
}

/** A project's `models:` section; `undefined` (the section is absent) means no overrides. */
export function parseModelOverrides(value: unknown, source = "config.yaml models"): ModelOverrides {
  return check(source, overridesSchema, value ?? {});
}
