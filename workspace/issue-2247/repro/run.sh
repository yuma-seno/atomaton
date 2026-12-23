#!/bin/bash
# usage: run.sh <plan>
D=/tmp/atomaton-workspace/repro
cd /home/runner/work/atomaton/atomaton
rm -f $D/fake.log; echo "$1" > $D/plan
echo "read the file" | env CLAUDE_CODE_OAUTH_TOKEN=fake ATOMA_CLAUDE_ACP_BIN=$D/fake-acp.ts ${ATOMA:-atoma} run --agent-def $D/agent.md --tools-file $D/tools.yaml --output json > $D/out.json 2> $D/err.log
echo "exit=$?"; cat $D/fake.log; grep -E "WARN|ERROR|COMPACTION" $D/err.log | cut -c1-260; head -c 600 $D/out.json
