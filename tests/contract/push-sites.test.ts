/**
 * push-sites.test.ts — a push to a pull request's branch goes through `pushBranch`.
 *
 * `pushBranch` (`src/entrypoints/tools/mcp/lib/github/git.ts`) is the single exit that
 * also dispatches validation: GitHub starts no run for a push made with its own token,
 * so a push that bypasses it leaves the head with no required check. This test lists
 * every file under `src/` that spells a git push and fails for one that is not on the
 * allow-list below, so a new push site has to be looked at and given a reason.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dir, "..", "..");

/** Every file that may push, and why that is not an unvalidated push to a pull request's branch. */
const ALLOWED_PUSH_FILES: Record<string, string> = {
  "src/entrypoints/tools/mcp/lib/github/git.ts": "`pushBranch`: THE exit for a pull request's branch; dispatches validation after it.",
  "src/adapters/github/base-edit.ts": "pushes its own `atomaton/amend-*` branch, which is not an agent's PR branch.",
  "src/entrypoints/tools/mcp/lib/attachments/publish-draft.ts": "pushes the orphan draft branch, never a PR branch.",
  "src/entrypoints/machinery/prune-atomaton-data.ts": "pushes the atomaton data branch.",
  "src/entrypoints/machinery/write-issue-tree-dashboard.ts": "pushes the dashboard branch.",
  "src/entrypoints/machinery/lib/atomaton-data.ts": "pushes the atomaton data branch.",
  "src/entrypoints/machinery/update-atomaton.ts": "force-pushes only its own update branch.",
  "src/adapters/github/git-network.ts": "`gitPush`, the transport the sites above push through.",
  "src/entrypoints/machinery/lib/rescue.ts": "force-pushes and deletes only its own `atomaton/rescue/*` branch, which is never a PR's head.",
  "src/entrypoints/machinery/testing/planted-repo.ts": "a test fixture; pushes to its own temporary remote.",
  "src/entrypoints/tools/hooks/shell-guard.ts": "names `push` in the list of commands it REFUSES an agent.",
  "src/entrypoints/machinery/testing/mcp-server.ts": "a test fixture: pushes to the temporary bare remote it just made.",
};

/** A git push spelled as an argv element (`gitRun("push", …)`) or in a shell string (`git push`). */
const PUSH = /["'`]push["'`]|\bgit\s+(?:-C\s+\S+\s+)?push\b/;
const STASH_PUSH = /["']stash["'],\s*["']push["']|git\s+stash\s+push/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.ts$/.test(name) && !/\.test\.ts$/.test(name) ? [path] : [];
  });
}

/** Lines of code that push: comments (line and block) are skipped, and `git stash push` is not a push to a remote. */
function pushLines(source: string): string[] {
  // Blank a block comment's characters but keep its newlines, so what is left is code.
  const code = source.replace(/\/\*[\s\S]*?\*\//g, (block) => block.replace(/[^\n]/g, "")).split("\n");
  return code
    .filter((line) => !/^\s*\/\//.test(line))
    .filter((line) => !STASH_PUSH.test(line))
    .filter((line) => PUSH.test(line));
}

describe("git push sites", () => {
  test("only allow-listed files push", () => {
    const found = sourceFiles(join(ROOT, "src"))
      .filter((path) => pushLines(readFileSync(path, "utf8")).length > 0)
      .map((path) => relative(ROOT, path));
    const stray = found.filter((path) => !(path in ALLOWED_PUSH_FILES));
    expect(stray, `push outside the allow-list (route it through pushBranch, or add a reason in ${import.meta.file})`).toEqual([]);
  });

  test("every allow-listed file still pushes", () => {
    const stale = Object.keys(ALLOWED_PUSH_FILES).filter(
      (path) => pushLines(readFileSync(join(ROOT, path), "utf8")).length === 0,
    );
    expect(stale, "allow-list entries that no longer push; remove them").toEqual([]);
  });

  test("the scan sees a push and skips comments and stash", () => {
    expect(pushLines('gitRun("push", "origin", branch);')).toHaveLength(1);
    expect(pushLines('sh("git push origin HEAD");')).toHaveLength(1);
    expect(pushLines("// git push is refused here")).toHaveLength(0);
    expect(pushLines("/*\n git push in prose\n*/")).toHaveLength(0);
    expect(pushLines('gitRun("stash", "push", "--message", m);')).toHaveLength(0);
  });
});
