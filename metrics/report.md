# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,074 | 4.7% | 100 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,187 | 4.2% | 104 | 7,497 | 10 | 9.8 |
| Last year | 7,038 | 4.8% | 118 | 10,246 | 10 | 10.7 |
| All time | 7,038 | 4.8% | 118 | 10,246 | 10 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,703 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

875 sessions.

**Ran to an end without a report:** 240 of 857 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**987,000,319 tokens** over 1,276 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.7% of that prompt was served from cache**, over the 1,265 of 1,276 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 461,384 | 1,606,529 | 5,269,218 | 13,898,236 | 987,000,319 |
| messages per session | 80 | 145 | 293 | 592 | 74,421 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 353 | 40.3% |
| `engineer` | 293 | 33.5% |
| `atomaton` | 186 | 21.3% |
| `architect` | 43 | 4.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,658 | 362 | 123 | 4.2% |
| `read` | 7,124 | 108 | 3 | 1.5% |
| `grep` | 3,404 | 241 | 4 | 7.1% |
| `check_merge_readiness` | 1,102 | 42 | 2 | 3.8% |
| `load_skill` | 919 | 13 | 2 | 1.4% |
| `get_issue_comments` | 855 | 16 | 2 | 1.9% |
| `edit` | 776 | 8 | 0 | 1% |
| `commit_and_push` | 627 | 60 | 3 | 9.6% |
| `get_pr` | 523 | 9 | 0 | 1.7% |
| `get_issue` | 519 | 5 | 0 | 1% |
| `merge_base_into_branch` | 502 | 62 | 6 | 12.4% |
| `get_job_log` | 479 | 6 | 0 | 1.3% |
| `list_workflow_runs` | 452 | 21 | 1 | 4.6% |
| `get_pr_diff` | 443 | 2 | 0 | 0.5% |
| `create_pr` | 397 | 91 | 1 | 22.9% |
| `get_workflow_run` | 360 | 9 | 1 | 2.5% |
| `search_issues` | 273 | 0 | 0 | 0% |
| `get_check_runs` | 259 | 13 | 0 | 5% |
| `update_pr` | 222 | 6 | 0 | 2.7% |
| `delegate` | 215 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 4 | 0 | 1.9% |
| `fetch` | 199 | 12 | 0 | 6% |
| `get_branch` | 181 | 4 | 1 | 2.2% |
| `write` | 150 | 3 | 0 | 2% |
| `merge_pr` | 146 | 1 | 0 | 0.7% |
| `create_sub_issue` | 129 | 6 | 1 | 4.7% |
| `glob` | 126 | 2 | 0 | 1.6% |
| `search_code` | 124 | 0 | 0 | 0% |
| `delegate_large` | 107 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `list_prs` | 90 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `launch_sub_agent` | 84 | 12 | 1 | 14.3% |
| `list` | 51 | 2 | 0 | 3.9% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `get_issue_family` | 40 | 0 | 0 | 0% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `read_public_thread` | 28 | 0 | 0 | 0% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `search_public_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,806 | 67.1% |
| `edit` | 1,559 | 18% |
| `open` | 668 | 7.7% |
| `search` | 386 | 4.5% |
| `verify` | 239 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 487 | 53% |
| `conventions` | 247 | 26.9% |
| `testing` | 71 | 7.7% |
| `object-design` | 55 | 6% |
| `invariant-shape` | 52 | 5.7% |
| `reference-repos` | 3 | 0.3% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |

## Last 30 days

2,252 sessions.

**Ran to an end without a report:** 585 of 2,194 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,352,554,094 tokens** over 2,703 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the 2,678 of 2,703 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,043 | 2,801,899 | 9,427,728 | 35,882,108 | 3,352,554,094 |
| messages per session | 87 | 215 | 338 | 598 | 231,218 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 851 | 37.8% |
| `engineer` | 754 | 33.5% |
| `atomaton` | 549 | 24.4% |
| `architect` | 90 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,711 | 1,071 | 579 | 2.8% |
| `read` | 25,363 | 282 | 20 | 1.1% |
| `grep` | 12,617 | 402 | 26 | 3.2% |
| `edit` | 6,063 | 140 | 1 | 2.3% |
| `load_skill` | 2,239 | 14 | 4 | 0.6% |
| `check_merge_readiness` | 2,084 | 52 | 2 | 2.5% |
| `get_issue_comments` | 1,900 | 18 | 4 | 0.9% |
| `get_pr` | 1,567 | 15 | 4 | 1% |
| `fetch` | 1,526 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,519 | 122 | 5 | 8% |
| `get_issue` | 1,406 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,311 | 52 | 0 | 4% |
| `create_pr` | 1,089 | 198 | 3 | 18.2% |
| `get_pr_diff` | 983 | 3 | 0 | 0.3% |
| `write` | 847 | 13 | 0 | 1.5% |
| `get_branch` | 782 | 9 | 1 | 1.2% |
| `request_close_issue` | 679 | 8 | 0 | 1.2% |
| `glob` | 673 | 3 | 1 | 0.4% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 614 | 75 | 9 | 12.2% |
| `search_issues` | 600 | 1 | 0 | 0.2% |
| `merge_pr` | 564 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `get_job_log` | 522 | 9 | 1 | 1.7% |
| `list_workflow_runs` | 494 | 21 | 1 | 4.3% |
| `update_pr` | 457 | 26 | 0 | 5.7% |
| `search_code` | 448 | 0 | 2 | 0% |
| `get_workflow_run` | 397 | 9 | 3 | 2.3% |
| `create_sub_issue` | 344 | 14 | 2 | 4.1% |
| `delegate` | 312 | 3 | 0 | 1% |
| `list_pr_review_comments` | 286 | 0 | 1 | 0% |
| `launch_sub_agent` | 215 | 16 | 1 | 7.4% |
| `list_prs` | 214 | 0 | 5 | 0% |
| `delegate_large` | 160 | 3 | 0 | 1.9% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `delegate_readonly_large` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `get_issue_family` | 40 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `read_public_thread` | 34 | 0 | 0 | 0% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `search_public_issues` | 8 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,641 | 71.4% |
| `edit` | 4,803 | 12.4% |
| `search` | 3,026 | 7.8% |
| `open` | 1,939 | 5% |
| `verify` | 1,302 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,049 | 46.9% |
| `conventions` | 952 | 42.5% |
| `testing` | 71 | 3.2% |
| `invariant-shape` | 69 | 3.1% |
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

2,578 sessions.

**Ran to an end without a report:** 648 of 2,507 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,494,405,434 tokens** over 3,117 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 3,090 of 3,117 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,185,897 | 11,546,188 | 73,718,100 | 4,494,405,434 |
| messages per session | 91 | 231 | 398 | 731 | 285,200 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 987 | 38.3% |
| `engineer` | 863 | 33.5% |
| `atomaton` | 629 | 24.4% |
| `architect` | 91 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,387 | 1,245 | 702 | 2.6% |
| `read` | 31,912 | 316 | 20 | 1% |
| `grep` | 17,613 | 514 | 46 | 2.9% |
| `edit` | 8,310 | 179 | 1 | 2.2% |
| `fetch` | 2,601 | 207 | 1 | 8% |
| `load_skill` | 2,343 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,307 | 52 | 2 | 2.3% |
| `get_issue_comments` | 2,262 | 18 | 14 | 0.8% |
| `get_pr` | 1,933 | 24 | 4 | 1.2% |
| `get_issue` | 1,773 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,730 | 132 | 5 | 7.6% |
| `get_check_runs` | 1,666 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,276 | 258 | 3 | 20.2% |
| `get_pr_diff` | 1,127 | 6 | 0 | 0.5% |
| `write` | 1,056 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `glob` | 1,006 | 4 | 2 | 0.4% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 734 | 1 | 3 | 0.1% |
| `merge_pr` | 636 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 634 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_job_log` | 522 | 9 | 1 | 1.7% |
| `search_code` | 500 | 0 | 2 | 0% |
| `list_workflow_runs` | 494 | 21 | 1 | 4.3% |
| `update_pr` | 457 | 26 | 0 | 5.7% |
| `get_workflow_run` | 397 | 9 | 3 | 2.3% |
| `create_sub_issue` | 366 | 14 | 2 | 3.8% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 241 | 18 | 1 | 7.5% |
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
| `get_issue_family` | 40 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `read_public_thread` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `other` | 34,579 | 73% |
| `edit` | 5,484 | 11.6% |
| `search` | 3,563 | 7.5% |
| `open` | 2,212 | 4.7% |
| `verify` | 1,549 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,049 | 41.1% |
| `conventions` | 955 | 37.4% |
| `project/conventions` | 241 | 9.4% |
| `testing` | 71 | 2.8% |
| `invariant-shape` | 69 | 2.7% |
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

2,732 sessions.

**Ran to an end without a report:** 648 of 2,507 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 154 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,494,405,434 tokens** over 3,117 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 3,090 of 3,117 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,246 | 3,185,897 | 11,546,188 | 73,718,100 | 4,494,405,434 |
| messages per session | 86 | 226 | 396 | 731 | 285,894 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,003 | 36.7% |
| `engineer` | 974 | 35.7% |
| `atomaton` | 654 | 23.9% |
| `architect` | 92 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,387 | 1,245 | 702 | 2.6% |
| `read` | 31,912 | 316 | 20 | 1% |
| `grep` | 17,613 | 514 | 46 | 2.9% |
| `edit` | 8,310 | 179 | 1 | 2.2% |
| `fetch` | 2,601 | 207 | 1 | 8% |
| `load_skill` | 2,343 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,307 | 52 | 2 | 2.3% |
| `get_issue_comments` | 2,262 | 18 | 14 | 0.8% |
| `get_pr` | 1,933 | 24 | 4 | 1.2% |
| `get_issue` | 1,773 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,730 | 132 | 5 | 7.6% |
| `get_check_runs` | 1,666 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,276 | 258 | 3 | 20.2% |
| `get_pr_diff` | 1,127 | 6 | 0 | 0.5% |
| `write` | 1,056 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `glob` | 1,006 | 4 | 2 | 0.4% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 734 | 1 | 3 | 0.1% |
| `merge_pr` | 636 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 634 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_job_log` | 522 | 9 | 1 | 1.7% |
| `search_code` | 500 | 0 | 2 | 0% |
| `list_workflow_runs` | 494 | 21 | 1 | 4.3% |
| `update_pr` | 457 | 26 | 0 | 5.7% |
| `get_workflow_run` | 397 | 9 | 3 | 2.3% |
| `create_sub_issue` | 366 | 14 | 2 | 3.8% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 241 | 18 | 1 | 7.5% |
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
| `get_issue_family` | 40 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `read_public_thread` | 34 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `other` | 34,579 | 73% |
| `edit` | 5,484 | 11.6% |
| `search` | 3,563 | 7.5% |
| `open` | 2,212 | 4.7% |
| `verify` | 1,549 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,049 | 41.1% |
| `conventions` | 955 | 37.4% |
| `project/conventions` | 241 | 9.4% |
| `testing` | 71 | 2.8% |
| `invariant-shape` | 69 | 2.7% |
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
| `atomaton-github-mcp/get_issue_comments` | 218 | 926 | 4.2 | `api graphql` 708, `issue view` 218 |
| `atomaton-github-mcp/check_merge_readiness` | 67 | 696 | 10.4 | `api graphql` 108, `pr view` 101, `api repos/:repo/issues/:n/comments` 68, `api repos/:repo/actions/runs` 67, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 67, `api repos/:repo/pulls/:n/files` 67, `api repos/:repo/rules/branches/main` 43, `api repos/:repo/rules/branches/atomaton/issue-2350` 20, `api repos/:repo/collaborators/yuma-seno/permission` 16, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue` | 112 | 569 | 5.1 | `api graphql` 457, `issue view` 112 |
| `atomaton-github-mcp/request_close_issue` | 13 | 284 | 21.8 | `api graphql` 164, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/issues/:n` 27, `issue comment` 17, `issue view` 13, `issue close` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1 |
| `atomaton-github-mcp/merge_pr` | 10 | 203 | 20.3 | `api graphql` 43, `api repos/:repo/issues/:n/comments` 36, `pr view` 18, `api repos/:repo/issues/:n` 12, `workflow run` 12, `api repos/:repo/actions/runs` 10, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 10, `api repos/:repo/pulls/:n/files` 10, `api repos/:repo/rules/branches/main` 8, `issue comment` 6, `api repos/:repo/pulls` 4, `pr merge` 4, `api repos/:repo/collaborators/yuma-seno/permission` 2, `workflow view` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1, `api repos/:repo/rules/branches/atomaton/issue-2350` 1 |
| `atomaton-github-mcp/create_pr` | 15 | 188 | 12.5 | `api repos/:repo/issues/:n/comments` 42, `api graphql` 20, `api repos/:repo/collaborators` 14, `api repos/:repo/issues/:n` 14, `api repos/:repo/issues/comments/:n` 14, `api repos/:repo/pulls/:n/files` 14, `issue comment` 14, `pr create` 14, `run list` 14, `workflow run` 14, `api repos/:repo/pulls` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 3, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 6 | 178 | 29.7 | `api graphql` 70, `api repos/:repo/issues/:n/comments` 44, `api repos/:repo/issues/:n` 22, `workflow run` 8, `issue edit` 7, `label create` 7, `api repos/:repo/collaborators/yuma-seno/permission` 6, `issue comment` 6, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 1, `workflow view` 1 |
| `atomaton-github-mcp/commit_and_push` | 32 | 154 | 4.8 | `pr list` 32, `api graphql` 23, `api repos/:repo/issues/:n/comments` 17, `api repos/:repo/pulls/:n/files` 17, `run list` 17, `workflow run` 17, `api repos/:repo/pulls` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/refs` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1 |
| `atomaton-search-mcp/search_issues` | 24 | 137 | 5.7 | `api repos/:repo/issues/:n/comments` 88, `api repos/:repo/issues` 48, `api rate_limit` 1 |
| `atomaton-github-mcp/create_sub_issue` | 15 | 135 | 9.0 | `api graphql` 45, `api repos/:repo/collaborators` 15, `api repos/:repo/issues/:n` 15, `api repos/:repo/issues/:n/comments` 15, `issue create` 15, `issue list` 15, `label create` 15 |
| `atomaton-github-mcp/get_job_log` | 111 | 111 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 111 |
| `atomaton-github-mcp/get_pr` | 81 | 81 | 1.0 | `pr view` 81 |
| `atomaton-github-public-mcp/read_public_thread` | 34 | 80 | 2.4 | `api repos/:repo/issues/:n` 34, `api repos/:repo/issues/:n/comments` 34, `api repos/:repo/pulls/:n/reviews` 12 |
| `atomaton-github-mcp/update_pr` | 16 | 80 | 5.0 | `api repos/:repo/collaborators` 16, `api repos/:repo/issues/:n` 16, `api repos/:repo/issues/:n/comments` 16, `pr edit` 16, `pr view` 16 |
| `atomaton-github-mcp/get_workflow_run` | 33 | 66 | 2.0 | `api repos/:repo/actions/runs/:n` 33, `api repos/:repo/actions/runs/:n/jobs` 33 |
| `atomaton-github-mcp/get_pr_diff` | 48 | 48 | 1.0 | `api repos/:repo/pulls/:n` 48 |
| `atomaton-github-mcp/merge_base_into_branch` | 7 | 39 | 5.6 | `pr view` 7, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `pr list` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/get_pr_reviews` | 29 | 29 | 1.0 | `pr view` 29 |
| `atomaton-github-mcp/list_workflow_runs` | 29 | 29 | 1.0 | `api repos/:repo/actions/runs` 16, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/get_check_runs` | 22 | 22 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-public-mcp/search_public_issues` | 7 | 14 | 2.0 | `api rate_limit` 7, `api search/issues` 7 |
| `atomaton-github-mcp/get_branch` | 10 | 10 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/list_prs` | 6 | 9 | 1.5 | `pr list` 6, `api graphql` 3 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 1810 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 1023 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 394 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 350 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 236 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 115 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 32 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 22 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 18 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 16 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 15 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 13 | 0 | 0.0 |  |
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
| **Atomaton Manual Comment** | (all) | 547 |
| Atomaton Manual Comment | `api graphql` | 214 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 100 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 59 |
| Atomaton Manual Comment | `run list` | 56 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 29 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Manual Comment | `issue view` | 13 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `label create` | 9 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `issue create` | 4 |
| Atomaton Manual Comment | `issue list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `issue edit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-2374` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Patrol** | (all) | 300 |
| Atomaton Patrol | `api graphql` | 151 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 83 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Runner** | (all) | 148 |
| Atomaton Runner | `api graphql` | 51 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 14 |
| Atomaton Runner | `run list` | 13 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `api rate_limit` | 2 |
| Atomaton Runner | `api repos/:repo/collaborators` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` | 2 |
| Atomaton Runner | `pr list` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 83 |
| Atomaton Validate PR | `api graphql` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/a3178aaa2862bbabc3b11104c121ca5e107500e2...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2374` | 2 |
| Atomaton Validate PR | `release download` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Check** | (all) | 8 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 1089 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 07:00 | 14 | 1195 | 265 | Atomaton Manual Comment: 437, Atomaton Patrol: 410, Atomaton PR Closed: 14, Atomaton Sub-Issue Closed: 127, Atomaton Runner: 192, Atomaton New Release: 2, Atomaton Validate PR: 13, Atomaton Check: 0 |
| 2026-12-26 08:00 | 13 | 1220 | 321 | Atomaton Validate PR: 135, Atomaton Check: 14, Atomaton Patrol: 582, Atomaton Runner: 485, Atomaton New Release: 2, Atomaton Manual Comment: 2 |
| 2026-12-26 09:00 | 11 | 1426 | 360 | Atomaton Runner: 666, Atomaton Patrol: 672, Atomaton Validate PR: 79, Atomaton Check: 7, Atomaton New Release: 2 |
| 2026-12-26 10:00 | 7 | 781 | 198 | Atomaton Runner: 293, Atomaton Patrol: 452, Atomaton Manual Comment: 3, Atomaton Sub-Issue Closed: 31, Atomaton New Release: 2 |
| 2026-12-26 11:00 | 6 | 641 | 163 | Atomaton Patrol: 403, Atomaton New Release: 2, Atomaton Manual Comment: 236 |
| 2026-12-26 12:00 | 12 | 863 | 174 | Atomaton Manual Comment: 321, Atomaton Patrol: 300, Atomaton Validate PR: 83, Atomaton Entry: 1, Atomaton Check: 8, Atomaton New Release: 2, Atomaton Runner: 148 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 07:00 | 4836 / 5000 | 4804 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 08:00 | 4885 / 5000 | 4896 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 09:00 | 4832 / 5000 | 4847 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 10:00 | 4824 / 5000 | 4823 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 11:00 | 4959 / 5000 | 4949 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4770 / 5000 | 4783 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51933384661#1** |  |  | 31 | 0 |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 4 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 3 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51933384661 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51932570322#1** |  |  | 178 | 36 | 25 | 66 |
| 51932570322 | Atomaton Runner / run | `api graphql` | 84 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51932570322 | Atomaton Runner / run | `run list` | 24 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51932570322 | Atomaton Runner / run | `issue view` | 6 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51932570322 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 1 |  |  |  |
| 51932570322 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| **51935564615#1** |  |  | 150 | 63 | 10 | 7 |
| 51935564615 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51935564615 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51935564615 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51935564615 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51935564615 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 66 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api graphql` | 42 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 8 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51935564615 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51935564615 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51938895800#1** |  |  | 247 | 63 | 5 | 28 |
| 51938895800 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51938895800 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51938895800 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51938895800 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51938895800 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 66 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api graphql` | 42 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 8 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51938895800 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51938895800 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51938895800 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51938900405#1** |  |  | 2 | 0 |  |  |
| 51938900405 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51938900405 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51941897147#1** |  |  | 156 | 61 | -11 | -35 |
| 51941897147 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51941897147 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51941897147 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51941897147 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 65 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api graphql` | 42 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 11 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 7 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `issue comment` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 51941897147 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51942310694#1** |  |  | 198 | 33 | 30 | 36 |
| 51942310694 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51942310694 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51942310694 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api graphql` | 88 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `run list` | 20 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `issue view` | 6 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `issue create` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `issue list` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51942310694 | Atomaton Manual Comment / run | `pr view` | 1 |  |  |  |
| **51943280909#1** |  |  | 28 | 4 |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `api graphql` | 8 |  |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51943280909 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51943499032#1** |  |  | 171 | 38 | 29 | 20 |
| 51943499032 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51943499032 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51943499032 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51943499032 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api graphql` | 69 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `issue view` | 5 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| 51943499032 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **51945808727#1** |  |  | 281 | 81 | 26 | 46 |
| 51945808727 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51945808727 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51945808727 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51945808727 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51945808727 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51945808727 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 83 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api graphql` | 52 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 11 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 7 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51945808727 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51945808727 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51945808727 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51945923400#1** |  |  | 2 | 0 |  |  |
| 51945923400 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51945923400 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51945845150#1** |  |  | 13 | 1 |  |  |
| 51945845150 | Atomaton Validate PR / machinery | `api repos/:repo/compare/a3178aaa2862bbabc3b11104c121ca5e107500e2...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` | 2 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `api repos/:repo/compare/a3178aaa2862bbabc3b11104c121ca5e107500e2...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51945845150 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51944500950#1** |  |  | 148 | 23 | 29 | 36 |
| 51944500950 | Atomaton Runner / run | `api graphql` | 51 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 34 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51944500950 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 3 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51944500950 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` | 2 |  |  |  |
| 51944500950 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51944500950 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51944500950 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51944500950 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51944500950 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51946159840#1** |  |  | 8 | 0 |  |  |
| 51946159840 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51946159840 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51946159840 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51946159840 | Atomaton Check / signal-validation | `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` | 1 |  |  |  |
| 51946159840 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51946159840 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51946159840 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51946159840 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51947143403#1** |  |  | 1 | 0 |  |  |
| 51947143403 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |  |  |
| **51947152244#1** |  |  | 160 | 23 | 42 | 42 |
| 51947152244 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51947152244 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51947152244 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api graphql` | 49 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `run list` | 8 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `label create` | 6 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 4 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `issue create` | 3 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `issue list` | 3 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `issue edit` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `issue view` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `workflow run` | 2 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` | 1 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/git/ref/heads/atomaton/issue-2374` | 1 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51947152244 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51947499708#1** |  |  | 54 | 8 |  |  |
| 51947499708 | Atomaton Validate PR / machinery | `api repos/:repo/compare/a3178aaa2862bbabc3b11104c121ca5e107500e2...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` | 2 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/compare/a3178aaa2862bbabc3b11104c121ca5e107500e2...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51947499708 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51948457229#1** |  |  | 19 | 0 | 23 | 3 |
| 51948457229 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51948457229 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 11 |  |  |  |
| 51948457229 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51948457229 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51948457229 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51948457229 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51948569575#1** |  |  | 8 | 1 |  |  |
| 51948569575 | Atomaton Validate PR / validate | `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` | 2 |  |  |  |
| 51948569575 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51948569575 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51948569575 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51948569575 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51948569575 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51948569575 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51948645754#1** |  |  | 8 | 1 |  |  |
| 51948645754 | Atomaton Validate PR / validate | `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` | 2 |  |  |  |
| 51948645754 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51948645754 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51948645754 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51948645754 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51948645754 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51948645754 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
