  "@@LIST@@",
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
