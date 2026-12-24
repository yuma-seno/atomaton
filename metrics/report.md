# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,829 | 4.9% | 77 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,649 | 4.5% | 99 | 5,108 | 9 | 10.0 |
| Last year | 6,483 | 5% | 118 | 10,246 | 10 | 11.0 |
| All time | 6,483 | 5% | 118 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,159 |
| `failed` | 185 |
| `context_limit` | 98 |
| `stopped` | 41 |

## Last 7 days

882 sessions.

**Ran to an end without a report:** 226 of 865 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**878,651,156 tokens** over 1,303 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.1% of that prompt was served from cache**, over the 1,285 of 1,303 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 403,084 | 1,479,151 | 4,218,727 | 9,592,390 | 878,651,156 |
| messages per session | 67 | 147 | 283 | 345 | 67,889 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 322 | 36.5% |
| `engineer` | 307 | 34.8% |
| `atomaton` | 197 | 22.3% |
| `architect` | 56 | 6.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,691 | 371 | 134 | 4.3% |
| `read` | 5,357 | 98 | 3 | 1.8% |
| `grep` | 3,166 | 255 | 7 | 8.1% |
| `check_merge_readiness` | 1,042 | 41 | 2 | 3.9% |
| `get_issue_comments` | 689 | 16 | 2 | 2.3% |
| `load_skill` | 664 | 13 | 1 | 2% |
| `edit` | 645 | 10 | 0 | 1.6% |
| `commit_and_push` | 638 | 64 | 4 | 10% |
| `merge_base_into_branch` | 497 | 63 | 9 | 12.7% |
| `create_pr` | 468 | 119 | 2 | 25.4% |
| `get_issue` | 461 | 5 | 0 | 1.1% |
| `get_pr` | 431 | 9 | 1 | 2.1% |
| `list_workflow_runs` | 423 | 20 | 1 | 4.7% |
| `get_pr_diff` | 382 | 2 | 0 | 0.5% |
| `get_job_log` | 301 | 7 | 1 | 2.3% |
| `get_workflow_run` | 290 | 9 | 3 | 3.1% |
| `search_issues` | 271 | 0 | 0 | 0% |
| `request_close_issue` | 249 | 4 | 0 | 1.6% |
| `delegate` | 240 | 1 | 0 | 0.4% |
| `get_check_runs` | 218 | 13 | 0 | 6% |
| `update_pr` | 195 | 6 | 0 | 3.1% |
| `get_branch` | 190 | 5 | 1 | 2.6% |
| `fetch` | 183 | 11 | 0 | 6% |
| `merge_pr` | 183 | 2 | 0 | 1.1% |
| `write` | 143 | 3 | 0 | 2.1% |
| `create_sub_issue` | 141 | 8 | 1 | 5.7% |
| `search_code` | 126 | 0 | 0 | 0% |
| `glob` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 0 | 0 | 0% |
| `launch_sub_agent` | 95 | 15 | 1 | 15.8% |
| `delegate_readonly_large` | 88 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 81 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `list_issues` | 26 | 0 | 0 | 0% |
| `get_issue_family` | 24 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,887 | 67.7% |
| `edit` | 1,534 | 17.7% |
| `open` | 652 | 7.5% |
| `search` | 402 | 4.6% |
| `verify` | 216 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 410 | 61.7% |
| `conventions` | 200 | 30.1% |
| `invariant-shape` | 26 | 3.9% |
| `testing` | 13 | 2% |
| `object-design` | 7 | 1.1% |
| `reference-repos` | 3 | 0.5% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,120 sessions.

**Ran to an end without a report:** 559 of 2,064 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,185,691,261 tokens** over 2,592 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,567 of 2,592 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,819,192 | 9,217,315 | 35,882,108 | 3,185,691,261 |
| messages per session | 85 | 219 | 337 | 598 | 218,141 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 772 | 36.4% |
| `engineer` | 720 | 34% |
| `atomaton` | 533 | 25.1% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,822 | 1,046 | 573 | 2.8% |
| `read` | 23,300 | 252 | 20 | 1.1% |
| `grep` | 12,061 | 382 | 26 | 3.2% |
| `edit` | 5,865 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,957 | 51 | 2 | 2.6% |
| `load_skill` | 1,954 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,712 | 17 | 4 | 1% |
| `fetch` | 1,512 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,463 | 122 | 5 | 8.3% |
| `get_pr` | 1,447 | 15 | 4 | 1% |
| `get_issue` | 1,315 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,254 | 52 | 0 | 4.1% |
| `create_pr` | 1,069 | 199 | 3 | 18.6% |
| `get_pr_diff` | 912 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 770 | 9 | 1 | 1.2% |
| `request_close_issue` | 664 | 8 | 0 | 1.2% |
| `glob` | 644 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 593 | 75 | 9 | 12.6% |
| `search_issues` | 571 | 1 | 0 | 0.2% |
| `merge_pr` | 552 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 436 | 20 | 1 | 4.6% |
| `update_pr` | 425 | 26 | 0 | 6.1% |
| `search_code` | 422 | 0 | 2 | 0% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `get_job_log` | 316 | 9 | 1 | 2.8% |
| `get_workflow_run` | 307 | 9 | 3 | 2.9% |
| `delegate` | 305 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 208 | 17 | 1 | 8.2% |
| `list_prs` | 202 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 115 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 57 | 2 | 0 | 3.5% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 24 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,101 | 71.7% |
| `edit` | 4,616 | 12.2% |
| `search` | 2,991 | 7.9% |
| `open` | 1,867 | 4.9% |
| `verify` | 1,247 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 955 | 48.9% |
| `conventions` | 895 | 45.8% |
| `invariant-shape` | 42 | 2.1% |
| `web-search` | 16 | 0.8% |
| `testing` | 13 | 0.7% |
| `object-design` | 7 | 0.4% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,443 sessions.

**Ran to an end without a report:** 621 of 2,374 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,320,136,353 tokens** over 3,001 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,974 of 3,001 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,206,288 | 11,220,302 | 73,718,100 | 4,320,136,353 |
| messages per session | 89 | 234 | 397 | 731 | 271,702 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 907 | 37.1% |
| `engineer` | 827 | 33.9% |
| `atomaton` | 613 | 25.1% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,399 | 1,218 | 696 | 2.6% |
| `read` | 29,792 | 286 | 20 | 1% |
| `grep` | 17,042 | 494 | 46 | 2.9% |
| `edit` | 8,098 | 179 | 1 | 2.2% |
| `fetch` | 2,573 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,179 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,074 | 17 | 14 | 0.8% |
| `load_skill` | 2,055 | 23 | 3 | 1.1% |
| `get_pr` | 1,812 | 24 | 4 | 1.3% |
| `get_issue` | 1,682 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,671 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,609 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,251 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,055 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 776 | 9 | 0 | 1.2% |
| `search_issues` | 705 | 1 | 3 | 0.1% |
| `merge_pr` | 623 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 598 | 75 | 9 | 12.5% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `search_code` | 474 | 0 | 2 | 0% |
| `list_workflow_runs` | 436 | 20 | 1 | 4.6% |
| `update_pr` | 425 | 26 | 0 | 6.1% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 316 | 9 | 1 | 2.8% |
| `get_workflow_run` | 307 | 9 | 3 | 2.9% |
| `list_prs` | 270 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 19 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 144 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 74 | 2 | 0 | 2.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 24 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 33,948 | 73.2% |
| `edit` | 5,289 | 11.4% |
| `search` | 3,528 | 7.6% |
| `open` | 2,140 | 4.6% |
| `verify` | 1,494 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 955 | 42.2% |
| `conventions` | 895 | 39.5% |
| `project/conventions` | 241 | 10.6% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `testing` | 13 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `object-design` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,577 sessions.

**Ran to an end without a report:** 621 of 2,374 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 134 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,320,136,353 tokens** over 3,001 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,974 of 3,001 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,206,288 | 11,220,302 | 73,718,100 | 4,320,136,353 |
| messages per session | 85 | 230 | 396 | 731 | 272,323 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 923 | 35.8% |
| `reviewer` | 920 | 35.7% |
| `atomaton` | 637 | 24.7% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,399 | 1,218 | 696 | 2.6% |
| `read` | 29,792 | 286 | 20 | 1% |
| `grep` | 17,042 | 494 | 46 | 2.9% |
| `edit` | 8,098 | 179 | 1 | 2.2% |
| `fetch` | 2,573 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,179 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,074 | 17 | 14 | 0.8% |
| `load_skill` | 2,055 | 23 | 3 | 1.1% |
| `get_pr` | 1,812 | 24 | 4 | 1.3% |
| `get_issue` | 1,682 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,671 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,609 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,251 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,055 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 776 | 9 | 0 | 1.2% |
| `search_issues` | 705 | 1 | 3 | 0.1% |
| `merge_pr` | 623 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 598 | 75 | 9 | 12.5% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `search_code` | 474 | 0 | 2 | 0% |
| `list_workflow_runs` | 436 | 20 | 1 | 4.6% |
| `update_pr` | 425 | 26 | 0 | 6.1% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 316 | 9 | 1 | 2.8% |
| `get_workflow_run` | 307 | 9 | 3 | 2.9% |
| `list_prs` | 270 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 19 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 144 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 74 | 2 | 0 | 2.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 24 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 33,948 | 73.2% |
| `edit` | 5,289 | 11.4% |
| `search` | 3,528 | 7.6% |
| `open` | 2,140 | 4.6% |
| `verify` | 1,494 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 955 | 42.2% |
| `conventions` | 895 | 39.5% |
| `project/conventions` | 241 | 10.6% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `testing` | 13 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `object-design` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-24 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-24 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-24 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-24 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-24 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-24 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-24 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Sub-Issue Closed** | (all) | 1784 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 1639 |
| Atomaton Sub-Issue Closed | `api graphql` | 83 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 30 |
| Atomaton Sub-Issue Closed | `pr list` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1867` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 1 |
| **Atomaton Runner** | (all) | 1503 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 410 |
| Atomaton Runner | `api graphql` | 232 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 170 |
| Atomaton Runner | `run list` | 161 |
| Atomaton Runner | `pr view` | 103 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 40 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 35 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 28 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Runner | `pr list` | 23 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 22 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 22 |
| Atomaton Runner | `workflow run` | 21 |
| Atomaton Runner | `api repos/:repo/collaborators` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 13 |
| Atomaton Runner | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...aca5f7602887fb1b5b92c3fe7deaadca02bfeeec` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...cd72db9863bc8d4a05c211089a98c1d72a8688c5` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `issue view` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `pr edit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...30cbfd376c8efc5c7cb620dd30d17dd9af275308` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...7736198aa34b71459264811a5eb23c34483825ff` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3ea0b5061c3929ff5a7519105b814182b8d29804` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...8cb03062e5e739ba592f926ad8a00d102a53bf27` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b9dcfb443da2b82f0210f5948142dfa34b63a87e` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/4a65c8a2dea2a29ce50c55126174fca9def91c1f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/66519983c4db7682b9ab470caec560703a07a0e4/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c65d60ea928e147e542d5ff93caf534fa2186584/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `issue list` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Patrol** | (all) | 513 |
| Atomaton Patrol | `api graphql` | 167 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 130 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 105 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 26 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 19 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `pr view` | 7 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 341 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 50 |
| Atomaton Validate PR | `api graphql` | 38 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `pr view` | 30 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 27 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 22 |
| Atomaton Validate PR | `workflow run` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Validate PR | `workflow view` | 12 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/5c4ba88e19c82f72d1eb97bb1e24276e38afcc42/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/8c0f6abbea29f1af36faa9976e6abd98e3898b25/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9b120b69ee06c8d61a207720bb88410bccf45d58/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ebe80c530759c55cf288ba010b042b614c0c3e16/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/66519983c4db7682b9ab470caec560703a07a0e4...9b120b69ee06c8d61a207720bb88410bccf45d58` | 2 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Manual Comment** | (all) | 215 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 51 |
| Atomaton Manual Comment | `api graphql` | 50 |
| Atomaton Manual Comment | `run list` | 34 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 21 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr create` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Check** | (all) | 59 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 11 |
| Atomaton Check | `pr view` | 11 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `run list` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5c4ba88e19c82f72d1eb97bb1e24276e38afcc42/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/75742ccb6c3959a06b79728e1505a495da532fc5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8c0f6abbea29f1af36faa9976e6abd98e3898b25/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d80907a4141aba8cac13da2384fb9d5971d1bd43/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ebe80c530759c55cf288ba010b042b614c0c3e16/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 1 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 1 |

Total: 4416 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 13:00 | 62 | 5318 | 708 | Atomaton Validate PR: 400, Atomaton Manual Comment: 351, Atomaton Check: 2177, Atomaton Patrol: 910, Atomaton Runner: 1475, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 48 | 5737 | 693 | Atomaton Validate PR: 363, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 58, Atomaton Check: 2975, Atomaton Runner: 1314, Atomaton Patrol: 1023, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 43 | 3922 | 625 | Atomaton Validate PR: 262, Atomaton PR Closed: 77, Atomaton Deploy: 18, Atomaton Deploy Entry: 2, Atomaton Runner: 1320, Atomaton New Release: 2, Atomaton Patrol: 823, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 151, Atomaton Check: 1265 |
| 2026-12-24 16:00 | 58 | 2711 | 622 | Atomaton Validate PR: 358, Atomaton Runner: 879, Atomaton Check: 43, Atomaton Patrol: 792, Atomaton Manual Comment: 299, Atomaton Entry: 177, Atomaton PR Closed: 7, Atomaton Sub-Issue Closed: 55, Atomaton Deploy: 6, Atomaton Deploy Entry: 1, Atomaton PR Entry: 5, Atomaton New Release: 3, Atomaton Update: 17, Atomaton Merge Queue: 69 |
| 2026-12-24 17:00 | 79 | 5162 | 2241 | Atomaton Validate PR: 298, Atomaton Manual Comment: 121, Atomaton Sub-Issue Closed: 1840, Atomaton Runner: 1956, Atomaton Check: 54, Atomaton Deploy: 5, Atomaton Patrol: 822, Atomaton PR Closed: 63, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-24 18:00 | 14 | 472 | 67 | Atomaton Validate PR: 118, Atomaton Manual Comment: 107, Atomaton Runner: 170, Atomaton Check: 18, Atomaton Patrol: 59 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 13:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 14:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 15:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 16:00 | 4533 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 17:00 | 4297 / 5000 | 4590 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 18:00 | 4507 / 5000 | 4796 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51636739348#1** |  |  | 111 | 28 | 63 | 27 |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51636739348 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51636739348 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 3 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/compare/main...8cb03062e5e739ba592f926ad8a00d102a53bf27` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 1 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51636739348 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51637929660#1** |  |  | 7 | 1 |  |  |
| 51637929660 | Atomaton Validate PR / validate | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 2 |  |  |  |
| 51637929660 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51637929660 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51637929660 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51637929660 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51637929660 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51638067632#1** |  |  | 8 | 0 |  |  |
| 51638067632 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51638067632 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51638067632 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51638067632 | Atomaton Check / signal-validation | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 1 |  |  |  |
| 51638067632 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51638067632 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51638067632 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51638067632 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51638249508#1** |  |  | 8 | 1 |  |  |
| 51638249508 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebe80c530759c55cf288ba010b042b614c0c3e16/check-runs` | 2 |  |  |  |
| 51638249508 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638249508 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51638249508 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638249508 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51638249508 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51638249508 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51638592616#1** |  |  | 3 | 0 |  |  |
| 51638592616 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51638592616 | Atomaton Check / signal-validation | `api repos/:repo/commits/ebe80c530759c55cf288ba010b042b614c0c3e16/check-runs` | 1 |  |  |  |
| 51638592616 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| **51638484370#1** |  |  | 8 | 1 |  |  |
| 51638484370 | Atomaton Validate PR / validate | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 2 |  |  |  |
| 51638484370 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638484370 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51638484370 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638484370 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51638484370 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51638484370 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51635761498#1** |  |  | 143 | 27 | 170 | 107 |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 48 |  |  |  |
| 51635761498 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51635761498 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 3 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51635761498 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51635761498 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/compare/main...3ea0b5061c3929ff5a7519105b814182b8d29804` | 2 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 1 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51635761498 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51635761498 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51638669096#1** |  |  | 7 | 1 |  |  |
| 51638669096 | Atomaton Validate PR / validate | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 2 |  |  |  |
| 51638669096 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51638669096 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51638669096 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51638669096 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51638669096 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51638873867#1** |  |  | 7 | 0 |  |  |
| 51638873867 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51638873867 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51638873867 | Atomaton Check / signal-validation | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 1 |  |  |  |
| 51638873867 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51638873867 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51638873867 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51638873867 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51639854329#1** |  |  | 41 | 9 |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 2 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51639854329 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51640009495#1** |  |  | 107 | 17 | 51 | 34 |
| 51640009495 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51640009495 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51640009495 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api graphql` | 32 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `run list` | 13 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `issue comment` | 2 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `pr create` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `pr view` | 1 |  |  |  |
| 51640009495 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51640062018#1** |  |  | 8 | 1 |  |  |
| 51640062018 | Atomaton Validate PR / validate | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 2 |  |  |  |
| 51640062018 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51640062018 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51640062018 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51640062018 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51640062018 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51640062018 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51637328078#1** |  |  | 170 | 28 | 92 | 45 |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 67 |  |  |  |
| 51637328078 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51637328078 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51637328078 | Atomaton Runner / run | `pr list` | 4 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 3 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51637328078 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/compare/main...b9dcfb443da2b82f0210f5948142dfa34b63a87e` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/commits/66519983c4db7682b9ab470caec560703a07a0e4/check-runs` | 1 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 1 |  |  |  |
| 51637328078 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51637328078 | Atomaton Runner / run | `issue list` | 1 |  |  |  |
| 51637328078 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51640447512#1** |  |  | 0 | 0 |  |  |
| **51640309910#1** |  |  | 7 | 1 |  |  |
| 51640309910 | Atomaton Validate PR / validate | `api repos/:repo/commits/b9dcfb443da2b82f0210f5948142dfa34b63a87e/check-runs` | 2 |  |  |  |
| 51640309910 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51640309910 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51640309910 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51640309910 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51640309910 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51640750206#1** |  |  | 8 | 1 |  |  |
| 51640750206 | Atomaton Validate PR / validate | `api repos/:repo/commits/8cb03062e5e739ba592f926ad8a00d102a53bf27/check-runs` | 2 |  |  |  |
| 51640750206 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51640750206 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51640750206 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51640750206 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51640750206 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51640750206 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51640726486#1** |  |  | 13 | 1 |  |  |
| 51640726486 | Atomaton Validate PR / machinery | `api repos/:repo/compare/66519983c4db7682b9ab470caec560703a07a0e4...9b120b69ee06c8d61a207720bb88410bccf45d58` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `api repos/:repo/commits/9b120b69ee06c8d61a207720bb88410bccf45d58/check-runs` | 2 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `api repos/:repo/compare/66519983c4db7682b9ab470caec560703a07a0e4...9b120b69ee06c8d61a207720bb88410bccf45d58` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51640726486 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51640917681#1** |  |  | 41 | 9 |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/commits/3ea0b5061c3929ff5a7519105b814182b8d29804/check-runs` | 2 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51640917681 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51641082006#1** |  |  | 0 | 0 |  |  |
| **51641119324#1** |  |  | 59 | 0 | 54 | 2 |
| 51641119324 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51641119324 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51641119324 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 50 |  |  |  |
| 51641119324 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51641119324 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51641119324 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
