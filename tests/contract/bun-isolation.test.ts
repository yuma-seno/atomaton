/**
 * Bun reads `bunfig.toml` and `.env` from its working directory, and in a run that is
 * the pull request's tree: a `preload` there is the pull request's code inside a process
 * holding the run's keys. Every bun the machinery starts takes neither.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { BUN_ISOLATION_FLAGS } from "../../src/domain/machinery/bun-isolation.ts";
import { fakeGhEnv } from "../../src/entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv, scriptPath } from "../../src/entrypoints/machinery/testing/harness.ts";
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

/**
 * The programs that start a second bun themselves. Each is started here with the flags, so
 * a mark left in the tree is the child's.
 */
describe("a bun the machinery's own program starts", () => {
  const BREAKING = "Done.\n\n/engineer\n\n@alice, your call.";
  const session = (...said: string[]) =>
    JSON.stringify({ messages: said.map((content) => ({ role: "assistant", content })) });

  /** A planted tree, a machinery root with one agent, and the files a first turn left. */
  function firstTurn() {
    const tree = plantedTree();
    const root = mkdtempSync(join(tmpdir(), "bun-isolation-root-"));
    const definitions = join(root, ".github/atomaton/agent-definitions");
    const runDir = join(root, "run");
    mkdirSync(definitions, { recursive: true });
    mkdirSync(runDir);
    writeFileSync(join(definitions, "engineer.md"), "---\nname: engineer\n---\n");
    writeFileSync(join(runDir, "session.json"), session(BREAKING));
    writeFileSync(join(runDir, "atomaton_output.txt"), BREAKING);
    writeFileSync(join(runDir, "callees.json"), JSON.stringify({ humans: ["alice"], notify: "alice" }));
    const start = (script: string, flags: Record<string, string>, env: Record<string, string>) =>
      spawnSync(
        "bun",
        [...FLAGS, "run", scriptPath(script), ...Object.entries(flags).flatMap(([name, value]) => [`--${name}`, value])],
        {
          cwd: tree.dir,
          encoding: "utf8",
          env: { ...hermeticEnv(), AGENT: "engineer", ATOMATON_MACHINERY_ROOT: root, ...env },
          timeout: 30_000,
        },
      );
    const remove = () => {
      rmSync(tree.dir, { recursive: true, force: true });
      rmSync(root, { recursive: true, force: true });
    };
    return { root, runDir, loaded: tree.loaded, start, remove };
  }

  test("loads neither when decide-reask.ts hands the run its second turn", () => {
    const turn = firstTurn();
    try {
      const claim = {
        id: 901,
        body: "<!-- atomaton:took=900 run=4242 -->\nAtomaton: claimed this turn.",
        user: { type: "Bot" },
        created_at: "2026-12-10T10:17:43Z",
        author_association: "CONTRIBUTOR",
      };
      const gh = fakeGhEnv(
        turn.root,
        [
          { match: ["--paginate", "/comments"], stdout: JSON.stringify([claim]) },
          { match: ["repos/o/r/issues/42"], stdout: JSON.stringify({ state: "open" }) },
        ],
        join(turn.root, "gh-calls.jsonl"),
      );
      const run = turn.start(
        "decide-reask.ts",
        {
          "run-dir": turn.runDir,
          repo: "o/r",
          node: "42",
          run: "4242",
          "deadline-at": String(Math.floor(Date.now() / 1000) + 3600),
          "min-budget-secs": "60",
          "exit-code": "0",
        },
        gh,
      );
      expect(run.status, run.stderr).toBe(0);
      const after = JSON.parse(readFileSync(join(turn.runDir, "session.json"), "utf8")) as { messages: { role: string }[] };
      expect(after.messages.map((message) => message.role), "the child ran").toEqual(["assistant", "user"]);
      expect(turn.loaded()).toEqual([]);
    } finally {
      turn.remove();
    }
  });

  test("loads neither when ask-again.ts checks the second message", () => {
    const turn = firstTurn();
    try {
      // Bash and no bun of its own: a bun here would leave the mark this case looks for.
      const bin = join(turn.root, "bin");
      mkdirSync(bin);
      writeFileSync(
        join(bin, "sudo"),
        `#!/usr/bin/env bash\nprev=\nfor a in "$@"; do\n  if [ "$prev" = --in-session ]; then printf '%s' "$SECOND_SESSION" > "$a"; fi\n  prev="$a"\ndone\n`,
        { mode: 0o755 },
      );
      const run = turn.start(
        "ask-again.ts",
        {
          "run-dir": turn.runDir,
          "tool-cache": join(turn.root, "cache"),
          "tools-file": join(turn.root, "tools.yaml"),
          "credentials-file": join(turn.root, "credentials.json"),
          "stop-file": join(turn.root, "stop"),
          reask: "ending",
          "budget-secs": "60",
          "exit-code": "0",
        },
        { PATH: `${bin}${delimiter}${process.env.PATH}`, SECOND_SESSION: session(BREAKING, BREAKING) },
      );
      expect(run.status, run.stderr).toBe(0);
      expect(run.stdout, "the child ran and refused the second message too").toContain("ending_invalid=true");
      expect(turn.loaded()).toEqual([]);
    } finally {
      turn.remove();
    }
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
        // The project's own e2e suite, in a job that holds no repository secret: its
        // `.env` and `bunfig.toml` are the suite's to use.
        .filter((line) => line.trim() !== "bun run test:e2e")
        .filter((line) => /(^|[\s;(&|])bun\s+(run\b|add\b|x\b|["./$])/.test(line))
        .map((line) => `${file}: ${line.trim()}`),
    );
    expect(bare, `start it as \`${ISOLATED} run\``).toEqual([]);
  });

  test("and the programs are given those two", () => {
    expect(BUN_ISOLATION_FLAGS).toEqual(FLAGS);
  });

  test("in a program that spawns one", () => {
    const spawned = /(?:\[|spawn(?:Sync)?\()\s*(?:"bun"|process\.execPath)\s*,(?!\s*\[?\s*\.\.\.BUN_ISOLATION_FLAGS)/;
    const bare = ["src/adapters", "src/domain", "src/entrypoints", "src/shared", "src/workflows"]
      .flatMap(sources)
      .filter((path) => spawned.test(readFileSync(path, "utf8")));
    expect(bare, "put ...BUN_ISOLATION_FLAGS right after the program name").toEqual([]);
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
