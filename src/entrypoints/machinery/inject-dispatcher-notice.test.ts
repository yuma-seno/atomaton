import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, scriptPath } from "./testing/harness.ts";

/** The session's messages after the script ran with `args`, from a session holding one message. */
function messagesAfter(args: string[]): { content: string }[] {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-test-"));
  try {
    const session = join(dir, "session.json");
    writeFileSync(session, JSON.stringify({ messages: [{ role: "user", content: "hi" }] }));
    const r = spawnSync("bun", ["run", scriptPath("inject-dispatcher-notice.ts"), "--session", session, ...args], {
      encoding: "utf8",
      env: hermeticEnv(),
    });
    expect(r.status).toBe(0);
    return (JSON.parse(readFileSync(session, "utf8")) as { messages: { content: string }[] }).messages;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("inject-dispatcher-notice.ts", () => {
  test("another agent's dispatch tells the run to report back to it", () => {
    const messages = messagesAfter(["--agent", "engineer", "--dispatched-by", "atomaton"]);
    expect(messages.at(-1)?.content).toContain("`/atomaton`");
  });

  test("a run dispatched by an agent of its own name is told nothing", () => {
    const messages = messagesAfter(["--agent", "atomaton", "--dispatched-by", "atomaton"]);
    expect(messages).toHaveLength(1);
  });
});
