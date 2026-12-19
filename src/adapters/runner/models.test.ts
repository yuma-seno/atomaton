import { describe, expect, test } from "bun:test";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ModelsConfigError } from "../../domain/machinery/models-config.ts";
import { readModelsConfig, writeDefinitionsForChecking } from "./models.ts";

// The tree a release ships as `.github/atomaton/`, as it sits in the source.
const SHIPPED = "src/content";

describe("writeDefinitionsForChecking", () => {
  test("writes every shipped agent definition, each naming the first row's provider and model", () => {
    const out = mkdtempSync(join(tmpdir(), "models-check-"));
    try {
      const names = writeDefinitionsForChecking(SHIPPED, out);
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
      expect(() => writeDefinitionsForChecking(tree, join(tree, "out"))).toThrow(ModelsConfigError);
    } finally {
      rmSync(tree, { recursive: true, force: true });
    }
  });
});
