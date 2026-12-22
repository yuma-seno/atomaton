// Real network and real gitleaks; only the range is faked (HEAD~1..HEAD), so nothing is fetched.
const root = process.cwd();
const { scanSecrets } = await import(`${root}/src/entrypoints/machinery/scan-secrets.ts`);
const sh = (cmd: string[]) => {
  const r = Bun.spawnSync({ cmd, stdout: "pipe", stderr: "pipe" });
  return { code: r.exitCode ?? 1, stdout: r.stdout.toString(), stderr: r.stderr.toString() };
};
const base = sh(["git", "rev-parse", "HEAD~1"]).stdout.trim();
const code = scanSecrets({
  git: (...a: string[]) =>
    a[0] === "fetch" ? { code: 0, stdout: "", stderr: "" }
    : a[0] === "merge-base" ? { code: 0, stdout: base, stderr: "" }
    : sh(["git", ...a]),
  curl: (...a: string[]) => { const r = sh(["curl", ...a]); console.log("redirect:", r.stdout, "exit:", r.code); return r; },
  run: (cmd: string[]) => { console.log("run:", cmd.join(" ")); return Bun.spawnSync({ cmd, stdout: "inherit", stderr: "inherit" }).exitCode ?? 1; },
  env: { GITHUB_BASE_REF: "main" },
  projectBase: () => ({ known: true, branch: "main" }),
  out: console.log,
  err: console.error,
});
console.log("status:", code);
