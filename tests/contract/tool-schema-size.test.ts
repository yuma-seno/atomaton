/**
 * Keep the total size of advertised MCP tool definitions within budget.
 *
 * Antigravity drops the largest MCP tools first when the combined definitions exceed
 * its `eagerMcpServers` customization budget (20,000 tokens at ~3 bytes/token), and
 * every provider pays this context cost on every turn.
 */
import { describe, expect, test } from "bun:test";
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../../src/entrypoints/machinery/testing/fake-gh-env.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

const SERVERS_DIR = "src/entrypoints/tools/mcp";
const SERVERS = readdirSync(SERVERS_DIR).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).sort();

const SERVER_ARGS: Record<string, string[]> = {
  "delegate.ts": ["--roster", "delegate", "--delegates-dir", "src/content/delegates"],
  "files.ts": ["--mode", "readwrite"],
};

/** 12,000 tokens at 3 bytes/token (60% of Antigravity's 20,000-token budget). */
const MAX_JSON_BYTES = 36_000;
/** Tighter guard on description + schema description prose alone. */
const MAX_STRING_BYTES = 26_000;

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

function schemaDescriptionBytes(node: unknown): number {
  if (node === null || typeof node !== "object") return 0;
  let total = 0;
  for (const [key, value] of Object.entries(node)) {
    if (key === "description" && typeof value === "string") {
      total += Buffer.byteLength(value, "utf8");
    } else {
      total += schemaDescriptionBytes(value);
    }
  }
  return total;
}

function toolStringBytes(tool: AdvertisedTool): number {
  return Buffer.byteLength(tool.description ?? "", "utf8") + schemaDescriptionBytes(tool.inputSchema);
}

describe("advertised MCP tool definition size", () => {
  test(
    "fits within the customization budget ceiling",
    async () => {
      const results = await Promise.all(
        SERVERS.map(async (server) => ({ server, tools: await listTools(server) })),
      );
      let totalTools = 0;
      let totalStringBytes = 0;
      const allTools: AdvertisedTool[] = [];
      const breakdown: string[] = [];

      for (const { server, tools } of results) {
        const stringBytes = tools.reduce((sum, tool) => sum + toolStringBytes(tool), 0);
        const jsonBytes = Buffer.byteLength(JSON.stringify(tools), "utf8");
        totalTools += tools.length;
        totalStringBytes += stringBytes;
        allTools.push(...tools);
        breakdown.push(`${server} (${tools.length}): ${stringBytes}B strings / ${jsonBytes}B json`);
      }

      const totalJsonBytes = Buffer.byteLength(JSON.stringify(allTools), "utf8");
      const summary = [
        `MCP tool definitions: ${totalTools} tools`,
        `  description+schema strings: ${totalStringBytes}B (~${Math.ceil(totalStringBytes / 3)} tok, max ${MAX_STRING_BYTES}B)`,
        `  full serialized JSON:       ${totalJsonBytes}B (~${Math.ceil(totalJsonBytes / 3)} tok, max ${MAX_JSON_BYTES}B)`,
        ...breakdown.map((line) => `  - ${line}`),
      ].join("\n");
      console.log(summary);

      expect(totalStringBytes, summary).toBeLessThanOrEqual(MAX_STRING_BYTES);
      expect(totalJsonBytes, summary).toBeLessThanOrEqual(MAX_JSON_BYTES);
    },
    30_000,
  );
});
