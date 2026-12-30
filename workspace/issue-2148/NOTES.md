# #2440 notes (engineer)
Tests-only PR first. Design for implementation:
- FREEZE_STOP_TAG (freeze=<mark comment id>, agent) written by freeze-tree on running/unstarted nodes and by claim-turn when frozen; watch-for-stop treats it as stop.
- domain/work/unfreeze.ts agentAfterUnfreeze; unfreeze-tree.ts: not-accepted records for person commands -> unfreeze mark -> dispatch -> re-judge (handoff, CI, merge queue, post-merge, aggregation).
- dispatchRefusedNotice frozen on own node; freeze-guard: unfreeze refused if an ancestor is frozen too.
- patrol stops missed runs; control commands freeze/unfreeze; workflow wiring; docs; npm run synth.
