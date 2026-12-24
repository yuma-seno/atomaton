/**
 * log-rate-limit.test.ts — one read of `rate_limit` leaves both buckets' `used` in the
 * job's file, so a job's record says what it spent in GraphQL points as well as calls.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv } from "./testing/harness.ts";

const script = join(import.meta.dir, "log-rate-limit.ts");

function logAt(phase: string, resources: object): { stdout: string; lines: unknown[]; limits: Record<string, unknown>[] } {
  const dir = mkdtempSync(join(tmpdir(), "log-rate-"));
  try {
    const impl = join(dir, "fake-gh.ts");
    writeFileSync(impl, `process.stdout.write(${JSON.stringify(JSON.stringify({ resources }))});\n`);
    const file = join(dir, "gh-calls.jsonl");
    writeFileSync(file, "");
    const proc = Bun.spawnSync({
      cmd: [process.execPath, script, "--phase", phase],
      cwd: dir,
      env: { ...hermeticEnv(), ATOMATON_FAKE_GH: impl, ATOMATON_GH_CALLS_FILE: file },
    });
    const text = readFileSync(file, "utf8").trim();
    // The gh process's own count line is in the file too, and the quota readings may share a
    // line with `coreUsed`, so both keys are taken out rather than whole lines.
    const parsed = text === "" ? [] : text.split("\n").map((l) => JSON.parse(l) as { limits?: Record<string, unknown>[] } & Record<string, unknown>);
    const lines = parsed.map(({ counts, limits, ...rest }) => rest).filter((l) => Object.keys(l).length > 0);
    const limits = parsed.flatMap((l) => l.limits ?? []);
    return { stdout: proc.stdout.toString(), lines, limits };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const bucket = (used: number) => ({ limit: 5000, used, remaining: 5000 - used, reset: 1_800_000_000 });

describe("log-rate-limit.ts", () => {
  test("core and graphql used go on one line, on the phase's side", () => {
    expect(logAt("start", { core: bucket(10), graphql: bucket(3) }).lines).toEqual([{ coreUsed: { start: 10 }, graphqlUsed: { start: 3 } }]);
    expect(logAt("end", { core: bucket(12), graphql: bucket(5) }).lines).toEqual([{ coreUsed: { end: 12 }, graphqlUsed: { end: 5 } }]);
  });

  test("a bucket that is missing is left out, and nothing is written without either", () => {
    expect(logAt("start", { graphql: bucket(3) }).lines).toEqual([{ graphqlUsed: { start: 3 } }]);
    const none = logAt("start", {});
    expect(none.lines).toEqual([]);
    expect(none.stdout).toContain("core is missing");
  });

  test("records the limit and remaining GitHub returned for each quota of this token", () => {
    const quota = (limit: number, remaining: number) => ({ limit, used: limit - remaining, remaining, reset: 1800000000 });
    const { limits } = logAt("end", { core: quota(77, 70), graphql: quota(88, 80), search: quota(9, 8), code_search: quota(6, 5), scim: quota(1, 1) });
    expect(limits.map(({ at, ...rest }) => rest)).toEqual([
      { token: "github.token", bucket: "core", limit: 77, remaining: 70 },
      { token: "github.token", bucket: "graphql", limit: 88, remaining: 80 },
      { token: "github.token", bucket: "search", limit: 9, remaining: 8 },
      { token: "github.token", bucket: "code_search", limit: 6, remaining: 5 },
    ]);
    for (const { at } of limits) expect(Number.isNaN(Date.parse(at as string))).toBe(false);
  });
});
