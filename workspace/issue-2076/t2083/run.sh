#!/bin/sh
cd /home/runner/work/atomaton/atomaton
D=/tmp/atomaton-workspace/t2083
for d in src/domain src/shared src/adapters src/workflows src/entrypoints/machinery src/entrypoints/local src/entrypoints/tools tests/contract; do n=$(echo $d | tr / _); timeout 900 bun test ./$d > $D/$n.log 2>&1; echo "$d exit $?" >> $D/summary.log; done; echo ALLDONE >> $D/summary.log
