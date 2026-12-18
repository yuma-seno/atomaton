#!/bin/bash
cd /home/runner/work/atomaton/atomaton
out=/tmp/atomaton-workspace/summary.txt
: > $out
for f in $(find src/adapters src/domain src/shared src/entrypoints/machinery src/entrypoints/tools/mcp src/entrypoints/tools/lib src/entrypoints/tools/hooks tests/contract -name '*.test.ts' | sort); do
  timeout -k 2 90 bun test --timeout 30000 $f > /tmp/atomaton-workspace/one.log 2>&1 < /dev/null
  code=$?
  echo "$f exit=$code $(grep -E '^ *[0-9]+ fail$' /tmp/atomaton-workspace/one.log)" >> $out
  grep -E '^\(fail\)' /tmp/atomaton-workspace/one.log | sort -u >> $out
done
echo DONE >> $out
