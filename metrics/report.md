# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,494 | 2.8% | 51 | 4,724 | 7 | 8.5 |
| Last 30 days | 5,125 | 3.6% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,959 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,959 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,705 |
| `failed` | 182 |
| `stopped` | 39 |
| `context_limit` | 33 |

## Last 7 days

869 sessions.

**Ran to an end without a report:** 210 of 854 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**796,274,025 tokens** over 1,312 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,289 of 1,312 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 368,831 | 1,338,269 | 3,525,719 | 9,592,390 | 796,274,025 |
| messages per session | 54 | 148 | 283 | 345 | 62,366 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 299 | 34.4% |
| `reviewer` | 296 | 34.1% |
| `atomaton` | 205 | 23.6% |
| `architect` | 69 | 7.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,204 | 366 | 133 | 4.5% |
| `read` | 4,586 | 100 | 3 | 2.2% |
| `grep` | 2,902 | 234 | 7 | 8.1% |
| `check_merge_readiness` | 996 | 41 | 2 | 4.1% |
| `edit` | 707 | 16 | 0 | 2.3% |
| `get_issue_comments` | 633 | 16 | 2 | 2.5% |
| `commit_and_push` | 611 | 65 | 4 | 10.6% |
| `load_skill` | 604 | 13 | 1 | 2.2% |
| `create_pr` | 480 | 129 | 2 | 26.9% |
| `merge_base_into_branch` | 455 | 61 | 9 | 13.4% |
| `get_issue` | 433 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 410 | 19 | 1 | 4.6% |
| `get_pr` | 381 | 8 | 1 | 2.1% |
| `get_pr_diff` | 363 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 274 | 9 | 3 | 3.3% |
| `request_close_issue` | 254 | 4 | 0 | 1.6% |
| `get_job_log` | 249 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 209 | 12 | 0 | 5.7% |
| `merge_pr` | 196 | 2 | 0 | 1% |
| `get_branch` | 183 | 5 | 1 | 2.7% |
| `fetch` | 182 | 10 | 0 | 5.5% |
| `update_pr` | 163 | 6 | 0 | 3.7% |
| `write` | 154 | 3 | 0 | 1.9% |
| `create_sub_issue` | 148 | 7 | 1 | 4.7% |
| `search_code` | 147 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 102 | 15 | 1 | 14.7% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 78 | 0 | 0 | 0% |
| `list_prs` | 72 | 0 | 1 | 0% |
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
| `other` | 5,574 | 67.9% |
| `edit` | 1,386 | 16.9% |
| `open` | 625 | 7.6% |
| `search` | 405 | 4.9% |
| `verify` | 214 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 381 | 63.1% |
| `conventions` | 190 | 31.5% |
| `invariant-shape` | 23 | 3.8% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,031 sessions.

**Ran to an end without a report:** 538 of 1,977 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,057,828,660 tokens** over 2,480 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,455 of 2,480 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,805,932 | 9,293,897 | 35,882,108 | 3,057,828,660 |
| messages per session | 83 | 222 | 338 | 598 | 209,045 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 722 | 35.5% |
| `engineer` | 690 | 34% |
| `atomaton` | 525 | 25.8% |
| `architect` | 86 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,928 | 1,018 | 566 | 2.8% |
| `read` | 22,262 | 249 | 20 | 1.1% |
| `grep` | 11,599 | 346 | 26 | 3% |
| `edit` | 5,855 | 141 | 1 | 2.4% |
| `load_skill` | 1,866 | 14 | 3 | 0.8% |
| `check_merge_readiness` | 1,863 | 51 | 2 | 2.7% |
| `get_issue_comments` | 1,652 | 17 | 4 | 1% |
| `fetch` | 1,499 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,402 | 122 | 5 | 8.7% |
| `get_pr` | 1,386 | 14 | 4 | 1% |
| `get_issue` | 1,278 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,238 | 51 | 0 | 4.1% |
| `create_pr` | 1,042 | 197 | 3 | 18.9% |
| `get_pr_diff` | 878 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 757 | 9 | 1 | 1.2% |
| `request_close_issue` | 646 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 552 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 548 | 73 | 9 | 13.3% |
| `merge_pr` | 543 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 418 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 191 | 0 | 5 | 0% |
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
| `other` | 26,530 | 71.8% |
| `edit` | 4,399 | 11.9% |
| `search` | 2,957 | 8% |
| `open` | 1,812 | 4.9% |
| `verify` | 1,230 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 910 | 48.8% |
| `conventions` | 875 | 46.9% |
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

2,354 sessions.

**Ran to an end without a report:** 600 of 2,287 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,192,273,752 tokens** over 2,889 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,862 of 2,889 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,513 | 3,221,104 | 11,486,057 | 73,718,100 | 4,192,273,752 |
| messages per session | 88 | 235 | 398 | 731 | 262,606 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 857 | 36.4% |
| `engineer` | 797 | 33.9% |
| `atomaton` | 605 | 25.7% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,505 | 1,190 | 689 | 2.6% |
| `read` | 28,754 | 283 | 20 | 1% |
| `grep` | 16,580 | 458 | 46 | 2.8% |
| `edit` | 8,088 | 179 | 1 | 2.2% |
| `fetch` | 2,560 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,085 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,014 | 17 | 14 | 0.8% |
| `load_skill` | 1,967 | 23 | 3 | 1.2% |
| `get_pr` | 1,751 | 23 | 4 | 1.3% |
| `get_issue` | 1,645 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,610 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,593 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,224 | 255 | 3 | 20.8% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `get_pr_diff` | 1,021 | 6 | 0 | 0.6% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 970 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 758 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 614 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 553 | 73 | 9 | 13.2% |
| `search_code` | 470 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `list_prs` | 259 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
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
| `other` | 33,377 | 73.3% |
| `edit` | 5,072 | 11.1% |
| `search` | 3,494 | 7.7% |
| `open` | 2,085 | 4.6% |
| `verify` | 1,477 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 910 | 41.8% |
| `conventions` | 875 | 40.2% |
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

2,484 sessions.

**Ran to an end without a report:** 600 of 2,287 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,192,273,752 tokens** over 2,889 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,862 of 2,889 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,513 | 3,221,104 | 11,486,057 | 73,718,100 | 4,192,273,752 |
| messages per session | 83 | 232 | 397 | 731 | 263,199 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 890 | 35.8% |
| `reviewer` | 869 | 35% |
| `atomaton` | 629 | 25.3% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,505 | 1,190 | 689 | 2.6% |
| `read` | 28,754 | 283 | 20 | 1% |
| `grep` | 16,580 | 458 | 46 | 2.8% |
| `edit` | 8,088 | 179 | 1 | 2.2% |
| `fetch` | 2,560 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,085 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,014 | 17 | 14 | 0.8% |
| `load_skill` | 1,967 | 23 | 3 | 1.2% |
| `get_pr` | 1,751 | 23 | 4 | 1.3% |
| `get_issue` | 1,645 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,610 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,593 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,224 | 255 | 3 | 20.8% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `get_pr_diff` | 1,021 | 6 | 0 | 0.6% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 970 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 758 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 614 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 553 | 73 | 9 | 13.2% |
| `search_code` | 470 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `list_prs` | 259 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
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
| `other` | 33,377 | 73.3% |
| `edit` | 5,072 | 11.1% |
| `search` | 3,494 | 7.7% |
| `open` | 2,085 | 4.6% |
| `verify` | 1,477 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 910 | 41.8% |
| `conventions` | 875 | 40.2% |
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
| **Atomaton Check** | (all) | 5793 |
| Atomaton Check | `run list` | 2111 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1448 |
| Atomaton Check | `api graphql` | 490 |
| Atomaton Check | `api repos/:repo/issues/:n` | 364 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 308 |
| Atomaton Check | `issue list` | 294 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 112 |
| Atomaton Check | `pr list` | 112 |
| Atomaton Check | `api repos/:repo/collaborators` | 98 |
| Atomaton Check | `issue create` | 98 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 42 |
| Atomaton Check | `workflow run` | 39 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 28 |
| Atomaton Check | `pr view` | 28 |
| Atomaton Check | `api rate_limit` | 14 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 14 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 14 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Check | `api user` | 14 |
| Atomaton Check | `issue close` | 14 |
| Atomaton Check | `issue comment` | 14 |
| Atomaton Check | `release download` | 14 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Check | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5d2385c2d6cf4ca00e426c0ae551dd6948296b3d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a9d0e766b9e6621dc5134ec209ec924c64749a45/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2716 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 602 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 333 |
| Atomaton Runner | `run list` | 331 |
| Atomaton Runner | `api graphql` | 330 |
| Atomaton Runner | `pr view` | 231 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 97 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 81 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 73 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 65 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 58 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 58 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 49 |
| Atomaton Runner | `api rate_limit` | 44 |
| Atomaton Runner | `pr list` | 34 |
| Atomaton Runner | `workflow run` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 28 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 28 |
| Atomaton Runner | `api repos/:repo/collaborators` | 26 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `api repos/:repo/compare/main...3389cbec3384c434b2fac588858b043e34905f01` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...fbffa0f87da8579af5ef40695c2dfb9ab6090ed8` | 7 |
| Atomaton Runner | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...1f112180cb1caa1a825cb24354452ba26d670e8e` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...c27862b5c6b88caf70bba4e831017ed7f5817e62` | 6 |
| Atomaton Runner | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Runner | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...32702ba9ff6b5da544d38d6887a754353f25ebef` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...413b403022851dd86d6d140b33871d3b4ba1ac66` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...484e13b17d5b7036eaf4f726ad555336dcde3784` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...772e016802c205db893f861c7a66baeeeeac144d` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...ca831f537311a9350cf58e3f04e28066553577d0` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...dcea7ebb5914d68c65bac1fd6a438809e62e40d5` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...bd3480c3668f1153cdabc0232a1403be77453e7e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ce7c37be38a49bcaed59eae698b4af67df72c144` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 2 |
| Atomaton Runner | `issue view` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2065` | 1 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2274/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 859 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 238 |
| Atomaton Patrol | `api graphql` | 181 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 180 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 60 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 55 |
| Atomaton Patrol | `pr view` | 22 |
| Atomaton Patrol | `run list` | 16 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 10 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Patrol | `label create` | 7 |
| Atomaton Patrol | `workflow run` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 578 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 71 |
| Atomaton Validate PR | `api graphql` | 66 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 59 |
| Atomaton Validate PR | `run list` | 56 |
| Atomaton Validate PR | `pr view` | 55 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 38 |
| Atomaton Validate PR | `workflow run` | 28 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 26 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 25 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 18 |
| Atomaton Validate PR | `workflow view` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 15 |
| Atomaton Validate PR | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5d2385c2d6cf4ca00e426c0ae551dd6948296b3d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a9d0e766b9e6621dc5134ec209ec924c64749a45/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...bd4d5af383d65ab4c1e101dc64c147ce5be09888` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Manual Comment** | (all) | 124 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 44 |
| Atomaton Manual Comment | `api graphql` | 18 |
| Atomaton Manual Comment | `run list` | 18 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2247` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Entry** | (all) | 105 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Entry | `api graphql` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 15 |
| Atomaton Entry | `run list` | 9 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Entry | `issue comment` | 1 |
| Atomaton Entry | `issue view` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr create` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 44 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 8 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 6 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/19f89d28920f9c4f5067a94c6d89e56989dfdc56...fd0595ff881899fb40d30c0e61290bec7d4db3c2` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/bdf9c1e151c21c2fb1d0670699cd91f854b745ef...39fe20796595d3bc91a8ff739c79c41a1dd7dfed` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 10234 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 78 | 7541 | 799 | Atomaton Manual Comment: 122, Atomaton Validate PR: 462, Atomaton Runner: 2230, Atomaton Check: 3734, Atomaton Entry: 102, Atomaton Patrol: 859, Atomaton PR Closed: 22, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51526234056#1** |  |  | 119 | 27 | 165 | 82 |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api graphql` | 16 |  |  |  |
| 51526234056 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51526234056 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 5 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/compare/main...dcea7ebb5914d68c65bac1fd6a438809e62e40d5` | 3 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2274/check-runs` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51526234056 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51527406330#1** |  |  | 0 | 0 |  |  |
| **51527408313#1** |  |  | 13 | 1 |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51527408313 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51526205688#1** |  |  | 125 | 28 | 215 | 95 |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51526205688 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51526205688 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 5 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/compare/main...413b403022851dd86d6d140b33871d3b4ba1ac66` | 3 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51526205688 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51526205688 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51526205688 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51526134533#1** |  |  | 63 | 12 | 81 | 34 |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51526134533 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51526134533 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api graphql` | 7 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 4 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/compare/main...c27862b5c6b88caf70bba4e831017ed7f5817e62` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51526134533 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51527453064#1** |  |  | 0 | 0 |  |  |
| **51527508282#1** |  |  | 18 | 6 |  |  |
| 51527508282 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 2 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51527508282 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51526526883#1** |  |  | 110 | 27 | 162 | 75 |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51526526883 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51526526883 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 4 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/compare/main...ce7c37be38a49bcaed59eae698b4af67df72c144` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 1 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51526526883 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51527613777#1** |  |  | 8 | 1 |  |  |
| 51527613777 | Atomaton Validate PR / validate | `api repos/:repo/commits/32a4bbfe73440452d29c4383689d27a258af5604/check-runs` | 2 |  |  |  |
| 51527613777 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51527613777 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51527613777 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51527613777 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51527613777 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51527613777 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51526900731#1** |  |  | 74 | 14 | 102 | 47 |
| 51526900731 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51526900731 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 2 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51526900731 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51527609319#1** |  |  | 8 | 1 |  |  |
| 51527609319 | Atomaton Validate PR / validate | `api repos/:repo/commits/ce7c37be38a49bcaed59eae698b4af67df72c144/check-runs` | 2 |  |  |  |
| 51527609319 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51527609319 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51527609319 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51527609319 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51527609319 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51527609319 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51527924805#1** |  |  | 0 | 0 |  |  |
| **51527941646#1** |  |  | 0 | 0 |  |  |
| **51528136077#1** |  |  | 8 | 1 |  |  |
| 51528136077 | Atomaton Validate PR / validate | `api repos/:repo/commits/c88ab2c017d69dfe634987851a0872b6d5505871/check-runs` | 2 |  |  |  |
| 51528136077 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51528136077 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51528136077 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51528136077 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51528136077 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51528136077 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51528439878#1** |  |  | 0 | 0 |  |  |
| **51528441756#1** |  |  | 8 | 1 |  |  |
| 51528441756 | Atomaton Validate PR / validate | `api repos/:repo/commits/7194f5b0faec7d61716cebe36f3189388778166d/check-runs` | 2 |  |  |  |
| 51528441756 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51528441756 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51528441756 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51528441756 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51528441756 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51528441756 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51527882530#1** |  |  | 116 | 27 | 53 | 24 |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51527882530 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51527882530 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 5 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 3 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2065` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51527882530 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51528847478#1** |  |  | 0 | 0 |  |  |
| **51528893234#1** |  |  | 81 | 0 | 77 | 9 |
| 51528893234 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51528893234 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51528893234 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 70 |  |  |  |
| 51528893234 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51528893234 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51528893234 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51529087102#1** |  |  | 21 | 5 |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/commits/cad3928ca55ced0f9517903a2bf19a5bf45ba039/check-runs` | 2 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51529087102 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
