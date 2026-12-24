/**
 * gh-counting.test.ts — every request `gh` makes reaches the job's record, and a refused
 * one says which bucket refused it.
 *
 * Each case runs the real module in a child process, because what is under test is what
 * a process leaves behind: the job's file after it was killed, and its stderr. The fake
 * `gh` is a script of this test's own, so it can print what `GH_DEBUG=1` prints and what a
 * refusal prints.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const GH = join(import.meta.dir, "gh.ts");

/**
 * The fake. A `--paginate` argv gets the three request lines `GH_DEBUG=1` prints for three
 * pages -- only when `GH_DEBUG` is set, as the real one -- around one line `gh` would print
 * anyway. `FAKE_REFUSE` makes every other call fail as a quota refusal, and
 * `api rate_limit` answers with `core` empty.
 */
const FAKE = `
const argv = process.argv.slice(2);
if (argv.includes("rate_limit")) {
  require("node:fs").writeFileSync(process.env.FAKE_SEEN_TOKEN, process.env.GH_TOKEN ?? "");
  process.stdout.write(JSON.stringify({ resources: {
    core: { limit: 5000, used: 5000, remaining: 0, reset: 1800000000 },
    graphql: { limit: 5000, used: 12, remaining: 4988, reset: 1800000000 },
  } }));
  process.exit(0);
}
if (process.env.FAKE_REFUSE) {
  process.stderr.write("gh: API rate limit exceeded for installation ID 1. (HTTP 403)\\n");
  process.exit(1);
}
if (argv.includes("--paginate") && process.env.GH_DEBUG) {
  const lines = ["[git.exe remote -v]"];
  for (const page of [1, 2, 3]) {
    lines.push("* Request at 2026-12-23 18:57:33 +0900", "* Request to https://api.github.com/repos/o/r/labels?page=" + page, "* Request took 300ms");
  }
  lines.splice(4, 0, "a warning gh prints anyway");
  process.stderr.write(lines.join("\\n") + "\\n");
}
process.stdout.write("[]");
`;

let dir = "";
let calls = "";

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "gh-counting-"));
  calls = join(dir, "calls.jsonl");
  writeFileSync(join(dir, "fake-gh.ts"), FAKE);
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

/** The quota readings in the job's file, without their times. */
function readings(): Record<string, unknown>[] {
  return readFileSync(calls, "utf8")
    .split("\n")
    .filter((line) => line !== "")
    .flatMap((line) => (JSON.parse(line) as { limits?: { at: string }[] }).limits ?? [])
    .map(({ at, ...rest }) => rest);
}

/** Run `body` in a child that has imported `gh` and `ghBytes`; its stdout and stderr come back. */
function child(body: string, env: Record<string, string> = {}): { code: number; stdout: string; stderr: string } {
  const script =
    `const { gh, ghAs, ghBytes } = await import(${JSON.stringify(GH)});\n` +
    `const { updateTokenFromEnv } = await import(${JSON.stringify(join(import.meta.dir, "update-token.ts"))});\n${body}`;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: join(dir, "fake-gh.ts"),
      ATOMATON_GH_CALLS_FILE: calls,
      GH_TOKEN: "fake-gh-must-be-used",
      GH_DEBUG: "",
      FAKE_SEEN_TOKEN: join(dir, "seen-token"),
      ...env,
    },
  });
  return { code: proc.exitCode ?? 1, stdout: proc.stdout.toString(), stderr: proc.stderr.toString() };
}

/** The job's file summed by endpoint, as `record-gh-calls` sums it. */
function recorded(): Record<string, number> {
  const sum: Record<string, number> = {};
  for (const line of readFileSync(calls, "utf8").split("\n")) {
    if (line.trim() === "") continue;
    for (const [key, n] of Object.entries((JSON.parse(line) as { counts?: Record<string, number> }).counts ?? {})) {
      sum[key] = (sum[key] ?? 0) + n;
    }
  }
  return sum;
}

describe("the job's record", () => {
  // atoma stops an agent's MCP servers with SIGKILL, which runs no exit hook.
  test("keeps the calls of a process that was killed", () => {
    const r = child(`gh("api", "repos/o/r/issues/1"); gh("api", "repos/o/r/issues/2"); process.kill(process.pid, "SIGKILL");`);
    expect(r.code).not.toBe(0);
    expect(recorded()).toEqual({ "api repos/:repo/issues/:n": 2 });
  });

  test("counts a paginated call by its pages, and gives the caller stderr without the debug lines", () => {
    const r = child(`process.stdout.write(JSON.stringify(gh("api", "--paginate", "repos/o/r/labels")));`);
    expect(r.code, r.stderr).toBe(0);
    expect(recorded()).toEqual({ "api repos/:repo/labels": 3 });
    expect(JSON.parse(r.stdout)).toEqual({ code: 0, stdout: "[]", stderr: "a warning gh prints anyway" });
  });

  test("counts a call that is not paginated once, and does not turn on the debug lines for it", () => {
    const r = child(`process.stdout.write(JSON.stringify(gh("api", "repos/o/r/labels")));`);
    expect(r.code, r.stderr).toBe(0);
    expect(recorded()).toEqual({ "api repos/:repo/labels": 1 });
    expect(JSON.parse(r.stdout).stderr).toBe("");
  });
});

describe("a refused call", () => {
  test("names the empty bucket, once per process", () => {
    const r = child(`gh("api", "repos/o/r/issues/1"); gh("api", "repos/o/r/issues/2");`, { FAKE_REFUSE: "1" });
    expect(r.code, r.stderr).toBe(0);
    const lines = r.stderr.split("\n").filter((line) => line.startsWith("[rate-limit]"));
    expect(lines).toEqual([
      "[rate-limit] refused: gh: API rate limit exceeded for installation ID 1. (HTTP 403) -- empty: core -- core used=5000/5000 reset=2027-01-15T08:00:00.000Z, graphql used=12/5000 reset=2027-01-15T08:00:00.000Z",
    ]);
    // The look-up is a call of the job's too.
    expect(recorded()).toEqual({ "api repos/:repo/issues/:n": 2, "api rate_limit": 1 });
  });

  test("looks the buckets up as the identity that was refused", () => {
    const r = child(`ghAs(updateTokenFromEnv({ ATOMATON_UPDATE_TOKEN: "the-update-token" }), "api", "repos/o/r/issues/1");`, { FAKE_REFUSE: "1" });
    expect(r.stderr).toContain("[rate-limit] refused:");
    expect(readFileSync(join(dir, "seen-token"), "utf8")).toBe("the-update-token");
  });

  test("a paginated call that is refused says so too", () => {
    const r = child(`gh("api", "--paginate", "repos/o/r/labels");`, { FAKE_REFUSE: "1" });
    expect(r.stderr).toContain("[rate-limit] refused: gh: API rate limit exceeded");
  });

  test("a download that is refused says so too", () => {
    const r = child(`ghBytes("api", "repos/o/r/actions/artifacts/1/zip");`, { FAKE_REFUSE: "1" });
    expect(r.stderr).toContain("[rate-limit] refused: gh: API rate limit exceeded");
  });

  test("a call that failed for another reason looks nothing up", () => {
    const r = child(`gh("api", "repos/o/r/issues/1");`, { ATOMATON_FAKE_GH: join(dir, "missing.ts") });
    expect(r.stderr).not.toContain("[rate-limit]");
    expect(recorded()).toEqual({ "api repos/:repo/issues/:n": 1 });
  });
});

describe("the quota each token has left", () => {
  const core = (token: string) => ({ token, bucket: "core", limit: 5000, remaining: 0 });
  const graphql = (token: string) => ({ token, bucket: "graphql", limit: 5000, remaining: 4988 });

  test("is read once, as the update token, when a process that used it ends", () => {
    const r = child(`const t = updateTokenFromEnv({ ATOMATON_UPDATE_TOKEN: "the-update-token" }); ghAs(t, "api", "repos/o/r"); ghAs(t, "api", "repos/o/r");`);
    expect(r.code, r.stderr).toBe(0);
    expect(readings()).toEqual([core("ATOMATON_UPDATE_TOKEN"), graphql("ATOMATON_UPDATE_TOKEN")]);
    expect(readFileSync(join(dir, "seen-token"), "utf8")).toBe("the-update-token");
    expect(recorded()).toEqual({ "api repos/:repo": 2, "api rate_limit": 1 });
    expect(readFileSync(calls, "utf8")).not.toContain("the-update-token");
  });

  test("is read right after a search, whose quota refills too fast to be read later", () => {
    const r = child(`gh("api", "search/issues?q=x"); gh("search", "code", "x");`);
    expect(r.code, r.stderr).toBe(0);
    expect(recorded()["api rate_limit"]).toBe(2);
    expect(readings()).toContainEqual(core("github.token"));
  });

  test("is not read for any other call of the workflow token", () => {
    child(`gh("api", "repos/o/r");`);
    expect(recorded()).toEqual({ "api repos/:repo": 1 });
    expect(readings()).toEqual([]);
  });

  test("is kept from the look-up a refusal makes", () => {
    child(`gh("api", "repos/o/r/issues/1");`, { FAKE_REFUSE: "1" });
    expect(readings()).toEqual([core("github.token"), graphql("github.token")]);
  });
});
