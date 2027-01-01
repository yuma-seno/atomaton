import { describe, expect, test } from "bun:test";
import {
  ModelsConfigError,
  SelectionError,
  composeDefinition,
  definitionProblems,
  isFree,
  parseModelsConfig,
  selectRow,
  type DefinitionFile,
} from "./models-config.ts";

const parse = (text: string) => parseModelsConfig(text);
const problemsOf = (text: string): string[] => {
  try {
    parse(text);
  } catch (e) {
    return (e as ModelsConfigError).problems;
  }
  return [];
};

const OK = `
agents:
  designer:
    vision: true
    models:
      - { provider: claude-code, model: sonnet, context_limit: 200000 }
      - { provider: orcarouter, model: z-ai/glm-5.3-flash, api: responses, extra_headers: { X-S: a } }
  delegate:
    models:
      - { provider: orcarouter, model: orcarouter/free }
`;

const def = (name: string, front: string): DefinitionFile => ({
  name,
  path: `agent-definitions/${name}.md`,
  kind: "agent",
  text: `---\nname: ${name}\ndescription: d\n${front}---\nbody\n`,
});

describe("parseModelsConfig", () => {
  test("reads a valid file, vision defaulting to false", () => {
    const config = parse(OK);
    expect(config.agents.designer!.vision).toBe(true);
    expect(config.agents.delegate!.vision).toBe(false);
    expect(config.agents.designer!.models).toHaveLength(2);
  });

  test("rejects an unknown field, an unknown provider, an empty model name and an empty list", () => {
    expect(problemsOf("agents:\n  a:\n    tier: fast\n    models: [{ provider: codex, model: x }]")).not.toEqual([]);
    expect(problemsOf("agents:\n  a:\n    models: [{ provider: nope, model: x }]")).not.toEqual([]);
    expect(problemsOf("agents:\n  a:\n    models: [{ provider: codex, model: x, alias: y }]")).not.toEqual([]);
    expect(problemsOf('agents:\n  a:\n    models: [{ provider: codex, model: " " }]').join()).toContain("model name cannot be empty");
    expect(problemsOf("agents:\n  a:\n    models: []").join()).toContain("list cannot be empty");
    expect(problemsOf("agents: {}\nproviders: {}")).not.toEqual([]);
  });

  test("rejects a provider listed twice in one list", () => {
    const text = "agents:\n  a:\n    models:\n      - { provider: codex, model: x }\n      - { provider: codex, model: y }";
    expect(problemsOf(text).join()).toContain("listed twice");
  });

  test("rejects extra_headers and extra_body on an ACP provider only", () => {
    for (const provider of ["claude-code", "codex", "antigravity"]) {
      expect(problemsOf(`agents:\n  a:\n    models: [{ provider: ${provider}, model: x, extra_headers: { A: b } }]`)).not.toEqual([]);
      expect(problemsOf(`agents:\n  a:\n    models: [{ provider: ${provider}, model: x, extra_body: { a: 1 } }]`)).not.toEqual([]);
    }
    expect(problemsOf("agents:\n  a:\n    models: [{ provider: openai, model: x, extra_body: { a: 1 } }]")).toEqual([]);
  });

  test("reports every problem at once", () => {
    expect(problemsOf("agents:\n  a:\n    models: []\n  b:\n    models: [{ provider: nope, model: x }]").length).toBe(2);
  });
});

describe("definitionProblems", () => {
  const config = parse(OK);

  test("is quiet when every definition has an entry and no selection field", () => {
    expect(definitionProblems(config, [def("designer", ""), def("delegate", "")])).toEqual([]);
  });

  test("names a definition with no entry and an entry with no definition", () => {
    const problems = definitionProblems(config, [def("designer", ""), def("engineer", "")]);
    expect(problems.join("\n")).toContain("agent-definitions/engineer.md has no entry");
    expect(problems.join("\n")).toContain("entry for 'delegate'");
  });

  test("prints pasteable models.yaml for a definition that still selects", () => {
    const stale = def(
      "designer",
      "provider: orcarouter-responses\nmodel: a/b\ncontext_limit: 1000\nvision: true\nextra_headers:\n  X-S: s\n",
    );
    const [problem] = definitionProblems(config, [stale, def("delegate", "")]);
    expect(problem).toContain("`provider`");
    const pasted = problem!.slice(problem!.indexOf("agents:"));
    const row = parse(pasted).agents.designer!;
    expect(row.vision).toBe(true);
    expect(row.models).toEqual([
      { provider: "orcarouter", model: "a/b", context_limit: 1000, api: "responses", extra_headers: { "X-S": "s" } },
    ]);
  });

  test("flags every retired field", () => {
    const stale = def("designer", "tier: fast\napi: responses\nextra_body: { a: 1 }\n");
    const [problem] = definitionProblems(config, [stale, def("delegate", "")]);
    for (const key of ["tier", "api", "extra_body"]) expect(problem).toContain(`\`${key}\``);
  });
});

describe("selectRow", () => {
  const { designer } = parse(OK).agents;

  test("takes the first row whose provider has its secret", () => {
    expect(selectRow("designer", designer!, ["CLAUDE_CODE_OAUTH_TOKEN", "ORCAROUTER_API_KEY"]).provider).toBe("claude-code");
    expect(selectRow("designer", designer!, ["ORCAROUTER_API_KEY"]).provider).toBe("orcarouter");
  });

  test("accepts either CODEX_API_KEY or CODEX_AUTH_JSON for codex", () => {
    const codexAgent = parse("agents:\n  a:\n    models:\n      - { provider: codex, model: gpt-5.4 }\n").agents.a!;
    expect(selectRow("a", codexAgent, ["CODEX_API_KEY"]).provider).toBe("codex");
    expect(selectRow("a", codexAgent, ["CODEX_AUTH_JSON"]).provider).toBe("codex");
  });

  test("stops with the agent, the listed providers and the secrets that are set when none matches", () => {
    try {
      selectRow("designer", designer!, ["OPENAI_API_KEY"]);
      throw new Error("expected a SelectionError");
    } catch (e) {
      expect(e).toBeInstanceOf(SelectionError);
      const message = (e as Error).message;
      expect(message).toContain("designer");
      expect(message).toContain("claude-code");
      expect(message).toContain("orcarouter");
      expect(message).toContain("OPENAI_API_KEY");
    }
  });
});

describe("isFree", () => {
  test("is the model name ending /free", () => {
    expect(isFree({ provider: "orcarouter", model: "orcarouter/free" })).toBe(true);
    expect(isFree({ provider: "orcarouter", model: "z-ai/glm-5.3-flash" })).toBe(false);
  });
});

describe("composeDefinition", () => {
  const source = def("designer", "mcp_servers: [files]\n");

  test("writes the row and vision into the definition and keeps the body", () => {
    const row = { provider: "orcarouter" as const, model: "m/x", api: "responses" as const, context_limit: 5, extra_headers: { A: "b" } };
    const text = composeDefinition(source, true, row);
    const fields = Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(text)![1]!) as Record<string, unknown>;
    expect(fields).toMatchObject({
      name: "designer",
      provider: "orcarouter-responses",
      model: "m/x",
      vision: true,
      context_limit: 5,
      extra_headers: { A: "b" },
      mcp_servers: ["files"],
    });
    expect(fields.api).toBeUndefined();
    expect(text.endsWith("---\nbody\n")).toBe(true);
  });

  test("keeps the plain provider when the row names no Responses dialect or the provider has none", () => {
    const plain = Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(composeDefinition(source, false, { provider: "orcarouter", model: "m" }))![1]!) as Record<string, unknown>;
    expect(plain.provider).toBe("orcarouter");
    const cli = Bun.YAML.parse(/^---\n([\s\S]*?)\n---/.exec(composeDefinition(source, false, { provider: "claude-code", model: "m", api: "responses" }))![1]!) as Record<string, unknown>;
    expect(cli.provider).toBe("claude-code");
    expect(cli.vision).toBe(false);
  });
});
