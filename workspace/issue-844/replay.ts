#!/usr/bin/env bun
/**
 * replay.ts — run the documented by-hand procedure against a throwaway repository.
 *
 * The block is read out of the docs page itself, and only its two
 * `gh release download` lines are replaced (a local zip stands in for the release
 * asset). Everything else — the manifest read, the extract, the merge loop — is
 * executed exactly as an adopter would paste it.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const REPO = "/home/runner/work/atomaton/atomaton";
const DOC = join(REPO, "docs/runtime/tasks/move-to-a-newer-release.md");

const root = mkdtempSync(join(tmpdir(), "atomaton-replay-"));
const repo = join(root, "repo");
const base = join(root, "base");
const take = join(root, "take");
const zips = join(root, "zips");

const run = (cmd: string, args: string[], cwd: string) => {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8" });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed (${r.status}): ${r.stderr}`);
  return r.stdout;
};

const write = (dir: string, path: string, content: string) => {
  mkdirSync(join(dir, path, ".."), { recursive: true });
  writeFileSync(join(dir, path), content);
};

const manifest = (version: string, files: string[]) => JSON.stringify({ version, files }, null, 2) + "\n";

const baseFiles: Record<string, string> = {
  ".github/atomaton-release.json": manifest("v0.1.0", [
    ".github/atomaton-release.json",
    ".github/a.yml",
    ".github/b.yml",
    ".github/c.yml",
    ".github/config.yaml",
    ".github/g.yml",
    ".github/h.yml",
    ".github/i.yml",
  ]),
  ".github/a.yml": "a: 1\n",
  ".github/b.yml": "b: 1\n",
  ".github/c.yml": "c: 1\n",
  ".github/config.yaml": "runtime: 1\n",
  ".github/g.yml": "1\n2\n3\n4\n5\n",
  ".github/h.yml": "h: 1\n",
  ".github/i.yml": "i: 1\n",
};

const takeFiles: Record<string, string> = {
  ".github/atomaton-release.json": manifest("v0.2.0", [
    ".github/atomaton-release.json",
    ".github/a.yml",
    ".github/b.yml",
    ".github/config.yaml",
    ".github/d.yml",
    ".github/e.yml",
    ".github/g.yml",
    ".github/h.yml",
    ".github/i.yml",
  ]),
  ".github/a.yml": "a: 1\n",
  ".github/b.yml": "b: 2\n",
  ".github/config.yaml": "runtime: 2\n",
  ".github/d.yml": "d: theirs\n",
  ".github/e.yml": "e: 1\n",
  ".github/g.yml": "1\n2\n3\n4\n5 up\n",
  ".github/h.yml": "h: 2\n",
  ".github/i.yml": "i: 1\n",
};

for (const [dir, files] of [
  [base, baseFiles],
  [take, takeFiles],
] as const) {
  for (const [path, content] of Object.entries(files)) write(dir, path, content);
}

// The adopter's tree: the base release, plus the edits a person makes over time.
mkdirSync(repo, { recursive: true });
run("git", ["init", "-q", "."], repo);
run("git", ["config", "user.email", "replay@example.test"], repo);
run("git", ["config", "user.name", "replay"], repo);
for (const [path, content] of Object.entries(baseFiles)) write(repo, path, content);
write(repo, ".github/a.yml", "a: 1\nmine: a\n"); //          upstream unchanged  -> yours
write(repo, ".github/b.yml", "b: 1\nmine: b\n"); //          both changed        -> markers
write(repo, ".github/config.yaml", "runtime: 1\nmine: true\n"); // both changed   -> markers
write(repo, ".github/d.yml", "d: mine\n"); //                upstream adds d.yml -> keep yours
write(repo, ".github/g.yml", "1 mine\n2\n3\n4\n5\n"); //      both, apart         -> clean merge
// Deleted by the tree, still shipped upstream: two cases, one where upstream moved the
// file and one where it did not. A merge keeps both deleted.
run("git", ["add", "-A"], repo);
run("git", ["rm", "-qf", ".github/h.yml", ".github/i.yml"], repo);
run("git", ["commit", "-qm", "adopter tree at v0.1.0"], repo);

mkdirSync(zips, { recursive: true });
const baseZip = join(zips, "base.zip");
const takeZip = join(zips, "take.zip");
run("zip", ["-qr", baseZip, ".github"], base);
run("zip", ["-qr", takeZip, ".github"], take);

/** The documented block, with its two downloads swapped for the fixture zip. */
const doc = readFileSync(DOC, "utf8");
const after = doc.slice(doc.indexOf("## Appendix: by hand"));
const fence = /```bash\n([\s\S]*?)```/.exec(after)?.[1];
if (fence === undefined) throw new Error("no bash block in the appendix");
const script = fence
  .split("\n")
  .map((line) => {
    if (line.startsWith('gh release download "$base"')) return `cp ${baseZip} atomaton-base.zip`;
    if (/^gh release download v0\./.test(line)) return `cp ${takeZip} atomaton-delivery.zip`;
    return line;
  })
  .join("\n");
writeFileSync(join(root, "procedure.sh"), script + "\n");

const result = spawnSync("bash", ["-x", join(root, "procedure.sh")], { cwd: repo, encoding: "utf8" });

/** What the procedure is supposed to have produced, checked path by path. */
const checks: [string, boolean][] = [];
const content = (p: string) => readFileSync(join(repo, p), "utf8");
const has = (p: string, needle: string) => content(p).includes(needle);

checks.push(["a.yml keeps your edit (upstream did not change it)", content(".github/a.yml") === "a: 1\nmine: a\n"]);
checks.push(["b.yml collided, labelled by path (ours), as update-apply does", has(".github/b.yml", "<<<<<<< .github/b.yml (ours)")]);
checks.push(["b.yml collided, labelled by path (theirs), as update-apply does", has(".github/b.yml", ">>>>>>> .github/b.yml (theirs)")]);
checks.push(["upstream's side of b.yml is in the tree", has(".github/b.yml", "b: 2\n")]);
checks.push(["config.yaml collided like any other file", has(".github/config.yaml", "<<<<<<< .github/config.yaml (ours)")]);
checks.push(["your own d.yml kept (upstream added over it)", content(".github/d.yml") === "d: mine\n"]);
checks.push(["upstream's new e.yml added", content(".github/e.yml") === "e: 1\n"]);
checks.push(["a path upstream deleted stays (not this loop's job)", content(".github/c.yml") === "c: 1\n"]);
checks.push(["g.yml merged cleanly", content(".github/g.yml") === "1 mine\n2\n3\n4\n5 up\n"]);
checks.push(["a file the tree deleted stays deleted (upstream changed it)", !existsSync(join(repo, ".github/h.yml"))]);
checks.push(["a file the tree deleted stays deleted (upstream left it)", !existsSync(join(repo, ".github/i.yml"))]);
checks.push(["the manifest is the release you took", (JSON.parse(content(".github/atomaton-release.json")) as { version: string }).version === "v0.2.0"]);
checks.push(["the fixture zips are gone", !existsSync(join(repo, "atomaton-base.zip")) && !existsSync(join(repo, "atomaton-delivery.zip"))]);
checks.push(["the scratch directory is gone", !/atomaton-replay-[^/]+\/repo\/tmp/i.test(content(".github/g.yml"))]);

// ---------------------------------------------------------------------------
// Second scenario: a merge that CANNOT run. `git merge-file` answers 255 for that,
// and the block must stop there instead of writing `$d/ours` back as if it merged.
// A shim on PATH is the only way to make that answer without breaking anything.
// ---------------------------------------------------------------------------
run("git", ["checkout", "--", "."], repo);
run("git", ["clean", "-fdq", "."], repo);
const shim = join(root, "shim");
mkdirSync(shim, { recursive: true });
writeFileSync(join(shim, "git"), '#!/bin/sh\ncase "$*" in *merge-file*) exit 255;; esac\nexec /usr/bin/git "$@"\n');
run("chmod", ["+x", join(shim, "git")], root);
const broken = spawnSync("bash", [join(root, "procedure.sh")], {
  cwd: repo,
  encoding: "utf8",
  env: { ...process.env, PATH: `${shim}:${process.env.PATH ?? ""}` },
});

const brokenChecks: [string, boolean][] = [];
brokenChecks.push(["the loop stops with a failure", broken.status === 1]);
brokenChecks.push(["and says why, naming the path", broken.stderr.includes("could not run")]);
brokenChecks.push(["nothing was written back over the extract", content(".github/b.yml") === "b: 2\n"]);
brokenChecks.push(["no marker was invented", !content(".github/b.yml").includes("<<<<<<<")]);

console.log(`\n255 scenario exit code: ${broken.status}`);
for (const [name, ok] of brokenChecks) console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
console.log(`${brokenChecks.filter(([, ok]) => ok).length}/${brokenChecks.length} passed`);

console.log(`procedure exit code: ${result.status}`);
if (result.status !== 0) console.log(result.stderr.split("\n").slice(-20).join("\n"));
for (const [name, ok] of checks) console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
console.log(`\n${checks.filter(([, ok]) => ok).length}/${checks.length} passed`);
console.log(`fixture: ${root}`);
