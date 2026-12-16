import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CONFIG_READER_RUNS_ON, runsOn, type RunnerKind } from "../../src/workflows/actions/runs-on.ts";

/** Evaluates the one expression shape `runsOn` emits, with GitHub's `&&`/`||` semantics. */
function evaluate(kind: RunnerKind, ctx: { priv: boolean; vars: Record<string, string> }): unknown {
  const expr = runsOn(kind).replace(/^\$\{\{ fromJSON\(/, "").replace(/\) \}\}$/, "");
  const vars = new Proxy(ctx.vars, { get: (t, k) => t[k as string] ?? "" });
  // GitHub's `||`/`&&` return an operand, and empty string is falsey, as in JS.
  const value = new Function("github", "vars", `return (${expr});`)({ event: { repository: { private: ctx.priv } } }, vars);
  return JSON.parse(value as string);
}

const HOSTED = ["ubuntu-latest"];
const SELF = '["self-hosted","linux","runpool"]';

describe("runs-on selection by repository variable", () => {
  test("no workflow source names a runner literally except the config-reading jobs", () => {
    const dir = join(import.meta.dir, "../../src/workflows");
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".wac.ts"))) {
      const text = readFileSync(join(dir, file), "utf8");
      expect(text.match(/"runs-on":\s*"[^"]*"/g) ?? [], `${file} has a literal runs-on`).toEqual([]);
      for (const line of text.split("\n").filter((l) => /^\s*"runs-on":/.test(l))) {
        expect(/"runs-on":\s*(runsOn\(|CONFIG_READER_RUNS_ON|"\$\{\{ fromJSON\(matrix)/.test(line), `${file}: ${line}`).toBe(true);
      }
    }
    expect(CONFIG_READER_RUNS_ON).toBe("ubuntu-latest");
  });

  test("every generated job's runs-on is the runsOn expression, bar the config readers and matrix jobs", () => {
    const dist = join(import.meta.dir, "../../dist/.github/workflows");
    let files: string[] = [];
    try {
      files = readdirSync(dist).filter((f) => f.startsWith("atomaton-") && f.endsWith(".yml"));
    } catch {
      return; // not synthesised in this checkout; the source test above still holds
    }
    for (const file of files) {
      const text = readFileSync(join(dist, file), "utf8");
      for (const m of text.matchAll(/^\s+runs-on:\s*(.*)$/gm)) {
        const value = (m[1] ?? "").trim();
        const ok = value.includes("github.event.repository.private") || value.includes("matrix.runs_on") || value === "ubuntu-latest";
        expect(ok, `${file}: ${value}`).toBe(true);
        if (value === "ubuntu-latest") expect(["atomaton-check.yml", "atomaton-deploy.yml"], file).toContain(file);
      }
    }
  });

  for (const kind of ["default", "agent", "watch"] as const) {
    test(`${kind}: unset evaluates to ubuntu-latest, private or public`, () => {
      expect(evaluate(kind, { priv: true, vars: {} })).toEqual(HOSTED);
      expect(evaluate(kind, { priv: false, vars: {} })).toEqual(HOSTED);
    });
    test(`${kind}: a public repository never reads the variables`, () => {
      expect(
        evaluate(kind, { priv: false, vars: { ATOMATON_RUNS_ON: SELF, ATOMATON_RUNS_ON_AGENT: SELF, ATOMATON_RUNS_ON_WATCH: SELF } }),
      ).toEqual(HOSTED);
    });
    test(`${kind}: a private repository takes ATOMATON_RUNS_ON`, () => {
      expect(evaluate(kind, { priv: true, vars: { ATOMATON_RUNS_ON: SELF } })).toEqual(["self-hosted", "linux", "runpool"]);
    });
  }

  test("agent and watch prefer their own variable; default ignores them", () => {
    const vars = { ATOMATON_RUNS_ON: SELF, ATOMATON_RUNS_ON_AGENT: '["a"]', ATOMATON_RUNS_ON_WATCH: '["w"]' };
    expect(evaluate("agent", { priv: true, vars })).toEqual(["a"]);
    expect(evaluate("watch", { priv: true, vars })).toEqual(["w"]);
    expect(evaluate("default", { priv: true, vars })).toEqual(["self-hosted", "linux", "runpool"]);
  });
});
