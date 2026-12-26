# 2370 notes
Design: lazy NodeSnapshot {open,isPullRequest,comments,heldLaunch?,liveRun(ids),runsSince(at),children()}.
Turn {holder:machine,on:run|start|checks} | {holder:child,open} | person. Standing: unreadable | settled{turn,due}.
Queue/hold judged from thread only. Child rules notify only for issues. twoRunsOf separate.
Loader: GraphQL NodeThread (gh --paginate), restore [bot] suffix; permission check only for newest request.
Order: write shape+tests first (commit "tests only"), then impl.
