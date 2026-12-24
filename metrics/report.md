# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,502 | 2.8% | 51 | 4,724 | 7 | 8.5 |
| Last 30 days | 5,139 | 3.5% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,973 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,973 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,719 |
| `failed` | 182 |
| `stopped` | 39 |
| `context_limit` | 33 |

## Last 7 days

871 sessions.

**Ran to an end without a report:** 210 of 856 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**801,865,018 tokens** over 1,317 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,294 of 1,317 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 369,533 | 1,338,740 | 3,525,719 | 9,592,390 | 801,865,018 |
| messages per session | 55 | 148 | 283 | 345 | 62,703 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 300 | 34.4% |
| `reviewer` | 297 | 34.1% |
| `atomaton` | 205 | 23.5% |
| `architect` | 69 | 7.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,241 | 366 | 132 | 4.4% |
| `read` | 4,604 | 100 | 3 | 2.2% |
| `grep` | 2,909 | 233 | 7 | 8% |
| `check_merge_readiness` | 1,004 | 41 | 2 | 4.1% |
| `edit` | 705 | 16 | 0 | 2.3% |
| `get_issue_comments` | 636 | 16 | 2 | 2.5% |
| `commit_and_push` | 612 | 65 | 4 | 10.6% |
| `load_skill` | 607 | 13 | 1 | 2.1% |
| `create_pr` | 481 | 129 | 2 | 26.8% |
| `merge_base_into_branch` | 458 | 61 | 9 | 13.3% |
| `get_issue` | 439 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 409 | 19 | 1 | 4.6% |
| `get_pr` | 388 | 8 | 1 | 2.1% |
| `get_pr_diff` | 367 | 2 | 0 | 0.5% |
| `search_issues` | 280 | 0 | 0 | 0% |
| `get_workflow_run` | 273 | 9 | 3 | 3.3% |
| `request_close_issue` | 255 | 4 | 0 | 1.6% |
| `get_job_log` | 248 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 209 | 12 | 0 | 5.7% |
| `merge_pr` | 197 | 2 | 0 | 1% |
| `get_branch` | 188 | 5 | 1 | 2.7% |
| `fetch` | 184 | 10 | 0 | 5.4% |
| `update_pr` | 163 | 6 | 0 | 3.7% |
| `write` | 154 | 3 | 0 | 1.9% |
| `create_sub_issue` | 148 | 7 | 1 | 4.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 102 | 15 | 1 | 14.7% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 78 | 0 | 0 | 0% |
| `list_prs` | 74 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,597 | 67.9% |
| `edit` | 1,391 | 16.9% |
| `open` | 631 | 7.7% |
| `search` | 406 | 4.9% |
| `verify` | 216 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 383 | 63.1% |
| `conventions` | 191 | 31.5% |
| `invariant-shape` | 23 | 3.8% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,033 sessions.

**Ran to an end without a report:** 538 of 1,979 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,065,423,161 tokens** over 2,491 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,466 of 2,491 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,801,899 | 9,293,897 | 35,882,108 | 3,065,423,161 |
| messages per session | 83 | 222 | 338 | 598 | 209,382 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 723 | 35.6% |
| `engineer` | 691 | 34% |
| `atomaton` | 525 | 25.8% |
| `architect` | 86 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,965 | 1,018 | 565 | 2.8% |
| `read` | 22,280 | 249 | 20 | 1.1% |
| `grep` | 11,606 | 345 | 26 | 3% |
| `edit` | 5,853 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,871 | 51 | 2 | 2.7% |
| `load_skill` | 1,869 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,655 | 17 | 4 | 1% |
| `fetch` | 1,501 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,403 | 122 | 5 | 8.7% |
| `get_pr` | 1,393 | 14 | 4 | 1% |
| `get_issue` | 1,284 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,238 | 51 | 0 | 4.1% |
| `create_pr` | 1,043 | 197 | 3 | 18.9% |
| `get_pr_diff` | 882 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 762 | 9 | 1 | 1.2% |
| `request_close_issue` | 647 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 553 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 551 | 73 | 9 | 13.2% |
| `merge_pr` | 544 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 419 | 0 | 2 | 0% |
| `list_workflow_runs` | 411 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 193 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 108 | 0 | 0 | 0% |
| `delegate_readonly_large` | 107 | 0 | 0 | 0% |
| `sync_branch` | 71 | 23 | 0 | 32.4% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,553 | 71.8% |
| `edit` | 4,404 | 11.9% |
| `search` | 2,958 | 8% |
| `open` | 1,818 | 4.9% |
| `verify` | 1,232 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 912 | 48.8% |
| `conventions` | 876 | 46.9% |
| `invariant-shape` | 39 | 2.1% |
| `web-search` | 16 | 0.9% |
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

2,356 sessions.

**Ran to an end without a report:** 600 of 2,289 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,199,868,253 tokens** over 2,900 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,873 of 2,900 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,513 | 3,206,288 | 11,486,057 | 73,718,100 | 4,199,868,253 |
| messages per session | 88 | 235 | 398 | 731 | 262,943 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 858 | 36.4% |
| `engineer` | 798 | 33.9% |
| `atomaton` | 605 | 25.7% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,542 | 1,190 | 688 | 2.6% |
| `read` | 28,772 | 283 | 20 | 1% |
| `grep` | 16,587 | 457 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,093 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,017 | 17 | 14 | 0.8% |
| `load_skill` | 1,970 | 23 | 3 | 1.2% |
| `get_pr` | 1,758 | 23 | 4 | 1.3% |
| `get_issue` | 1,651 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,611 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,593 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,225 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,025 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 759 | 9 | 0 | 1.2% |
| `search_issues` | 687 | 1 | 3 | 0.1% |
| `merge_pr` | 615 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 556 | 73 | 9 | 13.1% |
| `search_code` | 471 | 0 | 2 | 0% |
| `list_workflow_runs` | 411 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 114 | 0 | 3 | 0% |
| `sync_branch` | 87 | 30 | 0 | 34.5% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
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
| `get_issue_family` | 14 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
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
| `other` | 33,400 | 73.3% |
| `edit` | 5,077 | 11.1% |
| `search` | 3,495 | 7.7% |
| `open` | 2,091 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 912 | 41.8% |
| `conventions` | 876 | 40.2% |
| `project/conventions` | 241 | 11.1% |
| `invariant-shape` | 39 | 1.8% |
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
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,486 sessions.

**Ran to an end without a report:** 600 of 2,289 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,199,868,253 tokens** over 2,900 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,873 of 2,900 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,513 | 3,206,288 | 11,486,057 | 73,718,100 | 4,199,868,253 |
| messages per session | 83 | 232 | 397 | 731 | 263,536 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 891 | 35.8% |
| `reviewer` | 870 | 35% |
| `atomaton` | 629 | 25.3% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,542 | 1,190 | 688 | 2.6% |
| `read` | 28,772 | 283 | 20 | 1% |
| `grep` | 16,587 | 457 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,093 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,017 | 17 | 14 | 0.8% |
| `load_skill` | 1,970 | 23 | 3 | 1.2% |
| `get_pr` | 1,758 | 23 | 4 | 1.3% |
| `get_issue` | 1,651 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,611 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,593 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,225 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,025 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 759 | 9 | 0 | 1.2% |
| `search_issues` | 687 | 1 | 3 | 0.1% |
| `merge_pr` | 615 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 556 | 73 | 9 | 13.1% |
| `search_code` | 471 | 0 | 2 | 0% |
| `list_workflow_runs` | 411 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 114 | 0 | 3 | 0% |
| `sync_branch` | 87 | 30 | 0 | 34.5% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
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
| `get_issue_family` | 14 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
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
| `other` | 33,400 | 73.3% |
| `edit` | 5,077 | 11.1% |
| `search` | 3,495 | 7.7% |
| `open` | 2,091 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 912 | 41.8% |
| `conventions` | 876 | 40.2% |
| `project/conventions` | 241 | 11.1% |
| `invariant-shape` | 39 | 1.8% |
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
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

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
| **Atomaton Check** | (all) | 6664 |
| Atomaton Check | `run list` | 2414 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1696 |
| Atomaton Check | `api graphql` | 560 |
| Atomaton Check | `api repos/:repo/issues/:n` | 416 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 352 |
| Atomaton Check | `issue list` | 336 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 128 |
| Atomaton Check | `pr list` | 128 |
| Atomaton Check | `api repos/:repo/collaborators` | 112 |
| Atomaton Check | `issue create` | 112 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 48 |
| Atomaton Check | `workflow run` | 46 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 32 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 32 |
| Atomaton Check | `pr view` | 31 |
| Atomaton Check | `api rate_limit` | 16 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 16 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 16 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Check | `api user` | 16 |
| Atomaton Check | `issue close` | 16 |
| Atomaton Check | `issue comment` | 16 |
| Atomaton Check | `release download` | 16 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 14 |
| Atomaton Check | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 1 |
| **Atomaton Runner** | (all) | 3035 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 680 |
| Atomaton Runner | `api graphql` | 425 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 365 |
| Atomaton Runner | `run list` | 341 |
| Atomaton Runner | `pr view` | 252 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 106 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 81 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 81 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 75 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 65 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 63 |
| Atomaton Runner | `api rate_limit` | 48 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 43 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 36 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 36 |
| Atomaton Runner | `pr list` | 36 |
| Atomaton Runner | `workflow run` | 27 |
| Atomaton Runner | `api repos/:repo/collaborators` | 26 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Runner | `issue view` | 12 |
| Atomaton Runner | `label create` | 12 |
| Atomaton Runner | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 8 |
| Atomaton Runner | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...c88ab2c017d69dfe634987851a0872b6d5505871` | 7 |
| Atomaton Runner | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...ce7c37be38a49bcaed59eae698b4af67df72c144` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Runner | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...12a331c34b5514f3d2e4910369bfec2a93f99ffd` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...1cdae8cdc192dc8924948cc5890c8c87fad3ce29` | 5 |
| Atomaton Runner | `api repos/:repo/branches/main` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...1f112180cb1caa1a825cb24354452ba26d670e8e` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...32a4bbfe73440452d29c4383689d27a258af5604` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3389cbec3384c434b2fac588858b043e34905f01` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...c27862b5c6b88caf70bba4e831017ed7f5817e62` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...fbffa0f87da8579af5ef40695c2dfb9ab6090ed8` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ffedfbae66ab7fa39450578f2d4194429d016704` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...32702ba9ff6b5da544d38d6887a754353f25ebef` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...413b403022851dd86d6d140b33871d3b4ba1ac66` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...cad3928ca55ced0f9517903a2bf19a5bf45ba039` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...dcea7ebb5914d68c65bac1fd6a438809e62e40d5` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2065` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `workflow view` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2274` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2274/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...c0d356a081a48c2a29067455d95768fc2a9ac0c1` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 1597 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 468 |
| Atomaton Patrol | `api graphql` | 429 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 259 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 111 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 107 |
| Atomaton Patrol | `pr view` | 36 |
| Atomaton Patrol | `run list` | 24 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 15 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Patrol | `label create` | 9 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `workflow run` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `issue comment` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 1 |
| **Atomaton Validate PR** | (all) | 645 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 90 |
| Atomaton Validate PR | `api graphql` | 88 |
| Atomaton Validate PR | `run list` | 88 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 67 |
| Atomaton Validate PR | `pr view` | 53 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 35 |
| Atomaton Validate PR | `workflow run` | 26 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 20 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 20 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `workflow view` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Manual Comment** | (all) | 113 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 41 |
| Atomaton Manual Comment | `api graphql` | 18 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 14 |
| Atomaton Manual Comment | `run list` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2247` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton PR Closed** | (all) | 74 |
| Atomaton PR Closed | `api graphql` | 35 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 14 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 8 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Deploy | `api repos/:repo/compare/19f89d28920f9c4f5067a94c6d89e56989dfdc56...fd0595ff881899fb40d30c0e61290bec7d4db3c2` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/4e54ebcf7e1b1c0c2fde3fc62d73601ab7f92cdb...41968e5589599dd43a0c08002273155e3b8f247f` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 12146 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 18 | 2010 | 128 | Atomaton Validate PR: 106, Atomaton Runner: 549, Atomaton Check: 1260, Atomaton Patrol: 88, Atomaton PR Closed: 7 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51530111177#1** |  |  | 126 | 27 | 133 | 70 |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51530111177 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51530111177 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 6 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/compare/main...c88ab2c017d69dfe634987851a0872b6d5505871` | 4 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51530111177 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2274` | 1 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51530111177 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51530111177 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51531154016#1** |  |  | 420 | 0 |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51531154016 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51531154016 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51531154016 | Atomaton Check / signal-validation | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |  |  |  |
| 51531154016 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51531154016 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51531154016 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51531154016 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51531144511#1** |  |  | 8 | 1 |  |  |
| 51531144511 | Atomaton Validate PR / validate | `api repos/:repo/commits/99ba78f0d4b94c83b613d51f4a3cc66cb90bf333/check-runs` | 2 |  |  |  |
| 51531144511 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51531144511 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51531144511 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51531144511 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51531144511 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51531144511 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51526305625#1** |  |  | 162 | 16 | 615 | 338 |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 85 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api graphql` | 22 |  |  |  |
| 51526305625 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51526305625 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 2 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51526305625 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51530661140#1** |  |  | 107 | 13 | 105 | 76 |
| 51530661140 | Atomaton Runner / run | `api graphql` | 47 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |  |  |
| 51530661140 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51530661140 | Atomaton Runner / run | `issue view` | 5 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51530661140 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51531473863#1** |  |  | 415 | 0 |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 108 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51531473863 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51531473863 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51531473863 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51531376077#1** |  |  | 8 | 1 |  |  |
| 51531376077 | Atomaton Validate PR / validate | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 2 |  |  |  |
| 51531376077 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51531376077 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51531376077 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51531376077 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51531376077 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51531376077 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51530783245#1** |  |  | 184 | 30 | 109 | 66 |
| 51530783245 | Atomaton Runner / run | `api graphql` | 55 |  |  |  |
| 51530783245 | Atomaton Runner / run | `run list` | 36 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 9 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 8 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 7 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 4 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 4 |  |  |  |
| 51530783245 | Atomaton Runner / run | `pr view` | 4 |  |  |  |
| 51530783245 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51530783245 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/compare/main...c0d356a081a48c2a29067455d95768fc2a9ac0c1` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51530783245 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| **51531727949#1** |  |  | 0 | 0 |  |  |
| **51531668082#1** |  |  | 36 | 7 |  |  |
| 51531668082 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 2 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51531668082 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51530283316#1** |  |  | 141 | 26 | 181 | 116 |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51530283316 | Atomaton Runner / run | `run list` | 19 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51530283316 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 7 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 6 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 5 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/compare/main...ffedfbae66ab7fa39450578f2d4194429d016704` | 4 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51530283316 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51530283316 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 1 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51530283316 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51530283316 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| **51531723672#1** |  |  | 7 | 1 |  |  |
| 51531723672 | Atomaton Validate PR / validate | `api repos/:repo/commits/ffedfbae66ab7fa39450578f2d4194429d016704/check-runs` | 2 |  |  |  |
| 51531723672 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51531723672 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51531723672 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51531723672 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51531723672 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51531898762#1** |  |  | 36 | 7 |  |  |
| 51531898762 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 2 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51531898762 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51531896039#1** |  |  | 8 | 1 |  |  |
| 51531896039 | Atomaton Validate PR / validate | `api repos/:repo/commits/0826d93368d893b97c4ae9c8b92779724f950d56/check-runs` | 2 |  |  |  |
| 51531896039 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51531896039 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51531896039 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51531896039 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51531896039 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51531896039 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51532297367#1** |  |  | 0 | 0 |  |  |
| **51532737103#1** |  |  | 11 | 2 |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 2 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51532737103 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51532049465#1** |  |  | 106 | 25 | 48 | 14 |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51532049465 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51532049465 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/commits/12a331c34b5514f3d2e4910369bfec2a93f99ffd/check-runs` | 5 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/compare/main...12a331c34b5514f3d2e4910369bfec2a93f99ffd` | 3 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2065` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51532049465 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51532221994#1** |  |  | 118 | 28 | 56 | 15 |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51532221994 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51532221994 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/commits/1cdae8cdc192dc8924948cc5890c8c87fad3ce29/check-runs` | 5 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/compare/main...1cdae8cdc192dc8924948cc5890c8c87fad3ce29` | 3 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51532221994 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51532221994 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51532221994 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51533178907#1** |  |  | 88 | 0 | 109 | 8 |
| 51533178907 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51533178907 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 79 |  |  |  |
| 51533178907 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51533178907 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51533178907 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51533211904#1** |  |  | 7 | 0 |  |  |
| 51533211904 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51533211904 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51533211904 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51533211904 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/c0d356a081a48c2a29067455d95768fc2a9ac0c1/check-runs` | 1 |  |  |  |
| 51533211904 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51533211904 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51533211904 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
