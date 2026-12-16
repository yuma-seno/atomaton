import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { subRunArgv, writeComposedDelegate } from "./compose-delegate.ts";
import type { ModelOverrides, ProviderTable } from "../../../../domain/machinery/provider-models.ts";

const table: ProviderTable = {
  orcarouter: { models: { fast: "o/fast", free: "orcarouter/free" } },
};
const none: ModelOverrides = { tiers: {}, agents: {} };

function delegateFile(front: string): { dir: string; agentFile: string } {
  const dir = mkdtempSync(join(tmpdir(), "compose-delegate-"));
  const agentFile = join(dir, "source.md");
  writeFileSync(agentFile, `---\nname: delegate\n${front}\n---\nRole.\n`);
  return { dir, agentFile };
}

describe("a delegate's definition before its sub-run starts", () => {
  test("a definition with only a tier reaches `--agent-def` with the model in it", () => {
    const { dir, agentFile } = delegateFile("tier: free");
    const agentDef = writeComposedDelegate({
      name: "delegate", agentFile, dir, credentials: ["ORCAROUTER_API_KEY"], table, overrides: none,
    });
    const argv = subRunArgv({ agentDef, credentialsFile: "c.json", toolsFile: "t.yaml", maxRuntimeSecs: 600 });
    const given = argv[argv.indexOf("--agent-def") + 1]!;
    expect(given).not.toBe(agentFile);
    const text = readFileSync(given, "utf8");
    expect(text).toContain("model: orcarouter/free");
    expect(text).toContain("provider: orcarouter");
    expect(text).not.toContain("tier:");
  });

  test("what `--agent-def` is given is what the composition returned", () => {
    const { dir, agentFile } = delegateFile("tier: fast");
    const agentDef = writeComposedDelegate(
      { name: "delegate", agentFile, dir, credentials: [], table, overrides: none },
      () => ({ text: "composed by the stand-in", provider: "p", model: "m", origin: "test" }),
    );
    const argv = subRunArgv({ agentDef, credentialsFile: "c.json", toolsFile: "t.yaml", maxRuntimeSecs: 600 });
    expect(readFileSync(argv[argv.indexOf("--agent-def") + 1]!, "utf8")).toBe("composed by the stand-in");
  });
});
