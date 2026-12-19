/**
 * agent-environment.test.ts — what the agent's servers receive, and what a
 * project may therefore not declare, are one list.
 *
 * ## The failure this exists for
 *
 * `TOOL_SECRETS.reserved` is what `tools.secrets` may not name, and the reason a
 * name is on it is that the agent's process already means something by it. That
 * made it a hand-written copy of the runner's `AGENT_ENV`, and its own comment
 * said what a hand-written copy does:
 *
 * > it is right until the day something is added to one side.
 *
 * It had been. Twelve names were in `AGENT_ENV` and not reserved — `HOME`, `PATH`,
 * `ATOMATON_MACHINERY_ROOT`, `GITHUB_REPOSITORY`, `BRANCH` and the seven cache
 * directories — added to the runner over time and never mirrored back. The first
 * drift of the same list, `ATOMA_COPILOT_TOKEN`, is what the comment was written
 * about; this is the second.
 *
 * So the names live in `domain/delivery/declared-secrets.ts` and the generator
 * reads them. The environment itself is built by `buildAgentEnv` in
 * `entrypoints/machinery/lib/agent-env.ts` — it moved out of the runner's inline
 * bash when that step outgrew GitHub's 21,000-character expression bound — and
 * this test now calls the function directly: the names the agent's servers will
 * receive, compared against the names a project may not shadow. Reading the
 * generated YAML cannot hold the two together any more; calling the function can.
 */
import { describe, expect, test } from "bun:test";
import { AGENT_ENV_NAMES, TOOL_SECRETS } from "../../src/domain/delivery/declared-secrets.ts";
import { buildAgentEnv } from "../../src/entrypoints/machinery/lib/agent-env.ts";

/** The names the step receives under an `_IN` spell and promotes. */
const CONDITIONAL_ENV_VARS = [
  "OPENAI_BASE_URL",
  "ATOMA_PROVIDER",
  "ATOMA_CLAUDE_BIN",
  "ATOMA_CLAUDE_ACP_BIN",
  "ATOMA_ANTIGRAVITY_BIN",
  "ATOMA_ANTIGRAVITY_EFFORT",
  "ATOMA_CODEX_BIN",
  "ATOMA_CODEX_ACP_BIN",
] as const;

/** A source environment with every input the runner's step carries, and a value apiece. */
function fakeSource(): Record<string, string> {
  const conditional = new Set<string>(CONDITIONAL_ENV_VARS);
  const source: Record<string, string> = {};
  for (const name of AGENT_ENV_NAMES) {
    if (conditional.has(name)) continue;
    source[name] = `value-of-${name}`;
  }
  source.OPENAI_BASE_URL_IN = "https://base.example";
  source.ATOMA_PROVIDER_IN = "openrouter";
  source.ATOMA_CLAUDE_BIN_IN = "/opt/claude";
  source.ATOMA_CLAUDE_ACP_BIN_IN = "/opt/claude-agent-acp";
  source.ATOMA_ANTIGRAVITY_BIN_IN = "/opt/agy";
  source.ATOMA_ANTIGRAVITY_EFFORT_IN = "high";
  source.ATOMA_CODEX_BIN_IN = "/opt/codex";
  source.ATOMA_CODEX_ACP_BIN_IN = "/opt/codex-acp";
  return source;
}

describe("the agent's environment", () => {
  /** The names `buildAgentEnv` produces, from the fake source above. */
  function namesBuilt(): string[] {
    return buildAgentEnv(fakeSource(), { toolCache: "/cache", runDir: "/run" }).map((entry) => entry.slice(0, entry.indexOf("=")));
  }

  test("is exactly the list the reserved names are built from", () => {
    expect(new Set(namesBuilt())).toEqual(new Set(AGENT_ENV_NAMES));
  });

  /**
   * The point of the list. Every name the agent's process already means something
   * by is a name `tools.secrets` must not be able to mean something else by.
   */
  test("every one of them is refused to a project's own declaration", () => {
    const unreserved = AGENT_ENV_NAMES.filter((name) => !TOOL_SECRETS.reserved.has(name));
    expect(unreserved, `these are in the agent's environment and not reserved: ${unreserved.join(", ")}`).toEqual([]);
  });

  /**
   * Three entries are conditional, and the condition matters more than the value: a
   * base URL of `""` is not "unset" to atoma, it is a base URL — pointing every
   * request at "/chat/completions" — and an empty CLI path names no binary. So an
   * empty `_IN` must arrive as no entry at all, and a set one under its promoted
   * name.
   */
  test("the provider settings are promoted only when set, under their own names", () => {
    const env = buildAgentEnv(fakeSource(), { toolCache: "/cache", runDir: "/run" });
    expect(env).toContain("OPENAI_BASE_URL=https://base.example");
    expect(env).toContain("ATOMA_PROVIDER=openrouter");
    expect(env).toContain("ATOMA_CLAUDE_BIN=/opt/claude");
    expect(env).toContain("ATOMA_CLAUDE_ACP_BIN=/opt/claude-agent-acp");
    expect(env).toContain("ATOMA_ANTIGRAVITY_BIN=/opt/agy");
    expect(env).toContain("ATOMA_ANTIGRAVITY_EFFORT=high");
    expect(env).toContain("ATOMA_CODEX_BIN=/opt/codex");
    expect(env).toContain("ATOMA_CODEX_ACP_BIN=/opt/codex-acp");
    for (const name of CONDITIONAL_ENV_VARS) {
      expect(env.some((entry) => entry.startsWith(`${name}_IN=`)), `${name}'s _IN spell`).toBe(
        false,
      );
    }

    const unsetSource = fakeSource();
    for (const name of CONDITIONAL_ENV_VARS) {
      delete unsetSource[`${name}_IN`];
    }
    const silent = buildAgentEnv(unsetSource, { toolCache: "/cache", runDir: "/run" });
    for (const name of CONDITIONAL_ENV_VARS) {
      expect(silent.some((entry) => entry.startsWith(`${name}=`)), `${name} stays unset`).toBe(
        false,
      );
      expect(
        silent.some((entry) => entry.startsWith(`${name}_IN=`)),
        `${name}'s _IN spell never arrives`,
      ).toBe(false);
    }
  });

  /** The names that had drifted, named so a revert is a failing test rather than a diff. */
  test("the names that were missing stay reserved", () => {
    for (const name of [
      "HOME",
      "PATH",
      "ATOMATON_MACHINERY_ROOT",
      "GITHUB_REPOSITORY",
      "BRANCH",
      "XDG_CACHE_HOME",
      "CARGO_HOME",
      "npm_config_cache",
    ]) {
      expect(TOOL_SECRETS.reserved.has(name), name).toBe(true);
    }
  });
});
