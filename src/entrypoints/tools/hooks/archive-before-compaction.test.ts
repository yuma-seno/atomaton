import { describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { hermeticEnv, removeTemp, scriptPath } from "../../machinery/testing/harness.ts";

const HOOK = join(import.meta.dir, "archive-before-compaction.ts");

describe("the session a compaction replaces", () => {
  test("is archived by the save after the agent, the hook itself reaching no remote", () => {
    const root = mkdtempSync(join(tmpdir(), "atomaton-compaction-"));
    try {
      const bare = join(root, "repo.git");
      const session = join(root, "session.json");
      const git = (cwd: string, ...args: string[]) => {
        const proc = Bun.spawnSync(["git", "-c", "user.name=t", "-c", "user.email=t@t", ...args], { cwd, env: hermeticEnv() });
        if (proc.exitCode !== 0) throw new Error(`git ${args.join(" ")}: ${proc.stderr.toString()}`);
        return proc.stdout.toString().trim();
      };
      git(root, "init", "--quiet", "--bare", bare);
      const seed = join(root, "seed");
      git(root, "init", "--quiet", "-b", "atomaton-data", seed);
      git(seed, "commit", "--quiet", "--allow-empty", "-m", "seed");
      git(seed, "push", "--quiet", bare, "atomaton-data");

      writeFileSync(session, '{"messages":["before compaction"]}');
      const hook = Bun.spawnSync(["bun", HOOK], {
        env: { ...hermeticEnv(), TYPE: "issue", NUMBER: "7" },
        stdin: Buffer.from(JSON.stringify({ agent: "engineer", session_path: session })),
      });
      expect(JSON.parse(hook.stdout.toString())).toEqual({ archived: true });
      writeFileSync(session, '{"messages":["after compaction"]}');

      const save = Bun.spawnSync(
        ["bun", scriptPath("save-agent-session.ts"), "--session", session, "--type", "issue", "--number", "7", "--agent", "engineer"],
        {
          cwd: root,
          env: { ...hermeticEnv(), GITHUB_SERVER_URL: pathToFileURL(dirname(bare)).href, GITHUB_REPOSITORY: basename(bare) },
        },
      );
      expect(save.exitCode, save.stderr.toString()).toBe(0);

      const files = git(bare, "ls-tree", "-r", "--name-only", "atomaton-data").split("\n");
      const archived = files.filter((path) => path.includes("/archive/"));
      expect(archived).toHaveLength(1);
      expect(git(bare, "show", `atomaton-data:${archived[0]}`)).toContain("before compaction");
    } finally {
      removeTemp(root);
    }
  });
});
