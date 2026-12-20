# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,392 | 1.5% | 45 | 4,391 | 8 | 7.3 |
| Last 30 days | 3,278 | 4% | 113 | 5,108 | 11 | 10.1 |
| Last year | 4,059 | 4.7% | 154 | 10,246 | 11 | 11.6 |
| All time | 4,059 | 4.7% | 154 | 10,246 | 11 | 11.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,870 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

606 sessions.

**Ran to an end without a report:** 111 of 600 sessions whose last run the core recorded as `completed` — 18.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**720,932,172 tokens** over 694 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 678 of 694 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 337,673 | 2,761,734 | 10,378,153 | 30,306,423 | 720,932,172 |
| messages per session | 52 | 210 | 330 | 523 | 49,625 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 209 | 34.5% |
| `engineer` | 208 | 34.3% |
| `atomaton` | 132 | 21.8% |
| `architect` | 50 | 8.3% |
| `designer` | 7 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,630 | 294 | 150 | 3.1% |
| `read` | 4,254 | 74 | 6 | 1.7% |
| `grep` | 2,328 | 95 | 4 | 4.1% |
| `edit` | 1,287 | 41 | 1 | 3.2% |
| `fetch` | 376 | 31 | 1 | 8.2% |
| `check_merge_readiness` | 367 | 1 | 0 | 0.3% |
| `commit_and_push` | 362 | 29 | 2 | 8% |
| `create_pr` | 330 | 78 | 2 | 23.6% |
| `load_skill` | 322 | 1 | 2 | 0.3% |
| `get_issue_comments` | 316 | 1 | 1 | 0.3% |
| `get_pr` | 297 | 5 | 2 | 1.7% |
| `write` | 293 | 3 | 0 | 1% |
| `get_issue` | 255 | 2 | 0 | 0.8% |
| `get_check_runs` | 246 | 6 | 0 | 2.4% |
| `request_close_issue` | 204 | 1 | 0 | 0.5% |
| `get_pr_diff` | 174 | 1 | 0 | 0.6% |
| `merge_pr` | 168 | 1 | 0 | 0.6% |
| `get_branch` | 155 | 1 | 0 | 0.6% |
| `glob` | 136 | 1 | 0 | 0.7% |
| `search_code` | 126 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 111 | 6 | 1 | 5.4% |
| `search_issues` | 105 | 1 | 0 | 1% |
| `update_pr` | 96 | 9 | 0 | 9.4% |
| `get_pr_reviews` | 88 | 1 | 0 | 1.1% |
| `list` | 82 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 75 | 4 | 0 | 5.3% |
| `delegate` | 59 | 2 | 0 | 3.4% |
| `get_job_log` | 55 | 4 | 1 | 7.3% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 0 | 2 | 0% |
| `merge_base_into_branch` | 44 | 9 | 3 | 20.5% |
| `list_pr_review_comments` | 40 | 0 | 0 | 0% |
| `delegate_readonly_large` | 35 | 0 | 0 | 0% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `delegate_large` | 29 | 1 | 0 | 3.4% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 9 | 0 | 52.9% |
| `search_remote_code` | 15 | 7 | 0 | 46.7% |
| `reload_environment` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,792 | 70.5% |
| `edit` | 1,288 | 13.4% |
| `search` | 778 | 8.1% |
| `open` | 504 | 5.2% |
| `verify` | 268 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 169 | 52.5% |
| `japanese` | 129 | 40.1% |
| `invariant-shape` | 8 | 2.5% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,453 sessions.

**Ran to an end without a report:** 367 of 1,413 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,418,526,555 tokens** over 1,512 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,496 of 1,512 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 748,071 | 3,663,305 | 11,424,370 | 35,882,108 | 2,418,526,555 |
| messages per session | 90 | 234 | 343 | 598 | 161,600 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 526 | 36.2% |
| `engineer` | 487 | 33.5% |
| `atomaton` | 375 | 25.8% |
| `architect` | 57 | 3.9% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,785 | 738 | 461 | 2.4% |
| `read` | 18,810 | 184 | 17 | 1% |
| `grep` | 9,542 | 171 | 22 | 1.8% |
| `edit` | 5,407 | 137 | 1 | 2.5% |
| `fetch` | 1,360 | 97 | 1 | 7.1% |
| `load_skill` | 1,360 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,075 | 39 | 0 | 3.6% |
| `get_pr` | 1,072 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,062 | 2 | 2 | 0.2% |
| `check_merge_readiness` | 1,026 | 10 | 0 | 1% |
| `commit_and_push` | 930 | 63 | 2 | 6.8% |
| `get_issue` | 900 | 3 | 2 | 0.3% |
| `create_pr` | 736 | 122 | 2 | 16.6% |
| `write` | 713 | 10 | 0 | 1.4% |
| `get_branch` | 615 | 5 | 0 | 0.8% |
| `list` | 615 | 4 | 0 | 0.7% |
| `glob` | 567 | 1 | 1 | 0.2% |
| `get_pr_diff` | 554 | 1 | 0 | 0.2% |
| `request_close_issue` | 489 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 438 | 3 | 0 | 0.7% |
| `search_code` | 344 | 0 | 2 | 0% |
| `search_issues` | 339 | 1 | 0 | 0.3% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 239 | 20 | 0 | 8.4% |
| `create_sub_issue` | 220 | 9 | 1 | 4.1% |
| `launch_sub_agent` | 135 | 4 | 0 | 3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 125 | 0 | 4 | 0% |
| `merge_base_into_branch` | 114 | 13 | 3 | 11.4% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate` | 101 | 3 | 0 | 3% |
| `delegate_readonly` | 84 | 0 | 0 | 0% |
| `delegate_large` | 56 | 3 | 0 | 5.4% |
| `get_job_log` | 55 | 4 | 1 | 7.3% |
| `create_root_issue` | 53 | 1 | 0 | 1.9% |
| `delegate_readonly_large` | 52 | 0 | 0 | 0% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `sync_branch` | 47 | 19 | 0 | 40.4% |
| `get_workflow_run` | 45 | 0 | 2 | 0% |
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
| `other` | 22,379 | 72.7% |
| `edit` | 3,351 | 10.9% |
| `search` | 2,669 | 8.7% |
| `open` | 1,305 | 4.2% |
| `verify` | 1,081 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 718 | 52.8% |
| `japanese` | 570 | 41.9% |
| `invariant-shape` | 18 | 1.3% |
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

1,754 sessions.

**Ran to an end without a report:** 422 of 1,701 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,529,461,572 tokens** over 1,902 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,884 of 1,902 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 859,126 | 4,244,375 | 13,863,651 | 73,718,100 | 3,529,461,572 |
| messages per session | 98 | 252 | 425 | 731 | 213,101 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 650 | 37.1% |
| `engineer` | 584 | 33.3% |
| `atomaton` | 454 | 25.9% |
| `architect` | 58 | 3.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,059 | 906 | 582 | 2.3% |
| `read` | 24,955 | 216 | 17 | 0.9% |
| `grep` | 14,318 | 283 | 42 | 2% |
| `edit` | 7,567 | 172 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,443 | 10 | 2 | 0.7% |
| `get_pr` | 1,422 | 15 | 4 | 1.1% |
| `get_issue_comments` | 1,416 | 2 | 12 | 0.1% |
| `get_check_runs` | 1,414 | 52 | 0 | 3.7% |
| `get_issue` | 1,262 | 17 | 7 | 1.3% |
| `check_merge_readiness` | 1,233 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,126 | 72 | 2 | 6.4% |
| `list` | 977 | 9 | 0 | 0.9% |
| `write` | 912 | 12 | 0 | 1.3% |
| `create_pr` | 906 | 177 | 2 | 19.5% |
| `glob` | 886 | 2 | 2 | 0.2% |
| `get_branch` | 820 | 5 | 0 | 0.6% |
| `get_pr_diff` | 693 | 4 | 0 | 0.6% |
| `request_close_issue` | 592 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 503 | 3 | 0 | 0.6% |
| `search_issues` | 470 | 1 | 3 | 0.2% |
| `search_code` | 396 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 242 | 9 | 1 | 3.7% |
| `update_pr` | 239 | 20 | 0 | 8.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 161 | 6 | 0 | 3.7% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 130 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `delegate_readonly` | 113 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_readonly_large` | 59 | 0 | 3 | 0% |
| `get_job_log` | 55 | 4 | 1 | 7.3% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 0 | 2 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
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
| `other` | 28,990 | 74.2% |
| `edit` | 3,983 | 10.2% |
| `search` | 3,196 | 8.2% |
| `open` | 1,568 | 4% |
| `verify` | 1,322 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 718 | 43.4% |
| `japanese` | 570 | 34.5% |
| `project/conventions` | 241 | 14.6% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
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

1,871 sessions.

**Ran to an end without a report:** 422 of 1,701 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,529,461,572 tokens** over 1,902 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,884 of 1,902 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 859,126 | 4,244,375 | 13,863,651 | 73,718,100 | 3,529,461,572 |
| messages per session | 89 | 245 | 408 | 731 | 213,589 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 667 | 35.6% |
| `reviewer` | 659 | 35.2% |
| `atomaton` | 478 | 25.5% |
| `architect` | 58 | 3.1% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,059 | 906 | 582 | 2.3% |
| `read` | 24,955 | 216 | 17 | 0.9% |
| `grep` | 14,318 | 283 | 42 | 2% |
| `edit` | 7,567 | 172 | 1 | 2.3% |
| `fetch` | 2,402 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,443 | 10 | 2 | 0.7% |
| `get_pr` | 1,422 | 15 | 4 | 1.1% |
| `get_issue_comments` | 1,416 | 2 | 12 | 0.1% |
| `get_check_runs` | 1,414 | 52 | 0 | 3.7% |
| `get_issue` | 1,262 | 17 | 7 | 1.3% |
| `check_merge_readiness` | 1,233 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,126 | 72 | 2 | 6.4% |
| `list` | 977 | 9 | 0 | 0.9% |
| `write` | 912 | 12 | 0 | 1.3% |
| `create_pr` | 906 | 177 | 2 | 19.5% |
| `glob` | 886 | 2 | 2 | 0.2% |
| `get_branch` | 820 | 5 | 0 | 0.6% |
| `get_pr_diff` | 693 | 4 | 0 | 0.6% |
| `request_close_issue` | 592 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 503 | 3 | 0 | 0.6% |
| `search_issues` | 470 | 1 | 3 | 0.2% |
| `search_code` | 396 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 242 | 9 | 1 | 3.7% |
| `update_pr` | 239 | 20 | 0 | 8.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 192 | 0 | 4 | 0% |
| `launch_sub_agent` | 161 | 6 | 0 | 3.7% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 130 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 118 | 13 | 3 | 11% |
| `delegate_readonly` | 113 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 2 | 0 | 2.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 63 | 26 | 0 | 41.3% |
| `delegate_readonly_large` | 59 | 0 | 3 | 0% |
| `get_job_log` | 55 | 4 | 1 | 7.3% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `list_workflow_runs` | 48 | 0 | 0 | 0% |
| `get_workflow_run` | 45 | 0 | 2 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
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
| `other` | 28,990 | 74.2% |
| `edit` | 3,983 | 10.2% |
| `search` | 3,196 | 8.2% |
| `open` | 1,568 | 4% |
| `verify` | 1,322 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 718 | 43.4% |
| `japanese` | 570 | 34.5% |
| `project/conventions` | 241 | 14.6% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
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
| 2026-12-20 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-20 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-20 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
