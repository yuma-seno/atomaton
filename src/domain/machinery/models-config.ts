/**
 * models-config.ts — which provider and model each agent runs, from `.github/atomaton/models.yaml`.
 *
 * Pure: text or an already-parsed value in, a typed value, a chosen row or a list of
 * problems out. Reading the files and writing the composed definitions is the caller's.
 *
 *     agents:
 *       designer:
 *         vision: true                       # the same whichever row is chosen
 *         models:                            # priority order
 *           - { provider: claude-code, model: sonnet, context_limit: 200000 }
 *           - { provider: orcarouter, model: z-ai/glm-5.3-flash, api: responses }
 *
 * The file is the one place a model is chosen. A definition (`agent-definitions/*.md`,
 * `delegates/<name>/agent.md`) carries no `provider`, `model`, `vision`, `context_limit`,
 * `extra_*`, `tier` or `api`, and `definitionProblems` refuses one that does, printing the
 * `models.yaml` text that says the same thing. Nothing rewrites a user's file: the
 * migration is a paste.
 *
 * ## Which row runs
 *
 * The first row, top down, whose provider has its secret. No row left is an error that
 * names the agent, the providers it listed and the secrets that are set, raised before
 * the run builds an environment. A row is composed into the definition atoma is given
 * together with the agent's `vision`.
 *
 * ## FREE and PAID
 *
 * A model whose name ends `/free` is the shared no-charge one (`isFree`). That is read off
 * the chosen row; there is no field for it and no alias table for model names.
 */
import { z } from "zod";

/** What `provider:` takes in a row. The Responses spelling is `api: responses`, not a name of its own. */
export const PROVIDERS = [
  "openai",
  "openrouter",
  "orcarouter",
  "anthropic",
  "github-copilot",
  "claude-code",
  "antigravity",
  "codex",
] as const;
export type Provider = (typeof PROVIDERS)[number];

/** Providers reached through an ACP CLI. They take no request headers or body of their own. */
export const ACP_PROVIDERS: readonly Provider[] = ["claude-code", "codex", "antigravity"];

/** The credentials any one of which means a provider can be used. */
export const CREDENTIALS_OF_PROVIDER: Readonly<Record<Provider, readonly string[]>> = {
  openai: ["OPENAI_API_KEY"],
  openrouter: ["OPENROUTER_API_KEY"],
  orcarouter: ["ORCAROUTER_API_KEY"],
  anthropic: ["ANTHROPIC_API_KEY"],
  "github-copilot": ["ATOMA_COPILOT_TOKEN"],
  "claude-code": ["CLAUDE_CODE_OAUTH_TOKEN"],
  antigravity: ["ANTIGRAVITY_OAUTH_TOKEN_FILE"],
  codex: ["CODEX_API_KEY", "CODEX_AUTH_JSON"],
};

/** The providers the core has a `<name>-responses` variant of. */
const HAS_RESPONSES_VARIANT: readonly Provider[] = ["openai", "openrouter", "orcarouter"];

/** Fields that used to select a model from a definition and now live only in `models.yaml`. */
export const SELECTION_FIELDS = [
  "provider",
  "model",
  "vision",
  "context_limit",
  "extra_headers",
  "extra_body",
  "tier",
  "api",
] as const;

export interface ModelRow {
  provider: Provider;
  model: string;
  context_limit?: number;
  api?: "responses" | "chat-completions";
  extra_headers?: Record<string, string>;
  extra_body?: Record<string, unknown>;
}

export interface AgentModels {
  vision: boolean;
  models: ModelRow[];
}

export interface ModelsConfig {
  agents: Record<string, AgentModels>;
}

/** Every problem found, one line each, so a file with three mistakes is fixed in one pass. */
export class ModelsConfigError extends Error {
  constructor(
    readonly source: string,
    readonly problems: string[],
  ) {
    super(`${source}: ${problems.join("; ")}`);
    this.name = "ModelsConfigError";
  }
}

const rowSchema = z
  .object({
    provider: z.enum(PROVIDERS),
    model: z.string().trim().min(1, "a model name cannot be empty"),
    context_limit: z.number().int().positive().optional(),
    api: z.enum(["responses", "chat-completions"]).optional(),
    extra_headers: z.record(z.string()).optional(),
    extra_body: z.record(z.unknown()).optional(),
  })
  .strict()
  .superRefine((row, ctx) => {
    if (!ACP_PROVIDERS.includes(row.provider)) return;
    for (const field of ["extra_headers", "extra_body"] as const) {
      if (row[field] !== undefined) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [field],
          message: `${row.provider} is reached through its CLI and takes no \`${field}\``,
        });
      }
    }
  });

const agentSchema = z
  .object({
    vision: z.boolean().default(false),
    models: z.array(rowSchema).min(1, "the models list cannot be empty"),
  })
  .strict()
  .superRefine((agent, ctx) => {
    const seen = new Set<string>();
    agent.models.forEach((row, index) => {
      if (seen.has(row.provider)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["models", index, "provider"],
          message: `provider '${row.provider}' is listed twice in one list`,
        });
      }
      seen.add(row.provider);
    });
  });

const fileSchema = z.object({ agents: z.record(z.string().min(1), agentSchema) }).strict();

/** The text of `models.yaml`. */
export function parseModelsConfig(text: string, source = "models.yaml"): ModelsConfig {
  let parsed: unknown;
  try {
    parsed = Bun.YAML.parse(text);
  } catch (e) {
    throw new ModelsConfigError(source, [`not valid YAML: ${(e as Error).message}`]);
  }
  const result = fileSchema.safeParse(parsed ?? {});
  if (result.success) return result.data as ModelsConfig;
  throw new ModelsConfigError(
    source,
    result.error.issues.map((i) => `${i.path.join(".") || "(top level)"}: ${i.message}`),
  );
}

/** A definition: its name and the text of its file. */
export interface DefinitionFile {
  name: string;
  /** Where it is, for the message. */
  path: string;
  /** `agent-definitions/<name>.md` or `delegates/<name>/agent.md`. */
  kind: "agent" | "delegate";
  text: string;
}

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---(\r?\n[\s\S]*)?$/;

function split(definition: DefinitionFile): { fields: Record<string, unknown>; body: string } {
  const match = FRONT_MATTER.exec(definition.text);
  if (!match) throw new ModelsConfigError(definition.path, ["the definition has no front matter"]);
  let fields: unknown;
  try {
    fields = Bun.YAML.parse(match[1]!);
  } catch (e) {
    throw new ModelsConfigError(definition.path, [`front matter is not valid YAML: ${(e as Error).message}`]);
  }
  if (fields === null || typeof fields !== "object" || Array.isArray(fields)) {
    throw new ModelsConfigError(definition.path, ["the front matter is not a mapping"]);
  }
  return { fields: fields as Record<string, unknown>, body: match[2] ?? "" };
}

/** The `models.yaml` entry a definition's old fields amount to, as pasteable text. */
function migrationText(name: string, fields: Record<string, unknown>): string {
  let provider = typeof fields.provider === "string" ? fields.provider : "<provider>";
  let api = fields.api;
  if (provider.endsWith("-responses")) {
    provider = provider.slice(0, -"-responses".length);
    api = "responses";
  }
  const row: Record<string, unknown> = {
    provider,
    model: typeof fields.model === "string" ? fields.model : "<model>",
  };
  if (fields.context_limit !== undefined) row.context_limit = fields.context_limit;
  if (api !== undefined) row.api = api;
  if (fields.extra_headers !== undefined) row.extra_headers = fields.extra_headers;
  if (fields.extra_body !== undefined) row.extra_body = fields.extra_body;
  const entry: Record<string, unknown> = { vision: fields.vision === true, models: [row] };
  const yaml = Bun.YAML.stringify({ agents: { [name]: entry } }, null, 2).trimEnd();
  const note =
    fields.tier === undefined ? "" : `\n# tier: ${String(fields.tier)} named no model: write the model for each provider.`;
  return yaml + note;
}

/**
 * What is wrong between `models.yaml` and the definitions it covers: a definition with no
 * entry, an entry with no definition, and a definition still carrying a selection field.
 */
export function definitionProblems(config: ModelsConfig, definitions: readonly DefinitionFile[]): string[] {
  const problems: string[] = [];
  const names = new Set(definitions.map((d) => d.name));
  for (const definition of definitions) {
    const { fields } = split(definition);
    const left = SELECTION_FIELDS.filter((key) => key in fields);
    if (left.length > 0) {
      problems.push(
        `${definition.path} still sets ${left.map((k) => `\`${k}\``).join(", ")}. ` +
          `Models are chosen in models.yaml only. Remove them from the definition and put this in models.yaml:\n` +
          migrationText(definition.name, fields),
      );
    }
    if (config.agents[definition.name] === undefined) {
      problems.push(`${definition.path} has no entry under \`agents\` in models.yaml.`);
    }
  }
  for (const name of Object.keys(config.agents)) {
    if (!names.has(name)) {
      problems.push(`models.yaml has an entry for '${name}', which has no agent-definitions/${name}.md or delegates/${name}/agent.md.`);
    }
  }
  return problems;
}

export class SelectionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SelectionError";
  }
}

/** The first row whose provider has one of its secrets, or a `SelectionError` naming why none does. */
export function selectRow(agent: string, entry: AgentModels, credentials: readonly string[]): ModelRow {
  const row = entry.models.find((candidate) =>
    CREDENTIALS_OF_PROVIDER[candidate.provider].some((cred) => credentials.includes(cred)),
  );
  if (row !== undefined) return row;
  const listed = entry.models
    .map((r) => `${r.provider} (${CREDENTIALS_OF_PROVIDER[r.provider].join(" / ")})`)
    .join(", ");
  throw new SelectionError(
    `no model can be chosen for agent '${agent}': none of its providers has a secret. ` +
      `models.yaml lists ${listed}. Secrets set: ${credentials.length === 0 ? "(none)" : credentials.join(", ")}. ` +
      `Add the secret for one of them, or add a provider you have a secret for to the list.`,
  );
}

/** A model whose name ends `/free` is the shared no-charge one. */
export function isFree(row: ModelRow): boolean {
  return row.model.endsWith("/free");
}

/** The name the core knows the provider by: `api: responses` asks for the `-responses` variant. */
function coreProviderName(row: ModelRow): string {
  return row.api === "responses" && HAS_RESPONSES_VARIANT.includes(row.provider)
    ? `${row.provider}-responses`
    : row.provider;
}

/** The definition atoma is given: the file's own fields, then the chosen row and the agent's `vision`. */
export function composeDefinition(definition: DefinitionFile, vision: boolean, row: ModelRow): string {
  const { fields, body } = split(definition);
  const composed: Record<string, unknown> = { ...fields, provider: coreProviderName(row), model: row.model, vision };
  if (row.context_limit !== undefined) composed.context_limit = row.context_limit;
  if (row.extra_headers !== undefined) composed.extra_headers = row.extra_headers;
  if (row.extra_body !== undefined) composed.extra_body = row.extra_body;
  return `---\n${Bun.YAML.stringify(composed, null, 2)}\n---${body}`;
}
