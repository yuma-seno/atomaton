# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,919 | 4.9% | 94 | 4,724 | 8 | 9.0 |
| Last 30 days | 6,009 | 4.3% | 101 | 5,108 | 9 | 9.8 |
| Last year | 6,854 | 4.8% | 117 | 10,246 | 10 | 10.8 |
| All time | 6,854 | 4.8% | 117 | 10,246 | 10 | 10.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,523 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

835 sessions.

**Ran to an end without a report:** 237 of 819 sessions whose last run the core recorded as `completed` — 28.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**961,151,396 tokens** over 1,260 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90% of that prompt was served from cache**, over the 1,248 of 1,260 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 453,641 | 1,596,140 | 4,978,290 | 13,898,236 | 961,151,396 |
| messages per session | 79 | 149 | 293 | 577 | 70,796 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 326 | 39% |
| `engineer` | 284 | 34% |
| `atomaton` | 184 | 22% |
| `architect` | 41 | 4.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,504 | 365 | 123 | 4.3% |
| `read` | 6,302 | 104 | 3 | 1.7% |
| `grep` | 3,318 | 240 | 4 | 7.2% |
| `check_merge_readiness` | 1,085 | 42 | 2 | 3.9% |
| `load_skill` | 818 | 13 | 2 | 1.6% |
| `get_issue_comments` | 812 | 15 | 2 | 1.8% |
| `edit` | 757 | 8 | 0 | 1.1% |
| `commit_and_push` | 617 | 60 | 3 | 9.7% |
| `merge_base_into_branch` | 502 | 62 | 6 | 12.4% |
| `get_pr` | 495 | 9 | 0 | 1.8% |
| `get_issue` | 494 | 5 | 0 | 1% |
| `list_workflow_runs` | 448 | 21 | 1 | 4.7% |
| `get_pr_diff` | 422 | 2 | 0 | 0.5% |
| `get_job_log` | 406 | 6 | 0 | 1.5% |
| `create_pr` | 394 | 91 | 1 | 23.1% |
| `get_workflow_run` | 357 | 9 | 1 | 2.5% |
| `search_issues` | 268 | 0 | 0 | 0% |
| `get_check_runs` | 251 | 13 | 0 | 5.2% |
| `delegate` | 217 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 4 | 0 | 1.9% |
| `update_pr` | 214 | 6 | 0 | 2.8% |
| `fetch` | 198 | 12 | 0 | 6.1% |
| `get_branch` | 184 | 4 | 1 | 2.2% |
| `write` | 153 | 3 | 0 | 2% |
| `merge_pr` | 145 | 1 | 0 | 0.7% |
| `glob` | 126 | 2 | 0 | 1.6% |
| `create_sub_issue` | 121 | 5 | 1 | 4.1% |
| `search_code` | 107 | 0 | 0 | 0% |
| `delegate_large` | 103 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 87 | 0 | 1 | 0% |
| `launch_sub_agent` | 82 | 11 | 1 | 13.4% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `get_pr_reviews` | 71 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `list_pr_review_comments` | 25 | 0 | 1 | 0% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `read_public_thread` | 12 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `search_public_issues` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,673 | 66.7% |
| `edit` | 1,543 | 18.1% |
| `open` | 662 | 7.8% |
| `search` | 387 | 4.6% |
| `verify` | 239 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 465 | 56.8% |
| `conventions` | 226 | 27.6% |
| `testing` | 51 | 6.2% |
| `object-design` | 37 | 4.5% |
| `invariant-shape` | 33 | 4% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |

## Last 30 days

2,210 sessions.

**Ran to an end without a report:** 583 of 2,154 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,328,824,966 tokens** over 2,686 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.3% of that prompt was served from cache**, over the 2,661 of 2,686 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,094 | 2,803,923 | 9,592,390 | 35,882,108 | 3,328,824,966 |
| messages per session | 87 | 216 | 338 | 598 | 227,542 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 824 | 37.3% |
| `engineer` | 745 | 33.7% |
| `atomaton` | 546 | 24.7% |
| `architect` | 87 | 3.9% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,581 | 1,065 | 579 | 2.8% |
| `read` | 24,533 | 278 | 20 | 1.1% |
| `grep` | 12,518 | 398 | 26 | 3.2% |
| `edit` | 6,046 | 141 | 1 | 2.3% |
| `load_skill` | 2,137 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,067 | 52 | 2 | 2.5% |
| `get_issue_comments` | 1,857 | 17 | 4 | 0.9% |
| `get_pr` | 1,538 | 15 | 4 | 1% |
| `fetch` | 1,529 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,509 | 122 | 5 | 8.1% |
| `get_issue` | 1,381 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,303 | 52 | 0 | 4% |
| `create_pr` | 1,088 | 199 | 3 | 18.3% |
| `get_pr_diff` | 962 | 3 | 0 | 0.3% |
| `write` | 850 | 13 | 0 | 1.5% |
| `get_branch` | 782 | 9 | 1 | 1.2% |
| `request_close_issue` | 680 | 8 | 0 | 1.2% |
| `glob` | 672 | 3 | 1 | 0.4% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 614 | 75 | 9 | 12.2% |
| `search_issues` | 594 | 1 | 0 | 0.2% |
| `merge_pr` | 563 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 522 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 490 | 21 | 1 | 4.3% |
| `update_pr` | 449 | 26 | 0 | 5.8% |
| `get_job_log` | 447 | 9 | 1 | 2% |
| `search_code` | 431 | 0 | 2 | 0% |
| `get_workflow_run` | 393 | 9 | 3 | 2.3% |
| `create_sub_issue` | 336 | 13 | 2 | 3.9% |
| `delegate` | 312 | 3 | 0 | 1% |
| `list_pr_review_comments` | 269 | 0 | 1 | 0% |
| `launch_sub_agent` | 213 | 15 | 1 | 7% |
| `list_prs` | 211 | 0 | 5 | 0% |
| `delegate_large` | 156 | 3 | 0 | 1.9% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 115 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 18 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `search_public_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,554 | 71.4% |
| `edit` | 4,782 | 12.4% |
| `search` | 3,022 | 7.8% |
| `open` | 1,923 | 5% |
| `verify` | 1,300 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,026 | 48% |
| `conventions` | 931 | 43.6% |
| `testing` | 51 | 2.4% |
| `invariant-shape` | 50 | 2.3% |
| `object-design` | 37 | 1.7% |
| `web-search` | 16 | 0.7% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,535 sessions.

**Ran to an end without a report:** 645 of 2,466 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,466,952,343 tokens** over 3,097 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 3,070 of 3,097 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,836 | 3,186,395 | 11,772,980 | 73,718,100 | 4,466,952,343 |
| messages per session | 91 | 232 | 398 | 731 | 281,305 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 960 | 37.9% |
| `engineer` | 853 | 33.6% |
| `atomaton` | 626 | 24.7% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,178 | 1,237 | 702 | 2.6% |
| `read` | 31,067 | 312 | 20 | 1% |
| `grep` | 17,514 | 510 | 46 | 2.9% |
| `edit` | 8,290 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,290 | 52 | 2 | 2.3% |
| `load_skill` | 2,240 | 23 | 4 | 1% |
| `get_issue_comments` | 2,219 | 17 | 14 | 0.8% |
| `get_pr` | 1,904 | 24 | 4 | 1.3% |
| `get_issue` | 1,748 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,718 | 132 | 5 | 7.7% |
| `get_check_runs` | 1,658 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,272 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,106 | 6 | 0 | 0.5% |
| `write` | 1,055 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `glob` | 1,005 | 4 | 2 | 0.4% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 728 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 615 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 490 | 21 | 1 | 4.3% |
| `search_code` | 483 | 0 | 2 | 0% |
| `update_pr` | 449 | 26 | 0 | 5.8% |
| `get_job_log` | 447 | 9 | 1 | 2% |
| `get_workflow_run` | 393 | 9 | 3 | 2.3% |
| `create_sub_issue` | 358 | 13 | 2 | 3.6% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 338 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 164 | 3 | 0 | 1.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 18 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `search_public_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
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
| `other` | 34,421 | 73% |
| `edit` | 5,455 | 11.6% |
| `search` | 3,559 | 7.5% |
| `open` | 2,196 | 4.7% |
| `verify` | 1,547 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,026 | 41.9% |
| `conventions` | 933 | 38.1% |
| `project/conventions` | 241 | 9.8% |
| `testing` | 51 | 2.1% |
| `invariant-shape` | 50 | 2% |
| `object-design` | 37 | 1.5% |
| `writing/japanese` | 33 | 1.3% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `reference-repos` | 6 | 0.2% |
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

2,677 sessions.

**Ran to an end without a report:** 645 of 2,466 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 142 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,466,952,343 tokens** over 3,097 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 3,070 of 3,097 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,836 | 3,186,395 | 11,772,980 | 73,718,100 | 4,466,952,343 |
| messages per session | 86 | 228 | 397 | 731 | 281,954 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 974 | 36.4% |
| `engineer` | 956 | 35.7% |
| `atomaton` | 650 | 24.3% |
| `architect` | 88 | 3.3% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,178 | 1,237 | 702 | 2.6% |
| `read` | 31,067 | 312 | 20 | 1% |
| `grep` | 17,514 | 510 | 46 | 2.9% |
| `edit` | 8,290 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,290 | 52 | 2 | 2.3% |
| `load_skill` | 2,240 | 23 | 4 | 1% |
| `get_issue_comments` | 2,219 | 17 | 14 | 0.8% |
| `get_pr` | 1,904 | 24 | 4 | 1.3% |
| `get_issue` | 1,748 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,718 | 132 | 5 | 7.7% |
| `get_check_runs` | 1,658 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,272 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,106 | 6 | 0 | 0.5% |
| `write` | 1,055 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `glob` | 1,005 | 4 | 2 | 0.4% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 728 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 615 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 490 | 21 | 1 | 4.3% |
| `search_code` | 483 | 0 | 2 | 0% |
| `update_pr` | 449 | 26 | 0 | 5.8% |
| `get_job_log` | 447 | 9 | 1 | 2% |
| `get_workflow_run` | 393 | 9 | 3 | 2.3% |
| `create_sub_issue` | 358 | 13 | 2 | 3.6% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 338 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 164 | 3 | 0 | 1.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 18 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `search_public_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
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
| `other` | 34,421 | 73% |
| `edit` | 5,455 | 11.6% |
| `search` | 3,559 | 7.5% |
| `open` | 2,196 | 4.7% |
| `verify` | 1,547 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,026 | 41.9% |
| `conventions` | 933 | 38.1% |
| `project/conventions` | 241 | 9.8% |
| `testing` | 51 | 2.1% |
| `invariant-shape` | 50 | 2% |
| `object-design` | 37 | 1.5% |
| `writing/japanese` | 33 | 1.3% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `reference-repos` | 6 | 0.2% |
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
| `atomaton-github-mcp/check_merge_readiness` | 55 | 574 | 10.4 | `pr view` 89, `api graphql` 84, `api repos/:repo/issues/:n/comments` 56, `api repos/:repo/actions/runs` 55, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 55, `api repos/:repo/pulls/:n/files` 55, `api repos/:repo/rules/branches/main` 43, `api repos/:repo/collaborators/yuma-seno/permission` 14, `api repos/:repo/rules/branches/atomaton/issue-2350` 8, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 107 | 435 | 4.1 | `api graphql` 328, `issue view` 107 |
| `atomaton-github-mcp/get_issue` | 59 | 296 | 5.0 | `api graphql` 237, `issue view` 59 |
| `atomaton-github-mcp/request_close_issue` | 13 | 284 | 21.8 | `api graphql` 164, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/issues/:n` 27, `issue comment` 17, `issue view` 13, `issue close` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1 |
| `atomaton-github-mcp/merge_pr` | 9 | 169 | 18.8 | `api graphql` 33, `api repos/:repo/issues/:n/comments` 28, `pr view` 17, `workflow run` 11, `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 9, `api repos/:repo/pulls/:n/files` 9, `api repos/:repo/issues/:n` 8, `api repos/:repo/rules/branches/main` 8, `issue comment` 6, `api repos/:repo/pulls` 3, `pr merge` 3, `workflow view` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/create_pr` | 13 | 158 | 12.2 | `api repos/:repo/issues/:n/comments` 36, `api graphql` 16, `api repos/:repo/collaborators` 12, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/comments/:n` 12, `api repos/:repo/pulls/:n/files` 12, `issue comment` 12, `pr create` 12, `run list` 12, `workflow run` 12, `api repos/:repo/pulls` 4, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 4 | 134 | 33.5 | `api graphql` 54, `api repos/:repo/issues/:n/comments` 32, `api repos/:repo/issues/:n` 16, `workflow run` 6, `issue comment` 5, `issue edit` 5, `label create` 5, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 1, `workflow view` 1 |
| `atomaton-github-mcp/commit_and_push` | 27 | 127 | 4.7 | `pr list` 27, `api graphql` 19, `api repos/:repo/issues/:n/comments` 14, `api repos/:repo/pulls/:n/files` 14, `run list` 14, `workflow run` 14, `api repos/:repo/pulls` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/refs` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1 |
| `atomaton-search-mcp/search_issues` | 17 | 122 | 7.2 | `api repos/:repo/issues/:n/comments` 80, `api repos/:repo/issues` 41, `api rate_limit` 1 |
| `atomaton-github-mcp/create_sub_issue` | 9 | 81 | 9.0 | `api graphql` 27, `api repos/:repo/collaborators` 9, `api repos/:repo/issues/:n` 9, `api repos/:repo/issues/:n/comments` 9, `issue create` 9, `issue list` 9, `label create` 9 |
| `atomaton-github-mcp/get_job_log` | 76 | 76 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 76 |
| `atomaton-github-mcp/update_pr` | 13 | 65 | 5.0 | `api repos/:repo/collaborators` 13, `api repos/:repo/issues/:n` 13, `api repos/:repo/issues/:n/comments` 13, `pr edit` 13, `pr view` 13 |
| `atomaton-github-mcp/get_workflow_run` | 30 | 60 | 2.0 | `api repos/:repo/actions/runs/:n` 30, `api repos/:repo/actions/runs/:n/jobs` 30 |
| `atomaton-github-mcp/get_pr` | 55 | 55 | 1.0 | `pr view` 55 |
| `atomaton-github-mcp/merge_base_into_branch` | 7 | 39 | 5.6 | `pr view` 7, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `pr list` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-mcp/get_pr_diff` | 33 | 33 | 1.0 | `api repos/:repo/pulls/:n` 33 |
| `atomaton-github-mcp/list_workflow_runs` | 26 | 26 | 1.0 | `api repos/:repo/actions/runs` 13, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_pr_reviews` | 15 | 15 | 1.0 | `pr view` 15 |
| `atomaton-github-public-mcp/read_public_thread` | 5 | 15 | 3.0 | `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/reviews` 5 |
| `atomaton-github-mcp/get_check_runs` | 14 | 14 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 3, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 10 | 10 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 10 | 10 | 1.0 | `api repos/:repo/pulls/:n/comments` 10 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 986 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 729 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 258 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 195 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 114 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 106 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 25 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 17 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 16 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 12 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 9 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 8 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 7 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 7 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 339 |
| Atomaton Patrol | `api graphql` | 167 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 107 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 51 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `pr view` | 6 |
| Atomaton Validate PR | `api graphql` | 5 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `workflow run` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/67f2bc8995340b08f0fd7505e8b3f64275bc9a39/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d48a238522dbb27c0e15ce5fa71a53489ef5b5bf/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Manual Comment** | (all) | 15 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 410 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 22:00 | 22 | 894 | 259 | Atomaton Patrol: 576, Atomaton New Release: 2, Atomaton Manual Comment: 28, Atomaton Validate PR: 123, Atomaton PR Closed: 10, Atomaton Check: 14, Atomaton Deploy: 11, Atomaton Deploy Entry: 1, Atomaton Runner: 113, Atomaton Update: 16 |
| 2026-12-25 23:00 | 12 | 888 | 253 | Atomaton Validate PR: 77, Atomaton PR Closed: 7, Atomaton Check: 13, Atomaton Deploy: 4, Atomaton Runner: 205, Atomaton Deploy Entry: 1, Atomaton Patrol: 579, Atomaton New Release: 2 |
| 2026-12-26 00:00 | 6 | 1256 | 291 | Atomaton Patrol: 555, Atomaton Runner: 697, Atomaton Validate PR: 2, Atomaton New Release: 2 |
| 2026-12-26 01:00 | 6 | 594 | 206 | Atomaton Validate PR: 36, Atomaton Patrol: 549, Atomaton Check: 7, Atomaton New Release: 2 |
| 2026-12-26 02:00 | 4 | 1092 | 223 | Atomaton Runner: 551, Atomaton Patrol: 539, Atomaton New Release: 2 |
| 2026-12-26 03:00 | 8 | 410 | 111 | Atomaton Patrol: 339, Atomaton Manual Comment: 15, Atomaton Validate PR: 51, Atomaton New Release: 2, Atomaton Entry: 3 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 22:00 | 4862 / 5000 | 4894 / 5000 | 30 / 30 | 10 / 10 | 4933 / 5000 | 4957 / 5000 |
| 2026-12-25 23:00 | 4851 / 5000 | 4876 / 5000 | 30 / 30 | 10 / 10 | 4827 / 5000 | 4973 / 5000 |
| 2026-12-26 00:00 | 4953 / 5000 | 4887 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 01:00 | 4957 / 5000 | 4866 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 02:00 | 4957 / 5000 | 4898 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 03:00 | 4949 / 5000 | 4916 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51872185653#1** |  |  | 13 | 1 |  |  |
| 51872185653 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 2 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51872185653 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51869346133#1** |  |  | 216 | 41 | 30 | 75 |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 70 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api graphql` | 49 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51869346133 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51869346133 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51869346133 | Atomaton Runner / run | `issue view` | 7 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 3 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 1 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/commits/HEAD/check-runs` | 1 |  |  |  |
| 51869346133 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51869346133 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51872751360#1** |  |  | 229 | 103 | 23 | 30 |
| 51872751360 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51872751360 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 4 |  |  |  |
| 51872751360 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51872751360 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51872751360 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 13 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 1 |  |  |  |
| 51872751360 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51872751360 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51875447012#1** |  |  | 325 | 103 | 9 | 44 |
| 51875447012 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51875447012 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51875447012 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 13 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51875447012 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51875447012 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51875460852#1** |  |  | 2 | 0 |  |  |
| 51875460852 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51875460852 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51877391146#1** |  |  | 7 | 0 |  |  |
| 51877391146 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51877391146 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51877391146 | Atomaton Check / signal-validation | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 1 |  |  |  |
| 51877391146 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51877391146 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51877391146 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51877391146 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51878573523#1** |  |  | 224 | 98 | 13 | 18 |
| 51878573523 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51878573523 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 4 |  |  |  |
| 51878573523 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51878573523 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51878573523 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 105 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 12 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 1 |  |  |  |
| 51878573523 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51878573523 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51878906338#1** |  |  | 25 | 4 |  |  |
| 51878906338 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 2 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51878906338 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51872390885#1** |  |  | 551 | 33 | -27 | -82 |
| 51872390885 | Atomaton Runner / run | `api graphql` | 210 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 169 |  |  |  |
| 51872390885 | Atomaton Runner / run | `issue view` | 53 |  |  |  |
| 51872390885 | Atomaton Runner / run | `pr view` | 23 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51872390885 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 7 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 6 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 6 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 5 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 4 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/issues` | 2 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51872390885 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51872390885 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51872390885 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51882182644#1** |  |  | 321 | 95 | 19 | 53 |
| 51882182644 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51882182644 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |  |  |
| 51882182644 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51882182644 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51882182644 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 103 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 10 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 1 |  |  |  |
| 51882182644 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51882182644 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51882182644 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51882286526#1** |  |  | 2 | 0 |  |  |
| 51882286526 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51882286526 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51884786342#1** |  |  | 218 | 95 | 9 | 22 |
| 51884786342 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51884786342 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51884786342 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51884786342 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51884786342 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 103 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 10 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 1 |  |  |  |
| 51884786342 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51884786342 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51888472220#1** |  |  | 328 | 100 | 28 | 46 |
| 51888472220 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51888472220 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51888472220 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 107 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 10 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 10 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 2 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51888472220 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51888472220 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51888523694#1** |  |  | 2 | 0 |  |  |
| 51888523694 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51888523694 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51888479889#1** |  |  | 15 | 2 |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51888479889 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51888526169#1** |  |  | 33 | 7 |  |  |
| 51888526169 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 1 |  |  |  |
| 51888526169 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` | 2 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` | 1 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51888526169 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51891225133#1** |  |  | 11 | 0 | 6 | 0 |
| 51891225133 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51891225133 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51891225133 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51891225133 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51891225133 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51891225133 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51891757879#1** |  |  | 3 | 0 |  |  |
| 51891757879 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51891757879 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51891947174#1** |  |  | 9 | 1 |  |  |
| 51891947174 | Atomaton Validate PR / validate | `api repos/:repo/commits/67f2bc8995340b08f0fd7505e8b3f64275bc9a39/check-runs` | 2 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51891947174 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51891930697#1** |  |  | 9 | 1 |  |  |
| 51891930697 | Atomaton Validate PR / validate | `api repos/:repo/commits/d48a238522dbb27c0e15ce5fa71a53489ef5b5bf/check-runs` | 2 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51891930697 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
