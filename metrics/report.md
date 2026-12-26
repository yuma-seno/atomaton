# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,836 | 5% | 91 | 4,724 | 8 | 9.2 |
| Last 30 days | 5,911 | 4.3% | 100 | 5,108 | 9 | 9.9 |
| Last year | 6,756 | 4.9% | 117 | 10,246 | 10 | 10.9 |
| All time | 6,756 | 4.9% | 117 | 10,246 | 10 | 10.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,425 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

826 sessions.

**Ran to an end without a report:** 237 of 810 sessions whose last run the core recorded as `completed` — 29.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**922,948,786 tokens** over 1,262 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,250 of 1,262 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 448,345 | 1,577,872 | 4,279,520 | 13,898,236 | 922,948,786 |
| messages per session | 77 | 149 | 283 | 536 | 68,699 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 313 | 37.9% |
| `engineer` | 288 | 34.9% |
| `atomaton` | 184 | 22.3% |
| `architect` | 41 | 5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,514 | 365 | 123 | 4.3% |
| `read` | 5,698 | 82 | 3 | 1.4% |
| `grep` | 3,269 | 240 | 4 | 7.3% |
| `check_merge_readiness` | 1,078 | 42 | 2 | 3.9% |
| `get_issue_comments` | 746 | 15 | 2 | 2% |
| `load_skill` | 741 | 13 | 2 | 1.8% |
| `edit` | 682 | 9 | 0 | 1.3% |
| `commit_and_push` | 620 | 60 | 3 | 9.7% |
| `merge_base_into_branch` | 502 | 62 | 6 | 12.4% |
| `get_pr` | 478 | 9 | 0 | 1.9% |
| `get_issue` | 468 | 5 | 0 | 1.1% |
| `list_workflow_runs` | 448 | 21 | 1 | 4.7% |
| `get_pr_diff` | 416 | 2 | 0 | 0.5% |
| `get_job_log` | 406 | 6 | 0 | 1.5% |
| `create_pr` | 402 | 93 | 1 | 23.1% |
| `get_workflow_run` | 357 | 9 | 1 | 2.5% |
| `search_issues` | 267 | 0 | 0 | 0% |
| `get_check_runs` | 250 | 13 | 0 | 5.2% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `delegate` | 219 | 0 | 0 | 0% |
| `update_pr` | 212 | 6 | 0 | 2.8% |
| `fetch` | 198 | 12 | 0 | 6.1% |
| `get_branch` | 184 | 4 | 1 | 2.2% |
| `merge_pr` | 149 | 1 | 0 | 0.7% |
| `write` | 143 | 3 | 0 | 2.1% |
| `create_sub_issue` | 127 | 5 | 1 | 3.9% |
| `glob` | 115 | 2 | 0 | 1.7% |
| `search_code` | 101 | 0 | 0 | 0% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `launch_sub_agent` | 87 | 11 | 1 | 12.6% |
| `list_prs` | 87 | 0 | 1 | 0% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `get_issue_family` | 34 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `list_pr_review_comments` | 7 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,705 | 67% |
| `edit` | 1,540 | 18.1% |
| `open` | 661 | 7.8% |
| `search` | 386 | 4.5% |
| `verify` | 222 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 446 | 60.2% |
| `conventions` | 209 | 28.2% |
| `testing` | 33 | 4.5% |
| `invariant-shape` | 27 | 3.6% |
| `object-design` | 20 | 2.7% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |

## Last 30 days

2,191 sessions.

**Ran to an end without a report:** 583 of 2,135 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,289,923,904 tokens** over 2,683 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,658 of 2,683 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 2,782,927 | 9,293,897 | 35,882,108 | 3,289,923,904 |
| messages per session | 85 | 216 | 338 | 598 | 225,011 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 807 | 36.8% |
| `engineer` | 744 | 34% |
| `atomaton` | 545 | 24.9% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,549 | 1,065 | 579 | 2.8% |
| `read` | 23,897 | 256 | 20 | 1.1% |
| `grep` | 12,447 | 398 | 26 | 3.2% |
| `edit` | 5,949 | 141 | 1 | 2.4% |
| `load_skill` | 2,058 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,056 | 52 | 2 | 2.5% |
| `get_issue_comments` | 1,791 | 17 | 4 | 0.9% |
| `fetch` | 1,529 | 108 | 1 | 7.1% |
| `get_pr` | 1,520 | 15 | 4 | 1% |
| `commit_and_push` | 1,507 | 122 | 5 | 8.1% |
| `get_issue` | 1,354 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,302 | 52 | 0 | 4% |
| `create_pr` | 1,088 | 199 | 3 | 18.3% |
| `get_pr_diff` | 956 | 3 | 0 | 0.3% |
| `write` | 838 | 13 | 0 | 1.6% |
| `get_branch` | 782 | 9 | 1 | 1.2% |
| `request_close_issue` | 680 | 8 | 0 | 1.2% |
| `glob` | 661 | 3 | 1 | 0.5% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 614 | 75 | 9 | 12.2% |
| `search_issues` | 593 | 1 | 0 | 0.2% |
| `merge_pr` | 563 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 504 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 490 | 21 | 1 | 4.3% |
| `get_job_log` | 447 | 9 | 1 | 2% |
| `update_pr` | 447 | 26 | 0 | 5.8% |
| `search_code` | 425 | 0 | 2 | 0% |
| `get_workflow_run` | 393 | 9 | 3 | 2.3% |
| `create_sub_issue` | 336 | 13 | 2 | 3.9% |
| `delegate` | 312 | 3 | 0 | 1% |
| `list_pr_review_comments` | 251 | 0 | 1 | 0% |
| `launch_sub_agent` | 213 | 15 | 1 | 7% |
| `list_prs` | 211 | 0 | 5 | 0% |
| `delegate_large` | 147 | 3 | 0 | 2% |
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
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,552 | 71.5% |
| `edit` | 4,772 | 12.4% |
| `search` | 3,020 | 7.8% |
| `open` | 1,922 | 5% |
| `verify` | 1,283 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,007 | 48.9% |
| `conventions` | 912 | 44.3% |
| `invariant-shape` | 44 | 2.1% |
| `testing` | 33 | 1.6% |
| `object-design` | 20 | 1% |
| `web-search` | 16 | 0.8% |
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

2,516 sessions.

**Ran to an end without a report:** 645 of 2,447 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,428,051,281 tokens** over 3,094 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,067 of 3,094 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,513 | 3,174,001 | 11,424,370 | 73,718,100 | 4,428,051,281 |
| messages per session | 90 | 232 | 397 | 731 | 278,774 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 943 | 37.5% |
| `engineer` | 852 | 33.9% |
| `atomaton` | 625 | 24.8% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,146 | 1,237 | 702 | 2.6% |
| `read` | 30,431 | 290 | 20 | 1% |
| `grep` | 17,443 | 510 | 46 | 2.9% |
| `edit` | 8,193 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,279 | 52 | 2 | 2.3% |
| `load_skill` | 2,161 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,153 | 17 | 14 | 0.8% |
| `get_pr` | 1,886 | 24 | 4 | 1.3% |
| `get_issue` | 1,721 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,716 | 132 | 5 | 7.7% |
| `get_check_runs` | 1,657 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,272 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,100 | 6 | 0 | 0.5% |
| `write` | 1,043 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `glob` | 994 | 4 | 2 | 0.4% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 727 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 597 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 490 | 21 | 1 | 4.3% |
| `search_code` | 477 | 0 | 2 | 0% |
| `get_job_log` | 447 | 9 | 1 | 2% |
| `update_pr` | 447 | 26 | 0 | 5.8% |
| `get_workflow_run` | 393 | 9 | 3 | 2.3% |
| `create_sub_issue` | 358 | 13 | 2 | 3.6% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 320 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 155 | 3 | 0 | 1.9% |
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
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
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
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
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
| `other` | 34,419 | 73% |
| `edit` | 5,445 | 11.5% |
| `search` | 3,557 | 7.5% |
| `open` | 2,195 | 4.7% |
| `verify` | 1,530 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,007 | 42.5% |
| `conventions` | 914 | 38.5% |
| `project/conventions` | 241 | 10.2% |
| `invariant-shape` | 44 | 1.9% |
| `testing` | 33 | 1.4% |
| `writing/japanese` | 33 | 1.4% |
| `object-design` | 20 | 0.8% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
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

2,658 sessions.

**Ran to an end without a report:** 645 of 2,447 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 142 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,428,051,281 tokens** over 3,094 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,067 of 3,094 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 631,513 | 3,174,001 | 11,424,370 | 73,718,100 | 4,428,051,281 |
| messages per session | 85 | 229 | 396 | 731 | 279,423 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 957 | 36% |
| `engineer` | 955 | 35.9% |
| `atomaton` | 649 | 24.4% |
| `architect` | 88 | 3.3% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,146 | 1,237 | 702 | 2.6% |
| `read` | 30,431 | 290 | 20 | 1% |
| `grep` | 17,443 | 510 | 46 | 2.9% |
| `edit` | 8,193 | 179 | 1 | 2.2% |
| `fetch` | 2,600 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,279 | 52 | 2 | 2.3% |
| `load_skill` | 2,161 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,153 | 17 | 14 | 0.8% |
| `get_pr` | 1,886 | 24 | 4 | 1.3% |
| `get_issue` | 1,721 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,716 | 132 | 5 | 7.7% |
| `get_check_runs` | 1,657 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,272 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,100 | 6 | 0 | 0.5% |
| `write` | 1,043 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 995 | 9 | 1 | 0.9% |
| `glob` | 994 | 4 | 2 | 0.4% |
| `request_close_issue` | 793 | 9 | 0 | 1.1% |
| `search_issues` | 727 | 1 | 3 | 0.1% |
| `merge_pr` | 635 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 597 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 490 | 21 | 1 | 4.3% |
| `search_code` | 477 | 0 | 2 | 0% |
| `get_job_log` | 447 | 9 | 1 | 2% |
| `update_pr` | 447 | 26 | 0 | 5.8% |
| `get_workflow_run` | 393 | 9 | 3 | 2.3% |
| `create_sub_issue` | 358 | 13 | 2 | 3.6% |
| `delegate` | 341 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 320 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 239 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 155 | 3 | 0 | 1.9% |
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
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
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
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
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
| `other` | 34,419 | 73% |
| `edit` | 5,445 | 11.5% |
| `search` | 3,557 | 7.5% |
| `open` | 2,195 | 4.7% |
| `verify` | 1,530 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,007 | 42.5% |
| `conventions` | 914 | 38.5% |
| `project/conventions` | 241 | 10.2% |
| `invariant-shape` | 44 | 1.9% |
| `testing` | 33 | 1.4% |
| `writing/japanese` | 33 | 1.4% |
| `object-design` | 20 | 0.8% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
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
| 2026-12-25 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-25 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-25 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-25 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-25 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-25 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-25 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| `atomaton-github-mcp/check_merge_readiness` | 52 | 542 | 10.4 | `pr view` 86, `api graphql` 78, `api repos/:repo/issues/:n/comments` 53, `api repos/:repo/actions/runs` 52, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 52, `api repos/:repo/pulls/:n/files` 52, `api repos/:repo/rules/branches/main` 43, `api repos/:repo/collaborators/yuma-seno/permission` 12, `api repos/:repo/rules/branches/atomaton/issue-2350` 5, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/request_close_issue` | 13 | 284 | 21.8 | `api graphql` 164, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/issues/:n` 27, `issue comment` 17, `issue view` 13, `issue close` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1 |
| `atomaton-github-mcp/get_issue_comments` | 41 | 179 | 4.4 | `api graphql` 138, `issue view` 41 |
| `atomaton-github-mcp/merge_pr` | 9 | 169 | 18.8 | `api graphql` 33, `api repos/:repo/issues/:n/comments` 28, `pr view` 17, `workflow run` 11, `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 9, `api repos/:repo/pulls/:n/files` 9, `api repos/:repo/issues/:n` 8, `api repos/:repo/rules/branches/main` 8, `issue comment` 6, `api repos/:repo/pulls` 3, `pr merge` 3, `workflow view` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/create_pr` | 13 | 158 | 12.2 | `api repos/:repo/issues/:n/comments` 36, `api graphql` 16, `api repos/:repo/collaborators` 12, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/comments/:n` 12, `api repos/:repo/pulls/:n/files` 12, `issue comment` 12, `pr create` 12, `run list` 12, `workflow run` 12, `api repos/:repo/pulls` 4, `api repos/:repo/actions/runs/:n/jobs` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 4 | 134 | 33.5 | `api graphql` 54, `api repos/:repo/issues/:n/comments` 32, `api repos/:repo/issues/:n` 16, `workflow run` 6, `issue comment` 5, `issue edit` 5, `label create` 5, `api repos/:repo/collaborators/yuma-seno/permission` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 1, `workflow view` 1 |
| `atomaton-github-mcp/commit_and_push` | 26 | 122 | 4.7 | `pr list` 26, `api graphql` 19, `api repos/:repo/issues/:n/comments` 13, `api repos/:repo/pulls/:n/files` 13, `run list` 13, `workflow run` 13, `api repos/:repo/pulls` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/refs` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1 |
| `atomaton-github-mcp/get_issue` | 25 | 116 | 4.6 | `api graphql` 91, `issue view` 25 |
| `atomaton-search-mcp/search_issues` | 14 | 114 | 8.1 | `api repos/:repo/issues/:n/comments` 75, `api repos/:repo/issues` 38, `api rate_limit` 1 |
| `atomaton-github-mcp/create_sub_issue` | 9 | 81 | 9.0 | `api graphql` 27, `api repos/:repo/collaborators` 9, `api repos/:repo/issues/:n` 9, `api repos/:repo/issues/:n/comments` 9, `issue create` 9, `issue list` 9, `label create` 9 |
| `atomaton-github-mcp/get_job_log` | 76 | 76 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 76 |
| `atomaton-github-mcp/get_workflow_run` | 30 | 60 | 2.0 | `api repos/:repo/actions/runs/:n` 30, `api repos/:repo/actions/runs/:n/jobs` 30 |
| `atomaton-github-mcp/update_pr` | 12 | 60 | 5.0 | `api repos/:repo/collaborators` 12, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/:n/comments` 12, `pr edit` 12, `pr view` 12 |
| `atomaton-github-mcp/get_pr` | 39 | 39 | 1.0 | `pr view` 39 |
| `atomaton-github-mcp/merge_base_into_branch` | 7 | 39 | 5.6 | `pr view` 7, `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/pulls/:n/files` 6, `pr list` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-mcp/get_pr_diff` | 25 | 25 | 1.0 | `api repos/:repo/pulls/:n` 25 |
| `atomaton-github-mcp/list_workflow_runs` | 24 | 24 | 1.0 | `api repos/:repo/actions/runs` 11, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 5 | 15 | 3.0 | `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/reviews` 5 |
| `atomaton-github-mcp/get_check_runs` | 12 | 12 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 3, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 10 | 10 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 1 | 1 | 1.0 | `pr view` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 1 | 1 | 1.0 | `api repos/:repo/pulls/:n/comments` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 694 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 444 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 193 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 89 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 77 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 40 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 25 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 13 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 8 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 7 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 6 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 25 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Validate PR | `pr view` | 4 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...13b98c5e9796a214a4878bb253f4c8c217527a0a` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Patrol** | (all) | 14 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 6 |
| Atomaton Patrol | `api rate_limit` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |
| **Atomaton Check** | (all) | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |

Total: 46 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 19:00 | 10 | 751 | 246 | Atomaton Validate PR: 50, Atomaton Check: 10, Atomaton Runner: 109, Atomaton Patrol: 580, Atomaton New Release: 2 |
| 2026-12-25 20:00 | 3 | 552 | 196 | Atomaton Patrol: 550, Atomaton New Release: 2 |
| 2026-12-25 21:00 | 3 | 552 | 196 | Atomaton Patrol: 550, Atomaton New Release: 2 |
| 2026-12-25 22:00 | 22 | 894 | 259 | Atomaton Patrol: 576, Atomaton New Release: 2, Atomaton Manual Comment: 28, Atomaton Validate PR: 123, Atomaton PR Closed: 10, Atomaton Check: 14, Atomaton Deploy: 11, Atomaton Deploy Entry: 1, Atomaton Runner: 113, Atomaton Update: 16 |
| 2026-12-25 23:00 | 12 | 671 | 150 | Atomaton Validate PR: 77, Atomaton PR Closed: 7, Atomaton Check: 13, Atomaton Deploy: 4, Atomaton Runner: 205, Atomaton Deploy Entry: 1, Atomaton Patrol: 362, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 19:00 | 4675 / 5000 | 4874 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 20:00 | 4980 / 5000 | 4943 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 21:00 | 4990 / 5000 | 4940 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 22:00 | 4862 / 5000 | 4894 / 5000 | 30 / 30 | 10 / 10 | 4933 / 5000 | 4957 / 5000 |
| 2026-12-25 23:00 | 4851 / 5000 | 4876 / 5000 | 30 / 30 | 10 / 10 | 4827 / 5000 | 4973 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51857159471#1** |  |  | 37 | 7 |  |  |
| 51857159471 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 2 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...1852c54fbb3acee5df27ba79e37d25f8412367f3` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51857159471 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51858267654#1** |  |  | 251 | 105 | 41 | -86 |
| 51858267654 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |  |  |
| 51858267654 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51858267654 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51858267654 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 112 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api graphql` | 69 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 13 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / patrol | `api repos/:repo/commits/58267c8e6d42a9d3f82edbad68372080aaa6458e/check-runs` | 1 |  |  |  |
| 51858267654 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51858427814#1** |  |  | 28 | 3 |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/commits/58267c8e6d42a9d3f82edbad68372080aaa6458e/check-runs` | 2 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/commits/58267c8e6d42a9d3f82edbad68372080aaa6458e/statuses` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `pr view` | 2 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/58267c8e6d42a9d3f82edbad68372080aaa6458e/check-runs` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/58267c8e6d42a9d3f82edbad68372080aaa6458e/statuses` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...58267c8e6d42a9d3f82edbad68372080aaa6458e` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| 51858427814 | Atomaton Validate PR / auto-merge | `workflow view` | 1 |  |  |  |
| **51858769641#1** |  |  | 4 | 0 |  |  |
| 51858769641 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51858769641 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51858769641 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51858769641 | Atomaton Deploy / dispatch-new-tags | `workflow run` | 1 |  |  |  |
| **51858854490#1** |  |  | 3 | 0 |  |  |
| 51858854490 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...3d8b5692cd3d19f67041347941a57569d09fbdc3` | 1 |  |  |  |
| 51858854490 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51858854490 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51859227398#1** |  |  | 0 | 0 |  |  |
| **51859183458#1** |  |  | 16 | 0 |  |  |
| 51859183458 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51859183458 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51859183458 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `api repos/:repo/statuses/39006e37c680744bce7e91627c45c61c0929648e` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51859183458 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51859238590#1** |  |  | 18 | 1 |  |  |
| 51859238590 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51859238590 | Atomaton Validate PR / machinery | `api repos/:repo/compare/3d8b5692cd3d19f67041347941a57569d09fbdc3...39006e37c680744bce7e91627c45c61c0929648e` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/check-runs` | 2 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `api repos/:repo/compare/3d8b5692cd3d19f67041347941a57569d09fbdc3...39006e37c680744bce7e91627c45c61c0929648e` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51859238590 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51859535839#1** |  |  | 6 | 0 |  |  |
| 51859535839 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51859535839 | Atomaton Check / signal-validation | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/check-runs` | 1 |  |  |  |
| 51859535839 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51859535839 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51859535839 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51859535839 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51861103764#1** |  |  | 39 | 5 |  |  |
| 51861103764 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51861103764 | Atomaton Validate PR / machinery | `api repos/:repo/compare/3d8b5692cd3d19f67041347941a57569d09fbdc3...39006e37c680744bce7e91627c45c61c0929648e` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/check-runs` | 2 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/statuses` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/compare/3d8b5692cd3d19f67041347941a57569d09fbdc3...39006e37c680744bce7e91627c45c61c0929648e` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `pr view` | 2 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api rate_limit` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/check-runs` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/statuses` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...39006e37c680744bce7e91627c45c61c0929648e` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51861103764 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51861121507#1** |  |  | 13 | 1 |  |  |
| 51861121507 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...13b98c5e9796a214a4878bb253f4c8c217527a0a` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 2 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...13b98c5e9796a214a4878bb253f4c8c217527a0a` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51861121507 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51857530518#1** |  |  | 205 | 42 | -40 | -63 |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 85 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 23 |  |  |  |
| 51857530518 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51857530518 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 3 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51857530518 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51861418967#1** |  |  | 7 | 0 |  |  |
| 51861418967 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51861418967 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51861418967 | Atomaton Check / signal-validation | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 1 |  |  |  |
| 51861418967 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51861418967 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51861418967 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51861418967 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51861486991#1** |  |  | 7 | 0 |  |  |
| 51861486991 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51861486991 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51861486991 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51861486991 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/39006e37c680744bce7e91627c45c61c0929648e/check-runs` | 1 |  |  |  |
| 51861486991 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51861486991 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51861486991 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51861487506#1** |  |  | 1 | 0 |  |  |
| 51861487506 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51861514833#1** |  |  | 4 | 0 |  |  |
| 51861514833 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/3d8b5692cd3d19f67041347941a57569d09fbdc3...169c2b1fe5470b4db7a9b0185ea363833b6ace28` | 1 |  |  |  |
| 51861514833 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51861514833 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51861514833 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51861959371#1** |  |  | 2 | 0 |  |  |
| 51861959371 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51861959371 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51861937679#1** |  |  | 348 | 98 | 65 | 60 |
| 51861937679 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51861937679 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 29 |  |  |  |
| 51861937679 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51861937679 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51861937679 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 105 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api graphql` | 68 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 12 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 1 |  |  |  |
| 51861937679 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51861937679 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51861937679 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51863022725#1** |  |  | 25 | 4 |  |  |
| 51863022725 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...13b98c5e9796a214a4878bb253f4c8c217527a0a` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` | 2 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...13b98c5e9796a214a4878bb253f4c8c217527a0a` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51863022725 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51865029359#1** |  |  | 14 | 0 | 9 | 1 |
| 51865029359 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51865029359 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |  |  |
| 51865029359 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51865029359 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51865029359 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51865029359 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
