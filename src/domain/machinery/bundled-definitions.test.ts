import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { composeAgentDefinition } from "./compose-agent-def.ts";
import { parseProviderTable } from "./provider-models.ts";

const content = join(import.meta.dir, "../../content");
const table = parseProviderTable(readFileSync(join(import.meta.dir, "../../entrypoints/providers.yaml"), "utf8"));
const none = { tiers: {}, agents: {} };

const FLASH = "deepseek/deepseek-v4.1-flash";
const GLM = "z-ai/glm-5.3-flash";
// What each shipped definition resolved to when it still named `provider:` and `model:`.
const orcarouterBefore: Record<string, [string, string]> = {
  architect: ["orcarouter", "anthropic/claude-sonnet-5.5"],
  atomaton: ["orcarouter", GLM],
  engineer: ["orcarouter-responses", FLASH],
  reviewer: ["orcarouter-responses", FLASH],
  designer: ["orcarouter-responses", FLASH],
  auditor: ["orcarouter-responses", FLASH],
  delegate: ["orcarouter", "orcarouter/free"],
  delegate_readonly: ["orcarouter", "orcarouter/free"],
  delegate_large: ["orcarouter", GLM],
  delegate_readonly_large: ["orcarouter", GLM],
};

const files: Record<string, string> = {};
for (const f of readdirSync(join(content, "agent-definitions"))) {
  files[f.replace(/\.md$/, "")] = join(content, "agent-definitions", f);
}
for (const d of readdirSync(join(content, "delegates"), { withFileTypes: true })) {
  if (d.isDirectory()) files[d.name] = join(content, "delegates", d.name, "agent.md");
}
const compose = (agent: string, provider: string, credential: string) =>
  composeAgentDefinition(readFileSync(files[agent]!, "utf8"), table, none, {
    agent,
    atomaProvider: provider,
    credentials: [credential],
  });
const fieldsOf = (text: string) => Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(text)![1]!) as Record<string, unknown>;

describe("the bundled definitions", () => {
  test("every definition names a tier and none names a provider, a model or request extras", () => {
    expect(Object.keys(files).sort()).toEqual(Object.keys(orcarouterBefore).sort());
    for (const [name, path] of Object.entries(files)) {
      const fields = fieldsOf(readFileSync(path, "utf8"));
      expect(["deep", "standard", "fast", "free"]).toContain(fields.tier as string);
      for (const key of ["provider", "model", "extra_headers", "extra_body"]) {
        expect([name, key, fields[key]]).toEqual([name, key, undefined]);
      }
    }
  });

  test("on OrcaRouter each one composes to the provider and model it was written with", () => {
    for (const [name, [provider, model]] of Object.entries(orcarouterBefore)) {
      const out = compose(name, "orcarouter", "ORCAROUTER_API_KEY");
      expect([name, out.provider, out.model]).toEqual([name, provider, model]);
      expect(fieldsOf(out.text).extra_headers).toEqual({ "X-OrcaRouter-Session-Id": `atomaton-${name}` });
    }
  });

  test("on a CLI provider, a Responses agent included, none carries extra_headers, which `atoma validate` refuses there", () => {
    for (const name of ["engineer", "architect"]) {
      const out = compose(name, "claude-code", "CLAUDE_CODE_OAUTH_TOKEN");
      expect(out.provider).toBe("claude-code");
      expect(fieldsOf(out.text).extra_headers).toBeUndefined();
      expect(fieldsOf(out.text).extra_body).toBeUndefined();
    }
  });
});
