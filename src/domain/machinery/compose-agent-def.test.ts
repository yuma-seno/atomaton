import { describe, expect, test } from "bun:test";
import { ComposeError, composeAgentDefinition } from "./compose-agent-def.ts";
import type { ModelOverrides, ProviderTable } from "./provider-models.ts";

const table: ProviderTable = {
  orcarouter: {
    models: { deep: "o/deep", standard: "o/std", fast: "o/fast", free: "orcarouter/free" },
    extra_headers: { "X-Session": "atomaton-{agent}" },
  },
  "orcarouter-responses": {
    models: { deep: "o/deep", standard: "o/std", fast: "o/fast", free: "orcarouter/free" },
    extra_headers: { "X-Session": "atomaton-{agent}" },
  },
  openai: { models: { deep: "gpt-deep" } },
  "claude-code": { models: { deep: "opus", standard: "sonnet" } },
};
const none: ModelOverrides = { tiers: {}, agents: {} };
const def = (front: string) => `---\nname: engineer\n${front}\nknows_about:\n  - reviewer\n---\nBody text.\n`;
const parsed = (text: string) =>
  Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(text)![1]!) as Record<string, unknown>;

describe("composing an agent definition", () => {
  test("one credential chooses the provider, and the tier chooses the model", () => {
    const out = composeAgentDefinition(def("tier: standard"), table, none, {
      agent: "engineer",
      credentials: ["ORCAROUTER_API_KEY"],
    });
    expect([out.provider, out.model]).toEqual(["orcarouter", "o/std"]);
    const fields = parsed(out.text);
    expect(fields.tier).toBeUndefined();
    expect(fields.provider).toBe("orcarouter");
    expect(fields.model).toBe("o/std");
    expect(fields.extra_headers).toEqual({ "X-Session": "atomaton-engineer" });
    expect(fields.knows_about).toEqual(["reviewer"]);
    expect(out.text.endsWith("---\nBody text.\n")).toBe(true);
  });

  test("several credentials need ATOMA_PROVIDER, and with it the named provider is used", () => {
    const facts = { agent: "engineer", credentials: ["ORCAROUTER_API_KEY", "CLAUDE_CODE_OAUTH_TOKEN"] };
    expect(() => composeAgentDefinition(def("tier: deep"), table, none, facts)).toThrow(
      /ORCAROUTER_API_KEY, CLAUDE_CODE_OAUTH_TOKEN are all set.*ATOMA_PROVIDER/,
    );
    const out = composeAgentDefinition(def("tier: deep"), table, none, { ...facts, atomaProvider: "claude-code" });
    expect([out.provider, out.model]).toEqual(["claude-code", "opus"]);
  });

  test("no credential and no ATOMA_PROVIDER stops with the choices", () => {
    expect(() =>
      composeAgentDefinition(def("tier: deep"), table, none, { agent: "engineer", credentials: [] }),
    ).toThrow(/none of .*ORCAROUTER_API_KEY/);
  });

  test("a provider missing from the table names the provider", () => {
    expect(() =>
      composeAgentDefinition(def("tier: deep"), table, none, {
        agent: "engineer",
        credentials: [],
        atomaProvider: "anthropic",
      }),
    ).toThrow("provider 'anthropic' (agent 'engineer') has no entry in providers.yaml");
  });

  test("a tier the provider has no model for names the provider and the tier", () => {
    expect(() =>
      composeAgentDefinition(def("tier: fast"), table, none, {
        agent: "reviewer",
        credentials: ["CLAUDE_CODE_OAUTH_TOKEN"],
      }),
    ).toThrow("provider 'claude-code' has no model for tier 'fast' (agent 'reviewer')");
  });

  test("a tier override replaces the table's model for every agent", () => {
    const out = composeAgentDefinition(def("tier: fast"), table, { tiers: { fast: "mine/fast" }, agents: {} }, {
      agent: "engineer",
      credentials: ["ORCAROUTER_API_KEY"],
    });
    expect(out.model).toBe("mine/fast");
  });

  test("an override can fill a tier the table lacks", () => {
    const out = composeAgentDefinition(def("tier: fast"), table, { tiers: { fast: "sonnet" }, agents: {} }, {
      agent: "engineer",
      credentials: ["CLAUDE_CODE_OAUTH_TOKEN"],
    });
    expect(out.model).toBe("sonnet");
  });

  test("an agent override moves one agent to another tier, or to a model outright", () => {
    const facts = { credentials: ["ORCAROUTER_API_KEY"] };
    const byTier = composeAgentDefinition(def("tier: standard"), table, { tiers: {}, agents: { engineer: { tier: "deep" } } }, {
      ...facts,
      agent: "engineer",
    });
    expect(byTier.model).toBe("o/deep");
    const byModel = composeAgentDefinition(def("tier: standard"), table, { tiers: { standard: "t/x" }, agents: { engineer: { model: "a/b" } } }, {
      ...facts,
      agent: "engineer",
    });
    expect(byModel.model).toBe("a/b");
    const other = composeAgentDefinition(def("tier: standard"), table, { tiers: {}, agents: { engineer: { model: "a/b" } } }, {
      ...facts,
      agent: "reviewer",
    });
    expect(other.model).toBe("o/std");
  });

  test("a definition without a tier keeps its own provider and model untouched", () => {
    const legacy = def("provider: claude-code\nmodel: sonnet");
    const out = composeAgentDefinition(legacy, table, none, { agent: "engineer", credentials: [] });
    expect(out.text).toBe(legacy);
    expect([out.provider, out.model]).toEqual(["claude-code", "sonnet"]);
  });

  test("an agent override still applies to a definition without a tier", () => {
    const out = composeAgentDefinition(def("provider: claude-code\nmodel: sonnet"), table, { tiers: {}, agents: { engineer: { model: "opus" } } }, {
      agent: "engineer",
      credentials: [],
    });
    expect(parsed(out.text).model).toBe("opus");
  });
});

test("ComposeError is an Error with a name", () => {
  expect(new ComposeError("x").name).toBe("ComposeError");
});

describe("the API dialect", () => {
  const facts = { agent: "engineer", credentials: ["ORCAROUTER_API_KEY"] };

  test("`api: responses` with a tier resolves to the Responses provider and the tier's model", () => {
    const out = composeAgentDefinition(def("api: responses\ntier: standard"), table, none, facts);
    expect([out.provider, out.model]).toEqual(["orcarouter-responses", "o/std"]);
    const fields = parsed(out.text);
    expect(fields.provider).toBe("orcarouter-responses");
    expect(fields.api).toBeUndefined();
    expect(fields.tier).toBeUndefined();
    expect(fields.extra_headers).toEqual({ "X-Session": "atomaton-engineer" });
  });

  test("the same result as pinning the provider and model by hand, which is how the bundled agents run today", () => {
    const composed = composeAgentDefinition(def("api: responses\ntier: standard"), table, none, facts);
    const pinned = composeAgentDefinition(def("provider: orcarouter-responses\nmodel: o/std"), table, none, facts);
    expect([composed.provider, composed.model]).toEqual([pinned.provider, pinned.model]);
  });

  test("without `api`, or with chat-completions, the plain provider is used", () => {
    for (const front of ["tier: standard", "api: chat-completions\ntier: standard"]) {
      expect(composeAgentDefinition(def(front), table, none, facts).provider).toBe("orcarouter");
    }
  });

  test("a provider with no Responses variant is used as it is", () => {
    const out = composeAgentDefinition(def("api: responses\ntier: deep"), table, none, {
      ...facts,
      atomaProvider: "claude-code",
    });
    expect([out.provider, out.model]).toEqual(["claude-code", "opus"]);
  });

  test("an unknown api value is refused", () => {
    expect(() => composeAgentDefinition(def("api: grpc\ntier: deep"), table, none, facts)).toThrow(/api 'grpc'/);
  });

  test("`api` with no tier is refused rather than left for atoma to reject", () => {
    expect(() => composeAgentDefinition(def("api: responses\nprovider: orcarouter\nmodel: x"), table, none, facts)).toThrow(
      /api:.*tier/,
    );
  });
});

describe("the free tier", () => {
  test("`tier: free` resolves to the table's free model", () => {
    const out = composeAgentDefinition(def("tier: free"), table, none, { agent: "delegate", credentials: ["ORCAROUTER_API_KEY"] });
    expect([out.provider, out.model]).toEqual(["orcarouter", "orcarouter/free"]);
  });
});
