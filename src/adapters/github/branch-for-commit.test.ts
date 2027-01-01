import { afterEach, describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { hermeticEnv, withoutSecondUser } from "../../entrypoints/machinery/testing/harness.ts";
import { branchForCommit } from "./branch-placement.ts";

/**
 * A restoring run starts on the update branch, and its commits stay there: a new
 * `atomaton/issue-N` would split the restore away from the pull request in review.
 */
describe("branchForCommit on an update branch", () => {
  const original = process.cwd();
  let dir = "";
  withoutSecondUser();
  afterEach(() => {
    process.chdir(original);
    if (dir) rmSync(dir, { recursive: true, force: true });
  });

  test("answers the checked-out update branch and creates no other", () => {
    dir = mkdtempSync(join(tmpdir(), "atomaton-update-branch-"));
    const git = (...args: string[]) => spawnSync("git", args, { cwd: dir, env: hermeticEnv() });
    git("init", "--initial-branch=atomaton/update-v1");
    git("-c", "commit.gpgsign=false", "-c", "user.name=t", "-c", "user.email=t@t", "commit", "--allow-empty", "-m", "seed");
    process.chdir(dir);
    expect(branchForCommit("owner/repo")).toBe("atomaton/update-v1");
    expect(git("branch", "--format=%(refname:short)").stdout.toString().trim()).toBe("atomaton/update-v1");
  });
});
