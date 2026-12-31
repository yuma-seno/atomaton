/**
 * A real remote that drops the first `failures` connections the way a network does, for
 * testing the retries around `git ls-remote` and `git fetch`. An `ext::` remote rather than
 * a fake `git`, so everything but the connection is git's own.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { hermeticEnv } from "./harness.ts";

/** Point `work`'s `origin` (the bare repository `remote`) through the failing connection. */
export function makeOriginFlaky(root: string, work: string, remote: string, failures: number): void {
  const counter = join(root, "failures-left");
  const script = join(root, "flaky.sh");
  writeFileSync(counter, `${failures}\n`);
  writeFileSync(
    script,
    [
      `left=$(cat '${counter}')`,
      'if [ "$left" -gt 0 ]; then',
      `  echo $((left - 1)) > '${counter}'`,
      '  echo "fatal: unable to access origin: Could not resolve host: github.com" >&2',
      "  exit 128",
      "fi",
      'exec git "$1" "$2"',
      "",
    ].join("\n"),
  );
  const git = (...args: string[]) => execFileSync("git", args, { cwd: work, env: hermeticEnv() });
  git("config", "protocol.ext.allow", "always");
  git("remote", "set-url", "origin", `ext::sh ${script} %s ${remote}`);
}
