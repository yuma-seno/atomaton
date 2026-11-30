#!/usr/bin/env bash
# Run directly as atomaton-tools (this shell's own uid): the environment here is
# what atoma receives, exactly as launchAtoma would give it.
set -euo pipefail

DIR=/tmp/atomaton-workspace/probe
WRAP_SRC=$DIR/run_as_untrusted_fixed.sh
WRAP_SHIPPED=$DIR/run_as_untrusted_shipped.sh

chmod 777 "$DIR"
cp /home/runner/work/atomaton/atomaton/src/entrypoints/tools/run_as_untrusted.sh run_as_untrusted_fixed.sh
cp /home/runner/work/atomaton/atomaton/.github/atomaton-runtime/tools/run_as_untrusted.sh run_as_untrusted_shipped.sh
chmod +x run_as_untrusted_fixed.sh run_as_untrusted_shipped.sh

rm -f "$DIR"/dump*.txt

export PROBE_LAUNCHER_MARKER=was-in-atoma-env
export ATOMATON_UNTRUSTED_USER=atomaton-untrusted
export PROBE_BLOCK_MARKER=was-in-env-block

cat > "$DIR/probe-tools.yaml" <<YAML
plain:
  description: raw spawn, no wrapper
  command: bun
  args: ["$DIR/probe-server.ts"]
  unprefixed: true
  env:
    PROBE_BLOCK_MARKER: was-in-env-block
    PROBE_DUMP_FILE: "$DIR/dump_plain.txt"
    PROBE_REPORT_NAME: probe_report_plain
shipped:
  description: through the shipped wrapper as the live runtime carries it
  command: bash
  args: ["$WRAP_SHIPPED", "bun", "$DIR/probe-server.ts"]
  unprefixed: true
  env:
    PROBE_BLOCK_MARKER: was-in-env-block
    PROBE_DUMP_FILE: "$DIR/dump_shipped.txt"
    PROBE_REPORT_NAME: probe_report_shipped
fixed:
  description: through the fixed wrapper from src
  command: bash
  args: ["$WRAP_SRC", "bun", "$DIR/probe-server.ts"]
  unprefixed: true
  env:
    PROBE_BLOCK_MARKER: was-in-env-block
    PROBE_DUMP_FILE: "$DIR/dump_fixed.txt"
    PROBE_REPORT_NAME: probe_report_fixed
YAML

cat > "$DIR/probe-agent.md" <<'MD'
---
name: probe
description: validate-only; no model call
provider: openai
model: gpt-4o-mini
mcp_servers:
  - plain
  - shipped
  - fixed
---
---
MD

atoma validate --agent-def "$DIR/probe-agent.md" --tools-file "$DIR/probe-tools.yaml" --with-live-tools
echo "PROBE: validate exited 0"
