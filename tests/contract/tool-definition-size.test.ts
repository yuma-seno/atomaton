/**
 * Total MCP tool definitions must stay well within Antigravity's `eagerMcpServers`
 * customization budget (20,000 tokens at 3 bytes/token = 60,000 bytes).
 *
 * When definitions exceed the budget, Antigravity silently drops the largest tools
 * first (`create_root_issue`, `delegate`, `bash`, `publish_draft`), and every
 * provider pays the full definition cost on every turn.
 */
import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../../src/entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

const SERVERS_DIR = "src/entrypoints/tools/mcp";

/** Read off the directory, so a server added later is covered without being listed. */
const SERVERS = readdirSync(SERVERS_DIR)
  .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))
  .sort();

/** The arguments a server cannot start without (worst-case full tool sets). */
const SERVER_ARGS: Record<string, string[]> = {
  "delegate.ts": ["--roster", "delegate", "--delegates-dir", "src/content/delegates"],
  "files.ts": ["--mode", "readwrite"],
};

const BYTES_PER_TOKEN = 3;

/**
 * Guard ceilings against silent regrowth toward the 60,000-byte (20,000-token) budget.
 * - Prose (all `description` strings, tool + schema): 30,000 bytes (~10,000 tokens, 50% of budget).
 * - Full serialized JSON (`JSON.stringify(tools)`): 45,000 bytes (~15,000 tokens, 75% of budget).
 */
const MAX_PROSE_BYTES = 30_000;
const MAX_JSON_BYTES = 45_000;

interface AdvertisedTool {
  name: string;
  description?: string;
  inputSchema?: unknown;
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

function descriptionBytesIn(node: unknown): number {
  if (node === null || typeof node !== "object") return 0;
  let total = 0;
  for (const [key, value] of Object.entries(node)) {
    if (key === "description" && typeof value === "string") {
      total += Buffer.byteLength(value, "utf8");
    } else {
      total += descriptionBytesIn(value);
    }
  }
  return total;
}

describe("MCP tool definition size", () => {
  test(
    "stays within the context budget ceilings",
    async () => {
      const perServer = await Promise.all(
        SERVERS.map(async (server) => {
          const tools = await listTools(server);
          const proseBytes = tools.reduce((sum, tool) => sum + descriptionBytesIn(tool), 0);
          const jsonBytes = Buffer.byteLength(JSON.stringify(tools), "utf8");
          return { server, count: tools.length, proseBytes, jsonBytes };
        }),
      );

      const totalCount = perServer.reduce((sum, s) => sum + s.count, 0);
      const totalProseBytes = perServer.reduce((sum, s) => sum + s.proseBytes, 0);
      const totalJsonBytes = perServer.reduce((sum, s) => sum + s.jsonBytes, 0);

      const summary = [
        `MCP tool definitions (${perServer.length} servers, ${totalCount} tools):`,
        ...perServer.map(
          (s) =>
            `  ${s.server}: ${s.count} tools, prose=${s.proseBytes}B (~${Math.ceil(s.proseBytes / BYTES_PER_TOKEN)} tok), json=${s.jsonBytes}B (~${Math.ceil(s.jsonBytes / BYTES_PER_TOKEN)} tok)`,
        ),
        `  TOTAL: prose=${totalProseBytes}B (~${Math.ceil(totalProseBytes / BYTES_PER_TOKEN)} tok), json=${totalJsonBytes}B (~${Math.ceil(totalJsonBytes / BYTES_PER_TOKEN)} tok)`,
      ].join("\n");
      console.log(summary);

      expect(totalCount, "expected all MCP servers to advertise tools").toBeGreaterThan(0);
      expect(
        totalProseBytes,
        `description + schema prose exceeded ${MAX_PROSE_BYTES}B (~${Math.ceil(MAX_PROSE_BYTES / BYTES_PER_TOKEN)} tok)\n${summary}`,
      ).toBeLessThanOrEqual(MAX_PROSE_BYTES);
      expect(
        totalJsonBytes,
        `serialized tools/list JSON exceeded ${MAX_JSON_BYTES}B (~${Math.ceil(MAX_JSON_BYTES / BYTES_PER_TOKEN)} tok)\n${summary}`,
      ).toBeLessThanOrEqual(MAX_JSON_BYTES);
    },
    30_000,
  );
});
