/**
 * A remote that drops the first `failures` connections the way a network does, for testing
 * the retries around `git ls-remote` and `git fetch`. A remote helper rather than a fake
 * `git`, so everything but the connection is git's own.
 *
 * The git that talks to the remote reads nothing of the work tree's config, so the failing
 * connection is named by the server address: the child is given the returned variables.
 */
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Make `repositoryAt` answer with `remote` (a bare repository), after failing `failures` times. */
export function makeOriginFlaky(root: string, remote: string, failures: number): Record<string, string> {
  const counter = join(root, "failures-left");
  const bin = join(root, "flaky-bin");
  mkdirSync(bin);
  writeFileSync(counter, `${failures}\n`);
  const helper = join(bin, "git-remote-flaky");
  writeFileSync(
    helper,
    [
      "#!/bin/sh",
      `left=$(cat '${counter}')`,
      'if [ "$left" -gt 0 ]; then',
      `  echo $((left - 1)) > '${counter}'`,
      '  echo "fatal: unable to access origin: Could not resolve host: github.com" >&2',
      "  exit 128",
      "fi",
      `exec git remote-ext "$1" "git %s ${remote}"`,
      "",
    ].join("\n"),
  );
  chmodSync(helper, 0o755);
  return { GITHUB_SERVER_URL: "flaky://origin", PATH: `${bin}:${process.env.PATH}` };
}
