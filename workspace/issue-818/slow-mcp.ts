/**
 * A minimal MCP stdio server that takes SLOW_MCP_DELAY_MS to answer `initialize`.
 *
 * Exists to answer one question: does atoma read ATOMA_MCP_INIT_TIMEOUT? A server
 * that is slow to answer is the only way to see it, because a real one initialises
 * in milliseconds on this runner.
 */
import { createInterface } from "node:readline";

const delayMs = Number(process.env.SLOW_MCP_DELAY_MS ?? "6000");

function reply(id: unknown, result: unknown): void {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
}

const rl = createInterface({ input: process.stdin });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let message: { id?: unknown; method?: string };
  try {
    message = JSON.parse(trimmed) as typeof message;
  } catch {
    return;
  }
  if (message.method === "initialize") {
    setTimeout(() => {
      reply(message.id, {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "slow-init-probe", version: "1.0.0" },
      });
    }, delayMs);
    return;
  }
  if (message.method === "tools/list") {
    reply(message.id, {
      tools: [{ name: "noop", description: "does nothing", inputSchema: { type: "object", properties: {} } }],
    });
    return;
  }
  if (message.id !== undefined) reply(message.id, {});
});
