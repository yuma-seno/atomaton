# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,341 | 2.3% | 46 | 4,724 | 7 | 8.0 |
| Last 30 days | 4,938 | 3.4% | 94 | 5,108 | 9 | 10.0 |
| Last year | 5,772 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,772 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,533 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 21 |

## Last 7 days

848 sessions.

**Ran to an end without a report:** 199 of 836 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**771,834,837 tokens** over 1,277 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,254 of 1,277 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 363,834 | 1,358,543 | 3,600,761 | 9,592,390 | 771,834,837 |
| messages per session | 53 | 146 | 283 | 345 | 59,620 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 287 | 33.8% |
| `reviewer` | 287 | 33.8% |
| `atomaton` | 205 | 24.2% |
| `architect` | 69 | 8.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,853 | 353 | 125 | 4.5% |
| `read` | 4,362 | 99 | 3 | 2.3% |
| `grep` | 2,803 | 227 | 7 | 8.1% |
| `check_merge_readiness` | 934 | 41 | 2 | 4.4% |
| `edit` | 723 | 17 | 0 | 2.4% |
| `get_issue_comments` | 611 | 16 | 2 | 2.6% |
| `commit_and_push` | 593 | 64 | 4 | 10.8% |
| `load_skill` | 565 | 14 | 1 | 2.5% |
| `create_pr` | 476 | 133 | 2 | 27.9% |
| `merge_base_into_branch` | 413 | 66 | 9 | 16% |
| `get_issue` | 399 | 4 | 0 | 1% |
| `list_workflow_runs` | 382 | 19 | 0 | 5% |
| `get_pr` | 355 | 8 | 1 | 2.3% |
| `get_pr_diff` | 339 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 253 | 9 | 3 | 3.6% |
| `request_close_issue` | 249 | 4 | 0 | 1.6% |
| `get_job_log` | 241 | 8 | 1 | 3.3% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 198 | 12 | 0 | 6.1% |
| `merge_pr` | 194 | 2 | 0 | 1% |
| `fetch` | 175 | 8 | 0 | 4.6% |
| `get_branch` | 175 | 5 | 1 | 2.9% |
| `update_pr` | 156 | 6 | 0 | 3.8% |
| `write` | 153 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `glob` | 116 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_large` | 81 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list` | 65 | 2 | 0 | 3.1% |
| `list_prs` | 60 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 25 | 4 | 0 | 16% |
| `list_issues` | 18 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,320 | 67.7% |
| `edit` | 1,304 | 16.6% |
| `open` | 623 | 7.9% |
| `search` | 403 | 5.1% |
| `verify` | 203 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 359 | 63.5% |
| `conventions` | 175 | 31% |
| `invariant-shape` | 22 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,997 sessions.

**Ran to an end without a report:** 527 of 1,946 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,026,865,760 tokens** over 2,425 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,400 of 2,425 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 577,447 | 2,842,532 | 9,293,897 | 35,882,108 | 3,026,865,760 |
| messages per session | 82 | 223 | 340 | 598 | 205,599 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 708 | 35.5% |
| `engineer` | 673 | 33.7% |
| `atomaton` | 522 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,479 | 1,003 | 557 | 2.7% |
| `read` | 21,984 | 248 | 20 | 1.1% |
| `grep` | 11,458 | 335 | 26 | 2.9% |
| `edit` | 5,846 | 141 | 1 | 2.4% |
| `load_skill` | 1,825 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,792 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,628 | 17 | 4 | 1% |
| `fetch` | 1,490 | 104 | 1 | 7% |
| `commit_and_push` | 1,376 | 121 | 5 | 8.8% |
| `get_pr` | 1,358 | 14 | 4 | 1% |
| `get_issue` | 1,242 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,226 | 51 | 0 | 4.2% |
| `create_pr` | 1,029 | 197 | 3 | 19.1% |
| `get_pr_diff` | 853 | 3 | 0 | 0.4% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 749 | 9 | 1 | 1.2% |
| `request_close_issue` | 636 | 8 | 0 | 1.3% |
| `glob` | 629 | 3 | 1 | 0.5% |
| `list` | 627 | 6 | 0 | 1% |
| `search_issues` | 549 | 1 | 0 | 0.2% |
| `merge_pr` | 537 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 506 | 78 | 9 | 15.4% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 382 | 19 | 0 | 5% |
| `update_pr` | 382 | 26 | 0 | 6.8% |
| `create_sub_issue` | 320 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `get_workflow_run` | 255 | 9 | 3 | 3.5% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 243 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 205 | 17 | 1 | 8.3% |
| `list_prs` | 179 | 0 | 4 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 69 | 23 | 0 | 33.3% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,220 | 71.9% |
| `edit` | 4,297 | 11.8% |
| `search` | 2,947 | 8.1% |
| `open` | 1,797 | 4.9% |
| `verify` | 1,218 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 888 | 48.7% |
| `conventions` | 858 | 47% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,320 sessions.

**Ran to an end without a report:** 589 of 2,256 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,161,310,852 tokens** over 2,834 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,807 of 2,834 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,250,135 | 11,486,057 | 73,718,100 | 4,161,310,852 |
| messages per session | 88 | 236 | 398 | 731 | 259,160 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 843 | 36.3% |
| `engineer` | 780 | 33.6% |
| `atomaton` | 602 | 25.9% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,056 | 1,175 | 680 | 2.6% |
| `read` | 28,476 | 282 | 20 | 1% |
| `grep` | 16,439 | 447 | 46 | 2.7% |
| `edit` | 8,079 | 179 | 1 | 2.2% |
| `fetch` | 2,551 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 2,014 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,990 | 17 | 14 | 0.9% |
| `load_skill` | 1,926 | 24 | 3 | 1.2% |
| `get_pr` | 1,723 | 23 | 4 | 1.3% |
| `get_issue` | 1,609 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,584 | 131 | 5 | 8.3% |
| `get_check_runs` | 1,581 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,211 | 255 | 3 | 21.1% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 11 | 0 | 1.1% |
| `get_pr_diff` | 996 | 6 | 0 | 0.6% |
| `get_branch` | 962 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 748 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 608 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 511 | 78 | 9 | 15.3% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 382 | 19 | 0 | 5% |
| `update_pr` | 382 | 26 | 0 | 6.8% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 255 | 9 | 3 | 3.5% |
| `list_prs` | 247 | 0 | 4 | 0% |
| `get_job_log` | 243 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_issues` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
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
| `other` | 33,067 | 73.4% |
| `edit` | 4,970 | 11% |
| `search` | 3,484 | 7.7% |
| `open` | 2,070 | 4.6% |
| `verify` | 1,465 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 888 | 41.6% |
| `conventions` | 858 | 40.2% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,449 sessions.

**Ran to an end without a report:** 589 of 2,256 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,161,310,852 tokens** over 2,834 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,807 of 2,834 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,609 | 3,250,135 | 11,486,057 | 73,718,100 | 4,161,310,852 |
| messages per session | 83 | 233 | 397 | 731 | 259,727 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 873 | 35.6% |
| `reviewer` | 854 | 34.9% |
| `atomaton` | 626 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,056 | 1,175 | 680 | 2.6% |
| `read` | 28,476 | 282 | 20 | 1% |
| `grep` | 16,439 | 447 | 46 | 2.7% |
| `edit` | 8,079 | 179 | 1 | 2.2% |
| `fetch` | 2,551 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 2,014 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,990 | 17 | 14 | 0.9% |
| `load_skill` | 1,926 | 24 | 3 | 1.2% |
| `get_pr` | 1,723 | 23 | 4 | 1.3% |
| `get_issue` | 1,609 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,584 | 131 | 5 | 8.3% |
| `get_check_runs` | 1,581 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,211 | 255 | 3 | 21.1% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 11 | 0 | 1.1% |
| `get_pr_diff` | 996 | 6 | 0 | 0.6% |
| `get_branch` | 962 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 748 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 608 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 511 | 78 | 9 | 15.3% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 382 | 19 | 0 | 5% |
| `update_pr` | 382 | 26 | 0 | 6.8% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 255 | 9 | 3 | 3.5% |
| `list_prs` | 247 | 0 | 4 | 0% |
| `get_job_log` | 243 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 123 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_issues` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `get_issue_family` | 6 | 0 | 0 | 0% |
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
| `other` | 33,067 | 73.4% |
| `edit` | 4,970 | 11% |
| `search` | 3,484 | 7.7% |
| `open` | 2,070 | 4.6% |
| `verify` | 1,465 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 888 | 41.6% |
| `conventions` | 858 | 40.2% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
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
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 3307 |
| Atomaton Check | `run list` | 1208 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 811 |
| Atomaton Check | `api graphql` | 287 |
| Atomaton Check | `api repos/:repo/issues/:n` | 208 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 176 |
| Atomaton Check | `issue list` | 168 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 66 |
| Atomaton Check | `pr list` | 64 |
| Atomaton Check | `api repos/:repo/collaborators` | 56 |
| Atomaton Check | `issue create` | 56 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Check | `workflow run` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 16 |
| Atomaton Check | `pr view` | 16 |
| Atomaton Check | `api rate_limit` | 8 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 8 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 8 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Check | `issue close` | 8 |
| Atomaton Check | `issue comment` | 8 |
| Atomaton Check | `release download` | 8 |
| Atomaton Check | `api user` | 7 |
| Atomaton Check | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 1949 |
| Atomaton Patrol | `api graphql` | 759 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 667 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 116 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 109 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 109 |
| Atomaton Patrol | `pr view` | 38 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `run list` | 13 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 7 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Patrol | `label create` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/b6c0def27ccfaef5c0f3053f8686c8735a27a34c/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/914671cf8e8d090da0fd93a49e07e12886f241ff/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...b6c0def27ccfaef5c0f3053f8686c8735a27a34c` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Runner** | (all) | 1870 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 390 |
| Atomaton Runner | `api graphql` | 323 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 243 |
| Atomaton Runner | `run list` | 209 |
| Atomaton Runner | `pr view` | 128 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 52 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 45 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 39 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 34 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 32 |
| Atomaton Runner | `api rate_limit` | 31 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 27 |
| Atomaton Runner | `pr list` | 22 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 20 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `workflow run` | 17 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 11 |
| Atomaton Runner | `label create` | 11 |
| Atomaton Runner | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/21fe030bbc362e3b6c0563cce58f10188156a7d4/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 7 |
| Atomaton Runner | `issue view` | 7 |
| Atomaton Runner | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Runner | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...fb611d546265783f663865e75b80757c0aa286c8` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...21fe030bbc362e3b6c0563cce58f10188156a7d4` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...e02f6544f58561ff640dcedfde2b7cfc018de4f6` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...45fbd934a0897c836fedf7065ac734fbd4420aeb` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...c69a93f352336580a92bd89f0d4301e6b871d5be` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/rescue/:n/engineer` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...24074f420e1136bbe3d725d223cb0b4b27777964` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2255` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `search code` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `issue create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Validate PR** | (all) | 416 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 58 |
| Atomaton Validate PR | `pr view` | 51 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 38 |
| Atomaton Validate PR | `api graphql` | 36 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |
| Atomaton Validate PR | `workflow run` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Validate PR | `release download` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/45fbd934a0897c836fedf7065ac734fbd4420aeb/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c69a93f352336580a92bd89f0d4301e6b871d5be/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 154 |
| Atomaton Manual Comment | `run list` | 36 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 33 |
| Atomaton Manual Comment | `api graphql` | 28 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Manual Comment | `pr view` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton PR Closed** | (all) | 29 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/c4dd4ca2327544b59edd5df4e589520f693e18c5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Update** | (all) | 17 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 11 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton PR Entry | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...b0ce1026df54bb7f29f53d1fed53cc53ee013178` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/dd17dab955dacf917e06838de113c96a1b2a8d48...cfc827d856fba2c758d8702badec7cb8aa5bf7e8` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 7767 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 54 | 4698 | 593 | Atomaton Validate PR: 313, Atomaton Manual Comment: 154, Atomaton PR Closed: 29, Atomaton Check: 2075, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Runner: 1098, Atomaton Patrol: 998, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51500126636#1** |  |  | 8 | 1 |  |  |
| 51500126636 | Atomaton Validate PR / validate | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 2 |  |  |  |
| 51500126636 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51500126636 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51500126636 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500126636 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51500126636 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51500126636 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51500192669#1** |  |  | 34 | 3 |  |  |
| 51500192669 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51500192669 | Atomaton Validate PR / machinery | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 2 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/statuses` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500192669 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51499196370#1** |  |  | 139 | 26 | 76 | 43 |
| 51499196370 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51499196370 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51499196370 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 5 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 3 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-1991` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51499196370 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51499157115#1** |  |  | 111 | 26 | 73 | 42 |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51499157115 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 51499157115 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 3 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/compare/main...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 1 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51499157115 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51499183228#1** |  |  | 128 | 26 | 79 | 42 |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51499183228 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51499183228 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 5 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/compare/main...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 3 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51499183228 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51499183228 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 1 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51499183228 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51499183228 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| **51500327817#1** |  |  | 7 | 1 |  |  |
| 51500327817 | Atomaton Validate PR / validate | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 2 |  |  |  |
| 51500327817 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51500327817 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51500327817 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51500327817 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500327817 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51500338608#1** |  |  | 7 | 1 |  |  |
| 51500338608 | Atomaton Validate PR / validate | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 2 |  |  |  |
| 51500338608 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51500338608 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51500338608 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51500338608 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500338608 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51500451781#1** |  |  | 0 | 0 |  |  |
| **51500489588#1** |  |  | 0 | 0 |  |  |
| **51500848019#1** |  |  | 7 | 0 |  |  |
| 51500848019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |  |  |  |
| 51500848019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51500848019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500848019 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51500848019 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51500848019 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51500848019 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51500847166#1** |  |  | 1 | 0 |  |  |
| 51500847166 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51500875568#1** |  |  | 4 | 0 |  |  |
| 51500875568 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...b0ce1026df54bb7f29f53d1fed53cc53ee013178` | 1 |  |  |  |
| 51500875568 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51500875568 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51500875568 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51501170943#1** |  |  | 13 | 1 |  |  |
| 51501170943 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 2 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51501170943 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51501201008#1** |  |  | 8 | 1 |  |  |
| 51501201008 | Atomaton Validate PR / validate | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 2 |  |  |  |
| 51501201008 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51501201008 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51501201008 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51501201008 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51501201008 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51501201008 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51501289618#1** |  |  | 13 | 1 |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51501289618 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51499227375#1** |  |  | 156 | 26 | 145 | 73 |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 45 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51499227375 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51499227375 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 3 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...24074f420e1136bbe3d725d223cb0b4b27777964` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51499227375 | Atomaton Runner / run | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 1 |  |  |  |
| 51499227375 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51501382615#1** |  |  | 27 | 6 |  |  |
| 51501382615 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |  |  |  |
| 51501382615 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51501382615 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51501533656#1** |  |  | 0 | 0 |  |  |
| **51501534490#1** |  |  | 0 | 0 |  |  |
| **51501665447#1** |  |  | 51 | 0 | 55 | 7 |
| 51501665447 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 44 |  |  |  |
| 51501665447 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51501665447 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51501665447 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
