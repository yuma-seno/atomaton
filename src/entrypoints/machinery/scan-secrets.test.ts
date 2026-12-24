import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { RunResult } from "../../adapters/github/gh.ts";
import { baseBranch, branchRange, scanSecrets, type BaseRead, type ScanDeps } from "./scan-secrets.ts";
import { hermeticEnv } from "./testing/harness.ts";

/**
 * The scan, replayed one path at a time.
 *
 * This check is the template's only default, so what it answers when it did not look
 * is a merge decision: green is read as "this branch was looked at and was clean".
 * Each way of not looking is a case here, and each one has to end in a non-zero exit
 * carrying its own cause — an empty log would be the same silence whichever of them
 * happened.
 *
 * The fakes are the tools the script reaches (`git`, `curl`, and the commands whose exit
 * code decides whether gitleaks arrived), not a rearrangement of its steps: every
 * test states the answers it wants and reads the lines the check would have printed.
 */

/** One answer a fake tool gives when every `match` string appears in its arguments. */
interface Answer {
  match: string[];
  code?: number;
  stdout?: string;
}

type Tool = ((...args: string[]) => RunResult) & { calls: string[][] };

function fakeTool(answers: readonly Answer[] = []): Tool {
  const calls: string[][] = [];
  const tool = (...args: string[]): RunResult => {
    calls.push(args);
    const answer = answers.find((candidate) => candidate.match.every((part) => args.includes(part)));
    return { code: answer?.code ?? 0, stdout: answer?.stdout ?? "", stderr: "" };
  };
  return Object.assign(tool, { calls });
}

/** The commands the script runs itself: `bash` downloads gitleaks, `/tmp/gitleaks` scans. */
type External = ((cmd: string[]) => number) & { calls: string[][] };

function fakeCommands(codes: Record<string, number> = {}): External {
  const calls: string[][] = [];
  const external = (cmd: string[]): number => {
    calls.push(cmd);
    return codes[cmd[0] ?? ""] ?? 0;
  };
  return Object.assign(external, { calls });
}

interface Scan {
  readonly deps: ScanDeps;
  readonly out: string[];
  readonly err: string[];
  readonly git: Tool;
  readonly curl: Tool;
  readonly commands: External;
}

function scan(
  options: {
    env?: NodeJS.ProcessEnv;
    projectBase?: () => BaseRead;
    git?: Answer[];
    curl?: Answer[];
    commands?: Record<string, number>;
  } = {},
): Scan {
  const out: string[] = [];
  const err: string[] = [];
  const git = fakeTool(options.git);
  const curl = fakeTool(options.curl);
  const commands = fakeCommands(options.commands);
  return {
    deps: {
      git,
      curl,
      run: commands,
      env: options.env ?? {},
      projectBase: options.projectBase ?? (() => ({ known: true, branch: "main" })),
      out: (line) => out.push(line),
      err: (line) => err.push(line),
    },
    out,
    err,
    git,
    curl,
    commands,
  };
}

const MERGE_BASE: Answer = { match: ["merge-base"], stdout: "abc123" };
const TWO_COMMITS: Answer = { match: ["rev-list", "--count"], stdout: "2" };
const LATEST = "https://github.com/gitleaks/gitleaks/releases/latest";
const RELEASE: Answer = { match: [LATEST], stdout: "https://github.com/gitleaks/gitleaks/releases/tag/v8.18.0" };

describe("the commits to scan", () => {
  test("with the merge base known, the range is the one git answered", () => {
    const git = fakeTool([MERGE_BASE]);
    expect(branchRange({ known: true, branch: "main" }, git)).toEqual({ known: true, range: "abc123..HEAD" });
    expect(git.calls).toContainEqual(["fetch", "--quiet", "origin", "main"]);
  });

  test("a base nobody could name fails the scan instead of scanning nothing", () => {
    const s = scan({
      projectBase: () => ({ known: false, why: "origin could not be read, so its default branch is unknown" }),
    });
    expect(scanSecrets(s.deps)).toBe(1);
    // Not one line of scanning: the failure is the whole of what this run did.
    expect(s.out).toEqual([]);
    expect(s.err.join("\n")).toContain("::error::");
    expect(s.err.join("\n")).toContain("origin could not be read, so its default branch is unknown");
  });

  test("a base that cannot be fetched fails the scan", () => {
    const s = scan({
      git: [{ match: ["fetch", "origin", "main"], code: 1 }, MERGE_BASE],
    });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.out).toEqual([]);
    expect(s.err.join("\n")).toContain("could not fetch 'main' from origin");
  });

  test("a merge base git cannot find fails the scan", () => {
    const s = scan({ git: [{ match: ["merge-base"], code: 1 }] });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.out).toEqual([]);
    expect(s.err.join("\n")).toContain("no merge base with 'main'");
  });

  test("the pull request's own base outranks the project's", () => {
    const s = scan({
      env: { GITHUB_BASE_REF: "release/2" },
      // Asked only when the event names no base, and this event does.
      projectBase: () => {
        throw new Error("the project's base must not be read when the event carries one");
      },
      git: [{ match: ["fetch", "origin", "release/2"], code: 1 }],
    });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.err.join("\n")).toContain("could not fetch 'release/2' from origin");
    expect(s.git.calls).toContainEqual(["fetch", "--quiet", "origin", "release/2"]);
  });

  test("a count that fails is not a range that adds nothing", () => {
    const s = scan({ git: [MERGE_BASE, { match: ["rev-list"], code: 1 }] });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.out).toContain("Scanning abc123..HEAD");
    expect(s.err.join("\n")).toContain("could not count the commits this branch adds");
  });
});

describe("the scan", () => {
  test("a range that adds no commit passes, with the count", () => {
    const s = scan({ git: [MERGE_BASE, { match: ["rev-list", "--count"], stdout: "0" }] });
    expect(scanSecrets(s.deps)).toBe(0);
    expect(s.out).toContain("Scanning abc123..HEAD");
    expect(s.out).toContain("0 commits: nothing this branch adds");
    // Nothing was fetched and nothing was run: an empty branch is answered by the count.
    expect(s.curl.calls).toEqual([]);
    expect(s.commands.calls).toEqual([]);
  });

  test("a range that adds commits downloads gitleaks and scans it", () => {
    const s = scan({ git: [MERGE_BASE, TWO_COMMITS], curl: [RELEASE] });
    expect(scanSecrets(s.deps)).toBe(0);
    expect(s.out).toContain("Scanning abc123..HEAD");
    expect(s.curl.calls[0]).toContain(LATEST);

    const [download, gitleaks] = s.commands.calls;
    expect(download?.[0]).toBe("bash");
    expect(download?.join(" ")).toContain("/releases/download/v8.18.0/gitleaks_8.18.0_linux_x64.tar.gz");
    // Without pipefail a `curl` that failed is reported through `tar`, which succeeds
    // on an empty stream and leaves no gitleaks behind.
    expect(download?.join(" ")).toContain("set -o pipefail");
    expect(gitleaks).toContain("--log-opts=abc123..HEAD");
  });

  test.each([
    ["the request fails", { code: 22 }],
    ["there is no redirect", { stdout: "" }],
    ["the redirect is not to a tag", { stdout: "https://github.com/gitleaks/gitleaks/releases" }],
    ["the redirect leaves the gitleaks repository", { stdout: "https://github.com/login" }],
    ["the tag would not be safe in a command", { stdout: "https://github.com/gitleaks/gitleaks/releases/tag/v1$(id)" }],
  ])("when %s, the release is unresolved and the scan fails", (_, answer) => {
    const s = scan({ git: [MERGE_BASE, TWO_COMMITS], curl: [{ match: [LATEST], ...answer }] });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.err.join("\n")).toContain("::error::could not resolve the latest gitleaks release");
    expect(s.err.join("\n")).not.toContain("found a credential");
    // Nothing was downloaded and nothing was scanned.
    expect(s.commands.calls).toEqual([]);
  });

  test("a download that fails fails the scan, and gitleaks is not run", () => {
    const s = scan({ git: [MERGE_BASE, TWO_COMMITS], curl: [RELEASE], commands: { bash: 1 } });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.err.join("\n")).toContain("could not download gitleaks v8.18.0");
    expect(s.err.join("\n")).not.toContain("found a credential");
    expect(s.commands.calls).toHaveLength(1);
  });

  test("a credential gitleaks finds is reported as one, and is non-zero", () => {
    const s = scan({ git: [MERGE_BASE, TWO_COMMITS], curl: [RELEASE], commands: { "/tmp/gitleaks": 1 } });
    expect(scanSecrets(s.deps)).toBe(1);
    expect(s.err.join("\n")).toContain("::error::gitleaks found a credential in this branch's commits");
  });

  test("the event's base is the one read, ahead of the project's", () => {
    expect(baseBranch({ GITHUB_BASE_REF: " release/2 " }, () => ({ known: true, branch: "main" }))).toEqual({
      known: true,
      branch: "release/2",
    });
  });
});

// A check without secrets has no token, so on a private repository nothing can be
// fetched: the scan reads what the checkout already brought. Real repositories, because
// what matters is what git itself holds after each kind of checkout.
describe("when origin cannot be read", () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "atomaton-scan-"));
  });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  function git(cwd: string, ...args: string[]): RunResult {
    const identity = ["-c", "user.name=t", "-c", "user.email=t@example.invalid"];
    const result = spawnSync("git", [...identity, ...args], { cwd, encoding: "utf8", env: hermeticEnv() });
    return { code: result.status ?? 1, stdout: result.stdout.trim(), stderr: result.stderr.trim() };
  }

  /** A checkout of branch `work`, two commits past `trunk`, whose origin is then gone. */
  function checkout(...cloneArgs: string[]): { at: string; base: string } {
    const remote = join(dir, "remote");
    mkdirSync(remote);
    git(remote, "init", "--quiet", "--initial-branch=trunk");
    const commit = (message: string) => git(remote, "commit", "--quiet", "--allow-empty", "-m", message);
    commit("one");
    commit("two");
    const base = git(remote, "rev-parse", "HEAD").stdout;
    git(remote, "switch", "--quiet", "-c", "work");
    commit("three");
    commit("four");

    const at = join(dir, "clone");
    expect(git(dir, "clone", "--quiet", "--branch", "work", ...cloneArgs, `file://${remote}`, at).code).toBe(0);
    git(at, "remote", "set-url", "origin", join(dir, "gone"));
    return { at, base };
  }

  function scanIn(at: string, options: { env?: NodeJS.ProcessEnv; projectBase?: () => BaseRead } = {}) {
    const run = scan({ projectBase: () => ({ known: true, branch: "trunk" }), curl: [RELEASE], ...options });
    const status = scanSecrets({ ...run.deps, git: (...args) => git(at, ...args) });
    return { status, out: run.out.join("\n"), err: run.err.join("\n") };
  }

  test("a complete checkout is scanned against its own copy of the base", () => {
    const { at, base } = checkout();
    const result = scanIn(at);
    expect(result.status).toBe(0);
    expect(result.out).toContain(`Scanning ${base}..HEAD`);
  });

  test("the base's name comes from the workflow when origin cannot name it", () => {
    const { at, base } = checkout();
    const result = scanIn(at, {
      env: { ATOMATON_DEFAULT_BRANCH: "trunk" },
      projectBase: () => ({ known: false, why: "could not read origin" }),
    });
    expect(result.status).toBe(0);
    expect(result.out).toContain(`Scanning ${base}..HEAD`);
  });

  test("a shallow checkout is still a scan that did not run", () => {
    const { at } = checkout("--depth", "1", "--no-single-branch");
    const result = scanIn(at);
    expect(result.status).toBe(1);
    expect(result.err).toContain("did not run");
  });

  test("so is a checkout without the base", () => {
    const { at } = checkout("--single-branch");
    const result = scanIn(at);
    expect(result.status).toBe(1);
    expect(result.err).toContain("did not run");
  });
});
