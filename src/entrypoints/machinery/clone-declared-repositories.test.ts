import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { hermeticEnv, scriptPath } from "./testing/harness.ts";

/**
 * The clone step, run for real against a `git` that answers what the test says.
 *
 * Nothing here reaches github.com: the script builds `https://github.com/<repo>.git`
 * from the declaration, so a test of what it does with a refusal has nowhere to point
 * it. A shim on PATH is the narrow answer — it records the argv it was given and
 * exits with the status the test set, and the case that matters, "the clone failed and
 * the run carried on", is then deterministic and offline.
 *
 * POSIX only, because the shim is a `#!/bin/sh` file and Windows resolves a bare
 * `git` through PATHEXT, so a file with no extension is never reached there — the
 * same trap `testing/fake-gh-env.ts` documents. Skipped rather than papered over.
 */
const POSIX = process.platform !== "win32";

interface Workspace {
  /** The `--defaults` file's directory, and the clone root's parent. */
  dir: string;
  env: Record<string, string>;
  /** What the shim was asked to run, one invocation per line. */
  invocations: () => string;
}

function workspace(defaults: string | undefined): Workspace {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-clones-"));
  const bin = join(dir, "bin");
  mkdirSync(bin, { recursive: true });
  const shim = join(bin, "git");
  writeFileSync(
    shim,
    "#!/bin/sh\n" +
      'printf \'%s\\n\' "$*" >> "$FAKE_GIT_LOG"\n' +
      'printf \'%s\' "${FAKE_GIT_STDERR:-}" >&2\n' +
      'exit "${FAKE_GIT_EXIT:-0}"\n',
  );
  chmodSync(shim, 0o755);
  if (defaults !== undefined) writeFileSync(join(dir, "defaults.yaml"), defaults);
  const log = join(dir, "git.log");
  writeFileSync(log, "");
  return {
    dir,
    env: {
      ...hermeticEnv(),
      PATH: `${bin}${delimiter}${process.env.PATH ?? ""}`,
      FAKE_GIT_LOG: log,
    },
    invocations: () => readFileSync(log, "utf8"),
  };
}

function run(space: Workspace, extraEnv: Record<string, string> = {}) {
  return spawnSync(
    "bun",
    [
      "run",
      scriptPath("clone-declared-repositories.ts"),
      "--defaults",
      join(space.dir, "defaults.yaml"),
      "--dest",
      join(space.dir, "clones"),
    ],
    { encoding: "utf8", cwd: space.dir, env: { ...space.env, ...extraEnv } },
  );
}

function withWorkspace(defaults: string | undefined, body: (space: Workspace) => void): void {
  const space = workspace(defaults);
  try {
    body(space);
  } finally {
    rmSync(space.dir, { recursive: true, force: true });
  }
}

const ONE = "repositories:\n  - repo: yuma-seno/awesome-atomaton\n    path: awesome-atomaton\n";
const TWO =
  ONE + "  - repo: yuma-seno/atoma\n    path: atoma\n";

describe("clone-declared-repositories.ts", () => {
  test.skipIf(!POSIX)("clones each declared repository shallow into the clone root", () => {
    withWorkspace(TWO, (space) => {
      const r = run(space);
      expect(r.status).toBe(0);
      const calls = space.invocations().trim().split("\n");
      expect(calls).toEqual([
        `clone --depth 1 https://github.com/yuma-seno/awesome-atomaton.git ${join(space.dir, "clones", "awesome-atomaton")}`,
        `clone --depth 1 https://github.com/yuma-seno/atoma.git ${join(space.dir, "clones", "atoma")}`,
      ]);
    });
  });

  test.skipIf(!POSIX)("a failed clone is a warning and exit 0, and the next one is still tried", () => {
    withWorkspace(TWO, (space) => {
      const r = run(space, { FAKE_GIT_EXIT: "128", FAKE_GIT_STDERR: "fatal: repository not found\n" });
      // The whole point of the step: a repository the run wanted is not worth the run.
      expect(r.status).toBe(0);
      expect(r.stderr).toContain("::warning::clone of yuma-seno/awesome-atomaton failed (git exited 128)");
      expect(r.stderr).toContain("fatal: repository not found");
      expect(space.invocations()).toContain("https://github.com/yuma-seno/atoma.git");
    });
  });

  test.skipIf(!POSIX)("a directory that is already there is not cloned over", () => {
    withWorkspace(ONE, (space) => {
      mkdirSync(join(space.dir, "clones", "awesome-atomaton"), { recursive: true });
      const r = run(space);
      expect(r.status).toBe(0);
      expect(r.stdout).toContain("Already present");
      expect(space.invocations().trim()).toBe("");
    });
  });

  test.skipIf(!POSIX)("a declaration that cannot be used is a warning, and the good entries still run", () => {
    withWorkspace(
      "repositories:\n  - repo: not-a-slug\n    path: broken\n" + "  - repo: yuma-seno/atoma\n    path: atoma\n",
      (space) => {
        const r = run(space);
        expect(r.status).toBe(0);
        expect(r.stderr).toContain("::warning::");
        expect(r.stderr).toContain("`repositories[0].repo` must be `owner/name`");
        expect(space.invocations()).toContain("yuma-seno/atoma.git");
      },
    );
  });

  test("a defaults file that is not there is a warning, not a failed step", () => {
    withWorkspace(undefined, (space) => {
      const r = run(space);
      expect(r.status).toBe(0);
      expect(r.stderr).toContain("::warning::");
      expect(r.stderr).toContain("does not exist");
    });
  });

  test("a defaults file that declares nothing says so and clones nothing", () => {
    withWorkspace("tools:\n  servers: {}\n", (space) => {
      const r = run(space);
      expect(r.status).toBe(0);
      expect(r.stdout).toContain("No repositories declared");
    });
  });
});
