import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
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
  const git = fakeTool([...(options.git ?? []), COMPLETE]);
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

const COMPLETE: Answer = { match: ["--is-shallow-repository"], stdout: "false" };
const NO_COPY_OF_BASE: Answer = { match: ["rev-parse", "--verify"], code: 1 };
const MERGE_BASE: Answer = { match: ["merge-base"], stdout: "abc123" };
const TWO_COMMITS: Answer = { match: ["rev-list", "--count"], stdout: "2" };
const LATEST = "https://github.com/gitleaks/gitleaks/releases/latest";
const RELEASE: Answer = { match: [LATEST], stdout: "https://github.com/gitleaks/gitleaks/releases/tag/v8.18.0" };

describe("the commits to scan", () => {
  test("with the merge base known, the range is the one git answered", () => {
    const git = fakeTool([MERGE_BASE, COMPLETE]);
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
      git: [{ match: ["fetch", "origin", "main"], code: 1 }, NO_COPY_OF_BASE, MERGE_BASE],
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
      git: [{ match: ["fetch", "origin", "release/2"], code: 1 }, NO_COPY_OF_BASE],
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

interface WorkTreeState {
  readonly config: string;
  readonly shallow: string | null;
}

const readOptionalFile = (path: string): string | null => (existsSync(path) ? readFileSync(path, "utf8") : null);

function snapshotWorkTree(at: string): WorkTreeState {
  return {
    config: readFileSync(join(at, ".git", "config"), "utf8"),
    shallow: readOptionalFile(join(at, ".git", "shallow")),
  };
}

function promisorFiles(at: string): string[] {
  const packDir = join(at, ".git", "objects", "pack");
  if (!existsSync(packDir)) return [];
  return readdirSync(packDir).filter((name) => name.endsWith(".promisor"));
}

function expectWorkTreeUntouched(at: string, before: WorkTreeState): void {
  const after = snapshotWorkTree(at);
  expect(after.config).toBe(before.config);
  expect(after.config).not.toContain("promisor");
  expect(after.config).not.toContain("partialclonefilter");
  expect(after.shallow).toBe(before.shallow);
  expect(existsSync(join(at, ".git", "objects", "info", "alternates"))).toBe(false);
  expect(promisorFiles(at)).toEqual([]);
  const fsck = spawnSync("git", ["fsck", "--full"], { cwd: at, encoding: "utf8", env: hermeticEnv() });
  expect(fsck.status, (fsck.stderr || fsck.stdout).trim()).toBe(0);
}

/** Run `git -C <target> log -p` the way gitleaks does, inheriting the env gitleaks received. */
function readGitleaksLog(
  at: string,
  cmd: string[],
  env: NodeJS.ProcessEnv | undefined,
  format: string,
): RunResult {
  expect(cmd[0]).toBe("/tmp/gitleaks");
  expect(cmd[1]).toBe("git");
  const logOpts = cmd.find((arg) => arg.startsWith("--log-opts="));
  expect(logOpts).toBeDefined();
  const range = logOpts!.slice("--log-opts=".length);
  const target = cmd.at(-1)!;
  expect(realpathSync(resolve(at, target))).toBe(realpathSync(at));
  const result = spawnSync("git", ["-C", target, "log", `--format=${format}`, "-p", range], {
    cwd: at,
    encoding: "utf8",
    env: { ...hermeticEnv(), ...env },
  });
  return { code: result.status ?? 1, stdout: result.stdout.trim(), stderr: result.stderr.trim() };
}

function expectNoTokenStored(root: string, token: string): void {
  if (!existsSync(root)) return;
  const basic = Buffer.from(`x-access-token:${token}`).toString("base64");
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) {
      expectNoTokenStored(path, token);
    } else if (entry.isFile() && !entry.name.endsWith(".sample")) {
      const text = readFileSync(path, "utf8");
      expect(text, path).not.toContain(basic);
      expect(text, path).not.toContain(token);
      expect(text.toLowerCase(), path).not.toContain("authorization");
    }
  }
}

// The check job checks out one commit, and on a private repository the scan has no
// token: what it reads has to be fetched before origin goes out of reach. Real
// repositories, because what matters is what git itself holds after each step.
describe("from a real checkout", () => {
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

  /** `trunk`, and `work` two commits past it, each commit with contents of its own. */
  function origin(): { url: string; remote: string; base: string } {
    const remote = join(dir, "remote");
    mkdirSync(remote);
    git(remote, "init", "--quiet", "--initial-branch=trunk");
    git(remote, "config", "uploadpack.allowFilter", "true");
    git(remote, "config", "uploadpack.allowAnySHA1InWant", "true");
    commit(remote, "one");
    commit(remote, "two");
    const base = git(remote, "rev-parse", "HEAD").stdout;
    git(remote, "switch", "--quiet", "-c", "work");
    commit(remote, "three");
    // Rewritten, so the range holds contents the tip's tree does not.
    commit(remote, "four", "three");
    return { url: `file://${remote}`, remote, base };
  }

  function commit(remote: string, name: string, file = name): void {
    writeFileSync(join(remote, file), `${name}\n`);
    git(remote, "add", file);
    git(remote, "commit", "--quiet", "-m", name);
  }

  function clone(url: string, ...cloneArgs: string[]): string {
    const at = join(dir, "clone");
    expect(git(dir, "clone", "--quiet", "--branch", "work", ...cloneArgs, url, at).code).toBe(0);
    return at;
  }

  const cutOff = (at: string) => {
    git(at, "remote", "set-url", "origin", join(dir, "gone"));
    rmSync(join(dir, "remote"), { recursive: true, force: true });
  };

  /** A checkout of `work` whose origin is then gone. */
  function checkout(...cloneArgs: string[]): { at: string; base: string } {
    const { url, base } = origin();
    const at = clone(url, ...cloneArgs);
    cutOff(at);
    return { at, base };
  }

  function scanIn(
    at: string,
    options: {
      env?: NodeJS.ProcessEnv;
      projectBase?: () => BaseRead;
      fetchOnly?: boolean;
      onGitleaks?: (cmd: string[], env: NodeJS.ProcessEnv | undefined) => void;
    } = {},
  ) {
    const { onGitleaks, env: optionEnv, ...scanOptions } = options;
    const tmp = join(dir, "tmp");
    mkdirSync(tmp, { recursive: true });
    const base = scan({
      projectBase: () => ({ known: true, branch: "trunk" }),
      curl: [RELEASE],
      ...scanOptions,
      env: { TMPDIR: tmp, ...optionEnv },
    });
    const run: ScanDeps["run"] = (cmd, env) => {
      if (cmd[0] === "/tmp/gitleaks") onGitleaks?.(cmd, env);
      return base.deps.run(cmd, env);
    };
    const status = scanSecrets({ ...base.deps, git: (...args) => git(at, ...args), run }, options);
    return { status, out: base.out.join("\n"), err: base.err.join("\n"), commands: base.commands.calls };
  }

  /** The commits a range names, and their changes, as the checkout can show them. */
  const changes = (at: string, range: string) => git(at, "log", "--format=%H %s", "-p", range);

  test("a checkout of one commit is scanned over the same commits as a full one", () => {
    const { url, remote, base } = origin();
    // A base that moved on and was merged back in, so the range is not a straight line.
    git(remote, "switch", "--quiet", "trunk");
    commit(remote, "five");
    const merged = git(remote, "rev-parse", "HEAD").stdout;
    git(remote, "switch", "--quiet", "work");
    git(remote, "merge", "--quiet", "--no-ff", "trunk", "-m", "merge trunk");
    commit(remote, "six");
    const expected = changes(remote, `${merged}..work`);
    expect(expected.stdout).toContain("three");
    expect(merged).not.toBe(base);

    const at = clone(url, "--depth", "1");
    const before = snapshotWorkTree(at);
    let afterCutOff: WorkTreeState | undefined;
    let log: RunResult | undefined;
    const result = scanIn(at, {
      onGitleaks: (cmd, env) => {
        expectWorkTreeUntouched(at, before);
        cutOff(at);
        afterCutOff = snapshotWorkTree(at);
        log = readGitleaksLog(at, cmd, env, "%H %s");
      },
    });
    expect(result.status).toBe(0);
    expect(result.out).toContain(`Scanning ${merged}..HEAD`);
    expectWorkTreeUntouched(at, afterCutOff ?? before);
    expect(log).toBeDefined();
    expect(log!.code, log!.stderr).toBe(0);
    expect(log!.stdout).toBe(expected.stdout);
  });

  test("what was fetched beforehand is enough once origin is out of reach", () => {
    const { url, remote, base } = origin();
    const expected = changes(remote, `${base}..work`);
    const at = clone(url, "--depth", "1");
    const before = snapshotWorkTree(at);

    const fetched = scanIn(at, { fetchOnly: true });
    expect(fetched.status).toBe(0);
    expect(fetched.commands).toEqual([]);
    expectWorkTreeUntouched(at, before);

    cutOff(at);
    const beforeSecondScan = snapshotWorkTree(at);
    let log: RunResult | undefined;
    const result = scanIn(at, {
      onGitleaks: (cmd, env) => {
        log = readGitleaksLog(at, cmd, env, "%H %s");
      },
    });
    expect(result.status).toBe(0);
    expect(result.out).toContain(`Scanning ${base}..HEAD`);
    expectWorkTreeUntouched(at, beforeSecondScan);
    expect(log).toBeDefined();
    expect(log!.code, log!.stderr).toBe(0);
    expect(log!.stdout).toBe(expected.stdout);
  });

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

  test("a shallow checkout nothing could deepen is a scan that did not run", () => {
    const { at } = checkout("--depth", "1", "--no-single-branch");
    const before = snapshotWorkTree(at);
    const result = scanIn(at);
    expect(result.status).toBe(1);
    expect(result.err).toContain("did not run");
    expectWorkTreeUntouched(at, before);
  });

  test("so is a range whose contents cannot be fetched", () => {
    const { url } = origin();
    const at = clone(url, "--filter=blob:none");
    cutOff(at);
    const result = scanIn(at);
    expect(result.status).toBe(1);
    expect(result.err).toContain("could not read the contents");
  });

  test("so is a checkout without the base", () => {
    const { at } = checkout("--single-branch");
    const result = scanIn(at);
    expect(result.status).toBe(1);
    expect(result.err).toContain("did not run");
  });
});

// The private repository itself: an origin over HTTP that answers only the token, and
// the script run as the workflow runs it, so the token's route to `git` is the real one.
describe("--fetch-only against an origin that requires the token", () => {
  const TOKEN = "t0ken";
  let dir: string;
  let server: ReturnType<typeof Bun.serve>;

  const git = (cwd: string, ...args: string[]) =>
    spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", ...args], {
      cwd,
      encoding: "utf8",
      env: hermeticEnv(),
    });

  /** `git http-backend`, behind the one header GitHub would accept. */
  async function serve(request: Request): Promise<Response> {
    const expected = `basic ${Buffer.from(`x-access-token:${TOKEN}`).toString("base64")}`;
    if (request.headers.get("authorization")?.toLowerCase() !== expected.toLowerCase()) {
      return new Response("", { status: 401, headers: { "www-authenticate": "Basic" } });
    }
    const url = new URL(request.url);
    const backend = Bun.spawn(["git", "http-backend"], {
      env: {
        ...hermeticEnv(),
        GIT_PROJECT_ROOT: dir,
        GIT_HTTP_EXPORT_ALL: "1",
        PATH_INFO: url.pathname,
        QUERY_STRING: url.search.slice(1),
        REQUEST_METHOD: request.method,
        CONTENT_TYPE: request.headers.get("content-type") ?? "",
        HTTP_CONTENT_ENCODING: request.headers.get("content-encoding") ?? "",
        HTTP_GIT_PROTOCOL: request.headers.get("git-protocol") ?? "",
      },
      stdin: new Uint8Array(await request.arrayBuffer()),
      stdout: "pipe",
    });
    const output = Buffer.from(await new Response(backend.stdout).arrayBuffer());
    const split = output.indexOf("\r\n\r\n");
    const headers = new Headers();
    let status = 200;
    for (const line of output.subarray(0, split).toString().split("\r\n")) {
      const [name = "", value = ""] = line.split(/: (.*)/);
      if (name === "Status") status = Number.parseInt(value, 10);
      else headers.set(name, value);
    }
    return new Response(output.subarray(split + 4), { status, headers });
  }

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "atomaton-scan-http-"));
    const remote = join(dir, "remote");
    mkdirSync(remote);
    git(remote, "init", "--quiet", "--initial-branch=trunk");
    git(remote, "config", "uploadpack.allowFilter", "true");
    git(remote, "config", "uploadpack.allowAnySHA1InWant", "true");
    for (const [branch, contents] of [["trunk", "one"], ["work", "two"], ["work", "three"]]) {
      git(remote, "switch", "--quiet", "-C", branch!);
      writeFileSync(join(remote, "file"), `${contents}\n`);
      git(remote, "add", "file");
      git(remote, "commit", "--quiet", "-m", contents!);
    }
    server = Bun.serve({ port: 0, hostname: "127.0.0.1", fetch: serve });
  });
  afterEach(() => {
    server.stop(true);
    rmSync(dir, { recursive: true, force: true });
  });

  /** A one-commit checkout of `work` that, like the job's, holds no credential. */
  function checkout(): string {
    const at = join(dir, "clone");
    expect(git(dir, "clone", "--quiet", "--depth", "1", "--branch", "work", `file://${dir}/remote`, at).status).toBe(0);
    git(at, "remote", "set-url", "origin", `${server.url.origin}/remote`);
    return at;
  }

  async function fetchOnly(at: string, env: Record<string, string>, tmp = join(dir, "tmp")): Promise<number> {
    mkdirSync(tmp, { recursive: true });
    const script = join(import.meta.dir, "scan-secrets.ts");
    return Bun.spawn(["bun", "--config=/dev/null", "--no-env-file", "run", script, "--fetch-only"], {
      cwd: at,
      env: {
        ...hermeticEnv(),
        TMPDIR: tmp,
        GIT_TERMINAL_PROMPT: "0",
        GITHUB_BASE_REF: "trunk",
        GITHUB_SERVER_URL: server.url.origin,
        ...env,
      },
      stdout: "ignore",
      stderr: "ignore",
    }).exited;
  }

  test("the range is readable afterwards, with origin gone and no token left behind", async () => {
    const at = checkout();
    const scanTmp = join(dir, "tmp");
    const before = snapshotWorkTree(at);
    expect(await fetchOnly(at, { ATOMATON_FETCH_TOKEN: TOKEN }, scanTmp)).toBe(0);
    expectWorkTreeUntouched(at, before);
    expectNoTokenStored(dir, TOKEN);
    server.stop(true);

    const prevTmpdir = process.env.TMPDIR;
    process.env.TMPDIR = scanTmp;
    let log: RunResult | undefined;
    let status: number;
    let err: string[];
    try {
      const s = scan({
        env: { GITHUB_BASE_REF: "trunk", TMPDIR: scanTmp },
        projectBase: () => ({ known: true, branch: "trunk" }),
        curl: [RELEASE],
      });
      const run: ScanDeps["run"] = (cmd, env) => {
        if (cmd[0] === "/tmp/gitleaks") log = readGitleaksLog(at, cmd, env, "%s");
        return s.deps.run(cmd, env);
      };
      const localGit = (...args: string[]): RunResult => {
        const result = git(at, ...args);
        return { code: result.status ?? 1, stdout: result.stdout.trim(), stderr: result.stderr.trim() };
      };
      status = scanSecrets({ ...s.deps, git: localGit, run });
      err = s.err;
    } finally {
      if (prevTmpdir === undefined) delete process.env.TMPDIR;
      else process.env.TMPDIR = prevTmpdir;
    }
    expect(status, err.join("\n")).toBe(0);
    expectWorkTreeUntouched(at, before);
    expect(log).toBeDefined();
    expect(log!.code, log!.stderr).toBe(0);
    expect(log!.stdout).toContain("-one\n+two");
    expect(log!.stdout).toContain("-two\n+three");
    expectNoTokenStored(dir, TOKEN);
  });

  test("without the token it fails", async () => {
    expect(await fetchOnly(checkout(), {})).toBe(1);
  });
});
