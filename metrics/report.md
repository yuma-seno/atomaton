# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,173 | 7.1% | 124 | 7,497 | 13 | 8.8 |
| Last 30 days | 6,483 | 3.9% | 106 | 7,497 | 10 | 9.7 |
| Last year | 7,585 | 4.8% | 120 | 10,246 | 10 | 10.6 |
| All time | 7,585 | 4.8% | 120 | 10,246 | 10 | 10.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 7,222 |
| `failed` | 213 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

611 sessions.

**Ran to an end without a report:** 155 of 591 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**710,704,111 tokens** over 713 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.6% of that prompt was served from cache**, over the 712 of 713 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 621,159 | 1,850,966 | 8,169,169 | 14,418,214 | 710,704,111 |
| messages per session | 95 | 135 | 279 | 592 | 60,324 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 292 | 47.8% |
| `engineer` | 216 | 35.4% |
| `atomaton` | 83 | 13.6% |
| `architect` | 20 | 3.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,566 | 243 | 95 | 3.7% |
| `read` | 6,415 | 59 | 1 | 0.9% |
| `grep` | 2,662 | 150 | 0 | 5.6% |
| `load_skill` | 1,046 | 3 | 1 | 0.3% |
| `get_job_log` | 889 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 887 | 14 | 1 | 1.6% |
| `get_issue_comments` | 738 | 6 | 1 | 0.8% |
| `get_pr` | 464 | 1 | 0 | 0.2% |
| `commit_and_push` | 451 | 32 | 3 | 7.1% |
| `get_issue` | 414 | 2 | 0 | 0.5% |
| `get_pr_diff` | 365 | 0 | 0 | 0% |
| `merge_base_into_branch` | 351 | 12 | 0 | 3.4% |
| `list_workflow_runs` | 324 | 13 | 1 | 4% |
| `edit` | 302 | 2 | 0 | 0.7% |
| `get_workflow_run` | 271 | 3 | 0 | 1.1% |
| `get_check_runs` | 226 | 9 | 0 | 4% |
| `create_pr` | 216 | 14 | 0 | 6.5% |
| `update_pr` | 207 | 1 | 0 | 0.5% |
| `search_issues` | 202 | 0 | 0 | 0% |
| `fetch` | 150 | 9 | 0 | 6% |
| `get_branch` | 132 | 0 | 1 | 0% |
| `get_pr_reviews` | 124 | 0 | 0 | 0% |
| `read_public_thread` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 116 | 1 | 0 | 0.9% |
| `merge_pr` | 87 | 1 | 0 | 1.1% |
| `create_sub_issue` | 86 | 2 | 0 | 2.3% |
| `glob` | 85 | 0 | 0 | 0% |
| `write` | 83 | 0 | 0 | 0% |
| `delegate` | 76 | 0 | 0 | 0% |
| `list_prs` | 75 | 0 | 1 | 0% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `get_issue_family` | 70 | 1 | 0 | 1.4% |
| `delegate_readonly_large` | 64 | 0 | 0 | 0% |
| `search_code` | 56 | 0 | 0 | 0% |
| `launch_sub_agent` | 53 | 2 | 0 | 3.8% |
| `create_root_issue` | 43 | 0 | 0 | 0% |
| `list_pr_review_comments` | 40 | 0 | 0 | 0% |
| `search_public_issues` | 36 | 0 | 0 | 0% |
| `list_issues` | 27 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `delegate_readonly` | 20 | 0 | 0 | 0% |
| `sync_branch` | 18 | 2 | 0 | 11.1% |
| `edit_sub_issue_body` | 11 | 0 | 0 | 0% |
| `close_sub_issue` | 9 | 1 | 0 | 11.1% |
| `reload_environment` | 7 | 5 | 0 | 71.4% |
| `search_remote_code` | 7 | 2 | 0 | 28.6% |
| `publish_draft` | 6 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,235 | 64.5% |
| `edit` | 1,462 | 22.3% |
| `open` | 450 | 6.9% |
| `search` | 218 | 3.3% |
| `verify` | 201 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 469 | 44.8% |
| `conventions` | 239 | 22.8% |
| `testing` | 151 | 14.4% |
| `object-design` | 120 | 11.5% |
| `invariant-shape` | 58 | 5.5% |
| `reference-repos` | 4 | 0.4% |
| `screenshot` | 3 | 0.3% |
| `atomaton-surface` | 1 | 0.1% |
| `diagram` | 1 | 0.1% |

## Last 30 days

2,328 sessions.

**Ran to an end without a report:** 607 of 2,267 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,383,511,797 tokens** over 2,761 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 2,736 of 2,761 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 584,387 | 2,735,451 | 9,765,436 | 35,882,108 | 3,383,511,797 |
| messages per session | 87 | 210 | 337 | 598 | 234,268 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 892 | 38.3% |
| `engineer` | 795 | 34.1% |
| `atomaton` | 534 | 22.9% |
| `architect` | 99 | 4.3% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,610 | 1,110 | 579 | 2.9% |
| `read` | 25,375 | 285 | 20 | 1.1% |
| `grep` | 12,233 | 411 | 22 | 3.4% |
| `edit` | 5,500 | 124 | 1 | 2.3% |
| `load_skill` | 2,476 | 16 | 4 | 0.6% |
| `check_merge_readiness` | 2,202 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,929 | 19 | 4 | 1% |
| `commit_and_push` | 1,581 | 118 | 5 | 7.5% |
| `get_pr` | 1,569 | 14 | 4 | 0.9% |
| `fetch` | 1,446 | 105 | 1 | 7.3% |
| `get_issue` | 1,357 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,256 | 49 | 0 | 3.9% |
| `create_pr` | 1,108 | 189 | 3 | 17.1% |
| `get_job_log` | 1,092 | 15 | 1 | 1.4% |
| `get_pr_diff` | 999 | 3 | 0 | 0.3% |
| `write` | 810 | 12 | 0 | 1.5% |
| `get_branch` | 769 | 9 | 1 | 1.2% |
| `request_close_issue` | 668 | 9 | 0 | 1.3% |
| `merge_base_into_branch` | 632 | 78 | 9 | 12.3% |
| `glob` | 618 | 3 | 1 | 0.5% |
| `search_issues` | 612 | 1 | 0 | 0.2% |
| `merge_pr` | 567 | 5 | 0 | 0.9% |
| `list` | 555 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 521 | 21 | 1 | 4% |
| `update_pr` | 513 | 26 | 0 | 5.1% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `search_code` | 391 | 0 | 2 | 0% |
| `create_sub_issue` | 363 | 14 | 2 | 3.9% |
| `delegate` | 317 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 257 | 0 | 1 | 0% |
| `launch_sub_agent` | 227 | 17 | 1 | 7.5% |
| `list_prs` | 207 | 0 | 5 | 0% |
| `delegate_large` | 165 | 3 | 0 | 1.8% |
| `delegate_readonly_large` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 127 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `search_remote_code` | 117 | 32 | 0 | 27.4% |
| `delegate_readonly` | 106 | 0 | 0 | 0% |
| `get_issue_family` | 70 | 1 | 0 | 1.4% |
| `sync_branch` | 70 | 21 | 0 | 30% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `publish_draft` | 34 | 6 | 0 | 17.6% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 16 | 0 | 1 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,393 | 70.9% |
| `edit` | 5,053 | 13.1% |
| `search` | 2,892 | 7.5% |
| `open` | 1,978 | 5.1% |
| `verify` | 1,294 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,110 | 44.8% |
| `conventions` | 964 | 38.9% |
| `testing` | 151 | 6.1% |
| `object-design` | 120 | 4.8% |
| `invariant-shape` | 87 | 3.5% |
| `web-search` | 15 | 0.6% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `pipeline-setup` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,762 sessions.

**Ran to an end without a report:** 702 of 2,686 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,677,063,711 tokens** over 3,282 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 3,255 of 3,282 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,138,778 | 11,546,188 | 73,718,100 | 4,677,063,711 |
| messages per session | 90 | 225 | 396 | 731 | 300,707 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,070 | 38.7% |
| `engineer` | 937 | 33.9% |
| `atomaton` | 647 | 23.4% |
| `architect` | 100 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 49,480 | 1,328 | 739 | 2.7% |
| `read` | 33,337 | 326 | 20 | 1% |
| `grep` | 18,200 | 542 | 46 | 3% |
| `edit` | 8,321 | 179 | 1 | 2.2% |
| `load_skill` | 2,727 | 25 | 4 | 0.9% |
| `fetch` | 2,642 | 207 | 1 | 7.8% |
| `check_merge_readiness` | 2,492 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,390 | 19 | 14 | 0.8% |
| `get_pr` | 2,033 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,859 | 132 | 5 | 7.1% |
| `get_issue` | 1,829 | 20 | 7 | 1.1% |
| `get_check_runs` | 1,712 | 67 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,348 | 258 | 3 | 19.1% |
| `get_pr_diff` | 1,185 | 6 | 0 | 0.5% |
| `get_job_log` | 1,092 | 15 | 1 | 1.4% |
| `write` | 1,065 | 15 | 0 | 1.4% |
| `get_branch` | 1,030 | 9 | 1 | 0.9% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,016 | 4 | 2 | 0.4% |
| `request_close_issue` | 825 | 10 | 0 | 1.2% |
| `search_issues` | 776 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 688 | 1 | 0 | 0.1% |
| `merge_pr` | 677 | 5 | 0 | 0.7% |
| `merge_base_into_branch` | 643 | 80 | 9 | 12.4% |
| `list_workflow_runs` | 521 | 21 | 1 | 4% |
| `search_code` | 516 | 0 | 2 | 0% |
| `update_pr` | 513 | 26 | 0 | 5.1% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `create_sub_issue` | 396 | 14 | 2 | 3.5% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 348 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 261 | 19 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 174 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly_large` | 159 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 83 | 2 | 0 | 2.4% |
| `get_issue_family` | 70 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `edit_sub_issue_body` | 16 | 0 | 1 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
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
| `other` | 35,972 | 72.7% |
| `edit` | 6,008 | 12.1% |
| `search` | 3,601 | 7.3% |
| `open` | 2,305 | 4.7% |
| `verify` | 1,594 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,178 | 40.1% |
| `conventions` | 1,044 | 35.5% |
| `project/conventions` | 241 | 8.2% |
| `testing` | 151 | 5.1% |
| `object-design` | 120 | 4.1% |
| `invariant-shape` | 87 | 3% |
| `writing/japanese` | 33 | 1.1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,968 sessions.

**Ran to an end without a report:** 702 of 2,686 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 206 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,677,063,711 tokens** over 3,282 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 3,255 of 3,282 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 643,408 | 3,138,778 | 11,546,188 | 73,718,100 | 4,677,063,711 |
| messages per session | 85 | 220 | 388 | 731 | 301,626 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,105 | 37.2% |
| `engineer` | 1,077 | 36.3% |
| `atomaton` | 672 | 22.6% |
| `architect` | 105 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 49,480 | 1,328 | 739 | 2.7% |
| `read` | 33,337 | 326 | 20 | 1% |
| `grep` | 18,200 | 542 | 46 | 3% |
| `edit` | 8,321 | 179 | 1 | 2.2% |
| `load_skill` | 2,727 | 25 | 4 | 0.9% |
| `fetch` | 2,642 | 207 | 1 | 7.8% |
| `check_merge_readiness` | 2,492 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,390 | 19 | 14 | 0.8% |
| `get_pr` | 2,033 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,859 | 132 | 5 | 7.1% |
| `get_issue` | 1,829 | 20 | 7 | 1.1% |
| `get_check_runs` | 1,712 | 67 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,348 | 258 | 3 | 19.1% |
| `get_pr_diff` | 1,185 | 6 | 0 | 0.5% |
| `get_job_log` | 1,092 | 15 | 1 | 1.4% |
| `write` | 1,065 | 15 | 0 | 1.4% |
| `get_branch` | 1,030 | 9 | 1 | 0.9% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,016 | 4 | 2 | 0.4% |
| `request_close_issue` | 825 | 10 | 0 | 1.2% |
| `search_issues` | 776 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 688 | 1 | 0 | 0.1% |
| `merge_pr` | 677 | 5 | 0 | 0.7% |
| `merge_base_into_branch` | 643 | 80 | 9 | 12.4% |
| `list_workflow_runs` | 521 | 21 | 1 | 4% |
| `search_code` | 516 | 0 | 2 | 0% |
| `update_pr` | 513 | 26 | 0 | 5.1% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `create_sub_issue` | 396 | 14 | 2 | 3.5% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 348 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 261 | 19 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 174 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly_large` | 159 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 83 | 2 | 0 | 2.4% |
| `get_issue_family` | 70 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `edit_sub_issue_body` | 16 | 0 | 1 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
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
| `other` | 35,972 | 72.7% |
| `edit` | 6,008 | 12.1% |
| `search` | 3,601 | 7.3% |
| `open` | 2,305 | 4.7% |
| `verify` | 1,594 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,178 | 40.1% |
| `conventions` | 1,044 | 35.5% |
| `project/conventions` | 241 | 8.2% |
| `testing` | 151 | 5.1% |
| `object-design` | 120 | 4.1% |
| `invariant-shape` | 87 | 3% |
| `writing/japanese` | 33 | 1.1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.3% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-30 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-30 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-30 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-30 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-30 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-30 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-30 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 229 | 2302 | 10.1 | `api graphql` 407, `pr view` 265, `api repos/:repo/issues/:n/comments` 230, `api repos/:repo/actions/runs` 229, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 229, `api repos/:repo/pulls/:n/files` 229, `api repos/:repo/rules/branches/atomaton/issue-2350` 68, `api repos/:repo/rules/branches/main` 67, `api repos/:repo/collaborators/yuma-seno/permission` 25, `api repos/:repo/rules/branches/atomaton/issue-2146` 25, `api repos/:repo/rules/branches/atomaton/issue-2286` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-1915` 8, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 6, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 6, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/rules/branches/atomaton/issue-2148` 5, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 4, `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` 4, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 4, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 4, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 4, `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` 4, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 4, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/rules/branches/atomaton/issue-2217` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/740f21b8e0a35ef5bd48818265d684f6bfef0868/check-runs` 3, `api repos/:repo/commits/7f5dd517ee835293cb557b10b21433a9b848267e/check-runs` 3, `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 3, `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` 3, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2146...740f21b8e0a35ef5bd48818265d684f6bfef0868` 3, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 3, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 3, `api repos/:repo/compare/atomaton/issue-2286...7f5dd517ee835293cb557b10b21433a9b848267e` 3, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 3, `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` 2, `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` 2, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71/check-runs` 2, `api repos/:repo/commits/4a6247270632503dab230bac80cac7de8b7ee9ac/check-runs` 2, `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/ccda33044ccb2910a2457c6caf3e68fa72a51a5f/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 2, `api repos/:repo/compare/atomaton/issue-2146...ccda33044ccb2910a2457c6caf3e68fa72a51a5f` 2, `api repos/:repo/compare/atomaton/issue-2286...4a6247270632503dab230bac80cac7de8b7ee9ac` 2, `api repos/:repo/compare/atomaton/issue-2350...18355397a94009c175d480d4b43cc09c3d345215` 2, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 2, `api repos/:repo/compare/atomaton/issue-2350...3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71` 2, `api repos/:repo/compare/atomaton/issue-2350...4b86029206b9074a85896dd7929f45ea35385a9f` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/16005d0e09bf5749ab1d63a767d0b16db897555c/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` 1, `api repos/:repo/commits/60d4e2d971c25a79c6f4387bc2c328008a380e91/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/82143bd5f0a555c7caec433d35b7a39f5238d3f5/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2146...60d4e2d971c25a79c6f4387bc2c328008a380e91` 1, `api repos/:repo/compare/atomaton/issue-2146...9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b` 1, `api repos/:repo/compare/atomaton/issue-2148...16005d0e09bf5749ab1d63a767d0b16db897555c` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2286...60be4b059dfaa0acaac1ba38494e2e681e1be5fe` 1, `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...82143bd5f0a555c7caec433d35b7a39f5238d3f5` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 356 | 1578 | 4.4 | `api graphql` 1222, `issue view` 356 |
| `atomaton-github-mcp/request_close_issue` | 44 | 1227 | 27.9 | `api graphql` 571, `api repos/:repo/issues/:n/comments` 307, `api repos/:repo/issues/:n` 92, `issue comment` 70, `issue view` 44, `run list` 32, `issue close` 28, `api repos/:repo/collaborators/yuma-seno/permission` 22, `workflow run` 17, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1 |
| `atomaton-github-mcp/merge_pr` | 48 | 1158 | 24.1 | `api graphql` 295, `api repos/:repo/issues/:n/comments` 245, `api repos/:repo/issues/:n` 92, `pr view` 55, `workflow run` 52, `api repos/:repo/actions/runs` 47, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 47, `api repos/:repo/pulls/:n/files` 47, `api repos/:repo/pulls` 30, `pr merge` 30, `api repos/:repo/collaborators/yuma-seno/permission` 25, `api repos/:repo/rules/branches/main` 17, `issue comment` 17, `api repos/:repo/rules/branches/atomaton/issue-2350` 8, `workflow view` 5, `api repos/:repo/rules/branches/atomaton/issue-2217` 4, `api repos/:repo/rules/branches/atomaton/issue-2146` 3, `api repos/:repo/rules/branches/atomaton/issue-2286` 3, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/git/refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397-2` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2438` 2, `api repos/:repo/rules/branches/atomaton/issue-1915` 2, `api repos/:repo/rules/branches/atomaton/issue-2148` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 1, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 1, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 1, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 1, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 1, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 1, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 1, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 1, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 1, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/git/refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2447` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_issue` | 176 | 886 | 5.0 | `api graphql` 710, `issue view` 176 |
| `atomaton-github-mcp/create_pr` | 56 | 776 | 13.9 | `api repos/:repo/issues/:n/comments` 165, `api graphql` 89, `api repos/:repo/collaborators` 55, `api repos/:repo/issues/:n` 55, `api repos/:repo/issues/comments/:n` 55, `api repos/:repo/pulls/:n/files` 55, `issue comment` 55, `pr create` 55, `run list` 55, `workflow run` 55, `api repos/:repo/pulls` 34, `api repos/:repo/actions/runs/:n/jobs` 14, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_job_log` | 699 | 699 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 699 |
| `atomaton-github-mcp/commit_and_push` | 113 | 571 | 5.1 | `pr list` 113, `api graphql` 89, `api repos/:repo/issues/:n/comments` 58, `api repos/:repo/pulls/:n/files` 58, `run list` 58, `workflow run` 58, `api repos/:repo/pulls` 32, `api repos/:repo/actions/runs/:n/jobs` 16, `api repos/:repo/git/refs` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 24 | 566 | 23.6 | `api graphql` 186, `api repos/:repo/issues/:n/comments` 131, `api repos/:repo/issues/:n` 62, `issue comment` 35, `workflow run` 30, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 24, `api repos/:repo/collaborators/yuma-seno/permission` 24, `issue edit` 18, `label create` 18, `workflow view` 12, `api repos/:repo/git/ref/heads/atomaton/issue-2217` 5, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 3, `run list` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2146` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2148` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-search-mcp/search_issues` | 73 | 491 | 6.7 | `api repos/:repo/issues/:n/comments` 316, `api repos/:repo/issues` 171, `api rate_limit` 4 |
| `atomaton-github-mcp/create_sub_issue` | 43 | 387 | 9.0 | `api graphql` 129, `api repos/:repo/collaborators` 43, `api repos/:repo/issues/:n` 43, `api repos/:repo/issues/:n/comments` 43, `issue create` 43, `issue list` 43, `label create` 43 |
| `atomaton-github-public-mcp/read_public_thread` | 138 | 327 | 2.4 | `api repos/:repo/issues/:n` 138, `api repos/:repo/issues/:n/comments` 138, `api repos/:repo/pulls/:n/reviews` 51 |
| `atomaton-github-mcp/update_pr` | 53 | 265 | 5.0 | `api repos/:repo/collaborators` 53, `api repos/:repo/issues/:n` 53, `api repos/:repo/issues/:n/comments` 53, `pr edit` 53, `pr view` 53 |
| `atomaton-github-mcp/merge_base_into_branch` | 30 | 178 | 5.9 | `api graphql` 42, `pr list` 23, `api repos/:repo/pulls` 18, `pr view` 17, `api repos/:repo/issues/:n/comments` 14, `api repos/:repo/pulls/:n/files` 13, `run list` 13, `workflow run` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 12, `api repos/:repo/actions/runs/:n/jobs` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2 |
| `atomaton-github-mcp/get_pr` | 174 | 174 | 1.0 | `pr view` 174 |
| `atomaton-github-mcp/get_workflow_run` | 74 | 148 | 2.0 | `api repos/:repo/actions/runs/:n` 74, `api repos/:repo/actions/runs/:n/jobs` 74 |
| `atomaton-github-mcp/get_pr_diff` | 115 | 115 | 1.0 | `api repos/:repo/pulls/:n` 115 |
| `atomaton-github-mcp/get_pr_reviews` | 89 | 89 | 1.0 | `pr view` 89 |
| `atomaton-github-public-mcp/search_public_issues` | 43 | 86 | 2.0 | `api rate_limit` 43, `api search/issues` 43 |
| `atomaton-github-mcp/get_check_runs` | 64 | 64 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2434/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2435/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2381/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2397-2/check-runs` 2, `api repos/:repo/commits/:n/check-runs` 1, `api repos/:repo/commits/0131c9ab6/check-runs` 1, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/1d7360cc7/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/32a8d2d82/check-runs` 1, `api repos/:repo/commits/32dc7fb27/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/463a803581d5be6ef6ed9ec64b15b7d3d391a034/check-runs` 1, `api repos/:repo/commits/4d693c1a1/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/68544b7a1/check-runs` 1, `api repos/:repo/commits/687afb6e/check-runs` 1, `api repos/:repo/commits/924287adb/check-runs` 1, `api repos/:repo/commits/9ff75e906d735ae5722336c5f16c6eef6b03fa52/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2217/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2396/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2410/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2422/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2436/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2438/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2444/check-runs` 1, `api repos/:repo/commits/c7f29709b/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/e44aa3cab71e1cb31b2b26d580c906168d4cbb87/check-runs` 1, `api repos/:repo/commits/e645fca0a/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1, `api repos/:repo/commits/refs/pull/:n/head/check-runs` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 53 | 53 | 1.0 | `api repos/:repo/actions/runs` 29, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 17, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3 |
| `atomaton-github-mcp/get_branch` | 38 | 38 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2350` 3, `api repos/:repo/branches/atomaton/issue-2435` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2286` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2397` 2, `api repos/:repo/branches/atomaton/issue-2410` 2, `api repos/:repo/branches/main` 2, `api repos/:repo/branches/atomaton/issue-1915` 1, `api repos/:repo/branches/atomaton/issue-2146` 1, `api repos/:repo/branches/atomaton/issue-2148` 1, `api repos/:repo/branches/atomaton/issue-2217` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2422` 1, `api repos/:repo/branches/atomaton/issue-2424` 1, `api repos/:repo/branches/atomaton/issue-2434` 1, `api repos/:repo/branches/atomaton/issue-2436` 1, `api repos/:repo/branches/atomaton/issue-2438` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/edit_sub_issue_body` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue edit` 4 |
| `atomaton-github-mcp/list_prs` | 13 | 20 | 1.5 | `pr list` 13, `api graphql` 7 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 3 | 4 | 1.3 | `issue list` 3, `api graphql` 1 |
| `atomaton-files-mcp/read` | 3534 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 2927 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 1226 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 961 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 929 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 126 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 68 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 61 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 48 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit@untrusted` | 44 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 35 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 31 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 29 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 27 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 23 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 23 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 16 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 5 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 2 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1087 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 352 |
| Atomaton Runner | `api graphql` | 242 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 107 |
| Atomaton Runner | `run list` | 81 |
| Atomaton Runner | `pr view` | 41 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 17 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 15 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2146` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `pr list` | 9 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` | 8 |
| Atomaton Runner | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2217` | 7 |
| Atomaton Runner | `workflow run` | 7 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `issue comment` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` | 4 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2435/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` | 2 |
| Atomaton Runner | `api repos/:repo/commits/0131c9ab6/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2447` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 676 |
| Atomaton Patrol | `api graphql` | 281 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 238 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 51 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 37 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 20 |
| Atomaton Patrol | `api rate_limit` | 13 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `pr view` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2217` | 1 |
| **Atomaton Validate PR** | (all) | 205 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 31 |
| Atomaton Validate PR | `pr view` | 28 |
| Atomaton Validate PR | `api graphql` | 20 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 14 |
| Atomaton Validate PR | `release download` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/812c68b36ce3e44effdb3e9af61a00ca78aa6f71...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/e44aa3cab71e1cb31b2b26d580c906168d4cbb87...d861dfc89dfc7176ed7f93f03ad26ef405da034d` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2146` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/9ff75e906d735ae5722336c5f16c6eef6b03fa52...943d576c3cb5c4ee67da1eef23271a130db99826` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/a3c99102e255d7ffabed930787035200ca597e16...ac544e9d78b38067751b8905222fcfb98e7ce858` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d607c02f360103130a5028ae6c50f87b8f456ed4...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2217` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| **Atomaton Merge Queue** | (all) | 74 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Merge Queue | `api graphql` | 10 |
| Atomaton Merge Queue | `pr view` | 8 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 5 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 3 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 3 |
| Atomaton Merge Queue | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/atomaton/issue-2146` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `pr merge` | 2 |
| Atomaton Merge Queue | `workflow run` | 2 |
| Atomaton Merge Queue | `api rate_limit` | 1 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2146...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...ac544e9d78b38067751b8905222fcfb98e7ce858` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2435` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| **Atomaton Check** | (all) | 34 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 5 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Check | `pr view` | 5 |
| Atomaton Check | `run list` | 5 |
| Atomaton Check | `workflow run` | 5 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Check | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/ac544e9d78b38067751b8905222fcfb98e7ce858/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/a3c99102e255d7ffabed930787035200ca597e16...f6950cd6e122071f024806315e3118b92408f1e8` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Manual Comment** | (all) | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 2094 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-30 08:00 | 34 | 3824 | 869 | Atomaton Runner: 2146, Atomaton Check: 54, Atomaton Patrol: 1137, Atomaton Validate PR: 203, Atomaton Manual Comment: 192, Atomaton New Release: 2, Atomaton Sub-Issue Closed: 90 |
| 2026-12-30 09:00 | 47 | 4437 | 1181 | Atomaton Validate PR: 294, Atomaton Check: 106, Atomaton Manual Comment: 280, Atomaton Runner: 2257, Atomaton Patrol: 1368, Atomaton PR Closed: 29, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton Sub-Issue Closed: 96 |
| 2026-12-30 10:00 | 32 | 3261 | 832 | Atomaton Validate PR: 209, Atomaton Check: 118, Atomaton Runner: 1808, Atomaton Patrol: 1121, Atomaton New Release: 2, Atomaton Deploy: 3 |
| 2026-12-30 11:00 | 59 | 5125 | 1111 | Atomaton Validate PR: 417, Atomaton Manual Comment: 138, Atomaton Runner: 3101, Atomaton Check: 57, Atomaton Patrol: 1338, Atomaton Merge Queue: 62, Atomaton Deploy: 10, Atomaton New Release: 2 |
| 2026-12-30 12:00 | 49 | 3739 | 933 | Atomaton Validate PR: 339, Atomaton Runner: 1845, Atomaton Check: 107, Atomaton Manual Comment: 122, Atomaton Patrol: 1246, Atomaton Merge Queue: 43, Atomaton Deploy: 7, Atomaton New Release: 4, Atomaton Deploy Entry: 1, Atomaton Update: 16, Atomaton PR Closed: 9 |
| 2026-12-30 13:00 | 18 | 1376 | 347 | Atomaton Merge Queue: 54, Atomaton Validate PR: 103, Atomaton Check: 21, Atomaton Runner: 520, Atomaton Patrol: 674, Atomaton Manual Comment: 2, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 08:00 | 4580 / 5000 | 4663 / 5000 | 28 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 09:00 | 4356 / 5000 | 4582 / 5000 | 28 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 10:00 | 4456 / 5000 | 4536 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 11:00 | 4410 / 5000 | 4627 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 12:00 | 4359 / 5000 | 4523 / 5000 | 30 / 30 | 10 / 10 | 4978 / 5000 | 4984 / 5000 |
| 2026-12-30 13:00 | 4656 / 5000 | 4653 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52754135046#1** |  |  | 4 | 0 |  |  |
| 52754135046 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/a3c99102e255d7ffabed930787035200ca597e16...f6950cd6e122071f024806315e3118b92408f1e8` | 1 |  |  |  |
| 52754135046 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 52754135046 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52754135046 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **52754168224#1** |  |  | 7 | 0 |  |  |
| 52754168224 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52754168224 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52754168224 | Atomaton Check / signal-validation | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 1 |  |  |  |
| 52754168224 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52754168224 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 52754168224 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 52754168224 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **52742772265#1** |  |  | 262 | 24 | -515 | 31 |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 151 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api graphql` | 31 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 52742772265 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 52742772265 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 3 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| 52742772265 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52754070722#1** |  |  | 50 | 10 |  |  |
| 52754070722 | Atomaton Validate PR / machinery | `api repos/:repo/compare/9ff75e906d735ae5722336c5f16c6eef6b03fa52...943d576c3cb5c4ee67da1eef23271a130db99826` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 2 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/compare/9ff75e906d735ae5722336c5f16c6eef6b03fa52...943d576c3cb5c4ee67da1eef23271a130db99826` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52754070722 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52755209599#1** |  |  | 19 | 1 |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api graphql` | 2 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 52755209599 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **52754471651#1** |  |  | 108 | 16 | 24 | 12 |
| 52754471651 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 52754471651 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 52754471651 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2146` | 5 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` | 4 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` | 3 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2435/check-runs` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52754471651 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52755288721#1** |  |  | 13 | 1 |  |  |
| 52755288721 | Atomaton Validate PR / machinery | `api repos/:repo/compare/812c68b36ce3e44effdb3e9af61a00ca78aa6f71...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 2 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `api repos/:repo/compare/812c68b36ce3e44effdb3e9af61a00ca78aa6f71...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52755288721 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52755579932#1** |  |  | 7 | 0 |  |  |
| 52755579932 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52755579932 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52755579932 | Atomaton Check / signal-validation | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |  |  |  |
| 52755579932 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52755579932 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 52755579932 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 52755579932 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **52755783013#1** |  |  | 48 | 9 |  |  |
| 52755783013 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d607c02f360103130a5028ae6c50f87b8f456ed4...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 2 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/compare/d607c02f360103130a5028ae6c50f87b8f456ed4...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2217` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52755783013 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52756297954#1** |  |  | 19 | 4 |  |  |
| 52756297954 | Atomaton Validate PR / machinery | `api repos/:repo/compare/e44aa3cab71e1cb31b2b26d580c906168d4cbb87...d861dfc89dfc7176ed7f93f03ad26ef405da034d` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 2 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/compare/e44aa3cab71e1cb31b2b26d580c906168d4cbb87...d861dfc89dfc7176ed7f93f03ad26ef405da034d` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 52756297954 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **52756565373#1** |  |  | 653 | 241 | 118 | -261 |
| 52756565373 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 40 |  |  |  |
| 52756565373 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52756565373 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52756565373 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 238 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api graphql` | 178 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 37 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `pr view` | 5 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 2 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-2217` | 1 |  |  |  |
| 52756565373 | Atomaton Patrol / dashboard | `api graphql` | 103 |  |  |  |
| 52756565373 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52756570886#1** |  |  | 2 | 0 |  |  |
| 52756570886 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52756570886 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52756178273#1** |  |  | 154 | 27 | 79 | 86 |
| 52756178273 | Atomaton Runner / run | `api graphql` | 32 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 52756178273 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52756178273 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` | 7 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2217` | 7 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` | 4 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2447` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 52756178273 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52757766692#1** |  |  | 2 | 0 |  |  |
| 52757766692 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52757766692 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **52757867217#1** |  |  | 23 | 3 |  |  |
| 52757867217 | Atomaton Validate PR / machinery | `api repos/:repo/compare/812c68b36ce3e44effdb3e9af61a00ca78aa6f71...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 2 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/compare/812c68b36ce3e44effdb3e9af61a00ca78aa6f71...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52757867217 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52758143705#1** |  |  | 35 | 4 |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api graphql` | 8 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 2 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/commits/c77eb54fd58d576dff0f9d6b8358e9691843bca3/check-runs` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/compare/atomaton/issue-2146...c77eb54fd58d576dff0f9d6b8358e9691843bca3` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/git/refs/heads/atomaton/issue-2435` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `pr merge` | 1 |  |  |  |
| 52758143705 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **52757254097#1** |  |  | 147 | 15 | 61 | -299 |
| 52757254097 | Atomaton Runner / run | `api graphql` | 57 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 36 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 52757254097 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` | 2 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52757254097 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/commits/0131c9ab6/check-runs` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 52757254097 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52758990764#1** |  |  | 0 | 0 |  |  |
| **52758140360#1** |  |  | 111 | 26 | 40 | 35 |
| 52758140360 | Atomaton Runner / run | `api graphql` | 38 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 52758140360 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52758140360 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52758140360 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52758140360 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52758140360 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| 52758140360 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **52761062303#1** |  |  | 21 | 0 | 20 | 7 |
| 52761062303 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52761062303 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52761062303 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 11 |  |  |  |
| 52761062303 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52761062303 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52761062303 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52761062303 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
