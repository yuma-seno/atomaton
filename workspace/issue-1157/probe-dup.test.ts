import { test, expect } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL, fakeGhEnv } from "/tmp/atomaton-workspace/drytree/src/entrypoints/machinery/testing/fake-gh-env.ts";
import { makeConfigDir } from "/tmp/atomaton-workspace/drytree/src/entrypoints/machinery/testing/harness.ts";
import { rmSync } from "node:fs";

test("probe duplicate flow", async () => {
  const dir = mkdtempSync(join(tmpdir(), "probe-dup-"));
  const configDir = makeConfigDir({ agents: { on_agent_issue: "atomaton" } });
  const log = join(dir, "gh.log");
  const env = fakeGhEnv({
    ATOMATON_MACHINERY_ROOT: configDir,
    FAKE_GH_LOG: log,
    FAKE_GH_RESPONSES: JSON.stringify([
      { match: ["issue", "list"], stdout: JSON.stringify([{ number: 644, title: "search   server reports nothing" }]) },
      { match: ["issue", "comment"], stdout: "https://github.com/owner/repo/issues/644#issuecomment-900" },
      { match: ["api", "issues/644/comments", "POST"], stdout: "901" },
      { match: ["api", "issues/644/comments"], stdout: JSON.stringify([{ id: 901, body: "<!-- atomaton:dispatch=atomaton -->" }]) },
      { match: ["api", "issues/644"], stdout: JSON.stringify({ state: "open" }) },
      { match: ["workflow", "run"], code: 1, stdout: "HTTP 422: Validation Failed" },
    ]),
  });
  try {
    const mod = await import("/tmp/atomaton-workspace/drytree/src/entrypoints/tools/mcp/lib/github/issues.ts");
    const out = await mod.createRootIssue({ title: "Search server reports nothing", body: "Seen again on main." } as any);
    console.log("RESULT", out);
  } catch (e) {
    console.log("THREW", String(e));
  } finally {
    rmSync(dir, { recursive: true, force: true });
    rmSync(configDir, { recursive: true, force: true });
  }
}, 20000);
