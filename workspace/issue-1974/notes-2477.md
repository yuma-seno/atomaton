# 2477 notes (engineer). Tests-only commit done; implement next.
Baseline a6683c54e: bun run test = 6458 pass, 0 fail (~11 min).
Plan:
- ending.ts: parked/awaiting-checks -> "done", no to=subtree. ENDED_TAG accepts launched; still parses to=subtree but drops it.
- writers: launch_sub_agent, create_pr issue comment -> launched; hold, waiting_issue, merge enqueue, resume-subtree -> done;
  create_pr PR hold request -> done to=agent when=checks; reload_environment (atomaton.ts ~492, turnHeader handoff) must write to=agent.
- request.ts: delete legacyTarget/makesRequest verb test; old "waiting" acts like "done" in stateAfter. request-fields.ts:57 verb.
- node-standing: judgeHandover from links, gated by a launch record (launched verb / "Launched sub-agent(s)" / "PR #N created" text / awaits=) so idle nodes cost no extra call.
- lost-wake.ts:105: same facts instead of park.event==="waiting"; add old-thread test (passes today, so not in tests commit).
- thread.ts walk, isResultComment, isCheckWait, liftChecksPark, awaited-issues.ts, node-snapshot launched, expire-checks-wait, verdictHold "parked".

Round 2 (review fixes) committed, pushed, PR body updated (6476 pass).
