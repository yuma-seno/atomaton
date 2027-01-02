/**
 * The two gits of a run, against a work tree whose `.git` was tampered with: the one
 * that works on the tree runs as the untrusted user with no token, and the one that
 * talks to the remote holds the token and takes nothing from the tree.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { hermeticEnv, importable, removeTemp } from "../../entrypoints/machinery/testing/harness.ts";
import { BASIC, git, plant, plantedRepo, TOKEN, type PlantedRepo } from "../../entrypoints/machinery/testing/planted-repo.ts";

/** Call one export of an adapter in a process of its own, with the work tree as its directory. */
function call(repo: PlantedRepo, module: "gh" | "git-network", name: string, args: string[], env: Record<string, string> = {}) {
  const path = importable(join(import.meta.dir, `${module}.ts`));
  const code = `const m = await import(${JSON.stringify(path)}); process.stdout.write(JSON.stringify(m[${JSON.stringify(name)}](...${JSON.stringify(args)})));`;
  const ran = spawnSync("bun", ["-e", code], { cwd: repo.work, encoding: "utf8", env: { ...hermeticEnv(), ...repo.env(), ...env } });
  expect(ran.status, ran.stderr).toBe(0);
  return JSON.parse(ran.stdout) as { code: number; stdout: string; stderr: string };
}

/** Neither the token nor the header it is sent in. */
function expectNoToken(text: string): void {
  expect(text).not.toContain(TOKEN);
  expect(text).not.toContain(BASIC);
}

function withRepo(body: (repo: PlantedRepo) => void): void {
  const repo = plantedRepo();
  try {
    body(repo);
  } finally {
    removeTemp(repo.root);
  }
}

describe("git on the work tree", () => {
  test("runs as the untrusted user", () => {
    withRepo((repo) => {
      call(repo, "gh", "gitRun", ["status", "--porcelain"]);
      expect(repo.sudoLog()).toContain("-u atomaton-untrusted");
    });
  });

  test("hands no token to the hooks and fsmonitor planted in the tree", () => {
    withRepo((repo) => {
      plant(repo);
      writeFileSync(join(repo.work, "value.txt"), "changed\n");
      call(repo, "gh", "gitRun", ["status", "--porcelain"]);
      call(repo, "gh", "gitRun", ["commit", "-am", "work"]);
      expect(repo.hookEnv(), "the planted hooks ran").toContain("pre-commit");
      expect(repo.ranOutsideSudo()).toEqual([]);
      expectNoToken(repo.hookEnv());
    });
  });
});

describe("git that talks to the remote", () => {
  test("pushes to this repository, running nothing planted in the tree", () => {
    withRepo((repo) => {
      writeFileSync(join(repo.work, "value.txt"), "changed\n");
      git(repo.work, "commit", "--quiet", "-am", "work");
      const head = git(repo.work, "rev-parse", "HEAD");
      plant(repo);
      call(repo, "git-network", "gitPush", ["HEAD:refs/heads/topic"]);
      expect(git(repo.remote, "for-each-ref", "--format=%(objectname)", "refs/heads/topic")).toBe(head);
      expect(repo.hookEnv()).toBe("");
    });
  });

  test("fetches from this repository into the work tree, handing the tree no token", () => {
    withRepo((repo) => {
      writeFileSync(join(repo.seed, "value.txt"), "two\n");
      git(repo.seed, "commit", "--quiet", "-am", "second");
      git(repo.seed, "push", "--quiet", "origin", "main");
      const tip = git(repo.seed, "rev-parse", "HEAD");
      plant(repo);
      call(repo, "git-network", "gitFetch", ["+refs/heads/main:refs/remotes/origin/main"]);
      expect(readRef(repo, "refs/remotes/origin/main")).toBe(tip);
      expect(repo.ranOutsideSudo()).toEqual([]);
      expectNoToken(repo.hookEnv());
    });
  });

  // The private repository belongs to another user than the one fetching from it, which
  // the fake `sudo` cannot make true, so git is told to assume it. Only a git whose
  // `upload-pack` checks ownership can fail here: Ubuntu 24.04's 2.43.0 does, 2.53 does not.
  test("fetches from a private repository that another user owns", () => {
    withRepo((repo) => {
      const config = join(repo.root, "gitconfig");
      // What the runner's system config holds: the work tree, and nothing else.
      writeFileSync(config, `[safe]\n\tdirectory = ${repo.work}\n`);
      const fetched = call(repo, "git-network", "gitFetch", ["refs/heads/main"], {
        GIT_CONFIG_GLOBAL: config,
        // A runner image may mark every directory safe in the system config.
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_TEST_ASSUME_DIFFERENT_OWNER: "1",
      });
      expect(fetched.code, fetched.stderr).toBe(0);
    });
  });

  test("lists this repository's refs, whatever the tree calls origin", () => {
    withRepo((repo) => {
      const tip = git(repo.seed, "rev-parse", "HEAD");
      plant(repo);
      const listed = call(repo, "git-network", "gitLsRemote", ["--heads", "refs/heads/main"]);
      expect(listed.stdout).toBe(`${tip}\trefs/heads/main`);
    });
  });

  test("authenticates through the environment, never the command line", () => {
    withRepo((repo) => {
      const log = join(repo.root, "git.log");
      const real = Bun.which("git")!;
      const wrapper = join(repo.root, "bin", "git");
      writeFileSync(wrapper, `#!/bin/sh\ncase " $* " in *" ls-remote "*) echo "argv: $*" >> "${log}"; env >> "${log}"; exit 0 ;; esac\nexec "${real}" "$@"\n`);
      chmodSync(wrapper, 0o755);
      writeFileSync(log, "");
      call(repo, "git-network", "gitLsRemote", ["--heads"], { GITHUB_SERVER_URL: "https://git.example.invalid" });
      const seen = readFileSync(log, "utf8");
      const lines = seen.split("\n");
      const argv = lines.filter((line) => line.startsWith("argv: ")).join("\n");
      const environment = lines.filter((line) => !line.startsWith("argv: ")).join("\n");
      expect(environment).toContain(`=AUTHORIZATION: basic ${BASIC}`);
      expect(argv).toContain("https://git.example.invalid/owner/repo");
      expectNoToken(argv);
    });
  });
});

/** A ref as the files hold it, so that reading it runs none of the planted programs. */
function readRef(repo: PlantedRepo, ref: string): string {
  return git(repo.work, "-c", "core.hooksPath=/dev/null", "-c", "core.fsmonitor=false", "rev-parse", ref);
}
