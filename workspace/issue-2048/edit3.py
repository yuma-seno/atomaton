import re
def sub(p, old, new):
    s=open(p).read(); assert s.count(old)==1,(p,old); open(p,"w").write(s.replace(old,new))
p="src/entrypoints/machinery/lib/agent-env.ts"
s=open(p).read()
a=s.index("/**\n * How long Claude Code waits for an HTTP"); b=s.index("/** What a server sees")
s=s[:a]+'''/**
 * How long Claude Code waits on a tool call, in milliseconds: for the response to
 * start (60 s by default, and atoma's bridge sends nothing until the tool returns,
 * #2048) and with nothing arriving (5 min by default).
 *
 * Longer than the shell's longest command and atoma's `request_timeout_secs` above
 * it, so those answer first; `agent-env.test.ts` holds that for the shipped ones.
 * Not `0` or a day: it is what ends the wait if neither of them ever does.
 */
export const TOOL_CALL_WAIT_MS = 62 * 60 * 1000;

'''+s[b:]
a=s.index("    // Claude Code's limits on a tool call, turned off"); b=s.index("  ];\n", a)
s=s[:a]+'''    // `MCP_TOOL_TIMEOUT`, the limit on a whole call, is left unset: its default is
    // already far longer than any run.
    ["MCP_TIMEOUT", String(TOOL_CALL_WAIT_MS)],
    ["CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT", String(TOOL_CALL_WAIT_MS)],
    // Here `0` turns a feature off rather than a limit: no call is moved to a
    // background task, whose result a run that has ended would never read.
    ["CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS", "0"],
'''+s[b:]
open(p,"w").write(s)
sub("src/domain/delivery/declared-secrets.ts",'''  // How long a CLI provider waits for a tool call; a declared secret of either
  // name would bring back a limit shorter than the servers' own.
  "MCP_TIMEOUT",
  "CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT",
''','''  // How a CLI provider waits for a tool call; a declared secret of one of these
  // names could bring back a limit shorter than the servers' own.
  "MCP_TIMEOUT",
  "CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT",
  "CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS",
''')
sub("src/entrypoints/tools/lib/sub-run-env.ts",''' * names one, chosen from `models.yaml` by the keys it holds.
 */''',''' * names one, chosen from `models.yaml` by the keys it holds.
 *
 * No setting is listed here: one meant for both runs goes in `buildAgentEnv`, and
 * arrives by being copied, so there is no second list to fall behind.
 */''')
p="src/entrypoints/machinery/lib/agent-env.test.ts"
s=open(p).read().replace("MCP_TIMEOUT_MS","TOOL_CALL_WAIT_MS")
s=open(p).read().replace("MCP_TIMEOUT_MS","TOOL_CALL_WAIT_MS")
a=s.index('  test("both limits reach atoma'); b=s.index('  test("', a+10)
s=s[:a]+'''  test("the settings reach atoma, and the sub-run a delegate starts", () => {
    for (const env of [environment(), subRunEnv(environment())]) {
      expect(env.MCP_TIMEOUT).toBe(String(TOOL_CALL_WAIT_MS));
      expect(env.CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT).toBe(String(TOOL_CALL_WAIT_MS));
      expect(env.CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS).toBe("0");
    }
  });

'''+s[b:]
s=s.replace('test("TOOL_CALL_WAIT_MS is longer than','test("the wait is longer than').replace('test("MCP_TIMEOUT is longer than','test("the wait is longer than')
open(p,"w").write(s)
