# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 307 | 12.1% | 147 | 3,219 | 10 | 10.3 |
| Last 30 days | 696 | 11.6% | 225 | 6,099 | 11 | 16.9 |
| Last year | 1,136 | 9.4% | 237 | 10,246 | 12 | 17.1 |
| All time | 1,136 | 9.4% | 237 | 10,246 | 12 | 17.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,029 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

141 sessions.

**Ran to an end without a report:** 44 of 139 sessions whose last run the core recorded as `completed` — 31.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**171,022,062 tokens** over 128 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 860,048 | 2,879,093 | 6,301,416 | 8,244,501 | 171,022,062 |
| messages per session | 92 | 232 | 293 | 315 | 15,828 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 52 | 36.9% |
| `engineer` | 45 | 31.9% |
| `atomaton` | 44 | 31.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,875 | 62 | 47 | 2.2% |
| `read` | 1,847 | 13 | 0 | 0.7% |
| `grep` | 1,168 | 21 | 4 | 1.8% |
| `edit` | 736 | 20 | 0 | 2.7% |
| `load_skill` | 183 | 0 | 0 | 0% |
| `fetch` | 153 | 4 | 0 | 2.6% |
| `get_issue` | 128 | 0 | 0 | 0% |
| `get_issue_comments` | 126 | 0 | 0 | 0% |
| `list` | 126 | 2 | 0 | 1.6% |
| `get_check_runs` | 120 | 5 | 0 | 4.2% |
| `get_pr` | 118 | 1 | 0 | 0.8% |
| `glob` | 92 | 0 | 0 | 0% |
| `commit_and_push` | 87 | 4 | 0 | 4.6% |
| `check_merge_readiness` | 83 | 0 | 0 | 0% |
| `create_pr` | 77 | 15 | 0 | 19.5% |
| `search_code` | 75 | 0 | 0 | 0% |
| `write` | 62 | 1 | 0 | 1.6% |
| `get_pr_reviews` | 58 | 0 | 0 | 0% |
| `get_branch` | 55 | 0 | 0 | 0% |
| `request_close_issue` | 51 | 0 | 0 | 0% |
| `get_pr_diff` | 48 | 0 | 0 | 0% |
| `merge_pr` | 45 | 0 | 0 | 0% |
| `search_issues` | 40 | 0 | 0 | 0% |
| `list_pr_review_comments` | 35 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 19 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,121 | 73.8% |
| `edit` | 348 | 12.1% |
| `search` | 252 | 8.8% |
| `verify` | 83 | 2.9% |
| `open` | 71 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 102 | 55.7% |
| `japanese` | 77 | 42.1% |
| `on-demand-audit` | 1 | 0.5% |
| `pipeline-setup` | 1 | 0.5% |
| `project/conventions` | 1 | 0.5% |
| `web-search` | 1 | 0.5% |

## Last 30 days

271 sessions.

**Ran to an end without a report:** 63 of 262 sessions whose last run the core recorded as `completed` — 24%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**647,272,864 tokens** over 296 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 294 of 296 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 997,550 | 5,813,909 | 20,308,488 | 29,805,044 | 647,272,864 |
| messages per session | 110 | 281 | 408 | 439 | 37,851 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 105 | 38.7% |
| `engineer` | 96 | 35.4% |
| `atomaton` | 69 | 25.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,105 | 161 | 106 | 2.3% |
| `read` | 4,311 | 25 | 0 | 0.6% |
| `grep` | 3,323 | 64 | 17 | 1.9% |
| `edit` | 1,460 | 34 | 0 | 2.3% |
| `fetch` | 764 | 62 | 0 | 8.1% |
| `load_skill` | 281 | 7 | 0 | 2.5% |
| `list` | 278 | 4 | 0 | 1.4% |
| `get_pr` | 264 | 1 | 0 | 0.4% |
| `get_check_runs` | 260 | 8 | 0 | 3.1% |
| `glob` | 242 | 0 | 0 | 0% |
| `get_issue_comments` | 237 | 0 | 0 | 0% |
| `get_issue` | 222 | 1 | 0 | 0.5% |
| `commit_and_push` | 183 | 6 | 0 | 3.3% |
| `check_merge_readiness` | 175 | 0 | 0 | 0% |
| `create_pr` | 157 | 41 | 0 | 26.1% |
| `write` | 155 | 2 | 0 | 1.3% |
| `get_branch` | 125 | 0 | 0 | 0% |
| `get_pr_reviews` | 112 | 0 | 0 | 0% |
| `search_code` | 103 | 0 | 0 | 0% |
| `get_pr_diff` | 100 | 0 | 0 | 0% |
| `request_close_issue` | 99 | 0 | 0 | 0% |
| `merge_pr` | 79 | 0 | 0 | 0% |
| `list_pr_review_comments` | 74 | 0 | 0 | 0% |
| `search_issues` | 66 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `list_prs` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 31 | 14 | 0 | 45.2% |
| `delegate_readonly` | 27 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,721 | 80.5% |
| `edit` | 696 | 9.8% |
| `search` | 391 | 5.5% |
| `open` | 191 | 2.7% |
| `verify` | 106 | 1.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 102 | 31.9% |
| `project/conventions` | 88 | 27.5% |
| `japanese` | 77 | 24.1% |
| `writing/japanese` | 33 | 10.3% |
| `research/web-search` | 7 | 2.2% |
| `delivery/pipeline-setup` | 3 | 0.9% |
| `docs/customer-doc` | 3 | 0.9% |
| `engineering/secrets-in-a-check` | 3 | 0.9% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

462 sessions.

**Ran to an end without a report:** 105 of 447 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,305,264,527 tokens** over 536 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 534 of 536 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,619,407 | 21,812,397 | 73,718,100 | 1,305,264,527 |
| messages per session | 113 | 293 | 571 | 731 | 69,203 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 186 | 40.3% |
| `engineer` | 151 | 32.7% |
| `atomaton` | 124 | 26.8% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,405 | 234 | 175 | 2.1% |
| `read` | 8,318 | 47 | 8 | 0.6% |
| `grep` | 6,138 | 133 | 25 | 2.2% |
| `edit` | 2,966 | 58 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,209 | 102 | 0 | 8.4% |
| `list` | 517 | 7 | 0 | 1.4% |
| `get_issue` | 493 | 14 | 5 | 2.8% |
| `get_issue_comments` | 487 | 0 | 10 | 0% |
| `get_pr` | 482 | 10 | 3 | 2.1% |
| `get_check_runs` | 474 | 18 | 0 | 3.8% |
| `glob` | 423 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 304 | 0 | 0 | 0% |
| `commit_and_push` | 294 | 14 | 0 | 4.8% |
| `load_skill` | 283 | 9 | 0 | 3.2% |
| `get_branch` | 268 | 0 | 0 | 0% |
| `write` | 267 | 3 | 0 | 1.1% |
| `create_pr` | 258 | 73 | 0 | 28.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 191 | 3 | 0 | 1.6% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 162 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 149 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 127 | 0 | 0 | 0% |
| `merge_pr` | 116 | 0 | 0 | 0% |
| `list_pr_review_comments` | 103 | 0 | 0 | 0% |
| `list_prs` | 85 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `delegate_readonly` | 48 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,923 | 78.2% |
| `edit` | 1,019 | 8.9% |
| `search` | 789 | 6.9% |
| `open` | 344 | 3% |
| `verify` | 330 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 48.9% |
| `conventions` | 102 | 20.7% |
| `japanese` | 77 | 15.6% |
| `writing/japanese` | 33 | 6.7% |
| `delivery/pipeline-setup` | 10 | 2% |
| `research/web-search` | 10 | 2% |
| `engineering/environment` | 7 | 1.4% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

485 sessions.

**Ran to an end without a report:** 105 of 447 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,305,264,527 tokens** over 536 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 534 of 536 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,619,407 | 21,812,397 | 73,718,100 | 1,305,264,527 |
| messages per session | 108 | 292 | 571 | 731 | 69,342 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 192 | 39.6% |
| `engineer` | 164 | 33.8% |
| `atomaton` | 128 | 26.4% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,405 | 234 | 175 | 2.1% |
| `read` | 8,318 | 47 | 8 | 0.6% |
| `grep` | 6,138 | 133 | 25 | 2.2% |
| `edit` | 2,966 | 58 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,209 | 102 | 0 | 8.4% |
| `list` | 517 | 7 | 0 | 1.4% |
| `get_issue` | 493 | 14 | 5 | 2.8% |
| `get_issue_comments` | 487 | 0 | 10 | 0% |
| `get_pr` | 482 | 10 | 3 | 2.1% |
| `get_check_runs` | 474 | 18 | 0 | 3.8% |
| `glob` | 423 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 304 | 0 | 0 | 0% |
| `commit_and_push` | 294 | 14 | 0 | 4.8% |
| `load_skill` | 283 | 9 | 0 | 3.2% |
| `get_branch` | 268 | 0 | 0 | 0% |
| `write` | 267 | 3 | 0 | 1.1% |
| `create_pr` | 258 | 73 | 0 | 28.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 191 | 3 | 0 | 1.6% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 162 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 149 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 127 | 0 | 0 | 0% |
| `merge_pr` | 116 | 0 | 0 | 0% |
| `list_pr_review_comments` | 103 | 0 | 0 | 0% |
| `list_prs` | 85 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `delegate_readonly` | 48 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,923 | 78.2% |
| `edit` | 1,019 | 8.9% |
| `search` | 789 | 6.9% |
| `open` | 344 | 3% |
| `verify` | 330 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 48.9% |
| `conventions` | 102 | 20.7% |
| `japanese` | 77 | 15.6% |
| `writing/japanese` | 33 | 6.7% |
| `delivery/pipeline-setup` | 10 | 2% |
| `research/web-search` | 10 | 2% |
| `engineering/environment` | 7 | 1.4% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-11-30 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `secrets-in-a-check`
