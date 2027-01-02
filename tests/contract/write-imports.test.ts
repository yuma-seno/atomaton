/**
 * write-imports.test.ts — who may import `gh.ts`'s writing calls.
 *
 * A write to GitHub belongs to a component under `adapters/github/ops/`, one per concept
 * (`docs/contributing/architecture.md`). Holding the import rather than the argv means a
 * write spelled a new way is caught like any other.
 */
import { describe, expect, test } from "bun:test";
import { dirname, join } from "node:path";
import { codeOf, productionSources } from "./source-files.ts";

const GH = "src/adapters/github/gh.ts";
const COMPONENTS = "src/adapters/github/ops/";
const WRITERS = ["gh", "ghAs", "ghGraphql", "ghWithStdin"];

/** Whether `source` can reach a writing call: named, the whole namespace, or a re-export. */
function takesAWriter(path: string): boolean {
  const code = codeOf(path);
  const toGh = (specifier: string): boolean => join(dirname(path), specifier).replaceAll("\\", "/") === GH;

  // `import(...)` hands over every export, whatever is read off it.
  if ([...code.matchAll(/\bimport\(\s*["']([^"']+)["']\s*\)\s*(?!\.[A-Z])/g)].some((m) => toGh(m[1]!))) return true;

  const statements = code.matchAll(/^(?:import|export)\s+(type\s+)?([\w*\s{},]*?)\s*from\s*["']([^"']+)["']/gm);
  return [...statements].some(([, typeOnly, clause, specifier]) => {
    if (typeOnly !== undefined || !toGh(specifier!)) return false;
    if (clause!.includes("*")) return true;
    const names = clause!.replace(/[{}]/g, "").split(",");
    return names.some((name) => WRITERS.includes(name.trim().split(/\s+as\s+/)[0]!));
  });
}

describe("gh.ts's writing calls", () => {
  test("are imported only by the components", () => {
    const offenders = productionSources()
      .filter((path) => !path.startsWith(COMPONENTS) && path !== GH)
      .filter(takesAWriter);
    expect(offenders, `write through a component in ${COMPONENTS} instead: ${offenders.join(", ")}`).toEqual([]);
  });

  // Without this, a scan that stopped recognising an import would pass on nothing.
  test("are seen by the scan in a component that imports one", () => {
    expect(takesAWriter(`${COMPONENTS}issue.ts`)).toBe(true);
  });
});
