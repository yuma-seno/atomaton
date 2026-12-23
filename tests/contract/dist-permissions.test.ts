/**
 * More than one user works in the same tree (runner, `atomaton-tools`,
 * `atomaton-untrusted`), so whoever builds `dist/`, the others must be able to
 * delete it and build again.
 *
 * CI has no default ACL, so this asks the same question of the umask: a directory
 * the build creates under umask 002 is group-writable unless the build narrowed it,
 * whether by choosing a mode itself or by copying one from the source tree.
 */
import { describe, expect, test } from "bun:test";
import { cpSync, mkdtempSync, readdirSync, rmSync, statSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** Every directory at or under `dir` that its group cannot write to. */
function notGroupWritable(dir: string): string[] {
  const children = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => notGroupWritable(join(dir, entry.name)));
  return statSync(dir).mode & 0o020 ? children : [dir, ...children];
}

describe("the built dist/", () => {
  test("can be removed and rebuilt by another user of the same group", () => {
    // A copy, so the build neither replaces this checkout's `dist/` nor inherits its ACL.
    const root = mkdtempSync(join(tmpdir(), "dist-permissions-"));
    try {
      cpSync("src", join(root, "src"), { recursive: true });
      cpSync("assets", join(root, "assets"), { recursive: true });
      cpSync("package.json", join(root, "package.json"));
      // Without group write, as a CI checkout is: otherwise the result depends on this tree.
      expect(Bun.spawnSync(["chmod", "-R", "u=rwX,go=rX", "src", "assets"], { cwd: root }).exitCode).toBe(0);
      symlinkSync(join(process.cwd(), "node_modules"), join(root, "node_modules"));

      const build = Bun.spawnSync(["sh", "-c", 'umask 002 && exec "$0" run src/build-dist.ts', process.execPath], {
        cwd: root,
      });
      expect(build.exitCode, build.stderr.toString()).toBe(0);

      expect(notGroupWritable(join(root, "dist"))).toEqual([]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  }, 60_000);
});
