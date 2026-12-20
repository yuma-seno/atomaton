# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,399 | 1.5% | 38 | 4,391 | 8 | 7.2 |
| Last 30 days | 3,424 | 3.8% | 107 | 5,108 | 10 | 10.0 |
| Last year | 4,207 | 4.5% | 147 | 10,246 | 11 | 11.5 |
| All time | 4,207 | 4.5% | 147 | 10,246 | 11 | 11.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,018 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

640 sessions.

**Ran to an end without a report:** 124 of 634 sessions whose last run the core recorded as `completed` — 19.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**645,407,318 tokens** over 731 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 714 of 731 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 301,567 | 2,267,781 | 8,203,790 | 30,306,423 | 645,407,318 |
| messages per session | 46 | 186 | 303 | 523 | 46,588 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 218 | 34.1% |
| `reviewer` | 212 | 33.1% |
| `atomaton` | 144 | 22.5% |
| `architect` | 60 | 9.4% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,897 | 293 | 148 | 3.3% |
| `read` | 3,745 | 81 | 6 | 2.2% |
| `grep` | 2,050 | 117 | 4 | 5.7% |
| `edit` | 1,126 | 33 | 1 | 2.9% |
| `commit_and_push` | 369 | 31 | 2 | 8.4% |
| `create_pr` | 363 | 96 | 2 | 26.4% |
| `check_merge_readiness` | 355 | 2 | 0 | 0.6% |
| `fetch` | 344 | 28 | 1 | 8.1% |
| `load_skill` | 310 | 1 | 2 | 0.3% |
| `write` | 279 | 2 | 0 | 0.7% |
| `get_pr` | 259 | 5 | 2 | 1.9% |
| `get_issue_comments` | 234 | 2 | 1 | 0.9% |
| `get_issue` | 231 | 0 | 0 | 0% |
| `get_check_runs` | 216 | 6 | 0 | 2.8% |
| `request_close_issue` | 215 | 0 | 0 | 0% |
| `merge_pr` | 178 | 1 | 0 | 0.6% |
| `get_pr_diff` | 156 | 1 | 0 | 0.6% |
| `search_code` | 148 | 2 | 0 | 1.4% |
| `get_branch` | 135 | 1 | 0 | 0.7% |
| `create_sub_issue` | 127 | 4 | 2 | 3.1% |
| `glob` | 127 | 1 | 0 | 0.8% |
| `search_issues` | 115 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 83 | 6 | 0 | 7.2% |
| `update_pr` | 83 | 8 | 0 | 9.6% |
| `list` | 76 | 1 | 0 | 1.3% |
| `get_pr_reviews` | 69 | 1 | 0 | 1.4% |
| `delegate` | 67 | 2 | 0 | 3% |
| `get_job_log` | 61 | 4 | 1 | 6.6% |
| `get_workflow_run` | 58 | 2 | 2 | 3.4% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `delegate_readonly_large` | 49 | 0 | 0 | 0% |
| `merge_base_into_branch` | 45 | 11 | 3 | 24.4% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 30 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `sync_branch` | 18 | 9 | 0 | 50% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 13 | 1 | 0 | 7.7% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,239 | 70.1% |
| `edit` | 1,247 | 14% |
| `search` | 688 | 7.7% |
| `open` | 488 | 5.5% |
| `verify` | 235 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 164 | 52.9% |
| `japanese` | 123 | 39.7% |
| `invariant-shape` | 8 | 2.6% |
| `reference-repos` | 4 | 1.3% |
| `web-search` | 4 | 1.3% |
| `vector-design` | 3 | 1% |
| `environment` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

1,531 sessions.

**Ran to an end without a report:** 393 of 1,491 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,450,667,870 tokens** over 1,595 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,578 of 1,595 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 673,672 | 3,563,700 | 11,424,370 | 35,882,108 | 2,450,667,870 |
| messages per session | 85 | 232 | 343 | 598 | 165,216 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 549 | 35.9% |
| `engineer` | 509 | 33.2% |
| `atomaton` | 398 | 26% |
| `architect` | 67 | 4.4% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,252 | 760 | 472 | 2.4% |
| `read` | 19,096 | 196 | 17 | 1% |
| `grep` | 9,737 | 198 | 22 | 2% |
| `edit` | 5,485 | 137 | 1 | 2.5% |
| `load_skill` | 1,380 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `get_check_runs` | 1,084 | 39 | 0 | 3.6% |
| `get_pr` | 1,083 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,077 | 3 | 2 | 0.3% |
| `check_merge_readiness` | 1,058 | 11 | 0 | 1% |
| `commit_and_push` | 965 | 66 | 2 | 6.8% |
| `get_issue` | 918 | 1 | 2 | 0.1% |
| `create_pr` | 783 | 140 | 2 | 17.9% |
| `write` | 715 | 10 | 0 | 1.4% |
| `get_branch` | 622 | 5 | 0 | 0.8% |
| `list` | 608 | 4 | 0 | 0.7% |
| `glob` | 574 | 1 | 1 | 0.2% |
| `get_pr_diff` | 564 | 1 | 0 | 0.2% |
| `request_close_issue` | 512 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `merge_pr` | 461 | 3 | 0 | 0.7% |
| `search_code` | 372 | 2 | 2 | 0.5% |
| `search_issues` | 354 | 1 | 0 | 0.3% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `create_sub_issue` | 243 | 9 | 2 | 3.7% |
| `update_pr` | 243 | 20 | 0 | 8.2% |
| `launch_sub_agent` | 147 | 6 | 0 | 4.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 128 | 0 | 4 | 0% |
| `merge_base_into_branch` | 116 | 15 | 3 | 12.9% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate` | 110 | 3 | 0 | 2.7% |
| `delegate_readonly` | 91 | 0 | 0 | 0% |
| `delegate_readonly_large` | 66 | 0 | 0 | 0% |
| `get_job_log` | 61 | 4 | 1 | 6.6% |
| `get_workflow_run` | 58 | 2 | 2 | 3.4% |
| `delegate_large` | 57 | 3 | 0 | 5.3% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `create_root_issue` | 56 | 2 | 0 | 3.6% |
| `sync_branch` | 48 | 19 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 12 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,710 | 72.7% |
| `edit` | 3,439 | 11% |
| `search` | 2,691 | 8.6% |
| `open` | 1,320 | 4.2% |
| `verify` | 1,092 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 729 | 52.8% |
| `japanese` | 580 | 42% |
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

## Last year

1,833 sessions.

**Ran to an end without a report:** 448 of 1,780 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,562,289,967 tokens** over 1,987 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,968 of 1,987 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 792,228 | 4,100,544 | 13,863,651 | 73,718,100 | 3,562,289,967 |
| messages per session | 94 | 247 | 408 | 731 | 216,775 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 673 | 36.7% |
| `engineer` | 606 | 33.1% |
| `atomaton` | 478 | 26.1% |
| `architect` | 68 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,528 | 928 | 593 | 2.3% |
| `read` | 25,258 | 228 | 17 | 0.9% |
| `grep` | 14,522 | 310 | 42 | 2.1% |
| `edit` | 7,645 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,464 | 10 | 2 | 0.7% |
| `get_pr` | 1,433 | 15 | 4 | 1% |
| `get_issue_comments` | 1,432 | 3 | 12 | 0.2% |
| `get_check_runs` | 1,423 | 52 | 0 | 3.7% |
| `get_issue` | 1,282 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,265 | 11 | 0 | 0.9% |
| `commit_and_push` | 1,161 | 75 | 2 | 6.5% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 953 | 195 | 2 | 20.5% |
| `write` | 914 | 12 | 0 | 1.3% |
| `glob` | 893 | 2 | 2 | 0.2% |
| `get_branch` | 827 | 5 | 0 | 0.6% |
| `get_pr_diff` | 703 | 4 | 0 | 0.6% |
| `request_close_issue` | 615 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 526 | 3 | 0 | 0.6% |
| `search_issues` | 486 | 1 | 3 | 0.2% |
| `search_code` | 424 | 2 | 2 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 265 | 9 | 2 | 3.4% |
| `update_pr` | 243 | 20 | 0 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 173 | 8 | 0 | 4.6% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 139 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `merge_base_into_branch` | 120 | 15 | 3 | 12.5% |
| `create_root_issue` | 89 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 73 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `get_job_log` | 61 | 4 | 1 | 6.6% |
| `get_workflow_run` | 58 | 2 | 2 | 3.4% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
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
| `reload_environment` | 13 | 0 | 0 | 0% |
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
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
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
| `other` | 29,323 | 74.2% |
| `edit` | 4,071 | 10.3% |
| `search` | 3,218 | 8.1% |
| `open` | 1,583 | 4% |
| `verify` | 1,333 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 729 | 43.5% |
| `japanese` | 580 | 34.6% |
| `project/conventions` | 241 | 14.4% |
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

1,950 sessions.

**Ran to an end without a report:** 448 of 1,780 sessions whose last run the core recorded as `completed` — 25.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 117 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,562,289,967 tokens** over 1,987 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,968 of 1,987 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 792,228 | 4,100,544 | 13,863,651 | 73,718,100 | 3,562,289,967 |
| messages per session | 87 | 242 | 403 | 731 | 217,263 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 689 | 35.3% |
| `reviewer` | 682 | 35% |
| `atomaton` | 502 | 25.7% |
| `architect` | 68 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,528 | 928 | 593 | 2.3% |
| `read` | 25,258 | 228 | 17 | 0.9% |
| `grep` | 14,522 | 310 | 42 | 2.1% |
| `edit` | 7,645 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,464 | 10 | 2 | 0.7% |
| `get_pr` | 1,433 | 15 | 4 | 1% |
| `get_issue_comments` | 1,432 | 3 | 12 | 0.2% |
| `get_check_runs` | 1,423 | 52 | 0 | 3.7% |
| `get_issue` | 1,282 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,265 | 11 | 0 | 0.9% |
| `commit_and_push` | 1,161 | 75 | 2 | 6.5% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 953 | 195 | 2 | 20.5% |
| `write` | 914 | 12 | 0 | 1.3% |
| `glob` | 893 | 2 | 2 | 0.2% |
| `get_branch` | 827 | 5 | 0 | 0.6% |
| `get_pr_diff` | 703 | 4 | 0 | 0.6% |
| `request_close_issue` | 615 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 526 | 3 | 0 | 0.6% |
| `search_issues` | 486 | 1 | 3 | 0.2% |
| `search_code` | 424 | 2 | 2 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 265 | 9 | 2 | 3.4% |
| `update_pr` | 243 | 20 | 0 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 173 | 8 | 0 | 4.6% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 139 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `merge_base_into_branch` | 120 | 15 | 3 | 12.5% |
| `create_root_issue` | 89 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 73 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `get_job_log` | 61 | 4 | 1 | 6.6% |
| `get_workflow_run` | 58 | 2 | 2 | 3.4% |
| `list_workflow_runs` | 57 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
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
| `reload_environment` | 13 | 0 | 0 | 0% |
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
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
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
| `other` | 29,323 | 74.2% |
| `edit` | 4,071 | 10.3% |
| `search` | 3,218 | 8.1% |
| `open` | 1,583 | 4% |
| `verify` | 1,333 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 729 | 43.5% |
| `japanese` | 580 | 34.6% |
| `project/conventions` | 241 | 14.4% |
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
