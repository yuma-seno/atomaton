/**
 * write-imports.test.ts — who may import `gh.ts`'s writing calls.
 *
 * A write to GitHub belongs to a component under `adapters/github/ops/`, one per concept
 * (`docs/contributing/architecture.md`). Holding the import rather than the argv means a
 * write spelled a new way is caught like any other.
 *
 * The files that still import one are listed below, and the list only shrinks: a new
 * importer fails, and so does an entry that no longer imports.
 */
import { describe, expect, test } from "bun:test";
import { dirname, join } from "node:path";
import { codeOf, productionSources } from "./source-files.ts";

const GH = "src/adapters/github/gh.ts";
const COMPONENTS = "src/adapters/github/ops/";
const WRITERS = ["gh", "ghAs", "ghGraphql"];

const NOT_YET_MOVED = [
  "src/adapters/github/branch-placement.ts",
  "src/adapters/github/git-tags.ts",
  "src/adapters/github/issue-branches.ts",
  "src/adapters/github/link-cleanup.ts",
  "src/adapters/github/merge-execution.ts",
  "src/adapters/github/notify.ts",
  "src/adapters/github/participants.ts",
  "src/adapters/github/work-tree.ts",
  "src/adapters/post-merge.ts",
  "src/entrypoints/local/update.ts",
  "src/entrypoints/machinery/close-with-remove-branch.ts",
  "src/entrypoints/machinery/lib/follow-up-issue.ts",
  "src/entrypoints/machinery/lib/merge-queue-ports.ts",
  "src/entrypoints/machinery/lib/turn-labels.ts",
  "src/entrypoints/machinery/notify-new-release.ts",
  "src/entrypoints/machinery/patrol-runner-health.ts",
  "src/entrypoints/machinery/patrol-turns.ts",
  "src/entrypoints/machinery/prune-rescue-branches.ts",
  "src/entrypoints/machinery/reopen-if-branch-remains.ts",
  "src/entrypoints/machinery/report-config-findings.ts",
  "src/entrypoints/machinery/request-stop.ts",
  "src/entrypoints/machinery/update-atomaton.ts",
  "src/entrypoints/machinery/validate-pull-request.ts",
  "src/entrypoints/machinery/watch-for-stop.ts",
  "src/entrypoints/tools/lib/conclude-issue.ts",
  "src/entrypoints/tools/lib/dispatch-sub-agent.ts",
  "src/entrypoints/tools/mcp/lib/github-public/read.ts",
  "src/entrypoints/tools/mcp/lib/github/git.ts",
  "src/entrypoints/tools/mcp/lib/github/issues.ts",
  "src/entrypoints/tools/mcp/lib/github/plumbing.ts",
  "src/entrypoints/tools/mcp/lib/github/pr-read.ts",
  "src/entrypoints/tools/mcp/lib/github/pr-write.ts",
];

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
  const importers = productionSources()
    .filter((path) => !path.startsWith(COMPONENTS) && path !== GH)
    .filter(takesAWriter);

  test("gain no new importer outside the components", () => {
    const added = importers.filter((path) => !NOT_YET_MOVED.includes(path));
    expect(added, `write through a component in ${COMPONENTS} instead: ${added.join(", ")}`).toEqual([]);
  });

  test("have no leftover entry in the list", () => {
    const stale = NOT_YET_MOVED.filter((path) => !importers.includes(path));
    expect(stale, `drop these from NOT_YET_MOVED: ${stale.join(", ")}`).toEqual([]);
  });
});
