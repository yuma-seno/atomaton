cd /home/runner/work/atomaton/atomaton
bun test src/entrypoints/machinery/{close-with,stop-on,request-stop,resume-subtree,prune,turn-label,manage-turn,patrol}* src/adapters/github src/domain/work 2>&1 | grep -E "^\(fail\)|^error|Expected|Received|^ [0-9]+ (pass|fail)|^Ran|no matching rule" | head -80
