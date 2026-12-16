/**
 * compose-agent-def.ts — turn an agent definition that names a tier into one atoma can run.
 *
 * Pure: the definition's text, the provider table, a project's overrides and the facts of
 * the run in; the finished definition's text and what was chosen out, or a
 * `ComposeError`. Reading the files, and writing the result for atoma, is the caller's.
 *
 * ## The two shapes of definition
 *
 *   - A definition with `tier:` is composed: the provider is chosen, the model comes from
 *     the table (or an override), and `tier:` is dropped because atoma does not know it.
 *   - A definition without `tier:` that still names `provider:`/`model:` is the shape
 *     every shipped definition had before tiers. It is passed through untouched, so a
 *     definition that has not moved yet keeps running until the shipped ones are
 *     converted. A per-agent override (`models.agents.<name>`) still applies to it, as
 *     it is the project's explicit word.
 *
 * ## Which API dialect
 *
 * `api: responses` asks for the provider's Responses variant (`orcarouter` becomes
 * `orcarouter-responses`), the only dialect whose tool results can carry an image, so an
 * agent with `vision: true` needs it. Absent, or `chat-completions`, the provider is the
 * plain one, and so it is for a provider that has no Responses variant. It is a separate axis from `tier`: the tier says how strong the model is,
 * this says how it is spoken to. `api:` is dropped from the composed text like `tier:`.
 *
 * ## Which provider
 *
 * `ATOMA_PROVIDER`, then the definition's own `provider:`, then the one provider whose
 * credential is set — the order the core uses for a run (`atoma run`). The last step
 * needs the credential-to-provider map below, a copy of what the core knows: it cannot
 * be asked, because the model has to be chosen before atoma starts. Where a credential
 * serves two providers (`openai`/`openai-responses`, likewise the routers) the plain
 * one is taken, as the core does; a project wanting the other sets `ATOMA_PROVIDER`.
 *
 * ## Which model
 *
 * The agent's own `model:` override, else the project's override for the tier (the
 * agent's own `tier:` override replaces the definition's), else the table's entry.
 * A provider or tier the table has no entry for stops the run before it starts, naming
 * which.
 */
import {
  PROVIDERS,
  type ModelOverrides,
  type ProviderName,
  type ProviderTable,
  type Tier,
  TIERS,
} from "./provider-models.ts";

export class ComposeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ComposeError";
  }
}

/** The provider each credential selects when it is the only one set. */
const PROVIDER_OF_CREDENTIAL: Readonly<Record<string, ProviderName>> = {
  OPENAI_API_KEY: "openai",
  OPENROUTER_API_KEY: "openrouter",
  ORCAROUTER_API_KEY: "orcarouter",
  ANTHROPIC_API_KEY: "anthropic",
  ATOMA_COPILOT_TOKEN: "github-copilot",
  CLAUDE_CODE_OAUTH_TOKEN: "claude-code",
  ANTIGRAVITY_OAUTH_TOKEN_FILE: "antigravity",
  CODEX_API_KEY: "codex",
};

export interface ComposeFacts {
  /** The agent's name: the key of `models.agents`, and `{agent}` in a header. */
  agent: string;
  /** `ATOMA_PROVIDER`, when it is set and not empty. */
  atomaProvider?: string;
  /** Names of the credentials this run holds. */
  credentials: readonly string[];
}

export interface Composed {
  text: string;
  provider: string;
  model: string;
  /** Where the model came from, for the log: a tier, an override, or the definition itself. */
  origin: string;
}

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---(\r?\n[\s\S]*)?$/;

export function composeAgentDefinition(
  definition: string,
  table: ProviderTable,
  overrides: ModelOverrides,
  facts: ComposeFacts,
): Composed {
  const split = FRONT_MATTER.exec(definition);
  if (!split) throw new ComposeError(`agent '${facts.agent}': the definition has no front matter`);
  const fields = Bun.YAML.parse(split[1]!) as Record<string, unknown> | null;
  if (fields === null || typeof fields !== "object") {
    throw new ComposeError(`agent '${facts.agent}': the front matter is not a mapping`);
  }
  const body = split[2] ?? "";

  const agentOverride = overrides.agents[facts.agent] ?? {};
  const tier = (agentOverride.tier ?? fields.tier) as Tier | undefined;
  const ownModel = agentOverride.model;

  const api = fields.api;
  if (api !== undefined && api !== "responses" && api !== "chat-completions") {
    throw new ComposeError(`agent '${facts.agent}': api '${String(api)}' is not one of responses, chat-completions`);
  }

  if (tier === undefined && ownModel === undefined) {
    if (api !== undefined) {
      throw new ComposeError(`agent '${facts.agent}': \`api:\` is composed with \`tier:\`, and this definition has none`);
    }
    // Not moved to tiers yet: nothing here to compose, atoma resolves it as it always did.
    return {
      text: definition,
      provider: facts.atomaProvider || stringOr(fields.provider, "(chosen by atoma)"),
      model: stringOr(fields.model, "(none)"),
      origin: "the definition's own model (no tier)",
    };
  }
  if (tier !== undefined && !(TIERS as readonly string[]).includes(tier)) {
    throw new ComposeError(`agent '${facts.agent}': tier '${tier}' is not one of ${TIERS.join(", ")}`);
  }

  const provider = withDialect(chooseProvider(fields, facts), api);
  const entry = table[provider];
  if (entry === undefined) {
    throw new ComposeError(
      `provider '${provider}' (agent '${facts.agent}') has no entry in providers.yaml, so there is no model to run`,
    );
  }

  let model: string;
  let origin: string;
  if (ownModel !== undefined) {
    model = ownModel;
    origin = `models.agents.${facts.agent}.model`;
  } else if (overrides.tiers[tier!] !== undefined) {
    model = overrides.tiers[tier!]!;
    origin = `models.tiers.${tier} (override)`;
  } else if (entry.models[tier!] !== undefined) {
    model = entry.models[tier!]!;
    origin = `providers.yaml ${provider}.${tier}`;
  } else {
    throw new ComposeError(
      `provider '${provider}' has no model for tier '${tier}' (agent '${facts.agent}'). ` +
        `Set models.tiers.${tier} or models.agents.${facts.agent}.model in config.yaml, or choose another provider with ATOMA_PROVIDER.`,
    );
  }

  const { tier: _tier, api: _api, ...rest } = fields;
  const headers = {
    ...Object.fromEntries(
      Object.entries(entry.extra_headers ?? {}).map(([k, v]) => [k, v.replaceAll("{agent}", facts.agent)]),
    ),
    ...(rest.extra_headers as Record<string, string> | undefined),
  };
  const body_ = { ...entry.extra_body, ...(rest.extra_body as Record<string, unknown> | undefined) };
  const composed: Record<string, unknown> = { ...rest, provider, model };
  if (Object.keys(headers).length > 0) composed.extra_headers = headers;
  if (Object.keys(body_).length > 0) composed.extra_body = body_;

  return { text: `---\n${Bun.YAML.stringify(composed, null, 2)}\n---${body}`, provider, model, origin };
}

function stringOr(value: unknown, fallback: string): string {
  return typeof value === "string" && value !== "" ? value : fallback;
}

/** The provider spoken to in the dialect asked for; the Responses names are `<provider>-responses`. */
function withDialect(provider: ProviderName, api: unknown): ProviderName {
  if (api !== "responses" || provider.endsWith("-responses")) return provider;
  const responses = `${provider}-responses`;
  // A provider with no Responses variant (the CLI ones, which carry tool-result images
  // themselves) is used as it is: refusing would make every vision agent unrunnable there.
  return (PROVIDERS as readonly string[]).includes(responses) ? (responses as ProviderName) : provider;
}

function chooseProvider(fields: Record<string, unknown>, facts: ComposeFacts): ProviderName {
  const named = facts.atomaProvider || (typeof fields.provider === "string" ? fields.provider : "");
  if (named !== "") {
    if (!(PROVIDERS as readonly string[]).includes(named)) {
      throw new ComposeError(`provider '${named}' is not one atoma knows (${PROVIDERS.join(", ")})`);
    }
    return named as ProviderName;
  }
  const selected = facts.credentials.filter((name) => name in PROVIDER_OF_CREDENTIAL);
  if (selected.length === 1) return PROVIDER_OF_CREDENTIAL[selected[0]!]!;
  const known = Object.keys(PROVIDER_OF_CREDENTIAL).join(", ");
  throw new ComposeError(
    selected.length === 0
      ? `no provider could be chosen: ATOMA_PROVIDER is not set and none of ${known} is. Add the secret for the provider to use.`
      : `no provider could be chosen: ${selected.join(", ")} are all set. Remove all but one, or set ATOMA_PROVIDER to the one to use.`,
  );
}
