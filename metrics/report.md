# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-19.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,336 | 1.6% | 47 | 4,391 | 8 | 7.5 |
| Last 30 days | 3,202 | 4.1% | 119 | 5,108 | 11 | 10.3 |
| Last year | 3,983 | 4.7% | 159 | 10,246 | 11 | 11.8 |
| All time | 3,983 | 4.7% | 159 | 10,246 | 11 | 11.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,794 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

575 sessions.

**Ran to an end without a report:** 103 of 569 sessions whose last run the core recorded as `completed` — 18.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**714,914,651 tokens** over 658 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 643 of 658 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 354,468 | 2,790,441 | 10,378,153 | 30,306,423 | 714,914,651 |
| messages per session | 55 | 216 | 331 | 523 | 48,757 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 199 | 34.6% |
| `reviewer` | 197 | 34.3% |
| `atomaton` | 128 | 22.3% |
| `architect` | 44 | 7.7% |
| `designer` | 7 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,537 | 286 | 150 | 3% |
| `read` | 4,217 | 70 | 6 | 1.7% |
| `grep` | 2,306 | 89 | 4 | 3.9% |
| `edit` | 1,316 | 40 | 1 | 3% |
| `fetch` | 407 | 35 | 1 | 8.6% |
| `check_merge_readiness` | 350 | 1 | 0 | 0.3% |
| `commit_and_push` | 348 | 29 | 2 | 8.3% |
| `load_skill` | 315 | 1 | 2 | 0.3% |
| `get_issue_comments` | 312 | 1 | 1 | 0.3% |
| `create_pr` | 309 | 69 | 2 | 22.3% |
| `get_pr` | 294 | 5 | 2 | 1.7% |
| `write` | 291 | 3 | 0 | 1% |
| `get_issue` | 253 | 0 | 0 | 0% |
| `get_check_runs` | 249 | 6 | 0 | 2.4% |
| `request_close_issue` | 194 | 1 | 0 | 0.5% |
| `get_pr_diff` | 168 | 1 | 0 | 0.6% |
| `merge_pr` | 159 | 1 | 0 | 0.6% |
| `get_branch` | 154 | 1 | 0 | 0.6% |
| `glob` | 134 | 1 | 0 | 0.7% |
| `search_code` | 115 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 107 | 5 | 1 | 4.7% |
| `search_issues` | 106 | 1 | 0 | 0.9% |
| `update_pr` | 94 | 9 | 0 | 9.6% |
| `get_pr_reviews` | 91 | 1 | 0 | 1.1% |
| `list` | 82 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 72 | 4 | 0 | 5.6% |
| `delegate` | 57 | 2 | 0 | 3.5% |
| `get_job_log` | 48 | 4 | 1 | 8.3% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `merge_base_into_branch` | 44 | 9 | 3 | 20.5% |
| `get_workflow_run` | 41 | 0 | 2 | 0% |
| `list_pr_review_comments` | 41 | 0 | 0 | 0% |
| `delegate_readonly` | 33 | 0 | 0 | 0% |
| `delegate_readonly_large` | 33 | 0 | 0 | 0% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `search_remote_code` | 23 | 7 | 0 | 30.4% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 9 | 0 | 52.9% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,721 | 70.5% |
| `edit` | 1,256 | 13.2% |
| `search` | 792 | 8.3% |
| `open` | 504 | 5.3% |
| `verify` | 264 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 166 | 52.7% |
| `japanese` | 126 | 40% |
| `invariant-shape` | 7 | 2.2% |
| `reference-repos` | 4 | 1.3% |
| `web-search` | 4 | 1.3% |
| `vector-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,416 sessions.

**Ran to an end without a report:** 357 of 1,376 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,399,933,567 tokens** over 1,464 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,449 of 1,464 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 787,507 | 3,715,983 | 11,486,057 | 35,882,108 | 2,399,933,567 |
| messages per session | 92 | 235 | 343 | 598 | 159,912 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 512 | 36.2% |
| `engineer` | 476 | 33.6% |
| `atomaton` | 369 | 26.1% |
| `architect` | 51 | 3.6% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,537 | 729 | 458 | 2.4% |
| `read` | 18,688 | 179 | 17 | 1% |
| `grep` | 9,464 | 165 | 22 | 1.7% |
| `edit` | 5,388 | 136 | 1 | 2.5% |
| `fetch` | 1,360 | 97 | 1 | 7.1% |
| `load_skill` | 1,346 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,071 | 39 | 0 | 3.6% |
| `get_pr` | 1,063 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,055 | 2 | 2 | 0.2% |
| `check_merge_readiness` | 1,003 | 10 | 0 | 1% |
| `commit_and_push` | 912 | 63 | 2 | 6.9% |
| `get_issue` | 893 | 1 | 2 | 0.1% |
| `create_pr` | 713 | 113 | 2 | 15.8% |
| `write` | 711 | 10 | 0 | 1.4% |
| `get_branch` | 613 | 5 | 0 | 0.8% |
| `list` | 613 | 4 | 0 | 0.7% |
| `glob` | 564 | 1 | 1 | 0.2% |
| `get_pr_diff` | 545 | 1 | 0 | 0.2% |
| `request_close_issue` | 477 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 427 | 3 | 0 | 0.7% |
| `search_issues` | 337 | 1 | 0 | 0.3% |
| `search_code` | 333 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `create_sub_issue` | 216 | 8 | 1 | 3.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 132 | 4 | 0 | 3% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `merge_base_into_branch` | 113 | 13 | 3 | 11.5% |
| `delegate` | 99 | 3 | 0 | 3% |
| `delegate_readonly` | 83 | 0 | 0 | 0% |
| `delegate_large` | 55 | 3 | 0 | 5.5% |
| `create_root_issue` | 53 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 50 | 0 | 0 | 0% |
| `get_job_log` | 48 | 4 | 1 | 8.3% |
| `sync_branch` | 47 | 19 | 0 | 40.4% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `get_workflow_run` | 41 | 0 | 2 | 0% |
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
| `other` | 22,192 | 72.7% |
| `edit` | 3,313 | 10.8% |
| `search` | 2,660 | 8.7% |
| `open` | 1,297 | 4.2% |
| `verify` | 1,075 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 711 | 52.8% |
| `japanese` | 564 | 41.9% |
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

1,717 sessions.

**Ran to an end without a report:** 412 of 1,664 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,510,868,584 tokens** over 1,854 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,837 of 1,854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 894,080 | 4,260,768 | 16,096,532 | 73,718,100 | 3,510,868,584 |
| messages per session | 99 | 255 | 425 | 731 | 211,413 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 636 | 37% |
| `engineer` | 573 | 33.4% |
| `atomaton` | 448 | 26.1% |
| `architect` | 52 | 3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,811 | 897 | 579 | 2.3% |
| `read` | 24,833 | 211 | 17 | 0.8% |
| `grep` | 14,240 | 277 | 42 | 1.9% |
| `edit` | 7,548 | 171 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,429 | 10 | 2 | 0.7% |
| `get_pr` | 1,413 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,410 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,409 | 2 | 12 | 0.1% |
| `get_issue` | 1,255 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,210 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,108 | 72 | 2 | 6.5% |
| `list` | 975 | 9 | 0 | 0.9% |
| `write` | 910 | 12 | 0 | 1.3% |
| `create_pr` | 883 | 168 | 2 | 19% |
| `glob` | 883 | 2 | 2 | 0.2% |
| `get_branch` | 818 | 5 | 0 | 0.6% |
| `get_pr_diff` | 684 | 4 | 0 | 0.6% |
| `request_close_issue` | 580 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 492 | 3 | 0 | 0.6% |
| `search_issues` | 468 | 1 | 3 | 0.2% |
| `search_code` | 385 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 238 | 8 | 1 | 3.4% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 158 | 6 | 0 | 3.8% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 128 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 117 | 13 | 3 | 11.1% |
| `delegate_readonly` | 112 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_large` | 63 | 3 | 0 | 4.8% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_readonly_large` | 57 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `get_job_log` | 48 | 4 | 1 | 8.3% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `get_workflow_run` | 41 | 0 | 2 | 0% |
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
| `other` | 28,803 | 74.2% |
| `edit` | 3,945 | 10.2% |
| `search` | 3,187 | 8.2% |
| `open` | 1,560 | 4% |
| `verify` | 1,316 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 711 | 43.4% |
| `japanese` | 564 | 34.4% |
| `project/conventions` | 241 | 14.7% |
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

1,834 sessions.

**Ran to an end without a report:** 412 of 1,664 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,510,868,584 tokens** over 1,854 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,837 of 1,854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 894,080 | 4,260,768 | 16,096,532 | 73,718,100 | 3,510,868,584 |
| messages per session | 91 | 247 | 408 | 731 | 211,901 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 656 | 35.8% |
| `reviewer` | 645 | 35.2% |
| `atomaton` | 472 | 25.7% |
| `architect` | 52 | 2.8% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,811 | 897 | 579 | 2.3% |
| `read` | 24,833 | 211 | 17 | 0.8% |
| `grep` | 14,240 | 277 | 42 | 1.9% |
| `edit` | 7,548 | 171 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,429 | 10 | 2 | 0.7% |
| `get_pr` | 1,413 | 15 | 4 | 1.1% |
| `get_check_runs` | 1,410 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,409 | 2 | 12 | 0.1% |
| `get_issue` | 1,255 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,210 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,108 | 72 | 2 | 6.5% |
| `list` | 975 | 9 | 0 | 0.9% |
| `write` | 910 | 12 | 0 | 1.3% |
| `create_pr` | 883 | 168 | 2 | 19% |
| `glob` | 883 | 2 | 2 | 0.2% |
| `get_branch` | 818 | 5 | 0 | 0.6% |
| `get_pr_diff` | 684 | 4 | 0 | 0.6% |
| `request_close_issue` | 580 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 492 | 3 | 0 | 0.6% |
| `search_issues` | 468 | 1 | 3 | 0.2% |
| `search_code` | 385 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 238 | 8 | 1 | 3.4% |
| `update_pr` | 235 | 20 | 0 | 8.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 158 | 6 | 0 | 3.8% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 128 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 117 | 13 | 3 | 11.1% |
| `delegate_readonly` | 112 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_large` | 63 | 3 | 0 | 4.8% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_readonly_large` | 57 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `get_job_log` | 48 | 4 | 1 | 8.3% |
| `list_workflow_runs` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `get_workflow_run` | 41 | 0 | 2 | 0% |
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
| `other` | 28,803 | 74.2% |
| `edit` | 3,945 | 10.2% |
| `search` | 3,187 | 8.2% |
| `open` | 1,560 | 4% |
| `verify` | 1,316 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 711 | 43.4% |
| `japanese` | 564 | 34.4% |
| `project/conventions` | 241 | 14.7% |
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
