# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,095 | 4.7% | 100 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,211 | 4.2% | 104 | 7,497 | 10 | 9.8 |
| Last year | 7,064 | 4.7% | 118 | 10,246 | 10 | 10.7 |
| All time | 7,064 | 4.7% | 118 | 10,246 | 10 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,729 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

885 sessions.

**Ran to an end without a report:** 239 of 867 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**994,651,171 tokens** over 1,286 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.7% of that prompt was served from cache**, over the 1,275 of 1,286 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 464,417 | 1,604,979 | 5,269,218 | 13,898,236 | 994,651,171 |
| messages per session | 81 | 145 | 293 | 592 | 75,171 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 357 | 40.3% |
| `engineer` | 295 | 33.3% |
| `atomaton` | 188 | 21.2% |
| `architect` | 45 | 5.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,710 | 350 | 123 | 4% |
| `read` | 7,187 | 108 | 3 | 1.5% |
| `grep` | 3,445 | 238 | 4 | 6.9% |
| `check_merge_readiness` | 1,109 | 42 | 2 | 3.8% |
| `load_skill` | 932 | 13 | 2 | 1.4% |
| `get_issue_comments` | 862 | 16 | 2 | 1.9% |
| `edit` | 775 | 8 | 0 | 1% |
| `commit_and_push` | 632 | 60 | 3 | 9.5% |
| `get_job_log` | 564 | 5 | 0 | 0.9% |
| `get_pr` | 525 | 9 | 0 | 1.7% |
| `get_issue` | 518 | 5 | 0 | 1% |
| `merge_base_into_branch` | 502 | 62 | 6 | 12.4% |
| `list_workflow_runs` | 452 | 21 | 1 | 4.6% |
| `get_pr_diff` | 445 | 2 | 0 | 0.4% |
| `create_pr` | 399 | 91 | 1 | 22.8% |
| `get_workflow_run` | 361 | 9 | 1 | 2.5% |
| `search_issues` | 278 | 0 | 0 | 0% |
| `get_check_runs` | 258 | 13 | 0 | 5% |
| `update_pr` | 227 | 6 | 0 | 2.6% |
| `request_close_issue` | 215 | 4 | 0 | 1.9% |
| `delegate` | 213 | 0 | 0 | 0% |
| `fetch` | 199 | 12 | 0 | 6% |
| `get_branch` | 182 | 4 | 1 | 2.2% |
| `merge_pr` | 147 | 1 | 0 | 0.7% |
| `write` | 146 | 3 | 0 | 2.1% |
| `create_sub_issue` | 133 | 6 | 1 | 4.5% |
| `search_code` | 128 | 0 | 0 | 0% |
| `glob` | 126 | 2 | 0 | 1.6% |
| `delegate_large` | 107 | 0 | 0 | 0% |
| `get_pr_reviews` | 93 | 0 | 0 | 0% |
| `list_prs` | 90 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `launch_sub_agent` | 86 | 12 | 1 | 14% |
| `list` | 52 | 2 | 0 | 3.8% |
| `read_public_thread` | 52 | 0 | 0 | 0% |
| `get_issue_family` | 42 | 0 | 0 | 0% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `search_public_issues` | 12 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,865 | 67.3% |
| `edit` | 1,561 | 17.9% |
| `open` | 659 | 7.6% |
| `search` | 385 | 4.4% |
| `verify` | 240 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 495 | 53.1% |
| `conventions` | 248 | 26.6% |
| `testing` | 73 | 7.8% |
| `object-design` | 57 | 6.1% |
| `invariant-shape` | 52 | 5.6% |
| `reference-repos` | 3 | 0.3% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |

## Last 30 days

2,262 sessions.

**Ran to an end without a report:** 584 of 2,204 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,361,543,210 tokens** over 2,716 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the 2,691 of 2,716 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 584,387 | 2,790,441 | 9,427,728 | 35,882,108 | 3,361,543,210 |
| messages per session | 87 | 215 | 338 | 598 | 231,959 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 855 | 37.8% |
| `engineer` | 756 | 33.4% |
| `atomaton` | 551 | 24.4% |
| `architect` | 92 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,761 | 1,070 | 579 | 2.8% |
| `read` | 25,411 | 282 | 20 | 1.1% |
| `grep` | 12,640 | 403 | 26 | 3.2% |
| `edit` | 6,063 | 140 | 1 | 2.3% |
| `load_skill` | 2,252 | 14 | 4 | 0.6% |
| `check_merge_readiness` | 2,092 | 52 | 2 | 2.5% |
| `get_issue_comments` | 1,907 | 18 | 4 | 0.9% |
| `get_pr` | 1,569 | 15 | 4 | 1% |
| `commit_and_push` | 1,524 | 122 | 5 | 8% |
| `fetch` | 1,522 | 108 | 1 | 7.1% |
| `get_issue` | 1,406 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,308 | 52 | 0 | 4% |
| `create_pr` | 1,089 | 197 | 3 | 18.1% |
| `get_pr_diff` | 984 | 3 | 0 | 0.3% |
| `write` | 845 | 13 | 0 | 1.5% |
| `get_branch` | 787 | 9 | 1 | 1.1% |
| `request_close_issue` | 678 | 8 | 0 | 1.2% |
| `glob` | 674 | 3 | 1 | 0.4% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 614 | 75 | 9 | 12.2% |
| `get_job_log` | 612 | 9 | 1 | 1.5% |
| `search_issues` | 605 | 1 | 0 | 0.2% |
| `merge_pr` | 564 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 497 | 21 | 1 | 4.2% |
| `update_pr` | 462 | 26 | 0 | 5.6% |
| `search_code` | 452 | 0 | 2 | 0% |
| `get_workflow_run` | 402 | 9 | 3 | 2.2% |
| `create_sub_issue` | 348 | 14 | 2 | 4% |
| `delegate` | 312 | 3 | 0 | 1% |
| `list_pr_review_comments` | 285 | 0 | 1 | 0% |
| `launch_sub_agent` | 217 | 16 | 1 | 7.4% |
| `list_prs` | 214 | 0 | 5 | 0% |
| `delegate_large` | 160 | 3 | 0 | 1.9% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 132 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 119 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `read_public_thread` | 58 | 0 | 0 | 0% |
| `get_issue_family` | 42 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `search_public_issues` | 13 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,677 | 71.4% |
| `edit` | 4,809 | 12.4% |
| `search` | 3,030 | 7.8% |
| `open` | 1,940 | 5% |
| `verify` | 1,305 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,057 | 46.9% |
| `conventions` | 953 | 42.3% |
| `testing` | 73 | 3.2% |
| `invariant-shape` | 69 | 3.1% |
| `object-design` | 57 | 2.5% |
| `web-search` | 16 | 0.7% |
| `reference-repos` | 7 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,590 sessions.

**Ran to an end without a report:** 648 of 2,519 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,503,837,917 tokens** over 3,131 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 3,104 of 3,131 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,174,001 | 11,546,188 | 73,718,100 | 4,503,837,917 |
| messages per session | 91 | 230 | 398 | 731 | 286,238 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 992 | 38.3% |
| `engineer` | 866 | 33.4% |
| `atomaton` | 631 | 24.4% |
| `architect` | 93 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,497 | 1,245 | 702 | 2.6% |
| `read` | 31,981 | 316 | 20 | 1% |
| `grep` | 17,663 | 515 | 46 | 2.9% |
| `edit` | 8,310 | 179 | 1 | 2.2% |
| `fetch` | 2,601 | 207 | 1 | 8% |
| `load_skill` | 2,356 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,318 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,270 | 18 | 14 | 0.8% |
| `get_pr` | 1,938 | 24 | 4 | 1.2% |
| `get_issue` | 1,773 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,738 | 132 | 5 | 7.6% |
| `get_check_runs` | 1,667 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,279 | 258 | 3 | 20.2% |
| `get_pr_diff` | 1,129 | 6 | 0 | 0.5% |
| `write` | 1,056 | 15 | 0 | 1.4% |
| `list` | 1,027 | 11 | 0 | 1.1% |
| `glob` | 1,007 | 4 | 2 | 0.4% |
| `get_branch` | 1,000 | 9 | 1 | 0.9% |
| `request_close_issue` | 794 | 9 | 0 | 1.1% |
| `search_issues` | 739 | 1 | 3 | 0.1% |
| `merge_pr` | 638 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 637 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_job_log` | 612 | 9 | 1 | 1.5% |
| `search_code` | 504 | 0 | 2 | 0% |
| `list_workflow_runs` | 497 | 21 | 1 | 4.2% |
| `update_pr` | 462 | 26 | 0 | 5.6% |
| `get_workflow_run` | 402 | 9 | 3 | 2.2% |
| `create_sub_issue` | 370 | 14 | 2 | 3.8% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 243 | 18 | 1 | 7.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 168 | 3 | 0 | 1.8% |
| `delegate_readonly` | 150 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly_large` | 140 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `read_public_thread` | 58 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `get_issue_family` | 42 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `search_public_issues` | 13 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,665 | 73% |
| `edit` | 5,500 | 11.6% |
| `search` | 3,567 | 7.5% |
| `open` | 2,213 | 4.7% |
| `verify` | 1,552 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,057 | 41.2% |
| `conventions` | 956 | 37.3% |
| `project/conventions` | 241 | 9.4% |
| `testing` | 73 | 2.8% |
| `invariant-shape` | 69 | 2.7% |
| `object-design` | 57 | 2.2% |
| `writing/japanese` | 33 | 1.3% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `reference-repos` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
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

2,745 sessions.

**Ran to an end without a report:** 648 of 2,519 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 155 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,503,837,917 tokens** over 3,131 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 3,104 of 3,131 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,174,001 | 11,546,188 | 73,718,100 | 4,503,837,917 |
| messages per session | 86 | 225 | 396 | 731 | 286,935 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,008 | 36.7% |
| `engineer` | 977 | 35.6% |
| `atomaton` | 656 | 23.9% |
| `architect` | 95 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,497 | 1,245 | 702 | 2.6% |
| `read` | 31,981 | 316 | 20 | 1% |
| `grep` | 17,663 | 515 | 46 | 2.9% |
| `edit` | 8,310 | 179 | 1 | 2.2% |
| `fetch` | 2,601 | 207 | 1 | 8% |
| `load_skill` | 2,356 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,318 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,270 | 18 | 14 | 0.8% |
| `get_pr` | 1,938 | 24 | 4 | 1.2% |
| `get_issue` | 1,773 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,738 | 132 | 5 | 7.6% |
| `get_check_runs` | 1,667 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,279 | 258 | 3 | 20.2% |
| `get_pr_diff` | 1,129 | 6 | 0 | 0.5% |
| `write` | 1,056 | 15 | 0 | 1.4% |
| `list` | 1,027 | 11 | 0 | 1.1% |
| `glob` | 1,007 | 4 | 2 | 0.4% |
| `get_branch` | 1,000 | 9 | 1 | 0.9% |
| `request_close_issue` | 794 | 9 | 0 | 1.1% |
| `search_issues` | 739 | 1 | 3 | 0.1% |
| `merge_pr` | 638 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 637 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_job_log` | 612 | 9 | 1 | 1.5% |
| `search_code` | 504 | 0 | 2 | 0% |
| `list_workflow_runs` | 497 | 21 | 1 | 4.2% |
| `update_pr` | 462 | 26 | 0 | 5.6% |
| `get_workflow_run` | 402 | 9 | 3 | 2.2% |
| `create_sub_issue` | 370 | 14 | 2 | 3.8% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 243 | 18 | 1 | 7.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 168 | 3 | 0 | 1.8% |
| `delegate_readonly` | 150 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly_large` | 140 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `read_public_thread` | 58 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `get_issue_family` | 42 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `search_public_issues` | 13 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,665 | 73% |
| `edit` | 5,500 | 11.6% |
| `search` | 3,567 | 7.5% |
| `open` | 2,213 | 4.7% |
| `verify` | 1,552 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,057 | 41.2% |
| `conventions` | 956 | 37.3% |
| `project/conventions` | 241 | 9.4% |
| `testing` | 73 | 2.8% |
| `invariant-shape` | 69 | 2.7% |
| `object-design` | 57 | 2.2% |
| `writing/japanese` | 33 | 1.3% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `reference-repos` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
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
| 2026-12-26 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-26 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-26 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-26 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-26 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-26 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-26 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/get_issue_comments` | 220 | 935 | 4.3 | `api graphql` 715, `issue view` 220 |
| `atomaton-github-mcp/check_merge_readiness` | 80 | 826 | 10.3 | `api graphql` 134, `pr view` 114, `api repos/:repo/issues/:n/comments` 81, `api repos/:repo/actions/runs` 80, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 80, `api repos/:repo/pulls/:n/files` 80, `api repos/:repo/rules/branches/main` 43, `api repos/:repo/rules/branches/atomaton/issue-2350` 24, `api repos/:repo/collaborators/yuma-seno/permission` 16, `api repos/:repo/rules/branches/atomaton/issue-2374` 9, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue` | 113 | 574 | 5.1 | `api graphql` 461, `issue view` 113 |
| `atomaton-github-mcp/request_close_issue` | 14 | 304 | 21.7 | `api graphql` 173, `api repos/:repo/issues/:n/comments` 44, `api repos/:repo/issues/:n` 28, `issue comment` 19, `issue view` 14, `issue close` 6, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1 |
| `atomaton-github-mcp/merge_pr` | 12 | 246 | 20.5 | `api graphql` 53, `api repos/:repo/issues/:n/comments` 45, `pr view` 20, `api repos/:repo/issues/:n` 15, `workflow run` 14, `api repos/:repo/actions/runs` 12, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 12, `api repos/:repo/pulls/:n/files` 12, `api repos/:repo/rules/branches/main` 8, `issue comment` 7, `api repos/:repo/pulls` 5, `pr merge` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `api repos/:repo/rules/branches/atomaton/issue-2374` 2, `workflow view` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1, `api repos/:repo/rules/branches/atomaton/issue-2350` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 7 | 219 | 31.3 | `api graphql` 86, `api repos/:repo/issues/:n/comments` 55, `api repos/:repo/issues/:n` 27, `workflow run` 10, `issue edit` 9, `label create` 9, `api repos/:repo/collaborators/yuma-seno/permission` 7, `issue comment` 7, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_pr` | 17 | 218 | 12.8 | `api repos/:repo/issues/:n/comments` 48, `api graphql` 24, `api repos/:repo/collaborators` 16, `api repos/:repo/issues/:n` 16, `api repos/:repo/issues/comments/:n` 16, `api repos/:repo/pulls/:n/files` 16, `issue comment` 16, `pr create` 16, `run list` 16, `workflow run` 16, `api repos/:repo/pulls` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 3, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-search-mcp/search_issues` | 36 | 206 | 5.7 | `api repos/:repo/issues/:n/comments` 120, `api repos/:repo/issues` 84, `api rate_limit` 2 |
| `atomaton-github-mcp/get_job_log` | 203 | 203 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 203 |
| `atomaton-github-mcp/commit_and_push` | 37 | 183 | 4.9 | `pr list` 37, `api graphql` 28, `api repos/:repo/issues/:n/comments` 20, `api repos/:repo/pulls/:n/files` 20, `run list` 20, `workflow run` 20, `api repos/:repo/pulls` 9, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 3, `api repos/:repo/git/refs` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1 |
| `atomaton-github-mcp/create_sub_issue` | 17 | 153 | 9.0 | `api graphql` 51, `api repos/:repo/collaborators` 17, `api repos/:repo/issues/:n` 17, `api repos/:repo/issues/:n/comments` 17, `issue create` 17, `issue list` 17, `label create` 17 |
| `atomaton-github-public-mcp/read_public_thread` | 60 | 147 | 2.5 | `api repos/:repo/issues/:n` 60, `api repos/:repo/issues/:n/comments` 60, `api repos/:repo/pulls/:n/reviews` 27 |
| `atomaton-github-mcp/update_pr` | 19 | 95 | 5.0 | `api repos/:repo/collaborators` 19, `api repos/:repo/issues/:n` 19, `api repos/:repo/issues/:n/comments` 19, `pr edit` 19, `pr view` 19 |
| `atomaton-github-mcp/get_pr` | 86 | 86 | 1.0 | `pr view` 86 |
| `atomaton-github-mcp/get_workflow_run` | 38 | 76 | 2.0 | `api repos/:repo/actions/runs/:n` 38, `api repos/:repo/actions/runs/:n/jobs` 38 |
| `atomaton-github-mcp/get_pr_diff` | 50 | 50 | 1.0 | `api repos/:repo/pulls/:n` 50 |
| `atomaton-github-mcp/merge_base_into_branch` | 7 | 39 | 5.6 | `pr view` 7, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `pr list` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 17 | 34 | 2.0 | `api rate_limit` 17, `api search/issues` 17 |
| `atomaton-github-mcp/get_pr_reviews` | 32 | 32 | 1.0 | `pr view` 32 |
| `atomaton-github-mcp/list_workflow_runs` | 32 | 32 | 1.0 | `api repos/:repo/actions/runs` 17, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 10, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/get_check_runs` | 23 | 23 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/get_branch` | 14 | 14 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_prs` | 6 | 9 | 1.5 | `pr list` 6, `api graphql` 3 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 1915 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 1040 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 425 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 414 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 305 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 116 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 32 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 24 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 23 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 16 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 16 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 16 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 13 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 11 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 8 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1271 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 296 |
| Atomaton Runner | `api graphql` | 253 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 152 |
| Atomaton Runner | `run list` | 112 |
| Atomaton Runner | `pr view` | 65 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 34 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2374` | 33 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 29 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 27 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 23 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 20 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `api repos/:repo/collaborators` | 13 |
| Atomaton Runner | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` | 11 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 8 |
| Atomaton Runner | `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 5 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `issue create` | 2 |
| Atomaton Runner | `issue edit` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `issue view` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2372` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2374` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2375` | 1 |
| Atomaton Runner | `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2375/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ca3f5b4dca690a9ea18872804df71a2e18616ff7/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2380` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2375` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 526 |
| Atomaton Patrol | `api graphql` | 225 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 182 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 34 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 28 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 17 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` | 1 |
| **Atomaton Validate PR** | (all) | 128 |
| Atomaton Validate PR | `api graphql` | 20 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 10 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2374` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ca3f5b4dca690a9ea18872804df71a2e18616ff7/check-runs` | 2 |
| **Atomaton Entry** | (all) | 126 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 44 |
| Atomaton Entry | `api graphql` | 23 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 21 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |
| Atomaton Entry | `api repos/:repo/issues` | 4 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 124 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Manual Comment | `run list` | 24 |
| Atomaton Manual Comment | `api graphql` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 19 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Merge Queue** | (all) | 20 |
| Atomaton Merge Queue | `api graphql` | 2 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `pr view` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow run` | 1 |
| **Atomaton Check** | (all) | 14 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `pr view` | 2 |
| Atomaton Check | `run list` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 1 |
| **Atomaton Run Watch** | (all) | 13 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Run Watch | `run list` | 4 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |

Total: 2222 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 09:00 | 11 | 1426 | 360 | Atomaton Runner: 666, Atomaton Patrol: 672, Atomaton Validate PR: 79, Atomaton Check: 7, Atomaton New Release: 2 |
| 2026-12-26 10:00 | 7 | 781 | 198 | Atomaton Runner: 293, Atomaton Patrol: 452, Atomaton Manual Comment: 3, Atomaton Sub-Issue Closed: 31, Atomaton New Release: 2 |
| 2026-12-26 11:00 | 6 | 641 | 163 | Atomaton Patrol: 403, Atomaton New Release: 2, Atomaton Manual Comment: 236 |
| 2026-12-26 12:00 | 26 | 1944 | 465 | Atomaton Manual Comment: 331, Atomaton Patrol: 565, Atomaton Validate PR: 198, Atomaton Entry: 2, Atomaton Check: 24, Atomaton New Release: 2, Atomaton Runner: 822 |
| 2026-12-26 13:00 | 31 | 2887 | 737 | Atomaton Validate PR: 184, Atomaton Runner: 1429, Atomaton Manual Comment: 355, Atomaton Check: 19, Atomaton Patrol: 875, Atomaton New Release: 2, Atomaton Merge Queue: 20, Atomaton Entry: 3 |
| 2026-12-26 14:00 | 6 | 314 | 62 | Atomaton Run Watch: 13, Atomaton Manual Comment: 10, Atomaton Check: 0, Atomaton Entry: 123, Atomaton Runner: 142, Atomaton Patrol: 26 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 09:00 | 4832 / 5000 | 4847 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 10:00 | 4824 / 5000 | 4823 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 11:00 | 4959 / 5000 | 4949 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4757 / 5000 | 4770 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4604 / 5000 | 4746 / 5000 | 25 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4754 / 5000 | 4887 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51951153084#1** |  |  | 175 | 33 | 192 | 122 |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 73 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51951153084 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51951153084 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2374` | 4 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 3 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` | 1 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51951153084 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51951153084 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51954594568#1** |  |  | 7 | 0 |  |  |
| 51954594568 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51954594568 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51954594568 | Atomaton Check / signal-validation | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 1 |  |  |  |
| 51954594568 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51954594568 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51954594568 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51954594568 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51955002730#1** |  |  | 45 | 10 |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 2 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51955002730 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51955160763#1** |  |  | 398 | 183 | 42 | 47 |
| 51955160763 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |  |  |
| 51955160763 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51955160763 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51955160763 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 182 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api graphql` | 125 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 28 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `pr view` | 3 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / patrol | `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` | 1 |  |  |  |
| 51955160763 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51954467632#1** |  |  | 126 | 28 | 57 | 42 |
| 51954467632 | Atomaton Runner / run | `api graphql` | 22 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51954467632 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51954467632 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 6 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2374` | 6 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` | 4 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51954467632 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51954467632 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51954467632 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51955256163#1** |  |  | 7 | 1 |  |  |
| 51955256163 | Atomaton Validate PR / validate | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 2 |  |  |  |
| 51955256163 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51955256163 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51955256163 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51955256163 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51955256163 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51955299077#1** |  |  | 151 | 27 | -358 | 35 |
| 51955299077 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51955299077 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51955299077 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` | 7 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2374` | 7 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` | 4 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2375` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2375/check-runs` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2375` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51955299077 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51956025457#1** |  |  | 45 | 10 |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 2 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51956025457 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51955805408#1** |  |  | 105 | 15 | 37 | -222 |
| 51955805408 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51955805408 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` | 2 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51955805408 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51955805408 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51956806633#1** |  |  | 20 | 1 |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api graphql` | 2 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51956806633 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **51956860532#1** |  |  | 104 | 34 | 38 | 13 |
| 51956860532 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51956860532 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51956860532 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51956860532 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api graphql` | 22 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51956860532 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51956301292#1** |  |  | 107 | 15 | 31 | 20 |
| 51956301292 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51956301292 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51956301292 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2374` | 5 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` | 4 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` | 3 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/commits/ca3f5b4dca690a9ea18872804df71a2e18616ff7/check-runs` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51956301292 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51956857796#1** |  |  | 8 | 1 |  |  |
| 51956857796 | Atomaton Validate PR / validate | `api repos/:repo/commits/ca3f5b4dca690a9ea18872804df71a2e18616ff7/check-runs` | 2 |  |  |  |
| 51956857796 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51956857796 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51956857796 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51956857796 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51956857796 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51956857796 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51957026592#1** |  |  | 126 | 31 | 81 | 45 |
| 51957026592 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51957026592 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 44 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api graphql` | 23 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51957026592 | Atomaton Entry / run | `run list` | 12 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/issues` | 4 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api rate_limit` | 2 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `label create` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `pr list` | 1 |  |  |  |
| 51957026592 | Atomaton Entry / run | `workflow run` | 1 |  |  |  |
| **51957037731#1** |  |  | 10 | 2 |  |  |
| 51957037731 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51957037731 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51957037731 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51957037731 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51957037731 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51957158058#1** |  |  | 0 | 0 |  |  |
| **51958224455#1** |  |  | 13 | 4 | 2 | 2 |
| 51958224455 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51958224455 | Atomaton Run Watch / watch | `run list` | 4 |  |  |  |
| 51958224455 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |  |  |
| 51958224455 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51958224455 | Atomaton Run Watch / watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51957519673#1** |  |  | 142 | 25 | 46 | 36 |
| 51957519673 | Atomaton Runner / run | `api graphql` | 40 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 30 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51957519673 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51957519673 | Atomaton Runner / run | `label create` | 4 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/collaborators` | 3 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51957519673 | Atomaton Runner / run | `issue create` | 2 |  |  |  |
| 51957519673 | Atomaton Runner / run | `issue edit` | 2 |  |  |  |
| 51957519673 | Atomaton Runner / run | `issue list` | 2 |  |  |  |
| 51957519673 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 1 |  |  |  |
| 51957519673 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-2380` | 1 |  |  |  |
| 51957519673 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51957519673 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51958338548#1** |  |  | 10 | 2 |  |  |
| 51958338548 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51958338548 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51958338548 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51958338548 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51958338548 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51958824737#1** |  |  | 26 | 0 | 24 | 2 |
| 51958824737 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51958824737 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51958824737 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |  |  |
| 51958824737 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51958824737 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51958824737 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
