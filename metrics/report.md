# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-19.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,327 | 1.7% | 53 | 4,391 | 9 | 7.6 |
| Last 30 days | 3,145 | 4.2% | 124 | 5,108 | 11 | 10.3 |
| Last year | 3,926 | 4.8% | 164 | 10,246 | 12 | 12.0 |
| All time | 3,926 | 4.8% | 164 | 10,246 | 12 | 12.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,737 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

577 sessions.

**Ran to an end without a report:** 111 of 571 sessions whose last run the core recorded as `completed` — 19.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**731,107,464 tokens** over 658 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 645 of 658 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 370,751 | 2,824,648 | 10,378,153 | 30,306,423 | 731,107,464 |
| messages per session | 58 | 216 | 331 | 523 | 50,512 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 203 | 35.2% |
| `reviewer` | 197 | 34.1% |
| `atomaton` | 130 | 22.5% |
| `architect` | 40 | 6.9% |
| `designer` | 7 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,073 | 273 | 152 | 2.7% |
| `read` | 4,434 | 69 | 6 | 1.6% |
| `grep` | 2,417 | 84 | 4 | 3.5% |
| `edit` | 1,376 | 40 | 1 | 2.9% |
| `fetch` | 415 | 36 | 1 | 8.7% |
| `commit_and_push` | 352 | 29 | 2 | 8.2% |
| `check_merge_readiness` | 351 | 1 | 0 | 0.3% |
| `load_skill` | 328 | 1 | 2 | 0.3% |
| `get_issue_comments` | 325 | 1 | 1 | 0.3% |
| `create_pr` | 310 | 68 | 2 | 21.9% |
| `get_pr` | 305 | 5 | 2 | 1.6% |
| `write` | 285 | 3 | 0 | 1.1% |
| `get_check_runs` | 264 | 8 | 0 | 3% |
| `get_issue` | 263 | 0 | 0 | 0% |
| `request_close_issue` | 196 | 1 | 0 | 0.5% |
| `get_pr_diff` | 176 | 1 | 0 | 0.6% |
| `merge_pr` | 158 | 1 | 0 | 0.6% |
| `get_branch` | 155 | 1 | 0 | 0.6% |
| `glob` | 136 | 1 | 0 | 0.7% |
| `search_code` | 120 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 109 | 5 | 1 | 4.6% |
| `search_issues` | 98 | 1 | 0 | 1% |
| `get_pr_reviews` | 97 | 1 | 0 | 1% |
| `update_pr` | 97 | 9 | 0 | 9.3% |
| `list` | 87 | 1 | 0 | 1.1% |
| `launch_sub_agent` | 73 | 4 | 0 | 5.5% |
| `delegate` | 55 | 2 | 0 | 3.6% |
| `list_pr_review_comments` | 45 | 0 | 0 | 0% |
| `merge_base_into_branch` | 44 | 9 | 3 | 20.5% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `get_job_log` | 41 | 3 | 1 | 7.3% |
| `get_workflow_run` | 36 | 0 | 2 | 0% |
| `delegate_readonly` | 32 | 0 | 0 | 0% |
| `delegate_readonly_large` | 30 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 26 | 1 | 0 | 3.8% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 9 | 0 | 52.9% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,174 | 71.2% |
| `edit` | 1,311 | 13% |
| `search` | 817 | 8.1% |
| `open` | 503 | 5% |
| `verify` | 268 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 175 | 53.4% |
| `japanese` | 130 | 39.6% |
| `invariant-shape` | 7 | 2.1% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,395 sessions.

**Ran to an end without a report:** 357 of 1,355 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,394,244,640 tokens** over 1,443 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,430 of 1,443 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 800,457 | 3,772,716 | 11,486,057 | 35,882,108 | 2,394,244,640 |
| messages per session | 93 | 235 | 345 | 598 | 158,912 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 506 | 36.3% |
| `engineer` | 472 | 33.8% |
| `atomaton` | 363 | 26% |
| `architect` | 46 | 3.3% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,400 | 704 | 458 | 2.3% |
| `read` | 18,620 | 176 | 17 | 0.9% |
| `grep` | 9,416 | 158 | 22 | 1.7% |
| `edit` | 5,373 | 136 | 1 | 2.5% |
| `fetch` | 1,360 | 97 | 1 | 7.1% |
| `load_skill` | 1,339 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,068 | 39 | 0 | 3.7% |
| `get_pr` | 1,059 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,053 | 2 | 2 | 0.2% |
| `check_merge_readiness` | 994 | 10 | 0 | 1% |
| `commit_and_push` | 905 | 63 | 2 | 7% |
| `get_issue` | 892 | 1 | 2 | 0.1% |
| `create_pr` | 706 | 112 | 2 | 15.9% |
| `write` | 703 | 10 | 0 | 1.4% |
| `list` | 612 | 4 | 0 | 0.7% |
| `get_branch` | 606 | 5 | 0 | 0.8% |
| `glob` | 560 | 1 | 1 | 0.2% |
| `get_pr_diff` | 545 | 1 | 0 | 0.2% |
| `request_close_issue` | 471 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 421 | 3 | 0 | 0.7% |
| `search_issues` | 329 | 1 | 0 | 0.3% |
| `search_code` | 324 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 215 | 8 | 1 | 3.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 131 | 4 | 0 | 3.1% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `merge_base_into_branch` | 113 | 13 | 3 | 11.5% |
| `delegate` | 95 | 3 | 0 | 3.2% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `delegate_large` | 53 | 3 | 0 | 5.7% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 47 | 0 | 0 | 0% |
| `sync_branch` | 47 | 19 | 0 | 40.4% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `get_job_log` | 41 | 3 | 1 | 7.3% |
| `get_workflow_run` | 36 | 0 | 2 | 0% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,137 | 72.8% |
| `edit` | 3,280 | 10.8% |
| `search` | 2,645 | 8.7% |
| `open` | 1,271 | 4.2% |
| `verify` | 1,067 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 707 | 52.8% |
| `japanese` | 561 | 41.9% |
| `invariant-shape` | 17 | 1.3% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,696 sessions.

**Ran to an end without a report:** 412 of 1,643 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,505,179,657 tokens** over 1,833 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,818 of 1,833 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 906,905 | 4,334,237 | 16,096,532 | 73,718,100 | 3,505,179,657 |
| messages per session | 101 | 256 | 439 | 731 | 210,413 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 630 | 37.1% |
| `engineer` | 569 | 33.5% |
| `atomaton` | 442 | 26.1% |
| `architect` | 47 | 2.8% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,674 | 872 | 579 | 2.3% |
| `read` | 24,765 | 208 | 17 | 0.8% |
| `grep` | 14,192 | 270 | 42 | 1.9% |
| `edit` | 7,533 | 171 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,422 | 10 | 2 | 0.7% |
| `get_pr` | 1,409 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,407 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,407 | 2 | 12 | 0.1% |
| `get_issue` | 1,254 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,201 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,101 | 72 | 2 | 6.5% |
| `list` | 974 | 9 | 0 | 0.9% |
| `write` | 902 | 12 | 0 | 1.3% |
| `glob` | 879 | 2 | 2 | 0.2% |
| `create_pr` | 876 | 167 | 2 | 19.1% |
| `get_branch` | 811 | 5 | 0 | 0.6% |
| `get_pr_diff` | 684 | 4 | 0 | 0.6% |
| `request_close_issue` | 574 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 486 | 3 | 0 | 0.6% |
| `search_issues` | 460 | 1 | 3 | 0.2% |
| `search_code` | 376 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 237 | 8 | 1 | 3.4% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 157 | 6 | 0 | 3.8% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 124 | 3 | 0 | 2.4% |
| `merge_base_into_branch` | 117 | 13 | 3 | 11.1% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_large` | 61 | 3 | 0 | 4.9% |
| `delegate_readonly_large` | 54 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `get_job_log` | 41 | 3 | 1 | 7.3% |
| `get_workflow_run` | 36 | 0 | 2 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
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
| `other` | 28,748 | 74.3% |
| `edit` | 3,912 | 10.1% |
| `search` | 3,172 | 8.2% |
| `open` | 1,534 | 4% |
| `verify` | 1,308 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 707 | 43.3% |
| `japanese` | 561 | 34.4% |
| `project/conventions` | 241 | 14.8% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 17 | 1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,813 sessions.

**Ran to an end without a report:** 412 of 1,643 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,505,179,657 tokens** over 1,833 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,818 of 1,833 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 906,905 | 4,334,237 | 16,096,532 | 73,718,100 | 3,505,179,657 |
| messages per session | 92 | 249 | 408 | 731 | 210,901 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 652 | 36% |
| `reviewer` | 639 | 35.2% |
| `atomaton` | 466 | 25.7% |
| `architect` | 47 | 2.6% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,674 | 872 | 579 | 2.3% |
| `read` | 24,765 | 208 | 17 | 0.8% |
| `grep` | 14,192 | 270 | 42 | 1.9% |
| `edit` | 7,533 | 171 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,422 | 10 | 2 | 0.7% |
| `get_pr` | 1,409 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,407 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,407 | 2 | 12 | 0.1% |
| `get_issue` | 1,254 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,201 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,101 | 72 | 2 | 6.5% |
| `list` | 974 | 9 | 0 | 0.9% |
| `write` | 902 | 12 | 0 | 1.3% |
| `glob` | 879 | 2 | 2 | 0.2% |
| `create_pr` | 876 | 167 | 2 | 19.1% |
| `get_branch` | 811 | 5 | 0 | 0.6% |
| `get_pr_diff` | 684 | 4 | 0 | 0.6% |
| `request_close_issue` | 574 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 486 | 3 | 0 | 0.6% |
| `search_issues` | 460 | 1 | 3 | 0.2% |
| `search_code` | 376 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 237 | 8 | 1 | 3.4% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 157 | 6 | 0 | 3.8% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 124 | 3 | 0 | 2.4% |
| `merge_base_into_branch` | 117 | 13 | 3 | 11.1% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_large` | 61 | 3 | 0 | 4.9% |
| `delegate_readonly_large` | 54 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 42 | 0 | 0 | 0% |
| `get_job_log` | 41 | 3 | 1 | 7.3% |
| `get_workflow_run` | 36 | 0 | 2 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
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
| `other` | 28,748 | 74.3% |
| `edit` | 3,912 | 10.1% |
| `search` | 3,172 | 8.2% |
| `open` | 1,534 | 4% |
| `verify` | 1,308 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 707 | 43.3% |
| `japanese` | 561 | 34.4% |
| `project/conventions` | 241 | 14.8% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 17 | 1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-19 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-19 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-19 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
