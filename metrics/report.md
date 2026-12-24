# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,772 | 4.9% | 75 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,580 | 4.4% | 99 | 5,108 | 9 | 10.0 |
| Last year | 6,414 | 5% | 117 | 10,246 | 10 | 11.0 |
| All time | 6,414 | 5% | 117 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,095 |
| `failed` | 185 |
| `context_limit` | 93 |
| `stopped` | 41 |

## Last 7 days

876 sessions.

**Ran to an end without a report:** 221 of 859 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**864,643,167 tokens** over 1,291 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,272 of 1,291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 402,125 | 1,467,543 | 4,279,520 | 9,592,390 | 864,643,167 |
| messages per session | 64 | 148 | 283 | 345 | 66,877 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 316 | 36.1% |
| `engineer` | 306 | 34.9% |
| `atomaton` | 198 | 22.6% |
| `architect` | 56 | 6.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,647 | 371 | 134 | 4.3% |
| `read` | 5,213 | 96 | 3 | 1.8% |
| `grep` | 3,109 | 246 | 7 | 7.9% |
| `check_merge_readiness` | 1,034 | 41 | 2 | 4% |
| `get_issue_comments` | 685 | 16 | 2 | 2.3% |
| `edit` | 654 | 15 | 0 | 2.3% |
| `load_skill` | 641 | 13 | 1 | 2% |
| `commit_and_push` | 632 | 64 | 4 | 10.1% |
| `merge_base_into_branch` | 491 | 62 | 9 | 12.6% |
| `create_pr` | 465 | 119 | 2 | 25.6% |
| `get_issue` | 458 | 5 | 0 | 1.1% |
| `get_pr` | 424 | 9 | 1 | 2.1% |
| `list_workflow_runs` | 417 | 20 | 1 | 4.8% |
| `get_pr_diff` | 378 | 2 | 0 | 0.5% |
| `get_job_log` | 288 | 7 | 1 | 2.4% |
| `get_workflow_run` | 284 | 9 | 3 | 3.2% |
| `search_issues` | 269 | 0 | 0 | 0% |
| `request_close_issue` | 250 | 4 | 0 | 1.6% |
| `delegate` | 240 | 1 | 0 | 0.4% |
| `get_check_runs` | 214 | 13 | 0 | 6.1% |
| `update_pr` | 191 | 6 | 0 | 3.1% |
| `get_branch` | 190 | 5 | 1 | 2.6% |
| `merge_pr` | 184 | 2 | 0 | 1.1% |
| `fetch` | 178 | 10 | 0 | 5.6% |
| `write` | 143 | 3 | 0 | 2.1% |
| `create_sub_issue` | 141 | 8 | 1 | 5.7% |
| `search_code` | 125 | 0 | 0 | 0% |
| `glob` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 94 | 15 | 1 | 16% |
| `delegate_readonly_large` | 88 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 79 | 0 | 1 | 0% |
| `list` | 57 | 2 | 0 | 3.5% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 40 | 0 | 0 | 0% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 22 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,855 | 67.7% |
| `edit` | 1,531 | 17.7% |
| `open` | 647 | 7.5% |
| `search` | 402 | 4.6% |
| `verify` | 212 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 398 | 62.1% |
| `conventions` | 198 | 30.9% |
| `invariant-shape` | 26 | 4.1% |
| `testing` | 7 | 1.1% |
| `object-design` | 4 | 0.6% |
| `reference-repos` | 3 | 0.5% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,107 sessions.

**Ran to an end without a report:** 553 of 2,051 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,170,184,446 tokens** over 2,574 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,549 of 2,574 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 573,589 | 2,823,411 | 9,217,315 | 35,882,108 | 3,170,184,446 |
| messages per session | 85 | 219 | 337 | 598 | 216,824 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 764 | 36.3% |
| `engineer` | 716 | 34% |
| `atomaton` | 532 | 25.2% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,710 | 1,044 | 572 | 2.8% |
| `read` | 23,146 | 250 | 20 | 1.1% |
| `grep` | 11,997 | 373 | 26 | 3.1% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,946 | 51 | 2 | 2.6% |
| `load_skill` | 1,929 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,708 | 17 | 4 | 1% |
| `fetch` | 1,507 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,453 | 122 | 5 | 8.4% |
| `get_pr` | 1,440 | 15 | 4 | 1% |
| `get_issue` | 1,312 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,250 | 52 | 0 | 4.2% |
| `create_pr` | 1,061 | 197 | 3 | 18.6% |
| `get_pr_diff` | 908 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 770 | 9 | 1 | 1.2% |
| `request_close_issue` | 662 | 8 | 0 | 1.2% |
| `glob` | 644 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 586 | 74 | 9 | 12.6% |
| `search_issues` | 569 | 1 | 0 | 0.2% |
| `merge_pr` | 551 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 430 | 20 | 1 | 4.7% |
| `search_code` | 421 | 0 | 2 | 0% |
| `update_pr` | 421 | 26 | 0 | 6.2% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `delegate` | 305 | 3 | 0 | 1% |
| `get_job_log` | 303 | 9 | 1 | 3% |
| `get_workflow_run` | 301 | 9 | 3 | 3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 207 | 17 | 1 | 8.2% |
| `list_prs` | 200 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 112 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 22 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 27,015 | 71.6% |
| `edit` | 4,599 | 12.2% |
| `search` | 2,991 | 7.9% |
| `open` | 1,862 | 4.9% |
| `verify` | 1,243 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 942 | 48.8% |
| `conventions` | 892 | 46.2% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `testing` | 7 | 0.4% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `object-design` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,430 sessions.

**Ran to an end without a report:** 615 of 2,361 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,304,629,538 tokens** over 2,983 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,956 of 2,983 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,878 | 3,221,104 | 11,424,370 | 73,718,100 | 4,304,629,538 |
| messages per session | 89 | 234 | 397 | 731 | 270,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 899 | 37% |
| `engineer` | 823 | 33.9% |
| `atomaton` | 612 | 25.2% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,287 | 1,216 | 695 | 2.6% |
| `read` | 29,638 | 284 | 20 | 1% |
| `grep` | 16,978 | 485 | 46 | 2.9% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,568 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,168 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,070 | 17 | 14 | 0.8% |
| `load_skill` | 2,030 | 23 | 3 | 1.1% |
| `get_pr` | 1,805 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,661 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,605 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,243 | 255 | 3 | 20.5% |
| `get_pr_diff` | 1,051 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 774 | 9 | 0 | 1.2% |
| `search_issues` | 703 | 1 | 3 | 0.1% |
| `merge_pr` | 622 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 591 | 74 | 9 | 12.5% |
| `search_code` | 473 | 0 | 2 | 0% |
| `list_workflow_runs` | 430 | 20 | 1 | 4.7% |
| `update_pr` | 421 | 26 | 0 | 6.2% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 303 | 9 | 1 | 3% |
| `get_workflow_run` | 301 | 9 | 3 | 3% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 141 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 22 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 33,862 | 73.2% |
| `edit` | 5,272 | 11.4% |
| `search` | 3,528 | 7.6% |
| `open` | 2,135 | 4.6% |
| `verify` | 1,490 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 942 | 42.1% |
| `conventions` | 892 | 39.8% |
| `project/conventions` | 241 | 10.8% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `testing` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `object-design` | 4 | 0.2% |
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

2,563 sessions.

**Ran to an end without a report:** 615 of 2,361 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 133 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,304,629,538 tokens** over 2,983 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,956 of 2,983 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,878 | 3,221,104 | 11,424,370 | 73,718,100 | 4,304,629,538 |
| messages per session | 85 | 230 | 396 | 731 | 271,003 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 918 | 35.8% |
| `reviewer` | 912 | 35.6% |
| `atomaton` | 636 | 24.8% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,287 | 1,216 | 695 | 2.6% |
| `read` | 29,638 | 284 | 20 | 1% |
| `grep` | 16,978 | 485 | 46 | 2.9% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,568 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,168 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,070 | 17 | 14 | 0.8% |
| `load_skill` | 2,030 | 23 | 3 | 1.1% |
| `get_pr` | 1,805 | 24 | 4 | 1.3% |
| `get_issue` | 1,679 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,661 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,605 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,243 | 255 | 3 | 20.5% |
| `get_pr_diff` | 1,051 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 774 | 9 | 0 | 1.2% |
| `search_issues` | 703 | 1 | 3 | 0.1% |
| `merge_pr` | 622 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 591 | 74 | 9 | 12.5% |
| `search_code` | 473 | 0 | 2 | 0% |
| `list_workflow_runs` | 430 | 20 | 1 | 4.7% |
| `update_pr` | 421 | 26 | 0 | 6.2% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 303 | 9 | 1 | 3% |
| `get_workflow_run` | 301 | 9 | 3 | 3% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 141 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 22 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 33,862 | 73.2% |
| `edit` | 5,272 | 11.4% |
| `search` | 3,528 | 7.6% |
| `open` | 2,135 | 4.6% |
| `verify` | 1,490 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 942 | 42.1% |
| `conventions` | 892 | 39.8% |
| `project/conventions` | 241 | 10.8% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `testing` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `object-design` | 4 | 0.2% |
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
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 844 |
| Atomaton Check | `run list` | 302 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 219 |
| Atomaton Check | `api graphql` | 70 |
| Atomaton Check | `api repos/:repo/issues/:n` | 52 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 44 |
| Atomaton Check | `issue list` | 42 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Check | `pr list` | 16 |
| Atomaton Check | `api repos/:repo/collaborators` | 14 |
| Atomaton Check | `issue create` | 14 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `pr view` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 4 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api rate_limit` | 2 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 2 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Check | `api user` | 2 |
| Atomaton Check | `issue close` | 2 |
| Atomaton Check | `issue comment` | 2 |
| Atomaton Check | `release download` | 2 |
| Atomaton Check | `api repos/:repo/commits/39d949ee803448945e2c5af954a90aa953498efd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d454122299c061da20609605a56b2bbc418614cc/check-runs` | 1 |
| **Atomaton Runner** | (all) | 779 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 188 |
| Atomaton Runner | `api graphql` | 173 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 94 |
| Atomaton Runner | `run list` | 75 |
| Atomaton Runner | `pr view` | 49 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 18 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 11 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Runner | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 9 |
| Atomaton Runner | `workflow run` | 9 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/commits/743fa30b0f3247b31152f7ce05af5560be71991e/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...5e95fe94fe617cee6e44b0e0a4e848004c55daea` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...743fa30b0f3247b31152f7ce05af5560be71991e` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d57de8e58927ba2dbfea89c17aeef30fdbe96b34` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2293` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2300` | 2 |
| Atomaton Runner | `issue close` | 2 |
| Atomaton Runner | `issue view` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d454122299c061da20609605a56b2bbc418614cc/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2300` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 471 |
| Atomaton Patrol | `api graphql` | 163 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 159 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 64 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 26 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/39d949ee803448945e2c5af954a90aa953498efd/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4d8a11544bb89366aa065780c85936e968ea80de/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 1 |
| **Atomaton Validate PR** | (all) | 191 |
| Atomaton Validate PR | `pr view` | 25 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 22 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `api graphql` | 11 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a939381a6e71160d27b0637d997e0ea4af0aad56/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/39d949ee803448945e2c5af954a90aa953498efd/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/39d949ee803448945e2c5af954a90aa953498efd/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d454122299c061da20609605a56b2bbc418614cc/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2...0dcac7339029f8137471c47054fe0f1645976c49` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `pr merge` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2...a939381a6e71160d27b0637d997e0ea4af0aad56` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...0dcac7339029f8137471c47054fe0f1645976c49` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...39d949ee803448945e2c5af954a90aa953498efd` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 30 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 25 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Manual Comment** | (all) | 24 |
| Atomaton Manual Comment | `run list` | 9 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 14 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 7 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Deploy | `api repos/:repo/compare/37076f066f31f89ce83f2ba25dff11ade8320c0a...6902ab875113c36b8515dda0c489a06aed3e0a8f` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 2382 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 50 | 5105 | 674 | Atomaton Validate PR: 285, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 940, Atomaton Deploy: 8, Atomaton Check: 2147, Atomaton Runner: 1275, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |
| 2026-12-24 13:00 | 62 | 5318 | 708 | Atomaton Validate PR: 400, Atomaton Manual Comment: 351, Atomaton Check: 2177, Atomaton Patrol: 910, Atomaton Runner: 1475, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 48 | 5737 | 693 | Atomaton Validate PR: 363, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 58, Atomaton Check: 2975, Atomaton Runner: 1314, Atomaton Patrol: 1023, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 43 | 3922 | 625 | Atomaton Validate PR: 262, Atomaton PR Closed: 77, Atomaton Deploy: 18, Atomaton Deploy Entry: 2, Atomaton Runner: 1320, Atomaton New Release: 2, Atomaton Patrol: 823, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 151, Atomaton Check: 1265 |
| 2026-12-24 16:00 | 16 | 321 | 49 | Atomaton Validate PR: 99, Atomaton Runner: 124, Atomaton Check: 0, Atomaton Patrol: 39, Atomaton Manual Comment: 24, Atomaton Entry: 3, Atomaton PR Closed: 7, Atomaton Sub-Issue Closed: 25 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51615914569#1** |  |  | 94 | 15 | 103 | 79 |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 33 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51615914569 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2293` | 2 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51615914569 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51618200290#1** |  |  | 3 | 0 |  |  |
| 51618200290 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2` | 1 |  |  |  |
| 51618200290 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51618200290 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51618467978#1** |  |  | 43 | 9 |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 2 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51618467978 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51618946770#1** |  |  | 132 | 34 | 24 | 14 |
| 51618946770 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51618946770 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51618946770 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 5 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/compare/main...5e95fe94fe617cee6e44b0e0a4e848004c55daea` | 3 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51618946770 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51618946770 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51618946770 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51621126275#1** |  |  | 8 | 1 |  |  |
| 51621126275 | Atomaton Validate PR / validate | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 2 |  |  |  |
| 51621126275 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51621126275 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51621126275 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51621126275 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51621126275 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51621126275 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51619905544#1** |  |  | 124 | 28 | 27 | 10 |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51619905544 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51619905544 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 3 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/compare/main...d57de8e58927ba2dbfea89c17aeef30fdbe96b34` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/commits/5e95fe94fe617cee6e44b0e0a4e848004c55daea/check-runs` | 1 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51619905544 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51621497603#1** |  |  | 0 | 0 |  |  |
| **51621396738#1** |  |  | 7 | 1 |  |  |
| 51621396738 | Atomaton Validate PR / validate | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 2 |  |  |  |
| 51621396738 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51621396738 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51621396738 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51621396738 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51621396738 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51621734084#1** |  |  | 39 | 0 | 46 | 1 |
| 51621734084 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51621734084 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 30 |  |  |  |
| 51621734084 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51621734084 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51621734084 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51621734084 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51621810636#1** |  |  | 7 | 1 |  |  |
| 51621810636 | Atomaton Validate PR / validate | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 2 |  |  |  |
| 51621810636 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51621810636 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51621810636 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51621810636 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51621810636 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51621933270#1** |  |  | 14 | 1 |  |  |
| 51621933270 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/check-runs` | 2 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `api repos/:repo/compare/ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2...0dcac7339029f8137471c47054fe0f1645976c49` | 1 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51621933270 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51622430533#1** |  |  | 13 | 1 |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51622430533 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51622485383#1** |  |  | 9 | 1 |  |  |
| 51622485383 | Atomaton Validate PR / validate | `api repos/:repo/commits/a939381a6e71160d27b0637d997e0ea4af0aad56/check-runs` | 2 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51622485383 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51623011975#1** |  |  | 9 | 1 |  |  |
| 51623011975 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51623011975 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51623011975 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51623011975 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51623011975 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51623769638#1** |  |  | 3 | 0 |  |  |
| 51623769638 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51623769638 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51624137646#1** |  |  | 31 | 3 |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/check-runs` | 2 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/statuses` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/compare/ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2...0dcac7339029f8137471c47054fe0f1645976c49` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/check-runs` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/statuses` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...0dcac7339029f8137471c47054fe0f1645976c49` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51624137646 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51624694811#1** |  |  | 7 | 0 |  |  |
| 51624694811 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51624694811 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51624694811 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51624694811 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/0dcac7339029f8137471c47054fe0f1645976c49/check-runs` | 1 |  |  |  |
| 51624694811 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51624694811 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51624694811 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51624810859#1** |  |  | 23 | 6 |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/commits/a939381a6e71160d27b0637d997e0ea4af0aad56/check-runs` | 2 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/compare/ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2...a939381a6e71160d27b0637d997e0ea4af0aad56` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51624810859 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51625526370#1** |  |  | 2 | 0 |  |  |
| 51625526370 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51625526370 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51625527274#1** |  |  | 25 | 5 |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 1 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51625527274 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
