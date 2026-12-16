import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PROVIDERS_FILE, sourceOf } from "./machinery-layout.ts";
import { ProviderModelsError, parseModelOverrides, parseProviderTable } from "./provider-models.ts";

const shipped = readFileSync(join(process.cwd(), "src", sourceOf(PROVIDERS_FILE)), "utf8");

function problemsOf(fn: () => unknown): string {
  try {
    fn();
  } catch (e) {
    expect(e).toBeInstanceOf(ProviderModelsError);
    return (e as ProviderModelsError).problems.join("\n");
  }
  throw new Error("expected a ProviderModelsError");
}

describe("the shipped provider table", () => {
  const table = parseProviderTable(shipped);

  test("reads, with OrcaRouter's session header on both its providers", () => {
    for (const name of ["orcarouter", "orcarouter-responses"] as const) {
      expect(table[name]?.models.deep).toBeTruthy();
      expect(table[name]?.extra_headers?.["X-OrcaRouter-Session-Id"]).toContain("{agent}");
    }
  });

  test("no provider other than OrcaRouter carries its header, so CLI providers validate", () => {
    expect(table["claude-code"]?.extra_headers).toBeUndefined();
  });
});

describe("the provider table's format", () => {
  test("refuses a tier it does not know", () => {
    expect(problemsOf(() => parseProviderTable("openai:\n  models:\n    smart: gpt\n"))).toContain("smart");
  });

  test("refuses an empty model name", () => {
    expect(problemsOf(() => parseProviderTable('openai:\n  models:\n    deep: ""\n'))).toContain("empty");
  });

  test("refuses a provider the core does not have", () => {
    expect(problemsOf(() => parseProviderTable("openia:\n  models: {}\n"))).toContain("openia");
  });

  test("refuses a field nobody reads", () => {
    expect(problemsOf(() => parseProviderTable("openai:\n  models: {}\n  extra_header: {}\n"))).toContain("extra_header");
  });

  test("accepts a provider with no model for a tier; the caller that needs it refuses", () => {
    expect(parseProviderTable("openai:\n  models:\n    deep: gpt\n").openai?.models.fast).toBeUndefined();
  });

  test("names every problem at once", () => {
    const text = problemsOf(() => parseProviderTable('openai:\n  models:\n    smart: a\n    deep: ""\n'));
    expect(text).toContain("smart");
    expect(text).toContain("empty");
  });

  test("refuses text that is not YAML", () => {
    expect(problemsOf(() => parseProviderTable("a: [unclosed"))).toContain("YAML");
  });
});

describe("a project's model overrides", () => {
  test("no section means no overrides", () => {
    expect(parseModelOverrides(undefined)).toEqual({ tiers: {}, agents: {} });
  });

  test("reads a tier and an agent, by tier or by model", () => {
    expect(
      parseModelOverrides({
        tiers: { fast: "a/b" },
        agents: { engineer: { tier: "deep" }, reviewer: { model: "c/d" } },
      }),
    ).toEqual({
      tiers: { fast: "a/b" },
      agents: { engineer: { tier: "deep" }, reviewer: { model: "c/d" } },
    });
  });

  test("refuses an unknown tier, in either place", () => {
    expect(problemsOf(() => parseModelOverrides({ tiers: { smart: "a" } }))).toContain("smart");
    expect(problemsOf(() => parseModelOverrides({ agents: { engineer: { tier: "smart" } } }))).toContain("tier");
  });

  test("refuses an empty model, in either place", () => {
    expect(problemsOf(() => parseModelOverrides({ tiers: { fast: " " } }))).toContain("empty");
    expect(problemsOf(() => parseModelOverrides({ agents: { engineer: { model: "" } } }))).toContain("empty");
  });

  test("refuses an agent entry that overrides nothing, and a misspelt key", () => {
    expect(problemsOf(() => parseModelOverrides({ agents: { engineer: {} } }))).toContain("tier");
    expect(problemsOf(() => parseModelOverrides({ tier: {} }))).toContain("tier");
  });
});

describe("the shipped table's free tier", () => {
  test("OrcaRouter's free tier is `orcarouter/free`", () => {
    const table = parseProviderTable(shipped);
    expect(table.orcarouter?.models.free).toBe("orcarouter/free");
    expect(table["orcarouter-responses"]?.models.free).toBe("orcarouter/free");
  });
});
