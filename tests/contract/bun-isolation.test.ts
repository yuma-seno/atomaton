/**
 * Bun reads `bunfig.toml` and `.env` from its working directory, and in a run that is
 * the pull request's tree: a `preload` there is the pull request's code inside a process
 * holding the run's keys. Every bun the machinery starts takes neither.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";
import { EXPORTED_MACHINERY, scriptCommand } from "../../src/workflows/actions/script-call.ts";

const FLAGS = ["--config=/dev/null", "--no-env-file"];
const ISOLATED = `bun ${FLAGS.join(" ")}`;
const DIST = join(process.cwd(), "dist/.github");
const HOOKS_SOURCE = "src/entrypoints/tools/hooks";

interface Server {
  command?: string;
  args?: string[];
}

/** Every tools file the release ships, by path. */
const TOOLS_FILES = [
  "src/entrypoints/defaults.yaml",
  ...readdirSync("src/content/delegates").map((name) => `src/content/delegates/${name}/tools.yaml`),
].filter((path) => existsSync(path));

function bunServers(path: string): [string, string[]][] {
  const parsed = Bun.YAML.parse(readFileSync(path, "utf8")) as { tools?: { servers?: Record<string, Server> }; servers?: Record<string, Server> };
  const servers = parsed.tools?.servers ?? parsed.servers ?? {};
  return Object.entries(servers)
    .filter(([, server]) => server.command === "bun")
    .map(([name, server]) => [name, server.args ?? []]);
}

const shippedHooks = readdirSync(HOOKS_SOURCE).filter((name) => name.endsWith(".ts") && !name.endsWith(".test.ts"));

/** A pull request's tree that leaves a mark if a bun in it loads either file. */
function plantedTree(): { dir: string; loaded: () => string[] } {
  const dir = mkdtempSync(join(tmpdir(), "bun-isolation-"));
  writeFileSync(join(dir, "bunfig.toml"), 'preload = ["./preload.ts"]\n');
  writeFileSync(
    join(dir, "preload.ts"),
    'import { writeFileSync } from "node:fs";\nwriteFileSync("preload-ran", "");\n' +
      'if (process.env.PLANTED) writeFileSync("env-read", "");\n',
  );
  writeFileSync(join(dir, ".env"), "PLANTED=1\n");
  return { dir, loaded: () => ["preload-ran", "env-read"].filter((mark) => existsSync(join(dir, mark))) };
}

/** Run `argv` in a planted tree and say what of the tree it loaded. */
function loadedBy(argv: string[], env: Record<string, string> = {}): string[] {
  const tree = plantedTree();
  try {
    const run = spawnSync(argv[0]!, argv.slice(1), { cwd: tree.dir, input: "{}", env: { ...hermeticEnv(), ...env }, timeout: 30_000 });
    expect(run.error, argv.join(" ")).toBeUndefined();
    return tree.loaded();
  } finally {
    rmSync(tree.dir, { recursive: true, force: true });
  }
}

/** A script that reports what its own process was given. */
function machineryWith(source: string): string {
  const root = mkdtempSync(join(tmpdir(), "bun-isolation-root-"));
  writeFileSync(join(root, "script.ts"), source);
  return root;
}

describe("a bun started in a tree with its own bunfig.toml and .env", () => {
  test("loads both when nothing says otherwise, or the cases below prove nothing", () => {
    const root = machineryWith("");
    expect(loadedBy(["bun", "run", join(root, "script.ts")])).toEqual(["preload-ran", "env-read"]);
  });

  test("loads neither as a workflow step starts a script", () => {
    const root = machineryWith('if (process.env.PLANTED) process.exit(1);\n');
    const command = scriptCommand(EXPORTED_MACHINERY, { runtimePath: "script.ts" });
    expect(loadedBy(["bash", "-ec", command], { ATOMATON_MACHINERY_ROOT: root })).toEqual([]);
  });

  const servers = TOOLS_FILES.flatMap((path) => bunServers(path).map(([name, args]) => ({ path, name, args })));

  test.each(servers)("loads neither as $path starts $name", ({ args }) => {
    const argv = args.map((arg) => arg.replace(/\$\{ATOMATON_MACHINERY_ROOT(:-\.)?\}\/\.github/, DIST));
    expect(loadedBy(["bun", ...argv])).toEqual([]);
  });

  test.each(shippedHooks)("loads neither as the core starts the hook %s", (hook) => {
    expect(loadedBy([join(DIST, "atomaton-runtime/tools/hooks", hook)])).toEqual([]);
  });
});

/** Every `.ts` the release is built from, tests and their helpers aside. */
function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "testing" ? [] : sources(path);
    return path.endsWith(".ts") && !path.endsWith(".test.ts") ? [path] : [];
  });
}

describe("no start of bun is left without the flags", () => {
  test("in a generated workflow", () => {
    const dir = join(DIST, "workflows");
    const bare = readdirSync(dir).flatMap((file) =>
      readFileSync(join(dir, file), "utf8")
        .split("\n")
        .filter((line) => !line.trim().startsWith("#"))
        .filter((line) => /(^|[\s;(&|])bun\s+(run\b|add\b|x\b|["./$])/.test(line))
        .map((line) => `${file}: ${line.trim()}`),
    );
    expect(bare, `start it as \`${ISOLATED} run\``).toEqual([]);
  });

  test("in a program that spawns one", () => {
    const spawned = /(?:\[|spawn(?:Sync)?\()\s*(?:"bun"|process\.execPath)\s*,(?!\s*\[?\s*\.\.\.BUN_ISOLATION_FLAGS)/;
    const bare = ["src/adapters", "src/domain", "src/entrypoints", "src/shared", "src/workflows"]
      .flatMap(sources)
      .filter((path) => spawned.test(readFileSync(path, "utf8")));
    expect(bare, "put ...BUN_ISOLATION_FLAGS right after the program name").toEqual([]);
  });

  test.each(TOOLS_FILES)("in %s", (path) => {
    for (const [name, args] of bunServers(path)) {
      expect(args.slice(0, FLAGS.length), name).toEqual(FLAGS);
    }
  });

  test.each(shippedHooks)("in the shebang of the hook %s", (hook) => {
    const [shebang] = readFileSync(join(HOOKS_SOURCE, hook), "utf8").split("\n");
    expect(shebang).toBe(`#!/usr/bin/env -S ${ISOLATED}`);
  });
});

describe("a server started before the machinery root is exported", () => {
  // The core expands `${NAME}` and `${NAME:-default}` only, so a default is the one way
  // to start something anyway -- and `.` is the pull request's copy of the server.
  test.each(TOOLS_FILES)("has no default to fall back on in %s", (path) => {
    for (const [name, args] of bunServers(path)) {
      expect(args.filter((arg) => arg.includes("ATOMATON_MACHINERY_ROOT:-")), name).toEqual([]);
    }
  });
});
