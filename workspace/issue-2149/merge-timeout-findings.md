# merge_base_into_branch "The operation timed out." - key findings
- Reproduced: under claude-code, shell calls of 62s/68s/90s return "The operation timed out.", 57s succeeds, despite shell request_timeout_secs 3660. Command keeps running (68s sleep wrote its end marker).
- So the ~60s limit is client side (claude CLI <-> atoma HTTP MCP bridge); raising request_timeout_secs does not help. This likely hits delegate calls too.
- github server: no request_timeout_secs (src/entrypoints/defaults.yaml:118) -> atoma default 60s.
- Handler ignores abort signal (src/adapters/mcp/mcp-tool.ts:359); git/gh use spawnSync with no timeout.
- Dispatch stage sleeps 10-40s (src/adapters/actions/dispatch-targets.ts:243-244).
