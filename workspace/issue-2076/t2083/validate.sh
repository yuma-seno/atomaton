#!/bin/sh
cd /home/runner/work/atomaton/atomaton
timeout 2400 bun test ./src/entrypoints/machinery/validate-pull-request.test.ts > /tmp/atomaton-workspace/t2083/validate.log 2>&1
echo exit $? >> /tmp/atomaton-workspace/t2083/validate.log
