# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,444 | 2.8% | 49 | 4,724 | 7 | 8.3 |
| Last 30 days | 5,064 | 3.6% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,898 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,898 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,646 |
| `failed` | 181 |
| `stopped` | 39 |
| `context_limit` | 32 |

## Last 7 days

861 sessions.

**Ran to an end without a report:** 211 of 847 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**783,257,560 tokens** over 1,298 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,275 of 1,298 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 366,186 | 1,338,740 | 3,600,761 | 9,592,390 | 783,257,560 |
| messages per session | 54 | 147 | 283 | 345 | 61,452 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 297 | 34.5% |
| `reviewer` | 290 | 33.7% |
| `atomaton` | 205 | 23.8% |
| `architect` | 69 | 8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,144 | 366 | 131 | 4.5% |
| `read` | 4,458 | 100 | 3 | 2.2% |
| `grep` | 2,856 | 232 | 7 | 8.1% |
| `check_merge_readiness` | 970 | 41 | 2 | 4.2% |
| `edit` | 705 | 17 | 0 | 2.4% |
| `get_issue_comments` | 633 | 16 | 2 | 2.5% |
| `commit_and_push` | 605 | 65 | 4 | 10.7% |
| `load_skill` | 594 | 13 | 1 | 2.2% |
| `create_pr` | 482 | 131 | 2 | 27.2% |
| `merge_base_into_branch` | 436 | 61 | 9 | 14% |
| `get_issue` | 432 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 402 | 19 | 1 | 4.7% |
| `get_pr` | 370 | 8 | 1 | 2.2% |
| `get_pr_diff` | 352 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 270 | 9 | 3 | 3.3% |
| `request_close_issue` | 255 | 4 | 0 | 1.6% |
| `get_job_log` | 245 | 7 | 1 | 2.9% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 208 | 12 | 0 | 5.8% |
| `merge_pr` | 197 | 2 | 0 | 1% |
| `fetch` | 181 | 9 | 0 | 5% |
| `get_branch` | 181 | 5 | 1 | 2.8% |
| `update_pr` | 159 | 6 | 0 | 3.8% |
| `write` | 154 | 3 | 0 | 1.9% |
| `create_sub_issue` | 149 | 7 | 1 | 4.7% |
| `search_code` | 146 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 103 | 15 | 1 | 14.6% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list_prs` | 70 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 27 | 5 | 0 | 18.5% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,529 | 67.9% |
| `edit` | 1,377 | 16.9% |
| `open` | 625 | 7.7% |
| `search` | 404 | 5% |
| `verify` | 209 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 375 | 63.1% |
| `conventions` | 186 | 31.3% |
| `invariant-shape` | 23 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,019 sessions.

**Ran to an end without a report:** 539 of 1,966 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,042,653,424 tokens** over 2,459 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,434 of 2,459 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,819,192 | 9,293,897 | 35,882,108 | 3,042,653,424 |
| messages per session | 83 | 222 | 338 | 598 | 207,868 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 714 | 35.4% |
| `engineer` | 686 | 34% |
| `atomaton` | 525 | 26% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,818 | 1,017 | 563 | 2.8% |
| `read` | 22,124 | 249 | 20 | 1.1% |
| `grep` | 11,545 | 343 | 26 | 3% |
| `edit` | 5,850 | 142 | 1 | 2.4% |
| `load_skill` | 1,855 | 14 | 3 | 0.8% |
| `check_merge_readiness` | 1,831 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,652 | 17 | 4 | 1% |
| `fetch` | 1,498 | 105 | 1 | 7% |
| `commit_and_push` | 1,392 | 122 | 5 | 8.8% |
| `get_pr` | 1,374 | 14 | 4 | 1% |
| `get_issue` | 1,277 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,236 | 51 | 0 | 4.1% |
| `create_pr` | 1,040 | 197 | 3 | 18.9% |
| `get_pr_diff` | 866 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 755 | 9 | 1 | 1.2% |
| `request_close_issue` | 645 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 552 | 1 | 0 | 0.2% |
| `merge_pr` | 542 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 529 | 73 | 9 | 13.8% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 402 | 19 | 1 | 4.7% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 322 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 272 | 9 | 3 | 3.3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 247 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 207 | 17 | 1 | 8.2% |
| `list_prs` | 189 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 71 | 24 | 0 | 33.8% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 26,458 | 71.9% |
| `edit` | 4,378 | 11.9% |
| `search` | 2,954 | 8% |
| `open` | 1,803 | 4.9% |
| `verify` | 1,225 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 904 | 48.7% |
| `conventions` | 870 | 46.9% |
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

2,342 sessions.

**Ran to an end without a report:** 601 of 2,276 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,177,098,516 tokens** over 2,868 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,841 of 2,868 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 633,726 | 3,239,698 | 11,486,057 | 73,718,100 | 4,177,098,516 |
| messages per session | 88 | 235 | 398 | 731 | 261,429 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 849 | 36.3% |
| `engineer` | 793 | 33.9% |
| `atomaton` | 605 | 25.8% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,395 | 1,189 | 686 | 2.6% |
| `read` | 28,616 | 283 | 20 | 1% |
| `grep` | 16,526 | 455 | 46 | 2.8% |
| `edit` | 8,083 | 180 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,053 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,014 | 17 | 14 | 0.8% |
| `load_skill` | 1,956 | 23 | 3 | 1.2% |
| `get_pr` | 1,739 | 23 | 4 | 1.3% |
| `get_issue` | 1,644 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,600 | 132 | 5 | 8.3% |
| `get_check_runs` | 1,591 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,222 | 255 | 3 | 20.9% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,009 | 6 | 0 | 0.6% |
| `get_branch` | 968 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 757 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 613 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 534 | 73 | 9 | 13.7% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 402 | 19 | 1 | 4.7% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 344 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 272 | 9 | 3 | 3.3% |
| `list_prs` | 257 | 0 | 5 | 0% |
| `get_job_log` | 247 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 87 | 31 | 0 | 35.6% |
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
| `other` | 33,305 | 73.4% |
| `edit` | 5,051 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,076 | 4.6% |
| `verify` | 1,472 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 904 | 41.7% |
| `conventions` | 870 | 40.2% |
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

2,471 sessions.

**Ran to an end without a report:** 601 of 2,276 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,177,098,516 tokens** over 2,868 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,841 of 2,868 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 633,726 | 3,239,698 | 11,486,057 | 73,718,100 | 4,177,098,516 |
| messages per session | 83 | 232 | 397 | 731 | 261,996 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 886 | 35.9% |
| `reviewer` | 860 | 34.8% |
| `atomaton` | 629 | 25.5% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,395 | 1,189 | 686 | 2.6% |
| `read` | 28,616 | 283 | 20 | 1% |
| `grep` | 16,526 | 455 | 46 | 2.8% |
| `edit` | 8,083 | 180 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,053 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,014 | 17 | 14 | 0.8% |
| `load_skill` | 1,956 | 23 | 3 | 1.2% |
| `get_pr` | 1,739 | 23 | 4 | 1.3% |
| `get_issue` | 1,644 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,600 | 132 | 5 | 8.3% |
| `get_check_runs` | 1,591 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,222 | 255 | 3 | 20.9% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,009 | 6 | 0 | 0.6% |
| `get_branch` | 968 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 757 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 613 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 534 | 73 | 9 | 13.7% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 402 | 19 | 1 | 4.7% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 344 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 272 | 9 | 3 | 3.3% |
| `list_prs` | 257 | 0 | 5 | 0% |
| `get_job_log` | 247 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 87 | 31 | 0 | 35.6% |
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
| `other` | 33,305 | 73.4% |
| `edit` | 5,051 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,076 | 4.6% |
| `verify` | 1,472 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 904 | 41.7% |
| `conventions` | 870 | 40.2% |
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
| **Atomaton Check** | (all) | 4152 |
| Atomaton Check | `run list` | 1530 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1025 |
| Atomaton Check | `api graphql` | 350 |
| Atomaton Check | `api repos/:repo/issues/:n` | 260 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 220 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 81 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 30 |
| Atomaton Check | `workflow run` | 29 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `pr view` | 19 |
| Atomaton Check | `api rate_limit` | 10 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `api user` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `release download` | 10 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Check | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1929 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 442 |
| Atomaton Runner | `api graphql` | 340 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 248 |
| Atomaton Runner | `run list` | 222 |
| Atomaton Runner | `pr view` | 118 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 62 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 43 |
| Atomaton Runner | `api rate_limit` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 33 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 31 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 30 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 28 |
| Atomaton Runner | `pr list` | 25 |
| Atomaton Runner | `api repos/:repo/collaborators` | 20 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 14 |
| Atomaton Runner | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `issue view` | 8 |
| Atomaton Runner | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 7 |
| Atomaton Runner | `issue comment` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...f3c3c30cecdc5f24e381fbdfda35292592cffe93` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...72c2633600980ca9cf97e11920330bf7679bc738` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2264` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0abf6e571d64826a152cd9cb9152391af58b35eb` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4bc0f9086d71a4a6ff74aad58a29cd8245084403` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...5f25b82d4caddc648ecd9939dcac063784fafb10` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...69b57c88a7695363ed5c3d2817d524ea38b77083` | 3 |
| Atomaton Runner | `pr create` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...196ab363df28cfc087fead001cd1b5f799a9ad25` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1888` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/commits/3103330bb7830d12a870e883523ae114808bddc4/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...3103330bb7830d12a870e883523ae114808bddc4` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2255` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2264` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 1316 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 441 |
| Atomaton Patrol | `api graphql` | 394 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 141 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 97 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 89 |
| Atomaton Patrol | `pr view` | 27 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `run list` | 13 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Patrol | `label create` | 5 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `issue comment` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...cac599aa269d00f57f5fd138aa1b7859ce42dd40` | 1 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 832 |
| Atomaton Manual Comment | `api graphql` | 253 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 236 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 94 |
| Atomaton Manual Comment | `run list` | 94 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 24 |
| Atomaton Manual Comment | `api rate_limit` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Manual Comment | `issue view` | 11 |
| Atomaton Manual Comment | `pr list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Manual Comment | `label create` | 9 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2255` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1866` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2065` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `issue close` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 436 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 52 |
| Atomaton Validate PR | `pr view` | 49 |
| Atomaton Validate PR | `api graphql` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 40 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 26 |
| Atomaton Validate PR | `workflow run` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 13 |
| Atomaton Validate PR | `release download` | 13 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/f3c3c30cecdc5f24e381fbdfda35292592cffe93/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/72c2633600980ca9cf97e11920330bf7679bc738/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...196ab363df28cfc087fead001cd1b5f799a9ad25` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bd3480c3668f1153cdabc0232a1403be77453e7e` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Entry** | (all) | 221 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 86 |
| Atomaton Entry | `api graphql` | 44 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 33 |
| Atomaton Entry | `run list` | 21 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2267` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 1 |
| Atomaton Entry | `api repos/:repo/issues` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Entry | `issue comment` | 1 |
| Atomaton Entry | `issue view` | 1 |
| Atomaton Entry | `pr create` | 1 |
| **Atomaton PR Closed** | (all) | 60 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 11 |
| Atomaton PR Closed | `pr view` | 8 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/69b57c88a7695363ed5c3d2817d524ea38b77083/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/abecd2f6c3a6d9cf1cb1e8e5f96447b1aa9f15d0/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 20 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 9 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Deploy | `api repos/:repo/compare/190d0c447b7686e59efa08e82a1b5bb1e2dc0699...aee3133b4087e3432101339d65dad54d9b02b620` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/7d8edf113108bf9d79b8693624780f758434f235...e126548cd40935f9bd939614bde7303e86fe68a6` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bdf9c1e151c21c2fb1d0670699cd91f854b745ef` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/e126548cd40935f9bd939614bde7303e86fe68a6...190d0c447b7686e59efa08e82a1b5bb1e2dc0699` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...e126548cd40935f9bd939614bde7303e86fe68a6` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 4 |
| Atomaton Deploy Entry | `workflow run` | 4 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 8995 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 62 | 6407 | 513 | Atomaton Validate PR: 388, Atomaton Manual Comment: 310, Atomaton Entry: 121, Atomaton PR Closed: 53, Atomaton Check: 3739, Atomaton Deploy Entry: 3, Atomaton Deploy: 12, Atomaton Patrol: 692, Atomaton Runner: 1068, Atomaton Update: 18, Atomaton New Release: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51517197866#1** |  |  | 8 | 1 |  |  |
| 51517197866 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |  |  |  |
| 51517197866 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51517197866 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51517197866 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51517197866 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51517197866 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51517197866 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51517513680#1** |  |  | 426 | 0 |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `run list` | 171 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 98 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51517513680 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51517513680 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51517513680 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51517544596#1** |  |  | 21 | 5 |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 2 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51517544596 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51515858998#1** |  |  | 147 | 13 | 120 | 75 |
| 51515858998 | Atomaton Runner / run | `api graphql` | 59 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 41 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51515858998 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2264` | 2 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51515858998 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2076` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51515858998 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51518083304#1** |  |  | 8 | 1 |  |  |
| 51518083304 | Atomaton Validate PR / validate | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 2 |  |  |  |
| 51518083304 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51518083304 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51518083304 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518083304 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51518083304 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51518083304 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51518120200#1** |  |  | 34 | 3 |  |  |
| 51518120200 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51518120200 | Atomaton Validate PR / machinery | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 2 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/statuses` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518120200 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51518248033#1** |  |  | 13 | 1 |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51518248033 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51518332157#1** |  |  | 9 | 1 |  |  |
| 51518332157 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51518332157 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51518445629#1** |  |  | 0 | 0 |  |  |
| **51518501410#1** |  |  | 39 | 7 |  |  |
| 51518501410 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 2 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...196ab363df28cfc087fead001cd1b5f799a9ad25` | 1 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51518501410 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51518614380#1** |  |  | 7 | 0 |  |  |
| 51518614380 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51518614380 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |  |  |  |
| 51518614380 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51518614380 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518614380 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51518614380 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51518614380 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51518614747#1** |  |  | 1 | 0 |  |  |
| 51518614747 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51518618741#1** |  |  | 0 | 0 |  |  |
| **51518702107#1** |  |  | 9 | 1 |  |  |
| 51518702107 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51518702107 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51518702107 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51518702107 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51518702107 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51518674108#1** |  |  | 4 | 0 |  |  |
| 51518674108 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bdf9c1e151c21c2fb1d0670699cd91f854b745ef` | 1 |  |  |  |
| 51518674108 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51518674108 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518674108 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51517887243#1** |  |  | 116 | 25 | 97 | 62 |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51517887243 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51517887243 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 5 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/compare/main...4bc0f9086d71a4a6ff74aad58a29cd8245084403` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51517887243 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51518817897#1** |  |  | 26 | 5 |  |  |
| 51518817897 | Atomaton Validate PR / machinery | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 2 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51518817897 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51519003162#1** |  |  | 77 | 0 | 93 | 12 |
| 51519003162 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 69 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51519003162 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51519011587#1** |  |  | 8 | 1 |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 2 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51519011587 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51519063141#1** |  |  | 25 | 5 |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bd3480c3668f1153cdabc0232a1403be77453e7e` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51519063141 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
