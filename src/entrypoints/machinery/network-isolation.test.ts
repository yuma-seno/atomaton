/**
 * The scripts that reach the remote, run in a work tree whose `.git` was tampered with.
 * They succeed against this repository, and nothing planted there sees the token.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { hermeticEnv, removeTemp, runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { BASIC, git, plant, plantedRepo, TOKEN } from "./testing/planted-repo.ts";

describe("in a tampered work tree", () => {
  test("save-agent-session.ts stores the session, running nothing planted", () => {
    const repo = plantedRepo();
    try {
      const session = join(repo.root, "session.json");
      writeFileSync(session, '{"messages":[{"role":"user","content":"work"}]}');
      plant(repo);
      runWithFakeGh(scriptPath("save-agent-session.ts"), ["--session", session, "--type", "issue", "--number", "42", "--agent", "engineer"], {
        cwd: repo.work,
        env: repo.env(),
        rules: [{ match: ["--method", "POST"], stdout: "4321" }],
      });
      const branch = git(repo.remote, "for-each-ref", "--format=%(refname)", "refs/heads/atomaton-data");
      expect(branch).toBe("refs/heads/atomaton-data");
      expect(git(repo.remote, "ls-tree", "-r", "--name-only", "atomaton-data")).toContain("engineer.json");
      expect(repo.hookEnv()).toBe("");
    } finally {
      removeTemp(repo.root);
    }
  });

  test("checkout-pr-branch.ts checks out the branch this repository holds", () => {
    const repo = plantedRepo();
    try {
      git(repo.seed, "push", "--quiet", "origin", "main:topic");
      plant(repo);
      // Not `runWithFakeGh`, which puts its own `GH_TOKEN` over the one looked for below.
      // The script calls no `gh`.
      const ran = spawnSync("bun", ["run", scriptPath("checkout-pr-branch.ts")], {
        cwd: repo.work,
        encoding: "utf8",
        env: { ...hermeticEnv(), ...repo.env(), BRANCH_NAME: "topic", GITHUB_ENV: join(repo.root, "github-env") },
      });
      expect(readFileSync(join(repo.work, ".git", "HEAD"), "utf8").trim(), ran.stdout + ran.stderr).toBe("ref: refs/heads/topic");
      expect(repo.ranOutsideSudo()).toEqual([]);
      expect(repo.hookEnv()).not.toContain(TOKEN);
      expect(repo.hookEnv()).not.toContain(BASIC);
    } finally {
      removeTemp(repo.root);
    }
  });
});
