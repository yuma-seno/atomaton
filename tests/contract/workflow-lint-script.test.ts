import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, sep } from "node:path";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

/**
 * `lint-workflows.sh` as the check runs it: from the default branch's tree, inside the
 * pull request's. `go` is faked, because it is what reaches the network; the actionlint
 * it "installs" records what it was asked to lint.
 */

const SOURCE = join(import.meta.dir, "../workflow-lint");
const FIXTURE = "broken-cancelled-in-step-env.yml";

let dir: string;
let main: string;
let pr: string;
let log: string;

function executable(path: string, body: string): void {
  writeFileSync(path, `#!/usr/bin/env bash\n${body}`);
  chmodSync(path, 0o755);
}

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "atomaton-lint-script-"));
  main = join(dir, "main/tests/workflow-lint");
  pr = join(dir, "pr");
  log = join(dir, "actionlint.log");
  for (const path of [main, join(pr, "dist/.github/workflows"), join(dir, "bin"), join(dir, "tmp")]) {
    mkdirSync(path, { recursive: true });
  }
  for (const file of ["lint-workflows.sh", FIXTURE]) copyFileSync(join(SOURCE, file), join(main, file));
  chmodSync(join(main, "lint-workflows.sh"), 0o755);
  writeFileSync(join(pr, "dist/.github/workflows/shipped.yml"), "on: push\n");
  executable(
    join(dir, "bin/go"),
    `cat > "$GOBIN/actionlint" <<'FAKE' 2>/dev/null || { mkdir -p "$GOBIN" && exec "$0" "$@"; }
#!/usr/bin/env bash
printf '%s\\t' "$PWD" "$@" >> "$LINT_LOG"
echo >> "$LINT_LOG"
case "$*" in *${FIXTURE}*) echo "$FIXTURE_ERROR"; exit 1 ;; esac
FAKE
chmod +x "$GOBIN/actionlint"
`,
  );
  // An actionlint an earlier command of the pull request could have left on PATH.
  executable(join(dir, "bin/actionlint"), `touch "${join(dir, "planted-ran")}"\n`);
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

function lint(fixtureError = 'calling function "cancelled" is not allowed here') {
  const env = {
    ...hermeticEnv(),
    PATH: `${join(dir, "bin")}:${process.env.PATH}`,
    TMPDIR: join(dir, "tmp"),
    LINT_LOG: log,
    FIXTURE_ERROR: fixtureError,
  };
  return spawnSync("bash", [join(main, "lint-workflows.sh")], { cwd: pr, env, encoding: "utf8" });
}

/** Each actionlint call, as where it ran and what it was given. */
function calls(): { cwd: string; args: string[] }[] {
  return readFileSync(log, "utf8")
    .trim()
    .split("\n")
    .map((line) => {
      const [cwd = "", ...args] = line.split("\t").filter(Boolean);
      return { cwd, args };
    });
}

describe("lint-workflows.sh", () => {
  test("lints the pull request's dist with the default branch's fixture", () => {
    expect(lint().status).toBe(0);
    const linted = calls().flatMap(({ cwd, args }) => args.map((arg) => resolve(cwd, arg)));
    expect(linted).toContain(join(pr, "dist/.github/workflows/shipped.yml"));
    expect(linted).toContain(join(main, FIXTURE));
  });

  test("runs the version it installs, not an actionlint already on PATH", () => {
    expect(lint().status).toBe(0);
    expect(existsSync(join(dir, "planted-ran"))).toBe(false);
  });

  // actionlint otherwise reads `.github/actionlint.yaml` of the project it lints, and
  // that file can ignore any finding.
  test("names its own config, so the pull request's is not read", () => {
    expect(lint().status).toBe(0);
    for (const { cwd, args } of calls()) {
      const at = args.findIndex((arg) => /^--?config-file(=|$)/.test(arg));
      expect(at, args.join(" ")).toBeGreaterThanOrEqual(0);
      const named = args[at]?.split("=")[1] ?? args[at + 1] ?? "";
      expect(resolve(cwd, named).startsWith(pr + sep), args.join(" ")).toBe(false);
    }
  });

  test("ignores a job's `cache-mode` and no other unknown key", () => {
    expect(lint().status).toBe(0);
    const unknown = (key: string, section: string) => `unexpected key "${key}" for "${section}" section. expected one of "env"`;
    for (const { args } of calls()) {
      const ignored = args.flatMap((arg, at) => (arg === "-ignore" ? [new RegExp(args[at + 1] ?? "")] : []));
      const isIgnored = (message: string) => ignored.some((pattern) => pattern.test(message));
      expect(isIgnored(unknown("cache-mode", "job"))).toBe(true);
      expect(isIgnored(unknown("cache-mod", "job"))).toBe(false);
      expect(isIgnored(unknown("cache-mode", "workflow"))).toBe(false);
    }
  });

  test("fails when the fixture is rejected for any other reason", () => {
    expect(lint("could not read the file").status).not.toBe(0);
  });
});
