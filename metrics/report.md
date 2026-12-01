# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 418 | 8.9% | 167 | 3,219 | 10 | 11.9 |
| Last 30 days | 812 | 10.2% | 217 | 6,099 | 11 | 16.0 |
| Last year | 1,252 | 8.7% | 235 | 10,246 | 12 | 16.5 |
| All time | 1,252 | 8.7% | 235 | 10,246 | 12 | 16.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,143 |
| `failed` | 98 |
| `stopped` | 11 |

## Last 7 days

182 sessions.

**Ran to an end without a report:** 57 of 179 sessions whose last run the core recorded as `completed` — 31.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**279,674,133 tokens** over 179 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 964,856 | 3,376,434 | 8,883,240 | 11,128,319 | 279,674,133 |
| messages per session | 103 | 236 | 343 | 395 | 22,531 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 74 | 40.7% |
| `engineer` | 58 | 31.9% |
| `atomaton` | 49 | 26.9% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,098 | 101 | 72 | 2.5% |
| `read` | 2,655 | 21 | 0 | 0.8% |
| `grep` | 1,547 | 23 | 5 | 1.5% |
| `edit` | 993 | 28 | 0 | 2.8% |
| `fetch` | 270 | 11 | 0 | 4.1% |
| `load_skill` | 255 | 0 | 0 | 0% |
| `list` | 185 | 3 | 0 | 1.6% |
| `get_check_runs` | 183 | 7 | 0 | 3.8% |
| `get_pr` | 183 | 1 | 4 | 0.5% |
| `get_issue_comments` | 177 | 0 | 0 | 0% |
| `get_issue` | 173 | 1 | 0 | 0.6% |
| `check_merge_readiness` | 137 | 0 | 0 | 0% |
| `glob` | 137 | 0 | 0 | 0% |
| `commit_and_push` | 130 | 10 | 0 | 7.7% |
| `write` | 123 | 4 | 0 | 3.3% |
| `create_pr` | 107 | 20 | 0 | 18.7% |
| `get_branch` | 96 | 0 | 0 | 0% |
| `get_pr_reviews` | 87 | 0 | 0 | 0% |
| `search_code` | 77 | 0 | 0 | 0% |
| `request_close_issue` | 71 | 0 | 0 | 0% |
| `get_pr_diff` | 69 | 0 | 0 | 0% |
| `merge_pr` | 62 | 0 | 0 | 0% |
| `list_pr_review_comments` | 50 | 0 | 0 | 0% |
| `search_issues` | 47 | 0 | 0 | 0% |
| `search_remote_code` | 46 | 16 | 0 | 34.8% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 28 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 16 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 2 | 0 | 20% |
| `delegate` | 8 | 0 | 0 | 0% |
| `sync_branch` | 7 | 2 | 0 | 28.6% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `attach_file` | 1 | 1 | 0 | 100% |
| `publish_draft` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,038 | 74.1% |
| `edit` | 458 | 11.2% |
| `search` | 332 | 8.1% |
| `verify` | 143 | 3.5% |
| `open` | 127 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 133 | 52.2% |
| `japanese` | 116 | 45.5% |
| `environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

314 sessions.

**Ran to an end without a report:** 77 of 304 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**756,127,562 tokens** over 348 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 346 of 348 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,125,200 | 5,175,119 | 17,629,142 | 29,805,044 | 756,127,562 |
| messages per session | 119 | 281 | 400 | 439 | 44,740 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 128 | 40.8% |
| `engineer` | 110 | 35% |
| `atomaton` | 74 | 23.6% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,375 | 200 | 131 | 2.4% |
| `read` | 5,140 | 33 | 0 | 0.6% |
| `grep` | 3,713 | 66 | 18 | 1.8% |
| `edit` | 1,720 | 42 | 0 | 2.4% |
| `fetch` | 886 | 69 | 0 | 7.8% |
| `load_skill` | 354 | 7 | 0 | 2% |
| `list` | 338 | 5 | 0 | 1.5% |
| `get_pr` | 330 | 1 | 4 | 0.3% |
| `get_check_runs` | 324 | 10 | 0 | 3.1% |
| `get_issue_comments` | 289 | 0 | 0 | 0% |
| `glob` | 288 | 0 | 0 | 0% |
| `get_issue` | 269 | 2 | 0 | 0.7% |
| `check_merge_readiness` | 230 | 0 | 0 | 0% |
| `commit_and_push` | 227 | 12 | 0 | 5.3% |
| `write` | 216 | 5 | 0 | 2.3% |
| `create_pr` | 188 | 46 | 0 | 24.5% |
| `get_branch` | 166 | 0 | 0 | 0% |
| `get_pr_reviews` | 142 | 0 | 0 | 0% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
| `request_close_issue` | 120 | 0 | 0 | 0% |
| `search_code` | 105 | 0 | 0 | 0% |
| `merge_pr` | 96 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `search_issues` | 73 | 0 | 0 | 0% |
| `search_remote_code` | 71 | 27 | 0 | 38% |
| `list_prs` | 55 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 36 | 0 | 0 | 0% |
| `create_root_issue` | 28 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `merge_base_into_branch` | 13 | 2 | 0 | 15.4% |
| `sync_branch` | 12 | 6 | 0 | 50% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `publish_draft` | 8 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,683 | 79.8% |
| `edit` | 808 | 9.6% |
| `search` | 471 | 5.6% |
| `open` | 247 | 2.9% |
| `verify` | 166 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 133 | 33.8% |
| `japanese` | 116 | 29.5% |
| `project/conventions` | 88 | 22.4% |
| `writing/japanese` | 33 | 8.4% |
| `research/web-search` | 7 | 1.8% |
| `delivery/pipeline-setup` | 3 | 0.8% |
| `docs/customer-doc` | 3 | 0.8% |
| `engineering/secrets-in-a-check` | 3 | 0.8% |
| `engineering/environment` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

505 sessions.

**Ran to an end without a report:** 119 of 489 sessions whose last run the core recorded as `completed` — 24.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,414,119,225 tokens** over 588 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.4% of that prompt was served from cache**, over the 586 of 588 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,490,451 | 21,812,397 | 73,718,100 | 1,414,119,225 |
| messages per session | 119 | 292 | 557 | 731 | 76,092 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 209 | 41.4% |
| `engineer` | 165 | 32.7% |
| `atomaton` | 129 | 25.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,675 | 273 | 200 | 2.2% |
| `read` | 9,147 | 55 | 8 | 0.6% |
| `grep` | 6,528 | 135 | 26 | 2.1% |
| `edit` | 3,226 | 66 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,331 | 109 | 0 | 8.2% |
| `list` | 577 | 8 | 0 | 1.4% |
| `get_pr` | 548 | 10 | 7 | 1.8% |
| `get_issue` | 540 | 15 | 5 | 2.8% |
| `get_issue_comments` | 539 | 0 | 10 | 0% |
| `get_check_runs` | 538 | 20 | 0 | 3.7% |
| `glob` | 469 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 359 | 0 | 0 | 0% |
| `load_skill` | 356 | 9 | 0 | 2.5% |
| `commit_and_push` | 338 | 20 | 0 | 5.9% |
| `write` | 328 | 6 | 0 | 1.8% |
| `get_branch` | 309 | 0 | 0 | 0% |
| `create_pr` | 289 | 78 | 0 | 27% |
| `get_pr_diff` | 212 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 183 | 1 | 0 | 0.5% |
| `search_issues` | 181 | 0 | 3 | 0% |
| `get_pr_reviews` | 179 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 133 | 0 | 0 | 0% |
| `search_code` | 129 | 0 | 0 | 0% |
| `list_pr_review_comments` | 119 | 0 | 0 | 0% |
| `list_prs` | 99 | 0 | 0 | 0% |
| `search_remote_code` | 94 | 33 | 0 | 35.1% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 57 | 0 | 0 | 0% |
| `create_root_issue` | 51 | 1 | 0 | 2% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `sync_branch` | 23 | 9 | 0 | 39.1% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_readonly_large` | 18 | 0 | 3 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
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
| `other` | 9,885 | 78% |
| `edit` | 1,131 | 8.9% |
| `search` | 869 | 6.9% |
| `open` | 400 | 3.2% |
| `verify` | 390 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 42.6% |
| `conventions` | 133 | 23.5% |
| `japanese` | 116 | 20.5% |
| `writing/japanese` | 33 | 5.8% |
| `delivery/pipeline-setup` | 10 | 1.8% |
| `research/web-search` | 10 | 1.8% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

529 sessions.

**Ran to an end without a report:** 119 of 489 sessions whose last run the core recorded as `completed` — 24.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,414,119,225 tokens** over 588 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.4% of that prompt was served from cache**, over the 586 of 588 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,490,451 | 21,812,397 | 73,718,100 | 1,414,119,225 |
| messages per session | 112 | 292 | 557 | 731 | 76,234 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 215 | 40.6% |
| `engineer` | 178 | 33.6% |
| `atomaton` | 134 | 25.3% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,675 | 273 | 200 | 2.2% |
| `read` | 9,147 | 55 | 8 | 0.6% |
| `grep` | 6,528 | 135 | 26 | 2.1% |
| `edit` | 3,226 | 66 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,331 | 109 | 0 | 8.2% |
| `list` | 577 | 8 | 0 | 1.4% |
| `get_pr` | 548 | 10 | 7 | 1.8% |
| `get_issue` | 540 | 15 | 5 | 2.8% |
| `get_issue_comments` | 539 | 0 | 10 | 0% |
| `get_check_runs` | 538 | 20 | 0 | 3.7% |
| `glob` | 469 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 359 | 0 | 0 | 0% |
| `load_skill` | 356 | 9 | 0 | 2.5% |
| `commit_and_push` | 338 | 20 | 0 | 5.9% |
| `write` | 328 | 6 | 0 | 1.8% |
| `get_branch` | 309 | 0 | 0 | 0% |
| `create_pr` | 289 | 78 | 0 | 27% |
| `get_pr_diff` | 212 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `request_close_issue` | 183 | 1 | 0 | 0.5% |
| `search_issues` | 181 | 0 | 3 | 0% |
| `get_pr_reviews` | 179 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 133 | 0 | 0 | 0% |
| `search_code` | 129 | 0 | 0 | 0% |
| `list_pr_review_comments` | 119 | 0 | 0 | 0% |
| `list_prs` | 99 | 0 | 0 | 0% |
| `search_remote_code` | 94 | 33 | 0 | 35.1% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 57 | 0 | 0 | 0% |
| `create_root_issue` | 51 | 1 | 0 | 2% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `sync_branch` | 23 | 9 | 0 | 39.1% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_readonly_large` | 18 | 0 | 3 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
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
| `other` | 9,885 | 78% |
| `edit` | 1,131 | 8.9% |
| `search` | 869 | 6.9% |
| `open` | 400 | 3.2% |
| `verify` | 390 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 42.6% |
| `conventions` | 133 | 23.5% |
| `japanese` | 116 | 20.5% |
| `writing/japanese` | 33 | 5.8% |
| `delivery/pipeline-setup` | 10 | 1.8% |
| `research/web-search` | 10 | 1.8% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-01 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
