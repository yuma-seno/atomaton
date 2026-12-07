#!/bin/bash
# Reproduce #1060 against one copy of the files server.
#   repro.sh <server.ts> <fixture dir>
# Prints the read answer for a 30,000-character single-line file, and the grep answer
# for a 200-line file searched with max_matches 5.
server="$1"
tree="$2"
call() {
  local name="$1" args="$2"
  printf '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"%s","arguments":%s}}\n' "$name" "$args" \
    | timeout 20 bun run "$server" --mode readonly 2>/dev/null | head -c 40000
}
cd "$tree" || exit 1
echo "=== read min.json (one 30,000-char line) ==="
call read '{"path":"min.json"}' | python3 -c 'import json,sys; r=json.load(sys.stdin); t=r["result"]["content"][0]["text"]; print("isError:", r["result"].get("isError", False)); print("length:", len(t)); print(t[:300]); print(" ... "); print(t[-400:])'
echo
echo "=== grep max_matches 5 over 200 matching lines ==="
call grep '{"pattern":"wanted","path":".","max_matches":5}' | python3 -c 'import json,sys; r=json.load(sys.stdin); t=r["result"]["content"][0]["text"]; print(t.split("\n\n")[0]); print(t.split("\n\n")[-1][:300])'
