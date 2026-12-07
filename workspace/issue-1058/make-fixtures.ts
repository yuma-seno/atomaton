/** The three fixture trees the failure paths need. Run with bun. */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const root = "/tmp/atomaton-workspace/fixtures";
rmSync(root, { recursive: true, force: true });

// A: a directory no git repository encloses -> `git ls-files` exits non-zero.
mkdirSync(`${root}/not-a-repo`, { recursive: true });

const repo = (name: string, files: Record<string, string>) => {
  const dir = `${root}/${name}`;
  mkdirSync(dir, { recursive: true });
  const git = (...args: string[]) => execFileSync("git", args, { cwd: dir, encoding: "utf8" }).trim();
  git("init", "--quiet", "--initial-branch=main", ".");
  git("config", "user.email", "t@example.com");
  git("config", "user.name", "T");
  for (const [path, content] of Object.entries(files)) writeFileSync(`${dir}/${path}`, content);
  git("add", "-A");
  git("commit", "-q", "-m", "fixture");
  return { dir, tracked: git("ls-files") };
};

// B: a tree the index keeps nothing from (`git ls-files` succeeds, corpus is empty).
console.log("B tracked:", JSON.stringify(repo("nothing-indexable", { "bun.lock": "{}\n" }).tracked));

// D: a tree with one indexable file and no config.yaml, so a search really runs.
console.log(
  "D tracked:",
  JSON.stringify(
    repo("indexable", {
      "branch.ts": "/** How a run decides the base branch for a stacked pull request. */\nexport const base = 1;\n",
    }).tracked,
  ),
);
