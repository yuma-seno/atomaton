# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,819 | 1.1% | 38 | 4,724 | 6 | 7.6 |
| Last 30 days | 4,365 | 3.1% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,193 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,193 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,989 |
| `failed` | 153 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

756 sessions.

**Ran to an end without a report:** 166 of 751 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**588,971,363 tokens** over 1,044 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the 1,021 of 1,044 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 315,290 | 1,280,548 | 3,909,043 | 9,592,390 | 588,971,363 |
| messages per session | 46 | 131 | 258 | 345 | 46,202 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 254 | 33.6% |
| `reviewer` | 246 | 32.5% |
| `atomaton` | 192 | 25.4% |
| `architect` | 64 | 8.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,323 | 290 | 105 | 4.6% |
| `read` | 3,144 | 98 | 3 | 3.1% |
| `grep` | 2,138 | 194 | 7 | 9.1% |
| `edit` | 701 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 630 | 33 | 1 | 5.2% |
| `commit_and_push` | 485 | 57 | 1 | 11.8% |
| `create_pr` | 440 | 134 | 2 | 30.5% |
| `load_skill` | 375 | 14 | 2 | 3.7% |
| `get_issue_comments` | 340 | 14 | 1 | 4.1% |
| `get_issue` | 263 | 3 | 0 | 1.1% |
| `merge_base_into_branch` | 260 | 80 | 9 | 30.8% |
| `list_workflow_runs` | 251 | 11 | 0 | 4.4% |
| `get_pr` | 230 | 8 | 1 | 3.5% |
| `delegate` | 221 | 1 | 0 | 0.5% |
| `request_close_issue` | 219 | 4 | 0 | 1.8% |
| `get_job_log` | 218 | 9 | 1 | 4.1% |
| `get_workflow_run` | 202 | 6 | 3 | 3% |
| `get_pr_diff` | 197 | 2 | 0 | 1% |
| `search_issues` | 193 | 1 | 0 | 0.5% |
| `merge_pr` | 186 | 2 | 0 | 1.1% |
| `fetch` | 150 | 7 | 0 | 4.7% |
| `create_sub_issue` | 149 | 7 | 1 | 4.7% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 135 | 7 | 0 | 5.2% |
| `get_check_runs` | 132 | 11 | 0 | 8.3% |
| `write` | 132 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `glob` | 99 | 3 | 0 | 3% |
| `update_pr` | 96 | 5 | 0 | 5.2% |
| `delegate_large` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 64 | 1 | 0 | 1.6% |
| `delegate_readonly_large` | 62 | 0 | 0 | 0% |
| `list` | 61 | 3 | 0 | 4.9% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 30 | 6 | 0 | 20% |
| `get_pr_reviews` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 4 | 0 | 19% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,406 | 69.7% |
| `edit` | 971 | 15.4% |
| `open` | 464 | 7.3% |
| `search` | 334 | 5.3% |
| `verify` | 148 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 222 | 59.2% |
| `conventions` | 135 | 36% |
| `invariant-shape` | 13 | 3.5% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,881 sessions.

**Ran to an end without a report:** 493 of 1,837 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,828,077,509 tokens** over 2,158 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 2,134 of 2,158 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,084,124 | 9,592,390 | 35,882,108 | 2,828,077,509 |
| messages per session | 79 | 223 | 340 | 598 | 191,524 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 659 | 35% |
| `engineer` | 636 | 33.8% |
| `atomaton` | 499 | 26.5% |
| `architect` | 79 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,946 | 935 | 531 | 2.7% |
| `read` | 20,723 | 243 | 19 | 1.2% |
| `grep` | 10,774 | 299 | 26 | 2.8% |
| `edit` | 5,833 | 141 | 1 | 2.4% |
| `load_skill` | 1,634 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,469 | 43 | 1 | 2.9% |
| `fetch` | 1,468 | 103 | 1 | 7% |
| `get_issue_comments` | 1,357 | 15 | 3 | 1.1% |
| `commit_and_push` | 1,258 | 114 | 2 | 9.1% |
| `get_pr` | 1,231 | 14 | 4 | 1.1% |
| `get_check_runs` | 1,158 | 50 | 0 | 4.3% |
| `get_issue` | 1,105 | 4 | 2 | 0.4% |
| `create_pr` | 981 | 195 | 3 | 19.9% |
| `write` | 796 | 13 | 0 | 1.6% |
| `get_pr_diff` | 707 | 3 | 0 | 0.4% |
| `get_branch` | 703 | 11 | 0 | 1.6% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 613 | 3 | 1 | 0.5% |
| `request_close_issue` | 599 | 8 | 0 | 1.3% |
| `merge_pr` | 523 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 477 | 1 | 0 | 0.2% |
| `search_issues` | 461 | 1 | 0 | 0.2% |
| `search_code` | 412 | 0 | 2 | 0% |
| `merge_base_into_branch` | 351 | 92 | 9 | 26.2% |
| `update_pr` | 321 | 25 | 0 | 7.8% |
| `create_sub_issue` | 315 | 12 | 2 | 3.8% |
| `delegate` | 284 | 3 | 0 | 1.1% |
| `list_workflow_runs` | 251 | 11 | 0 | 4.4% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 218 | 9 | 1 | 4.1% |
| `get_workflow_run` | 202 | 6 | 3 | 3% |
| `launch_sub_agent` | 198 | 17 | 1 | 8.6% |
| `list_prs` | 152 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 111 | 2 | 0 | 1.8% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly` | 105 | 0 | 0 | 0% |
| `delegate_readonly_large` | 90 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
| `reload_environment` | 36 | 6 | 0 | 16.7% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,329 | 72.5% |
| `edit` | 3,950 | 11.3% |
| `search` | 2,874 | 8.2% |
| `open` | 1,636 | 4.7% |
| `verify` | 1,157 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 817 | 50% |
| `japanese` | 749 | 45.8% |
| `invariant-shape` | 29 | 1.8% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,201 sessions.

**Ran to an end without a report:** 553 of 2,144 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,962,319,974 tokens** over 2,566 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,540 of 2,566 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,583 | 3,498,181 | 11,776,383 | 73,718,100 | 3,962,319,974 |
| messages per session | 85 | 237 | 400 | 731 | 244,731 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 793 | 36% |
| `engineer` | 741 | 33.7% |
| `atomaton` | 579 | 26.3% |
| `architect` | 80 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,419 | 1,106 | 653 | 2.5% |
| `read` | 27,187 | 277 | 19 | 1% |
| `grep` | 15,744 | 411 | 46 | 2.6% |
| `edit` | 8,047 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `load_skill` | 1,733 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,718 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,690 | 43 | 1 | 2.5% |
| `get_pr` | 1,594 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,512 | 63 | 0 | 4.2% |
| `get_issue` | 1,470 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,464 | 124 | 2 | 8.5% |
| `create_pr` | 1,160 | 252 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 999 | 15 | 0 | 1.5% |
| `glob` | 944 | 4 | 2 | 0.4% |
| `get_branch` | 916 | 11 | 0 | 1.2% |
| `get_pr_diff` | 850 | 6 | 0 | 0.7% |
| `request_close_issue` | 709 | 9 | 0 | 1.3% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `search_issues` | 593 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 568 | 1 | 0 | 0.2% |
| `search_code` | 464 | 0 | 2 | 0% |
| `merge_base_into_branch` | 356 | 92 | 9 | 25.8% |
| `create_sub_issue` | 337 | 12 | 2 | 3.6% |
| `update_pr` | 321 | 25 | 0 | 7.8% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 313 | 3 | 0 | 1% |
| `list_workflow_runs` | 251 | 11 | 0 | 4.4% |
| `launch_sub_agent` | 224 | 19 | 1 | 8.5% |
| `list_prs` | 220 | 0 | 4 | 0% |
| `get_job_log` | 218 | 9 | 1 | 4.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 202 | 6 | 3 | 3% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 113 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 97 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 37 | 6 | 0 | 16.2% |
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
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 32,081 | 73.9% |
| `edit` | 4,616 | 10.6% |
| `search` | 3,410 | 7.9% |
| `open` | 1,908 | 4.4% |
| `verify` | 1,404 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 817 | 42% |
| `japanese` | 749 | 38.5% |
| `project/conventions` | 241 | 12.4% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 29 | 1.5% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

2,324 sessions.

**Ran to an end without a report:** 553 of 2,144 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,962,319,974 tokens** over 2,566 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,540 of 2,566 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,583 | 3,498,181 | 11,776,383 | 73,718,100 | 3,962,319,974 |
| messages per session | 80 | 234 | 398 | 731 | 245,243 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 830 | 35.7% |
| `reviewer` | 802 | 34.5% |
| `atomaton` | 603 | 25.9% |
| `architect` | 80 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,419 | 1,106 | 653 | 2.5% |
| `read` | 27,187 | 277 | 19 | 1% |
| `grep` | 15,744 | 411 | 46 | 2.6% |
| `edit` | 8,047 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `load_skill` | 1,733 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,718 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,690 | 43 | 1 | 2.5% |
| `get_pr` | 1,594 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,512 | 63 | 0 | 4.2% |
| `get_issue` | 1,470 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,464 | 124 | 2 | 8.5% |
| `create_pr` | 1,160 | 252 | 3 | 21.7% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 999 | 15 | 0 | 1.5% |
| `glob` | 944 | 4 | 2 | 0.4% |
| `get_branch` | 916 | 11 | 0 | 1.2% |
| `get_pr_diff` | 850 | 6 | 0 | 0.7% |
| `request_close_issue` | 709 | 9 | 0 | 1.3% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `search_issues` | 593 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 568 | 1 | 0 | 0.2% |
| `search_code` | 464 | 0 | 2 | 0% |
| `merge_base_into_branch` | 356 | 92 | 9 | 25.8% |
| `create_sub_issue` | 337 | 12 | 2 | 3.6% |
| `update_pr` | 321 | 25 | 0 | 7.8% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 313 | 3 | 0 | 1% |
| `list_workflow_runs` | 251 | 11 | 0 | 4.4% |
| `launch_sub_agent` | 224 | 19 | 1 | 8.5% |
| `list_prs` | 220 | 0 | 4 | 0% |
| `get_job_log` | 218 | 9 | 1 | 4.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 202 | 6 | 3 | 3% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 113 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 97 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 37 | 6 | 0 | 16.2% |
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
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 32,081 | 73.9% |
| `edit` | 4,616 | 10.6% |
| `search` | 3,410 | 7.9% |
| `open` | 1,908 | 4.4% |
| `verify` | 1,404 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 817 | 42% |
| `japanese` | 749 | 38.5% |
| `project/conventions` | 241 | 12.4% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 29 | 1.5% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 5595 |
| Atomaton Check | `run list` | 2011 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1474 |
| Atomaton Check | `api graphql` | 469 |
| Atomaton Check | `issue list` | 336 |
| Atomaton Check | `api repos/:repo/issues/:n` | 312 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 294 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 128 |
| Atomaton Check | `pr list` | 128 |
| Atomaton Check | `api repos/:repo/collaborators` | 112 |
| Atomaton Check | `issue create` | 112 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 32 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 32 |
| Atomaton Check | `workflow run` | 32 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 16 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Check | `issue close` | 16 |
| Atomaton Check | `issue comment` | 16 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `release download` | 3 |
| Atomaton Check | `api user` | 2 |
| **Atomaton Runner** | (all) | 2706 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 463 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 425 |
| Atomaton Runner | `api graphql` | 402 |
| Atomaton Runner | `run list` | 295 |
| Atomaton Runner | `pr view` | 239 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 104 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 76 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 60 |
| Atomaton Runner | `api rate_limit` | 54 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 54 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 45 |
| Atomaton Runner | `label create` | 45 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 41 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 41 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 33 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 30 |
| Atomaton Runner | `pr list` | 26 |
| Atomaton Runner | `api repos/:repo/collaborators` | 25 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 15 |
| Atomaton Runner | `workflow run` | 15 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Runner | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/8b3645b27d2d45358d8f8f832ebfb9255589e027/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/ad9492adbcfe60ec862120ef57165430b582d682/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/e532d0a7d42bebdb86df506d8a59e0baa7ff561d/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/pulls` | 7 |
| Atomaton Runner | `api repos/:repo/commits/c46b81ad1fd0f5212f6c366083a2862bcb9781d7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c8a83cebf6562500bbd08a6be508cbbabd24c5fd/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/b732315660a89f06144d6f1c5d56a6b92d6cf3ec/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ad754195cd63f8a5bf7485540a25a38f80bcde11/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...05cf328b88eab4b2729bf5b7dc3d111a014c02c9` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...10b32624a304577c6d2a612b3b2698c8352962c4` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...8b3645b27d2d45358d8f8f832ebfb9255589e027` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ad9492adbcfe60ec862120ef57165430b582d682` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...e532d0a7d42bebdb86df506d8a59e0baa7ff561d` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...2356e613115db59a1f91606e1d9ea3def3bd9dc3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6553683f0ec972eecb5fbc2cf7a074a5109d2894` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ad754195cd63f8a5bf7485540a25a38f80bcde11` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b732315660a89f06144d6f1c5d56a6b92d6cf3ec` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c46b81ad1fd0f5212f6c366083a2862bcb9781d7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c8a83cebf6562500bbd08a6be508cbbabd24c5fd` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/commits/71312c9157acde0117317df3950ae1a9cc775875/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/cb73379df28d156f32ff499072e725b8878d0876/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2042` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2189` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 1705 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1270 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 107 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 72 |
| Atomaton Validate PR | `pr view` | 53 |
| Atomaton Validate PR | `run list` | 40 |
| Atomaton Validate PR | `api graphql` | 34 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 22 |
| Atomaton Validate PR | `workflow run` | 21 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `issue comment` | 7 |
| Atomaton Validate PR | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...b732315660a89f06144d6f1c5d56a6b92d6cf3ec` | 6 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...f8b4511f392081d7037679aaffd362f3d34446e2` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8b3645b27d2d45358d8f8f832ebfb9255589e027/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ad754195cd63f8a5bf7485540a25a38f80bcde11/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ad9492adbcfe60ec862120ef57165430b582d682/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b732315660a89f06144d6f1c5d56a6b92d6cf3ec/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c46b81ad1fd0f5212f6c366083a2862bcb9781d7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e532d0a7d42bebdb86df506d8a59e0baa7ff561d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 1 |
| **Atomaton Run Watch** | (all) | 406 |
| Atomaton Run Watch | `run list` | 106 |
| Atomaton Run Watch | `api graphql` | 84 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 69 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 58 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Run Watch | `label create` | 9 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Run Watch | `pr view` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Run Watch | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 347 |
| Atomaton Manual Comment | `run list` | 69 |
| Atomaton Manual Comment | `api graphql` | 64 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 58 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 54 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 33 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2189` | 1 |
| **Atomaton Patrol** | (all) | 276 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 179 |
| Atomaton Patrol | `api graphql` | 68 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 12 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| **Atomaton Sub-Issue Closed** | (all) | 173 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Sub-Issue Closed | `api graphql` | 44 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 34 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton Sub-Issue Closed | `pr list` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2139` | 2 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2075` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2170` | 1 |
| **Atomaton PR Entry** | (all) | 14 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton PR Entry | `pr view` | 3 |
| Atomaton PR Entry | `run list` | 3 |
| Atomaton PR Entry | `workflow run` | 3 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| **Atomaton Deploy** | (all) | 6 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 11230 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 70 | 5468 | Atomaton Validate PR: 959, Atomaton Runner: 1218, Atomaton Check: 2498, Atomaton PR Entry: 4, Atomaton Deploy Entry: 0, Atomaton Deploy: 6, Atomaton Patrol: 208, Atomaton Manual Comment: 218, Atomaton Run Watch: 265, Atomaton Sub-Issue Closed: 90, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51344250963#1** |  |  | 3 |  |
| 51344250963 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51344250963 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51344250963 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51343222624#1** |  |  | 100 | 158 |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51343222624 | Atomaton Runner / run | `run list` | 12 |  |
| 51343222624 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51343222624 | Atomaton Runner / run | `pr view` | 11 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 5 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51343222624 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51343222624 | Atomaton Runner / run | `label create` | 2 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51343222624 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51343222624 | Atomaton Runner / run | `pr list` | 1 |  |
| **51344369526#1** |  |  | 32 |  |
| 51344369526 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |  |
| 51344369526 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51344369526 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51344369526 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51344369526 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51344369526 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51344369526 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51344369526 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51344369526 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51344369526 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51344369526 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51344369526 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51344365338#1** |  |  | 5 |  |
| 51344365338 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51344365338 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51344365338 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51344449929#1** |  |  | 16 | 3 |
| 51344449929 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51344449929 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51344449929 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51344449929 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51344449929 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51344291899#1** |  |  | 0 |  |
| **51343193954#1** |  |  | 113 | 206 |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51343193954 | Atomaton Runner / run | `api graphql` | 14 |  |
| 51343193954 | Atomaton Runner / run | `run list` | 12 |  |
| 51343193954 | Atomaton Runner / run | `pr view` | 11 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 5 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51343193954 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/compare/main...10b32624a304577c6d2a612b3b2698c8352962c4` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51343193954 | Atomaton Runner / run | `label create` | 2 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51343193954 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51343193954 | Atomaton Runner / run | `pr list` | 1 |  |
| 51343193954 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51343398649#1** |  |  | 102 | 184 |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51343398649 | Atomaton Runner / run | `pr view` | 12 |  |
| 51343398649 | Atomaton Runner / run | `run list` | 12 |  |
| 51343398649 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/commits/ad9492adbcfe60ec862120ef57165430b582d682/check-runs` | 6 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |
| 51343398649 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/compare/main...ad9492adbcfe60ec862120ef57165430b582d682` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51343398649 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51343398649 | Atomaton Runner / run | `label create` | 1 |  |
| 51343398649 | Atomaton Runner / run | `pr list` | 1 |  |
| **51344670792#1** |  |  | 23 |  |
| 51344670792 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2139` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51344670792 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51344670792 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51344670792 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51344670792 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51344670792 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51344671322#1** |  |  | 5 |  |
| 51344671322 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51344671322 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51344671322 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51344650531#1** |  |  | 27 | 14 |
| 51344650531 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51344650531 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51344650531 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51344650531 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51344650531 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51344650531 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51344650531 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51344650531 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51344650531 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51344662051#1** |  |  | 16 |  |
| 51344662051 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51344662051 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51344662051 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51344662051 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51344662051 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51344662051 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51344662051 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51344662051 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51344662051 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51344798624#1** |  |  | 0 |  |
| **51344787051#1** |  |  | 16 | 0 |
| 51344787051 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51344787051 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51344787051 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51344787051 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51344787051 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51344806304#1** |  |  | 25 | 6 |
| 51344806304 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51344806304 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51344806304 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51344806304 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51344806304 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51344806304 | Atomaton Run Watch / watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |  |
| 51344806304 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51344806304 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51344806304 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51344806304 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51344806304 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51344738007#1** |  |  | 22 |  |
| 51344738007 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 1 |  |
| 51344738007 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51344738007 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51344738007 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51344738007 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51344738007 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51344281733#1** |  |  | 74 | 139 |
| 51344281733 | Atomaton Runner / run | `api graphql` | 19 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51344281733 | Atomaton Runner / run | `run list` | 8 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51344281733 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51344281733 | Atomaton Runner / run | `label create` | 2 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51344281733 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51344281733 | Atomaton Runner / run | `pr list` | 1 |  |
| **51345332034#1** |  |  | 24 |  |
| 51345332034 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51345332034 | Atomaton Manual Comment / parse | `api graphql` | 6 |  |
| 51345332034 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51345332034 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51345332034 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51345332034 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51345332034 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51345301769#1** |  |  | 57 | 66 |
| 51345301769 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 50 |  |
| 51345301769 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51345301769 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51345301769 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| **51345463490#1** |  |  | 60 | 8 |
| 51345463490 | Atomaton Run Watch / watch | `api graphql` | 28 |  |
| 51345463490 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51345463490 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51345463490 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51345463490 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51345463490 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51345463490 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51345463490 | Atomaton Run Watch / watch | `label create` | 1 |  |
