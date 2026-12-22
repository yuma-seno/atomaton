import re
def sub(p, old, new):
    s = open(p).read()
    assert s.count(old) == 1, (p, old)
    open(p, "w").write(s.replace(old, new))

p = "src/entrypoints/machinery/lib/agent-env.ts"
sub(p, '''/** What a server sees, spelled''', '''
/**
 * How long Claude Code waits for an HTTP MCP server to start responding, in
 * milliseconds. Its default is 60 s, and atoma's bridge sends nothing until the
 * tool returns, so that default cut off every longer tool call (#2048). It only
 * has to stay above every `request_timeout_secs`, which is the limit meant to
 * apply; `agent-env.test.ts` holds that for the shipped ones.
 */
export const MCP_TIMEOUT_MS = 24 * 60 * 60 * 1000;

/** What a server sees, spelled''')
sub(p, '''    ["CARGO_HOME", `${paths.toolCache}/cargo`],
''', '''    ["CARGO_HOME", `${paths.toolCache}/cargo`],
    // Claude Code's limits on a tool call, turned off so atoma's per-server
    // timeout is the only one (`0` means no idle limit). `MCP_TOOL_TIMEOUT` is
    // left unset: its default is already far longer than any run.
    ["MCP_TIMEOUT", String(MCP_TIMEOUT_MS)],
    ["CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT", "0"],
''')

p = "src/domain/delivery/declared-secrets.ts"
sub(p, '''  "CARGO_HOME",
  // Appended only when set''', '''  "CARGO_HOME",
  // How long a CLI provider waits for a tool call; a declared secret of either
  // name would bring back a limit shorter than the servers' own.
  "MCP_TIMEOUT",
  "CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT",
  // Appended only when set''')

p = "src/entrypoints/tools/mcp/delegate.ts"
sub(p, "\nfunction subRunEnv(", "\nexport function subRunEnv(")
