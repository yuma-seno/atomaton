import { afterEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

/**
 * The commands of an uncredentialled check come from the default branch and run in the
 * pull request's tree. A script a command names has to come from the default branch too:
 * named relatively, a pull request older than the script has no such file, and any other
 * pull request can rewrite what judges it.
 *
 * Each declared command is run here as written, between two trees of stub scripts.
 */

const ROOT = join(import.meta.dir, "../..");

/** Every declared check command that runs a script file, with that file's path. */
function scriptCommands(config: string): { command: string; script: string }[] {
  const parsed = Bun.YAML.parse(readFileSync(join(ROOT, config), "utf8")) as {
    checks: { jobs: { commands: string[] }[] };
  };
  return parsed.checks.jobs
    .flatMap((job) => job.commands)
    .flatMap((command) => {
      const named = /(?:\$\{ATOMATON_MACHINERY_ROOT:-\.\}\/)?((?:\.?[\w-]+\/)+[\w-]+\.(?:sh|ts))/.exec(command)?.[1];
      return named ? [{ command, script: named }] : [];
    });
}

const made: string[] = [];
afterEach(() => {
  for (const dir of made.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function tree(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-check-scripts-"));
  made.push(dir);
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), body);
    if (path.endsWith(".sh")) chmodSync(join(dir, path), 0o755);
  }
  return dir;
}

/** A script that says which tree it came from, what base its environment names, and where it works. */
function stub(script: string, from: string): string {
  return script.endsWith(".sh")
    ? `#!/usr/bin/env bash\necho "from ${from} base=\${GITHUB_BASE_REF:-none}"\necho "cwd=$(pwd -P)"\n`
    : `console.log("from ${from} base=" + (process.env.GITHUB_BASE_REF ?? "none"));\nconsole.log("cwd=" + process.cwd());\n`;
}

function run(command: string, cwd: string, machinery: string): { status: number | null; output: string } {
  const env: NodeJS.ProcessEnv = { ...hermeticEnv(), ATOMATON_MACHINERY_ROOT: machinery };
  delete env.GITHUB_BASE_REF;
  const result = spawnSync("bash", ["-c", command], { cwd, env, encoding: "utf8" });
  return { status: result.status, output: `${result.stdout}${result.stderr}` };
}

describe.each([".github/atomaton/config.yaml", "src/content/config.yaml"])("the check scripts %s names", (config) => {
  const commands = scriptCommands(config);

  test("there is at least one, or the cases below test nothing", () => {
    expect(commands.length).toBeGreaterThan(0);
  });

  test("run in a pull request too old to carry them", () => {
    for (const { command, script } of commands) {
      const main = tree({ [script]: stub(script, "main") });
      const pr = tree({ "README.md": "an older tree\n" });
      const result = run(command, pr, main);
      expect(result.output, command).toContain("from main");
      // Main's script, judging the pull request: run from main's tree it would look at main.
      expect(result.output.split("\n"), command).toContain(`cwd=${realpathSync(pr)}`);
      expect(result.status, command).toBe(0);
    }
  });

  test("are the default branch's even when the pull request rewrites them", () => {
    for (const { command, script } of commands) {
      const main = tree({ [script]: stub(script, "main") });
      const result = run(command, tree({ [script]: stub(script, "the pull request") }), main);
      expect(result.output, command).toContain("from main");
      expect(result.output, command).not.toContain("from the pull request");
    }
  });

  // Bun reads `bunfig.toml` and `.env` from the working directory, which is the pull
  // request: either would put the pull request inside the default branch's script.
  test("take no preload and no environment from the pull request's tree", () => {
    for (const { command, script } of commands) {
      const main = tree({ [script]: stub(script, "main") });
      const pr = tree({
        "bunfig.toml": 'preload = ["./preload.ts"]\n',
        "preload.ts": 'console.log("preload ran");\n',
        ".env": "GITHUB_BASE_REF=HEAD\n",
      });
      const result = run(command, pr, main);
      expect(result.output, command).toContain("from main base=none");
      expect(result.output, command).not.toContain("preload ran");
    }
  });
});
