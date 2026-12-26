# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,077 | 4.7% | 97 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,169 | 4.2% | 104 | 7,497 | 10 | 9.8 |
| Last year | 7,014 | 4.8% | 118 | 10,246 | 10 | 10.7 |
| All time | 7,014 | 4.8% | 118 | 10,246 | 10 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,679 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

866 sessions.

**Ran to an end without a report:** 237 of 848 sessions whose last run the core recorded as `completed` — 27.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**973,790,775 tokens** over 1,271 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.8% of that prompt was served from cache**, over the 1,260 of 1,271 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 459,523 | 1,596,140 | 4,978,290 | 13,898,236 | 973,790,775 |
| messages per session | 81 | 146 | 293 | 592 | 73,914 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 350 | 40.4% |
| `engineer` | 290 | 33.5% |
| `atomaton` | 183 | 21.1% |
| `architect` | 43 | 5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,623 | 371 | 123 | 4.3% |
| `read` | 7,069 | 108 | 3 | 1.5% |
| `grep` | 3,387 | 240 | 4 | 7.1% |
| `check_merge_readiness` | 1,097 | 42 | 2 | 3.8% |
| `load_skill` | 912 | 13 | 2 | 1.4% |
| `get_issue_comments` | 840 | 15 | 2 | 1.8% |
| `edit` | 775 | 8 | 0 | 1% |
| `commit_and_push` | 624 | 60 | 3 | 9.6% |
| `get_pr` | 519 | 9 | 0 | 1.7% |
| `get_issue` | 507 | 5 | 0 | 1% |
| `merge_base_into_branch` | 502 | 62 | 6 | 12.4% |
| `list_workflow_runs` | 452 | 21 | 1 | 4.6% |
| `get_pr_diff` | 442 | 2 | 0 | 0.5% |
| `get_job_log` | 437 | 6 | 0 | 1.4% |
| `create_pr` | 395 | 91 | 1 | 23% |
| `get_workflow_run` | 361 | 9 | 1 | 2.5% |
| `search_issues` | 273 | 0 | 0 | 0% |
| `get_check_runs` | 255 | 13 | 0 | 5.1% |
| `update_pr` | 220 | 6 | 0 | 2.7% |
| `delegate` | 217 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 4 | 0 | 1.9% |
| `fetch` | 198 | 12 | 0 | 6.1% |
| `get_branch` | 184 | 4 | 1 | 2.2% |
| `write` | 153 | 3 | 0 | 2% |
| `merge_pr` | 145 | 1 | 0 | 0.7% |
| `glob` | 127 | 2 | 0 | 1.6% |
| `search_code` | 124 | 0 | 0 | 0% |
| `create_sub_issue` | 123 | 5 | 1 | 4.1% |
| `delegate_large` | 107 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `launch_sub_agent` | 82 | 11 | 1 | 13.4% |
| `list` | 51 | 2 | 0 | 3.9% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `get_issue_family` | 36 | 0 | 0 | 0% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `read_public_thread` | 28 | 0 | 0 | 0% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 8 | 0 | 0 | 0% |
| `search_public_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,766 | 66.9% |
| `edit` | 1,560 | 18.1% |
| `open` | 671 | 7.8% |
| `search` | 387 | 4.5% |
| `verify` | 239 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 484 | 53.1% |
| `conventions` | 245 | 26.9% |
| `testing` | 69 | 7.6% |
| `object-design` | 55 | 6% |
| `invariant-shape` | 52 | 5.7% |
| `reference-repos` | 3 | 0.3% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |

## Last 30 days

2,243 sessions.

**Ran to an end without a report:** 583 of 2,185 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,341,775,319 tokens** over 2,699 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the 2,674 of 2,699 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,043 | 2,801,899 | 9,592,390 | 35,882,108 | 3,341,775,319 |
| messages per session | 87 | 216 | 338 | 598 | 230,701 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 848 | 37.8% |
| `engineer` | 751 | 33.5% |
| `atomaton` | 546 | 24.3% |
| `architect` | 90 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,700 | 1,071 | 579 | 2.8% |
| `read` | 25,308 | 282 | 20 | 1.1% |
| `grep` | 12,592 | 398 | 26 | 3.2% |
| `edit` | 6,064 | 141 | 1 | 2.3% |
| `load_skill` | 2,232 | 14 | 4 | 0.6% |
| `check_merge_readiness` | 2,079 | 52 | 2 | 2.5% |
| `get_issue_comments` | 1,885 | 17 | 4 | 0.9% |
| `get_pr` | 1,562 | 15 | 4 | 1% |
| `fetch` | 1,529 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,516 | 122 | 5 | 8% |
| `get_issue` | 1,394 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,307 | 52 | 0 | 4% |
| `create_pr` | 1,089 | 199 | 3 | 18.3% |
| `get_pr_diff` | 982 | 3 | 0 | 0.3% |
| `write` | 850 | 13 | 0 | 1.5% |
| `get_branch` | 782 | 9 | 1 | 1.2% |
| `request_close_issue` | 680 | 8 | 0 | 1.2% |
| `glob` | 673 | 3 | 1 | 0.4% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 614 | 75 | 9 | 12.2% |
| `search_issues` | 600 | 1 | 0 | 0.2% |
| `merge_pr` | 563 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 494 | 21 | 1 | 4.3% |
| `get_job_log` | 478 | 9 | 1 | 1.9% |
| `update_pr` | 455 | 26 | 0 | 5.7% |
| `search_code` | 448 | 0 | 2 | 0% |
| `get_workflow_run` | 397 | 9 | 3 | 2.3% |
| `create_sub_issue` | 338 | 13 | 2 | 3.8% |
| `delegate` | 312 | 3 | 0 | 1% |
| `list_pr_review_comments` | 286 | 0 | 1 | 0% |
| `launch_sub_agent` | 213 | 15 | 1 | 7% |
| `list_prs` | 212 | 0 | 5 | 0% |
| `delegate_large` | 160 | 3 | 0 | 1.9% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `delegate_readonly_large` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `get_issue_family` | 36 | 0 | 0 | 0% |
| `read_public_thread` | 34 | 0 | 0 | 0% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 8 | 0 | 0 | 0% |
| `search_public_issues` | 8 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,647 | 71.4% |
| `edit` | 4,799 | 12.4% |
| `search` | 3,022 | 7.8% |
| `open` | 1,932 | 5% |
| `verify` | 1,300 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,046 | 46.9% |
| `conventions` | 950 | 42.6% |
| `invariant-shape` | 69 | 3.1% |
| `testing` | 69 | 3.1% |
| `object-design` | 55 | 2.5% |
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

2,568 sessions.

**Ran to an end without a report:** 645 of 2,497 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,479,902,696 tokens** over 3,110 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 3,083 of 3,110 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,185,897 | 11,546,188 | 73,718,100 | 4,479,902,696 |
| messages per session | 91 | 231 | 398 | 731 | 284,464 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 984 | 38.3% |
| `engineer` | 859 | 33.5% |
| `atomaton` | 626 | 24.4% |
| `architect` | 91 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,297 | 1,243 | 702 | 2.6% |
| `read` | 31,842 | 316 | 20 | 1% |
| `grep` | 17,588 | 510 | 46 | 2.9% |
| `edit` | 8,308 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `load_skill` | 2,335 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,302 | 52 | 2 | 2.3% |
| `get_issue_comments` | 2,247 | 17 | 14 | 0.8% |
| `get_pr` | 1,928 | 24 | 4 | 1.2% |
| `get_issue` | 1,761 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,725 | 132 | 5 | 7.7% |
| `get_check_runs` | 1,662 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,273 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,126 | 6 | 0 | 0.5% |
| `write` | 1,055 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `glob` | 1,006 | 4 | 2 | 0.4% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 734 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 634 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `search_code` | 500 | 0 | 2 | 0% |
| `list_workflow_runs` | 494 | 21 | 1 | 4.3% |
| `get_job_log` | 478 | 9 | 1 | 1.9% |
| `update_pr` | 455 | 26 | 0 | 5.7% |
| `get_workflow_run` | 397 | 9 | 3 | 2.3% |
| `create_sub_issue` | 360 | 13 | 2 | 3.6% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_prs` | 280 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 168 | 3 | 0 | 1.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 146 | 0 | 0 | 0% |
| `delegate_readonly_large` | 140 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `get_issue_family` | 36 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `read_public_thread` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 8 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `search_public_issues` | 8 | 0 | 0 | 0% |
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
| `other` | 34,514 | 73% |
| `edit` | 5,472 | 11.6% |
| `search` | 3,559 | 7.5% |
| `open` | 2,205 | 4.7% |
| `verify` | 1,547 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,046 | 41.1% |
| `conventions` | 952 | 37.4% |
| `project/conventions` | 241 | 9.5% |
| `invariant-shape` | 69 | 2.7% |
| `testing` | 69 | 2.7% |
| `object-design` | 55 | 2.2% |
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

2,718 sessions.

**Ran to an end without a report:** 645 of 2,497 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 150 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,479,902,696 tokens** over 3,110 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 3,083 of 3,110 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,185,897 | 11,546,188 | 73,718,100 | 4,479,902,696 |
| messages per session | 87 | 227 | 396 | 731 | 285,140 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 999 | 36.8% |
| `engineer` | 968 | 35.6% |
| `atomaton` | 650 | 23.9% |
| `architect` | 92 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,297 | 1,243 | 702 | 2.6% |
| `read` | 31,842 | 316 | 20 | 1% |
| `grep` | 17,588 | 510 | 46 | 2.9% |
| `edit` | 8,308 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `load_skill` | 2,335 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,302 | 52 | 2 | 2.3% |
| `get_issue_comments` | 2,247 | 17 | 14 | 0.8% |
| `get_pr` | 1,928 | 24 | 4 | 1.2% |
| `get_issue` | 1,761 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,725 | 132 | 5 | 7.7% |
| `get_check_runs` | 1,662 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,273 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,126 | 6 | 0 | 0.5% |
| `write` | 1,055 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `glob` | 1,006 | 4 | 2 | 0.4% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 734 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 634 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `search_code` | 500 | 0 | 2 | 0% |
| `list_workflow_runs` | 494 | 21 | 1 | 4.3% |
| `get_job_log` | 478 | 9 | 1 | 1.9% |
| `update_pr` | 455 | 26 | 0 | 5.7% |
| `get_workflow_run` | 397 | 9 | 3 | 2.3% |
| `create_sub_issue` | 360 | 13 | 2 | 3.6% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_prs` | 280 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 168 | 3 | 0 | 1.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 146 | 0 | 0 | 0% |
| `delegate_readonly_large` | 140 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `get_issue_family` | 36 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `read_public_thread` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 8 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `search_public_issues` | 8 | 0 | 0 | 0% |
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
| `other` | 34,514 | 73% |
| `edit` | 5,472 | 11.6% |
| `search` | 3,559 | 7.5% |
| `open` | 2,205 | 4.7% |
| `verify` | 1,547 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,046 | 41.1% |
| `conventions` | 952 | 37.4% |
| `project/conventions` | 241 | 9.5% |
| `invariant-shape` | 69 | 2.7% |
| `testing` | 69 | 2.7% |
| `object-design` | 55 | 2.2% |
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
| `atomaton-github-mcp/get_issue_comments` | 200 | 827 | 4.1 | `api graphql` 627, `issue view` 200 |
| `atomaton-github-mcp/check_merge_readiness` | 64 | 666 | 10.4 | `api graphql` 102, `pr view` 98, `api repos/:repo/issues/:n/comments` 65, `api repos/:repo/actions/runs` 64, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 64, `api repos/:repo/pulls/:n/files` 64, `api repos/:repo/rules/branches/main` 43, `api repos/:repo/rules/branches/atomaton/issue-2350` 17, `api repos/:repo/collaborators/yuma-seno/permission` 16, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue` | 107 | 542 | 5.1 | `api graphql` 435, `issue view` 107 |
| `atomaton-github-mcp/request_close_issue` | 13 | 284 | 21.8 | `api graphql` 164, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/issues/:n` 27, `issue comment` 17, `issue view` 13, `issue close` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1 |
| `atomaton-github-mcp/create_pr` | 14 | 173 | 12.4 | `api repos/:repo/issues/:n/comments` 39, `api graphql` 18, `api repos/:repo/collaborators` 13, `api repos/:repo/issues/:n` 13, `api repos/:repo/issues/comments/:n` 13, `api repos/:repo/pulls/:n/files` 13, `issue comment` 13, `pr create` 13, `run list` 13, `workflow run` 13, `api repos/:repo/pulls` 5, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/merge_pr` | 9 | 169 | 18.8 | `api graphql` 33, `api repos/:repo/issues/:n/comments` 28, `pr view` 17, `workflow run` 11, `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 9, `api repos/:repo/pulls/:n/files` 9, `api repos/:repo/issues/:n` 8, `api repos/:repo/rules/branches/main` 8, `issue comment` 6, `api repos/:repo/pulls` 3, `pr merge` 3, `workflow view` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/commit_and_push` | 30 | 143 | 4.8 | `pr list` 30, `api graphql` 21, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/pulls/:n/files` 16, `run list` 16, `workflow run` 16, `api repos/:repo/pulls` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 2, `api repos/:repo/git/refs` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1 |
| `atomaton-search-mcp/search_issues` | 24 | 137 | 5.7 | `api repos/:repo/issues/:n/comments` 88, `api repos/:repo/issues` 48, `api rate_limit` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 4 | 134 | 33.5 | `api graphql` 54, `api repos/:repo/issues/:n/comments` 32, `api repos/:repo/issues/:n` 16, `workflow run` 6, `issue comment` 5, `issue edit` 5, `label create` 5, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 1, `workflow view` 1 |
| `atomaton-github-mcp/get_job_log` | 111 | 111 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 111 |
| `atomaton-github-mcp/create_sub_issue` | 11 | 99 | 9.0 | `api graphql` 33, `api repos/:repo/collaborators` 11, `api repos/:repo/issues/:n` 11, `api repos/:repo/issues/:n/comments` 11, `issue create` 11, `issue list` 11, `label create` 11 |
| `atomaton-github-public-mcp/read_public_thread` | 34 | 80 | 2.4 | `api repos/:repo/issues/:n` 34, `api repos/:repo/issues/:n/comments` 34, `api repos/:repo/pulls/:n/reviews` 12 |
| `atomaton-github-mcp/get_pr` | 77 | 77 | 1.0 | `pr view` 77 |
| `atomaton-github-mcp/update_pr` | 15 | 75 | 5.0 | `api repos/:repo/collaborators` 15, `api repos/:repo/issues/:n` 15, `api repos/:repo/issues/:n/comments` 15, `pr edit` 15, `pr view` 15 |
| `atomaton-github-mcp/get_workflow_run` | 33 | 66 | 2.0 | `api repos/:repo/actions/runs/:n` 33, `api repos/:repo/actions/runs/:n/jobs` 33 |
| `atomaton-github-mcp/get_pr_diff` | 46 | 46 | 1.0 | `api repos/:repo/pulls/:n` 46 |
| `atomaton-github-mcp/merge_base_into_branch` | 7 | 39 | 5.6 | `pr view` 7, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `pr list` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/list_workflow_runs` | 29 | 29 | 1.0 | `api repos/:repo/actions/runs` 16, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 28 | 28 | 1.0 | `pr view` 28 |
| `atomaton-github-mcp/get_check_runs` | 18 | 18 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-public-mcp/search_public_issues` | 7 | 14 | 2.0 | `api rate_limit` 7, `api search/issues` 7 |
| `atomaton-github-mcp/get_branch` | 10 | 10 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 5 | 7 | 1.4 | `pr list` 5, `api graphql` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 1728 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 849 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 394 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 338 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 236 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 114 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 28 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 20 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 18 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 16 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 13 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 12 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 9 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 8 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 7 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 484 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 113 |
| Atomaton Runner | `api graphql` | 88 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 57 |
| Atomaton Runner | `run list` | 40 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 31 |
| Atomaton Runner | `pr view` | 26 |
| Atomaton Runner | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 15 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 7 |
| Atomaton Runner | `api rate_limit` | 6 |
| Atomaton Runner | `api repos/:repo/collaborators` | 4 |
| Atomaton Runner | `pr list` | 4 |
| Atomaton Runner | `workflow run` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2370/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 390 |
| Atomaton Patrol | `api graphql` | 195 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 108 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 15 |
| Atomaton Patrol | `run list` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 81 |
| Atomaton Validate PR | `api graphql` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 3 |
| Atomaton Validate PR | `release download` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 2 |
| Atomaton Validate PR | `workflow run` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Check** | (all) | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |

Total: 964 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 04:00 | 34 | 1135 | 276 | Atomaton Manual Comment: 42, Atomaton Sub-Issue Closed: 24, Atomaton Patrol: 664, Atomaton Check: 31, Atomaton Validate PR: 122, Atomaton Runner: 189, Atomaton PR Closed: 21, Atomaton Update: 17, Atomaton Deploy: 20, Atomaton Deploy Entry: 3, Atomaton New Release: 2 |
| 2026-12-26 05:00 | 22 | 2172 | 379 | Atomaton Validate PR: 82, Atomaton Patrol: 584, Atomaton PR Entry: 4, Atomaton Check: 13, Atomaton Deploy Entry: 1, Atomaton PR Closed: 7, Atomaton Manual Comment: 38, Atomaton New Release: 2, Atomaton Deploy: 4, Atomaton Runner: 1437 |
| 2026-12-26 06:00 | 11 | 1240 | 343 | Atomaton Validate PR: 39, Atomaton Patrol: 493, Atomaton Manual Comment: 505, Atomaton New Release: 2, Atomaton Runner: 201 |
| 2026-12-26 07:00 | 14 | 1195 | 265 | Atomaton Manual Comment: 437, Atomaton Patrol: 410, Atomaton PR Closed: 14, Atomaton Sub-Issue Closed: 127, Atomaton Runner: 192, Atomaton New Release: 2, Atomaton Validate PR: 13, Atomaton Check: 0 |
| 2026-12-26 08:00 | 13 | 1220 | 321 | Atomaton Validate PR: 135, Atomaton Check: 14, Atomaton Patrol: 582, Atomaton Runner: 485, Atomaton New Release: 2, Atomaton Manual Comment: 2 |
| 2026-12-26 09:00 | 2 | 302 | 38 | Atomaton Runner: 183, Atomaton Patrol: 119 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 04:00 | 4843 / 5000 | 4813 / 5000 | 30 / 30 | 10 / 10 | 4942 / 5000 | 4899 / 5000 |
| 2026-12-26 05:00 | 4792 / 5000 | 4832 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 06:00 | 4860 / 5000 | 4855 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 07:00 | 4836 / 5000 | 4804 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 08:00 | 4885 / 5000 | 4896 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 09:00 | 4832 / 5000 | 4847 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51914267630#1** |  |  | 207 | 23 | 44 | 53 |
| 51914267630 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51914267630 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 79 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api graphql` | 57 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `run list` | 9 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `issue view` | 5 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 3 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `pr list` | 2 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `pr create` | 1 |  |  |  |
| 51914267630 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51914538383#1** |  |  | 85 | 7 |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 4 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 3 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `api graphql` | 34 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `run list` | 4 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51914538383 | Atomaton Sub-Issue Closed / aggregate | `issue comment` | 1 |  |  |  |
| **51914501554#1** |  |  | 17 | 2 |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` | 1 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-2352` | 1 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| 51914501554 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51916270055#1** |  |  | 161 | 73 | 10 | 7 |
| 51916270055 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51916270055 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51916270055 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51916270055 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51916270055 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 75 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api graphql` | 41 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 11 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51916270055 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51916270055 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51917987085#1** |  |  | 13 | 1 |  |  |
| 51917987085 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...e53d9dad01a690ee4b87f3c59dcf332e15593178` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 2 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...e53d9dad01a690ee4b87f3c59dcf332e15593178` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51917987085 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51918211135#1** |  |  | 7 | 0 |  |  |
| 51918211135 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51918211135 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51918211135 | Atomaton Check / signal-validation | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 1 |  |  |  |
| 51918211135 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51918211135 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51918211135 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51918211135 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51919393809#1** |  |  | 54 | 8 |  |  |
| 51919393809 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...e53d9dad01a690ee4b87f3c59dcf332e15593178` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 2 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...e53d9dad01a690ee4b87f3c59dcf332e15593178` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51919393809 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51919917874#1** |  |  | 311 | 93 | -77 | -79 |
| 51919917874 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 9 |  |  |  |
| 51919917874 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51919917874 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51919917874 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 95 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api graphql` | 55 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 11 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `run list` | 5 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 2 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51919917874 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51919917874 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51919990874#1** |  |  | 2 | 0 |  |  |
| 51919990874 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51919990874 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51919722291#1** |  |  | 184 | 38 | -70 | -69 |
| 51919722291 | Atomaton Runner / run | `api graphql` | 52 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51919722291 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51919722291 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 6 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 6 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 4 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` | 4 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51919722291 | Atomaton Runner / run | `issue view` | 4 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51919722291 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51919722291 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51919722291 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51922521331#1** |  |  | 271 | 106 | 25 | 35 |
| 51922521331 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51922521331 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51922521331 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51922521331 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 108 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api graphql` | 96 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 17 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `run list` | 12 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 10 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51922521331 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51922782177#1** |  |  | 13 | 1 |  |  |
| 51922782177 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 2 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51922782177 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51920617343#1** |  |  | 170 | 36 | 36 | 42 |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 59 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51920617343 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51920617343 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 3 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` | 1 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51920617343 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51920617343 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51923047827#1** |  |  | 7 | 0 |  |  |
| 51923047827 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51923047827 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51923047827 | Atomaton Check / signal-validation | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 1 |  |  |  |
| 51923047827 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51923047827 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51923047827 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51923047827 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51922941694#1** |  |  | 131 | 29 | 27 | 13 |
| 51922941694 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51922941694 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51922941694 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 6 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 5 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` | 3 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2370/check-runs` | 1 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51922941694 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51922941694 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51922941694 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51923705237#1** |  |  | 12 | 1 |  |  |
| 51923705237 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 2 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51923705237 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51924484997#1** |  |  | 56 | 9 |  |  |
| 51924484997 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 2 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...391b0d7331661ce0a08c1c7c3ca3817342169359` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51924484997 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51924721326#1** |  |  | 2 | 0 |  |  |
| 51924721326 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51924721326 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51924782215#1** |  |  | 183 | 38 | 31 | 14 |
| 51924782215 | Atomaton Runner / run | `api graphql` | 34 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 31 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51924782215 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51924782215 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` | 6 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 6 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` | 4 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51924782215 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51924782215 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51924782215 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51926105261#1** |  |  | 119 | 0 | 15 | 22 |
| 51926105261 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51926105261 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 12 |  |  |  |
| 51926105261 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51926105261 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51926105261 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51926105261 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51926105261 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
