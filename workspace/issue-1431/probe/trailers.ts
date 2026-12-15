import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "probe-"));
const git = (args: string[], input?: string) => {
  const r = spawnSync("git", args, { cwd: dir, encoding: "utf8", input, env: { ...process.env, GIT_CONFIG_NOSYSTEM: "1", HOME: dir } });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
  return r.stdout;
};
git(["init", "-q", "-b", "main"]);
git(["config", "user.name", "atomaton[bot]"]);
git(["config", "user.email", "atomaton[bot]@users.noreply.github.com"]);
writeFileSync(join(dir, "a.txt"), "x\n");
git(["add", "-A"]);
const message = `Subject\n\nBody paragraph.\n\nAtomaton-Conflicts: alpha.md\nAtomaton-Conflicts: beta.md\nAtomaton-Merge-Base: v0.44.0\n`;
git(["commit", "-q", "-F", "-"], message);
for (const fmt of [
  "%(trailers)",
  "%(trailers:key=Atomaton-Conflicts,valueonly)",
  "%(trailers:key=Atomaton-Merge-Base,valueonly)",
  "%(trailers:key=Atomaton-Conflicts,valueonly,separator=%x00)",
]) {
  const out = git(["log", "-1", `--format=${fmt}`]);
  console.log(JSON.stringify(fmt), "=>", JSON.stringify(out));
}
const author = git(["log", "-1", "--format=%an%n%ae"]);
console.log("author =>", JSON.stringify(author));
// one-line "none"
writeFileSync(join(dir, "b.txt"), "y\n");
git(["add", "-A"]);
git(["commit", "-q", "-F", "-"], "Subject\n\nBody.\n\nAtomaton-Conflicts: none\nAtomaton-Merge-Base: v0.44.0\n");
console.log("none =>", JSON.stringify(git(["log", "-1", "--format=%(trailers:key=Atomaton-Conflicts,valueonly)"])));
// empty value
writeFileSync(join(dir, "c.txt"), "z\n");
git(["add", "-A"]);
git(["commit", "-q", "-F", "-"], "Subject\n\nBody.\n\nAtomaton-Conflicts:\nAtomaton-Merge-Base: v0.44.0\n");
console.log("empty =>", JSON.stringify(git(["log", "-1", "--format=%(trailers:key=Atomaton-Conflicts,valueonly)"])));
// no trailers at all
writeFileSync(join(dir, "d.txt"), "w\n");
git(["add", "-A"]);
git(["commit", "-q", "-F", "-"], "Subject\n\nBody with Atomaton-Conflicts: prose.md in the body.\n\nAnother paragraph.\n");
console.log("absent =>", JSON.stringify(git(["log", "-1", "--format=%(trailers:key=Atomaton-Conflicts,valueonly)"])));
console.log("git version =>", JSON.stringify(git(["--version"]).trim()));
