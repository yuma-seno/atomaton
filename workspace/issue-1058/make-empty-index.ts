/** Builds a git repo whose every tracked file the code-search corpus excludes. */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const dir = "/tmp/atomaton-workspace/empty-index";
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const git = (...args: string[]) => execFileSync("git", args, { cwd: dir, encoding: "utf8" }).trim();

git("init", "--quiet", "--initial-branch=main", ".");
git("config", "user.email", "t@e.com");
git("config", "user.name", "T");
writeFileSync(`${dir}/bun.lock`, '{"lockfileVersion": 1}\n');
git("add", "bun.lock");
git("commit", "-q", "-m", "init");
console.log(`tracked: ${JSON.stringify(git("ls-files"))}`);
console.log(`ls-files exit: 0`);
