import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const dir = mkdtempSync(join(tmpdir(), "dbg-"));
const bin = join(dir, "bin");
const log = join(dir, "gh.log");
mkdirSync(bin);
writeFileSync(log, "");
writeFileSync(join(bin, "gh"), `#!/usr/bin/env bash\necho "$*" >> ${JSON.stringify(log)}\nexit 1\n`, { mode: 0o755 });
writeFileSync(join(bin, "bun"), "#!/usr/bin/env bash\nexit 1\n", { mode: 0o755 });
writeFileSync(join(dir, "package.json"), JSON.stringify({ name: "fixture", version: "1.2.3" }));
for (const args of [
  ["init", "-q"],
  ["add", "-A"],
  ["-c", "user.email=fixture@example.com", "-c", "user.name=fixture", "commit", "-qm", "fixture"],
]) {
  const done = spawnSync("git", args, { cwd: dir, encoding: "utf8" });
  console.log(args.join(" "), "->", done.status, JSON.stringify(done.stderr));
}
const describe = spawnSync("git", ["describe", "--tags", "--exact-match"], { cwd: dir, encoding: "utf8" });
console.log("describe ->", describe.status, JSON.stringify(describe.stdout), JSON.stringify(describe.stderr));
const run = spawnSync("bash", [resolve("/home/runner/work/atomaton/atomaton/.github/atomaton/scripts/publish-release.sh")], {
  cwd: dir,
  encoding: "utf8",
  env: { ...process.env, PATH: `${bin}:${process.env.PATH ?? ""}`, GITHUB_REF: "refs/tags/v1.2.3", GITHUB_REF_NAME: "v1.2.3" },
});
console.log("run ->", run.status);
console.log("stdout:", JSON.stringify(run.stdout));
console.log("stderr:", JSON.stringify(run.stderr));
console.log("gh:", readFileSync(log, "utf8"));
