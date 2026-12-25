/**
 * Every `pattern` a tool server advertises has to be readable as RE2.
 *
 * Antigravity validates tool schemas in Go and refuses to start a run over one pattern
 * it cannot compile, such as a lookahead; Claude Code and Codex accept the same
 * schema, so nothing else notices.
 */
import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { RE2JS } from "re2js";
import { FAKE_GH_IMPL } from "../../src/entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

const SERVERS_DIR = "src/entrypoints/tools/mcp";

/** Read off the directory, so a server added later is covered without being listed. */
const SERVERS = readdirSync(SERVERS_DIR).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"));

/** The arguments a server cannot start without. */
const SERVER_ARGS: Record<string, string[]> = {
  "delegate.ts": ["--roster", "delegate", "--delegates-dir", "src/content/delegates"],
  "files.ts": ["--mode", "readwrite"],
};

interface AdvertisedTool {
  name: string;
  inputSchema: { properties?: Record<string, { pattern?: string }> };
}

function listTools(server: string): Promise<AdvertisedTool[]> {
  return new Promise((resolve, reject) => {
    const child = spawn("bun", ["run", join(SERVERS_DIR, server), ...(SERVER_ARGS[server] ?? [])], {
      env: {
        ...hermeticEnv(),
        GITHUB_REPOSITORY: "owner/repo",
        ATOMATON_FAKE_GH: FAKE_GH_IMPL,
        GH_TOKEN: "fake-gh-must-be-used",
        GITHUB_TOKEN: "fake-gh-must-be-used",
      },
    });
    let out = "";
    let err = "";
    const fail = (why: string) => {
      clearTimeout(timer);
      child.kill();
      reject(new Error(`${server}: ${why}\n${err}`));
    };
    const timer = setTimeout(() => fail("no answer to tools/list"), 20_000);
    child.on("exit", (code) => fail(`exited with ${code}`));
    child.stderr.on("data", (d) => (err += d.toString()));
    child.stdout.on("data", (d) => {
      out += d.toString();
      if (!out.includes("\n")) return;
      clearTimeout(timer);
      child.kill();
      resolve(JSON.parse(out.split("\n")[0]!).result.tools);
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }) + "\n");
  });
}

/** Every regular expression anywhere in a JSON Schema, with where it was found. */
function patternsIn(node: unknown, at: string): { at: string; pattern: string }[] {
  if (node === null || typeof node !== "object") return [];
  return Object.entries(node).flatMap(([key, value]) => {
    const here = `${at}/${key}`;
    if (key === "pattern" && typeof value === "string") return [{ at: here, pattern: value }];
    const keys =
      key === "patternProperties" ? Object.keys(value as object).map((pattern) => ({ at: here, pattern })) : [];
    return [...keys, ...patternsIn(value, here)];
  });
}

function compiles(pattern: string): boolean {
  try {
    RE2JS.compile(pattern);
    return true;
  } catch {
    return false;
  }
}

describe("the schemas tool servers advertise", () => {
  test(
    "hold no pattern that RE2 cannot read",
    async () => {
      const tools = (await Promise.all(SERVERS.map(listTools))).flat();
      const unreadable = tools
        .flatMap((tool) => patternsIn(tool.inputSchema, tool.name))
        .filter(({ pattern }) => !compiles(pattern));

      expect(unreadable).toEqual([]);
    },
    30_000,
  );

  /** Moving the whole check out of the schema would pass the test above and tell a caller nothing. */
  test("still state the shape of another repository's name", async () => {
    const tools = await listTools("github-public.ts");

    expect(Object.fromEntries(tools.map((tool) => [tool.name, typeof tool.inputSchema.properties?.repo?.pattern]))).toEqual({
      read_public_thread: "string",
      search_public_issues: "string",
    });
  });
});
