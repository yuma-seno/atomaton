/**
 * A real measurement of the whole tool with the real binary: a real MP4, real git, a real
 * bare remote, and `@ffmpeg-installer/ffmpeg` resolved from this repo's node_modules.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = mkdtempSync(join(tmpdir(), "real-video-"));
const remote = join(root, "remote.git");
const seed = join(root, "seed");
const work = join(root, "work");
const configDir = join(root, "machinery");
mkdirSync(configDir);
writeFileSync(
  join(configDir, "config.yaml"),
  "tools:\n  servers:\n    attachments:\n      settings:\n        branch: business-docs\n",
);

const git = (cwd: string, ...args: string[]) =>
  execFileSync("git", args, { cwd, encoding: "utf8", env: { ...process.env, GIT_CONFIG_NOSYSTEM: "1" } });

git(root, "init", "--quiet", "--bare", "--initial-branch=main", remote);
git(root, "init", "--quiet", "--initial-branch=main", seed);
git(seed, "config", "user.name", "Real Measurement");
git(seed, "config", "user.email", "measure@example.com");
writeFileSync(join(seed, "README.md"), "the deliverable\n");
git(seed, "add", "README.md");
git(seed, "commit", "--quiet", "-m", "initial");
git(seed, "remote", "add", "origin", remote);
git(seed, "push", "--quiet", "origin", "main");
git(root, "clone", "--quiet", "--branch", "main", remote, work);
git(work, "config", "user.name", "Atomaton Engineer");
git(work, "config", "user.email", "atomaton-engineer@users.noreply.github.com");

process.env.GITHUB_REPOSITORY = "owner/repo";
process.env.ATOMATON_MACHINERY_ROOT = configDir;
process.chdir(work);

const { publishDraft } = await import(
  "/home/runner/work/atomaton/atomaton/src/entrypoints/tools/mcp/lib/attachments/publish-draft.ts"
);

const started = Date.now();
const answer = await publishDraft({
  files: [{ path: "/tmp/atomaton-workspace/video/clip.mp4", target: "videos/12/intro.mp4" }],
  message: "publish a real mp4",
});
console.log("elapsed_ms:", Date.now() - started);
console.log(answer);

console.log("ls-tree:", git(root, "--git-dir", remote, "ls-tree", "-r", "--name-only", "business-docs"));
const thumbnail = execFileSync("git", ["--git-dir", remote, "cat-file", "blob", "business-docs:videos/12/intro.mp4.thumb.png"], {
  env: { ...process.env, GIT_CONFIG_NOSYSTEM: "1" },
});
writeFileSync("/tmp/atomaton-workspace/video/real.mp4.thumb.png", thumbnail);
console.log("thumbnail bytes:", readFileSync("/tmp/atomaton-workspace/video/real.mp4.thumb.png").length);
console.log("root:", root);
