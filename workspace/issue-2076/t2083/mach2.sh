#!/bin/sh
cd /home/runner/work/atomaton/atomaton
timeout 2400 bun test $(ls ./src/entrypoints/machinery/*.test.ts | grep -v /validate-pull-request.test.ts) > /tmp/atomaton-workspace/t2083/mach2.log 2>&1
echo exit $? >> /tmp/atomaton-workspace/t2083/mach2.log
