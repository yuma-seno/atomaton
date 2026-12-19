import { describe, expect, test } from "bun:test";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ModelsConfigError, selectRow } from "../../domain/machinery/models-config.ts";
import { readModelsConfig, readResolvedModels, writeDefinitionsForChecking } from "./models.ts";

// The tree a release ships as `.github/atomaton/`, as it sits in the source.
const SHIPPED = "src/content";

/** A runtime directory holding the shipped models file, as a release delivers it. */
function runtimeWithModels(): string {
  const runtime = mkdtempSync(join(tmpdir(), "models-runtime-"));
  cpSync(join(SHIPPED, "models.yaml"), join(runtime, "models.yaml"));
  return runtime;
}

/** `SHIPPED` without its `models.yaml`: a project that keeps none of its own. */
function treeWithoutModels(): string {
  const tree = mkdtempSync(join(tmpdir(), "models-tree-"));
  cpSync(SHIPPED, tree, { recursive: true });
  rmSync(join(tree, "models.yaml"));
  return tree;
}

describe("writeDefinitionsForChecking", () => {
  test("writes every shipped agent definition, each naming the first row's provider and model", () => {
    const out = mkdtempSync(join(tmpdir(), "models-check-"));
    try {
      const names = writeDefinitionsForChecking(SHIPPED, SHIPPED, out);
      const onDisk = readdirSync(join(SHIPPED, "agent-definitions"))
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.slice(0, -".md".length))
        .sort();
      expect(names).toEqual(onDisk);
      expect(readdirSync(out).sort()).toEqual(onDisk.map((n) => `${n}.md`));

      const config = readModelsConfig(join(SHIPPED, "models.yaml"));
      for (const name of names) {
        const row = config.agents[name]!.models[0]!;
        const composed = readFileSync(join(out, `${name}.md`), "utf8");
        // What atoma refused on the raw file: a frontmatter with no model.
        expect(composed, `${name}: composed definition names no model`).toContain(row.model);
        expect(composed, `${name}: composed definition names no provider`).toContain(row.provider);
      }
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });

  test("stops on a definition models.yaml does not cover, rather than leaving it unchecked", () => {
    const tree = mkdtempSync(join(tmpdir(), "models-tree-"));
    try {
      cpSync(SHIPPED, tree, { recursive: true });
      cpSync(join(tree, "agent-definitions", "engineer.md"), join(tree, "agent-definitions", "stray.md"));
      // The definition's own name is what models.yaml is keyed by.
      const stray = readFileSync(join(tree, "agent-definitions", "stray.md"), "utf8").replace(/^name: engineer$/m, "name: stray");
      writeFileSync(join(tree, "agent-definitions", "stray.md"), stray);
      expect(() => writeDefinitionsForChecking(tree, tree, join(tree, "out"))).toThrow(ModelsConfigError);
    } finally {
      rmSync(tree, { recursive: true, force: true });
    }
  });
});

describe("readResolvedModels", () => {
  test("a tree with no models.yaml of its own gets the shipped defaults, and says so", () => {
    const tree = treeWithoutModels();
    const runtime = runtimeWithModels();
    const logged: string[] = [];
    const original = console.error;
    console.error = (line: string) => logged.push(line);
    try {
      const { config, file } = readResolvedModels(tree, runtime);
      expect(file).toBe(join(runtime, "models.yaml"));
      expect(Object.keys(config.agents).length).toBeGreaterThan(0);
      expect(logged.join("\n")).toContain("shipped defaults");
    } finally {
      console.error = original;
      rmSync(tree, { recursive: true, force: true });
      rmSync(runtime, { recursive: true, force: true });
    }
  });

  test("with only CLAUDE_CODE_OAUTH_TOKEN, the shipped defaults resolve claude-code", () => {
    const tree = treeWithoutModels();
    const runtime = runtimeWithModels();
    try {
      const { config } = readResolvedModels(tree, runtime);
      expect(selectRow("engineer", config.agents.engineer!, ["CLAUDE_CODE_OAUTH_TOKEN"]).provider).toBe("claude-code");
    } finally {
      rmSync(tree, { recursive: true, force: true });
      rmSync(runtime, { recursive: true, force: true });
    }
  });

  test("a tree's own models.yaml is used whole; the shipped one contributes no rows", () => {
    const tree = treeWithoutModels();
    const runtime = runtimeWithModels();
    writeFileSync(join(tree, "models.yaml"), "agents:\n  only:\n    models: [{ provider: openai, model: m }]\n");
    try {
      const { config, file } = readResolvedModels(tree, runtime);
      expect(file).toBe(join(tree, "models.yaml"));
      expect(Object.keys(config.agents)).toEqual(["only"]);
    } finally {
      rmSync(tree, { recursive: true, force: true });
      rmSync(runtime, { recursive: true, force: true });
    }
  });

  test("no file of its own and a definition with no shipped row is an error naming the agent", () => {
    const tree = treeWithoutModels();
    const runtime = runtimeWithModels();
    try {
      const stray = readFileSync(join(tree, "agent-definitions", "engineer.md"), "utf8").replace(/^name: engineer$/m, "name: stray");
      writeFileSync(join(tree, "agent-definitions", "stray.md"), stray);
      expect(() => writeDefinitionsForChecking(tree, runtime, join(tree, "out"))).toThrow(/stray/);
    } finally {
      rmSync(tree, { recursive: true, force: true });
      rmSync(runtime, { recursive: true, force: true });
    }
  });
});
