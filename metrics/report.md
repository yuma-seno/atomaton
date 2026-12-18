# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,315 | 1.7% | 55 | 4,391 | 9 | 7.8 |
| Last 30 days | 3,113 | 4.2% | 126 | 5,108 | 11 | 10.4 |
| Last year | 3,894 | 4.9% | 165 | 10,246 | 12 | 12.0 |
| All time | 3,894 | 4.9% | 165 | 10,246 | 12 | 12.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,705 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

572 sessions.

**Ran to an end without a report:** 108 of 566 sessions whose last run the core recorded as `completed` — 19.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**759,436,895 tokens** over 654 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 643 of 654 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 374,784 | 2,842,532 | 10,570,996 | 30,306,423 | 759,436,895 |
| messages per session | 59 | 216 | 330 | 523 | 50,647 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 199 | 34.8% |
| `reviewer` | 196 | 34.3% |
| `atomaton` | 130 | 22.7% |
| `architect` | 40 | 7% |
| `designer` | 7 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,140 | 276 | 155 | 2.7% |
| `read` | 4,527 | 62 | 6 | 1.4% |
| `grep` | 2,412 | 82 | 2 | 3.4% |
| `edit` | 1,395 | 39 | 1 | 2.8% |
| `fetch` | 436 | 44 | 1 | 10.1% |
| `check_merge_readiness` | 354 | 1 | 0 | 0.3% |
| `commit_and_push` | 346 | 28 | 2 | 8.1% |
| `load_skill` | 333 | 1 | 2 | 0.3% |
| `get_issue_comments` | 324 | 1 | 1 | 0.3% |
| `get_pr` | 308 | 5 | 2 | 1.6% |
| `create_pr` | 299 | 63 | 2 | 21.1% |
| `write` | 282 | 3 | 0 | 1.1% |
| `get_check_runs` | 270 | 8 | 0 | 3% |
| `get_issue` | 262 | 0 | 0 | 0% |
| `request_close_issue` | 195 | 1 | 0 | 0.5% |
| `get_pr_diff` | 178 | 1 | 0 | 0.6% |
| `merge_pr` | 158 | 1 | 0 | 0.6% |
| `get_branch` | 155 | 1 | 0 | 0.6% |
| `glob` | 136 | 1 | 0 | 0.7% |
| `search_code` | 120 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 106 | 5 | 1 | 4.7% |
| `get_pr_reviews` | 101 | 1 | 0 | 1% |
| `update_pr` | 99 | 9 | 0 | 9.1% |
| `search_issues` | 98 | 1 | 0 | 1% |
| `list` | 86 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 71 | 4 | 0 | 5.6% |
| `list_pr_review_comments` | 50 | 0 | 0 | 0% |
| `delegate` | 46 | 1 | 0 | 2.2% |
| `merge_base_into_branch` | 43 | 9 | 3 | 20.9% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `get_job_log` | 34 | 3 | 1 | 8.8% |
| `delegate_readonly` | 32 | 0 | 0 | 0% |
| `get_workflow_run` | 31 | 0 | 2 | 0% |
| `delegate_readonly_large` | 30 | 0 | 0 | 0% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 9 | 0 | 56.3% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,229 | 71.3% |
| `edit` | 1,311 | 12.9% |
| `search` | 832 | 8.2% |
| `open` | 502 | 5% |
| `verify` | 266 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 175 | 52.6% |
| `japanese` | 135 | 40.5% |
| `invariant-shape` | 7 | 2.1% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,383 sessions.

**Ran to an end without a report:** 351 of 1,343 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,379,561,526 tokens** over 1,429 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,418 of 1,429 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 814,472 | 3,782,656 | 11,486,057 | 35,882,108 | 2,379,561,526 |
| messages per session | 94 | 235 | 343 | 598 | 157,731 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 502 | 36.3% |
| `engineer` | 465 | 33.6% |
| `atomaton` | 362 | 26.2% |
| `architect` | 46 | 3.3% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,173 | 699 | 461 | 2.3% |
| `read` | 18,569 | 168 | 17 | 0.9% |
| `grep` | 9,344 | 155 | 20 | 1.7% |
| `edit` | 5,350 | 135 | 1 | 2.5% |
| `fetch` | 1,360 | 97 | 1 | 7.1% |
| `load_skill` | 1,337 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,067 | 39 | 0 | 3.7% |
| `get_pr` | 1,054 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,052 | 2 | 2 | 0.2% |
| `check_merge_readiness` | 989 | 10 | 0 | 1% |
| `commit_and_push` | 893 | 62 | 2 | 6.9% |
| `get_issue` | 888 | 1 | 2 | 0.1% |
| `write` | 699 | 10 | 0 | 1.4% |
| `create_pr` | 691 | 107 | 2 | 15.5% |
| `list` | 611 | 4 | 0 | 0.7% |
| `get_branch` | 604 | 5 | 0 | 0.8% |
| `glob` | 560 | 1 | 1 | 0.2% |
| `get_pr_diff` | 543 | 1 | 0 | 0.2% |
| `request_close_issue` | 468 | 4 | 0 | 0.9% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `merge_pr` | 417 | 3 | 0 | 0.7% |
| `search_issues` | 329 | 1 | 0 | 0.3% |
| `search_code` | 324 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 212 | 8 | 1 | 3.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 129 | 4 | 0 | 3.1% |
| `list_prs` | 124 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 112 | 13 | 3 | 11.6% |
| `delegate` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 47 | 0 | 0 | 0% |
| `sync_branch` | 46 | 19 | 0 | 41.3% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `get_job_log` | 34 | 3 | 1 | 8.8% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `get_workflow_run` | 31 | 0 | 2 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,951 | 72.8% |
| `edit` | 3,255 | 10.8% |
| `search` | 2,641 | 8.8% |
| `open` | 1,264 | 4.2% |
| `verify` | 1,062 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 705 | 52.7% |
| `japanese` | 561 | 42% |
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

1,684 sessions.

**Ran to an end without a report:** 406 of 1,631 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,490,496,543 tokens** over 1,819 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,806 of 1,819 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 914,780 | 4,338,372 | 16,096,532 | 73,718,100 | 3,490,496,543 |
| messages per session | 101 | 256 | 439 | 731 | 209,232 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 626 | 37.2% |
| `engineer` | 562 | 33.4% |
| `atomaton` | 441 | 26.2% |
| `architect` | 47 | 2.8% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,447 | 867 | 582 | 2.3% |
| `read` | 24,714 | 200 | 17 | 0.8% |
| `grep` | 14,120 | 267 | 40 | 1.9% |
| `edit` | 7,510 | 170 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,420 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,406 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,406 | 2 | 12 | 0.1% |
| `get_pr` | 1,404 | 15 | 4 | 1.1% |
| `get_issue` | 1,250 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,196 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,089 | 71 | 2 | 6.5% |
| `list` | 973 | 9 | 0 | 0.9% |
| `write` | 898 | 12 | 0 | 1.3% |
| `glob` | 879 | 2 | 2 | 0.2% |
| `create_pr` | 861 | 162 | 2 | 18.8% |
| `get_branch` | 809 | 5 | 0 | 0.6% |
| `get_pr_diff` | 682 | 4 | 0 | 0.6% |
| `request_close_issue` | 571 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 482 | 3 | 0 | 0.6% |
| `search_issues` | 460 | 1 | 3 | 0.2% |
| `search_code` | 376 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 234 | 8 | 1 | 3.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 191 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 155 | 6 | 0 | 3.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 116 | 13 | 3 | 11.2% |
| `delegate` | 115 | 2 | 0 | 1.7% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 62 | 26 | 0 | 41.9% |
| `delegate_readonly_large` | 54 | 0 | 3 | 0% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `get_job_log` | 34 | 3 | 1 | 8.8% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_workflow_run` | 31 | 0 | 2 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `reload_environment` | 11 | 0 | 0 | 0% |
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
| `other` | 28,562 | 74.3% |
| `edit` | 3,887 | 10.1% |
| `search` | 3,168 | 8.2% |
| `open` | 1,527 | 4% |
| `verify` | 1,303 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 705 | 43.3% |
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

1,801 sessions.

**Ran to an end without a report:** 406 of 1,631 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,490,496,543 tokens** over 1,819 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,806 of 1,819 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 914,780 | 4,338,372 | 16,096,532 | 73,718,100 | 3,490,496,543 |
| messages per session | 93 | 249 | 408 | 731 | 209,720 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 645 | 35.8% |
| `reviewer` | 635 | 35.3% |
| `atomaton` | 465 | 25.8% |
| `architect` | 47 | 2.6% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,447 | 867 | 582 | 2.3% |
| `read` | 24,714 | 200 | 17 | 0.8% |
| `grep` | 14,120 | 267 | 40 | 1.9% |
| `edit` | 7,510 | 170 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,420 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,406 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,406 | 2 | 12 | 0.1% |
| `get_pr` | 1,404 | 15 | 4 | 1.1% |
| `get_issue` | 1,250 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,196 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,089 | 71 | 2 | 6.5% |
| `list` | 973 | 9 | 0 | 0.9% |
| `write` | 898 | 12 | 0 | 1.3% |
| `glob` | 879 | 2 | 2 | 0.2% |
| `create_pr` | 861 | 162 | 2 | 18.8% |
| `get_branch` | 809 | 5 | 0 | 0.6% |
| `get_pr_diff` | 682 | 4 | 0 | 0.6% |
| `request_close_issue` | 571 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 482 | 3 | 0 | 0.6% |
| `search_issues` | 460 | 1 | 3 | 0.2% |
| `search_code` | 376 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 234 | 8 | 1 | 3.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 191 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 155 | 6 | 0 | 3.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 116 | 13 | 3 | 11.2% |
| `delegate` | 115 | 2 | 0 | 1.7% |
| `delegate_readonly` | 111 | 0 | 0 | 0% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 62 | 26 | 0 | 41.9% |
| `delegate_readonly_large` | 54 | 0 | 3 | 0% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_workflow_runs` | 36 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `get_job_log` | 34 | 3 | 1 | 8.8% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_workflow_run` | 31 | 0 | 2 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `reload_environment` | 11 | 0 | 0 | 0% |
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
| `other` | 28,562 | 74.3% |
| `edit` | 3,887 | 10.1% |
| `search` | 3,168 | 8.2% |
| `open` | 1,527 | 4% |
| `verify` | 1,303 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 705 | 43.3% |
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
| 2026-12-18 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-18 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-18 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
