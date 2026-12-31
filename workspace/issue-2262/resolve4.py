import re
p='src/entrypoints/machinery/testing/flaky-remote.ts'
s=open(p).read()
s=s[:s.index('/**')] + '''/**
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
  writeFileSync(counter, `${failures}\\n`);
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
    ].join("\\n"),
  );
  chmodSync(helper, 0o755);
  return { GITHUB_SERVER_URL: "flaky://origin", PATH: `${bin}:${process.env.PATH}` };
}
'''
open(p,'w').write(s)
def edit(path, fn):
    s=open(path).read(); n=fn(s); assert n!=s; open(path,'w').write(n)
def cb(s):
    for k in ('2','1'):
        s,n=re.subn(r'makeOriginFlaky\(fixture\.root, fixture\.work, join\(fixture\.root, "remote\.git"\), '+k+r'\);\n(\s*)const result = run\((.*?), fixture, \{ (.*?) \}\);',
          lambda m: f'const flaky = makeOriginFlaky(fixture.root, join(fixture.root, "remote.git"), {k});\n{m.group(1)}const result = run({m.group(2)}, fixture, {{ {m.group(3)}, ...flaky }});', s)
        assert n==1
    return s
edit('src/entrypoints/machinery/checkout-branch.test.ts', cb)
edit('src/entrypoints/machinery/resolve-pr-branch.test.ts', lambda s: s.replace('makeOriginFlaky(root, work, join(root, "remote.git"), 2);\n      const r = run([headRule("atomaton/issue-9")], undefined, work);','const flaky = makeOriginFlaky(root, join(root, "remote.git"), 2);\n      const r = run([headRule("atomaton/issue-9")], undefined, work, flaky);'))
