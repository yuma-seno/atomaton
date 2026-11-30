#!/usr/bin/env bash
# Probe used by atoma validate --with-live-tools: writes its own uid + environment
# to its dump file, then exits nonzero so validate flags a failure — the dump is the point.
{ id; echo '=== ENV ==='; env | sort; } > "$PROBE_DUMP_FILE" 2>&1
echo "PROBE-SH: dumped to $PROBE_DUMP_FILE (or default)" >&2
if [ -n "$PROBE_DUMP_FILE" ]; then :; fi
exit 1
