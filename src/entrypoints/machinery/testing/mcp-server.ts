/**
 * What the MCP server test files share: starting a server, speaking to it, and the
 * remote a branch test pushes to.
 */
import { execFileSync, spawn } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join } from "node:path";
import { pathToFileURL } from "node:url";
// The servers are spawned with the ambient environment, and inside an Atomaton run that
// includes the run's own `TYPE` and `NUMBER`. See `hermeticEnv`.
import { hermeticEnv, serveAsRepository } from "./harness.ts";
import { FAKE_GH_IMPL } from "./fake-gh-env.ts";

export const SCRIPTS_DIR = join(process.cwd(), "src/entrypoints/tools/mcp");

/**
 * Point this server's `gh` at the fake, and leave the real one unusable.
 *
 * PATH cannot carry this on Windows -- see `ghCommand` in `adapters/github/gh.ts`. It was tried
 * here too, and the way it failed was to reach the real CLI with the developer's own
 * credentials: a GraphQL fixture in this file was answered by GitHub itself.
 */
export function fakeGhSeam(): Record<string, string> {
  return {
    ATOMATON_FAKE_GH: FAKE_GH_IMPL,
    GH_TOKEN: "fake-gh-must-be-used",
    GITHUB_TOKEN: "fake-gh-must-be-used",
  };
}

/**
 * Send one JSON-RPC request to a server and resolve its first response line.
 *
 * `timeoutMs` is a parameter rather than a fixed five seconds because how long a
 * server takes to answer `initialize` is a property of that server, not of this
 * harness. Every server answers well inside the default now, including `search.ts`,
 * which used to answer in minutes and had no test for that reason.
 */
export function sendRequest(
  script: string,
  request: Record<string, unknown>,
  env: Record<string, string> = {},
  cwd = process.cwd(),
  extraArgs: string[] = [],
  timeoutMs = 5000,
): Promise<any> {
  return new Promise((resolve, reject) => {
    // An absolute path is a script the test wrote rather than one under `src/` —
    // the entry that deliberately does NOT harden itself, which no shipped program is.
    const path = isAbsolute(script) ? script : `${SCRIPTS_DIR}/${script}`;
    const child = spawn("bun", ["run", path, ...extraArgs], {
      env: { ...hermeticEnv(), GITHUB_REPOSITORY: "owner/repo", GITHUB_SERVER_URL: pathToFileURL(dirname(cwd)).href, ...env },
      cwd,
    });
    let out = "";
    child.stdout.on("data", (d) => (out += d.toString()));
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`timed out waiting for response from ${script}`));
    }, timeoutMs);
    child.stdout.on("data", () => {
      const line = out.split("\n").find((l) => l.trim());
      if (line) {
        clearTimeout(timer);
        child.kill();
        try {
          resolve(JSON.parse(line));
        } catch (e) {
          reject(e);
        }
      }
    });
    child.stdin.write(JSON.stringify(request) + "\n");
  });
}

export const INIT_PARAMS = {
  protocolVersion: "2024-11-05",
  capabilities: {},
  clientInfo: { name: "test-client", version: "1.0.0" },
};

export const INIT_REQUEST = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: INIT_PARAMS,
};

export function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

export function makeRemoteBranchFixture(): { root: string; seed: string; work: string } {
  const root = mkdtempSync(join(tmpdir(), "atomaton-sync-branch-"));
  const remote = join(root, "remote.git");
  const seed = join(root, "seed");
  const work = join(root, "work");
  git(root, "init", "--bare", "--initial-branch=atomaton/issue-1", remote);
  serveAsRepository(root, remote);
  git(root, "init", "--initial-branch=atomaton/issue-1", seed);
  git(seed, "config", "user.name", "Atomaton Test");
  git(seed, "config", "user.email", "atomaton@example.com");
  writeFileSync(join(seed, "value.txt"), "one\n");
  git(seed, "add", "value.txt");
  git(seed, "commit", "-m", "initial");
  git(seed, "remote", "add", "origin", remote);
  git(seed, "push", "-u", "origin", "atomaton/issue-1");
  git(root, "clone", "--branch", "atomaton/issue-1", remote, work);
  return { root, seed, work };
}

/** GitHub's own answer to a credential without `workflows` permission (#799). */
export const GITHUB_WORKFLOWS_REFUSAL =
  "refusing to allow a GitHub App to create or update workflow '.github/workflows/x.yml' without 'workflows' permission";

/**
 * A bare remote that refuses every push, in GitHub's own words for a credential that may
 * not write the path the commit touches.
 *
 * A `pre-receive` hook rather than a stand-in for `git push`: what the classification in
 * `lib/github/git.ts` reads is the remote's own answer, and a fake would answer with
 * whatever the test expected, proving only that it did.
 */
export function refusePushesAsGitHub(root: string): void {
  const hooks = join(root, "remote.git", "hooks");
  mkdirSync(hooks, { recursive: true });
  const hook = join(hooks, "pre-receive");
  writeFileSync(hook, `#!/bin/sh\necho "${GITHUB_WORKFLOWS_REFUSAL}" >&2\nexit 1\n`);
  chmodSync(hook, 0o755);
}
