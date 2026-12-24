# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,821 | 5% | 77 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,641 | 4.5% | 99 | 5,108 | 9 | 10.0 |
| Last year | 6,475 | 5% | 118 | 10,246 | 10 | 11.0 |
| All time | 6,475 | 5% | 118 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,151 |
| `failed` | 185 |
| `context_limit` | 98 |
| `stopped` | 41 |

## Last 7 days

880 sessions.

**Ran to an end without a report:** 225 of 863 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**872,866,517 tokens** over 1,297 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.1% of that prompt was served from cache**, over the 1,279 of 1,297 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 402,511 | 1,476,160 | 4,279,520 | 9,592,390 | 872,866,517 |
| messages per session | 65 | 148 | 283 | 345 | 67,582 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 321 | 36.5% |
| `engineer` | 306 | 34.8% |
| `atomaton` | 197 | 22.4% |
| `architect` | 56 | 6.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,642 | 372 | 134 | 4.3% |
| `read` | 5,336 | 97 | 3 | 1.8% |
| `grep` | 3,148 | 251 | 7 | 8% |
| `check_merge_readiness` | 1,040 | 41 | 2 | 3.9% |
| `get_issue_comments` | 688 | 16 | 2 | 2.3% |
| `load_skill` | 659 | 13 | 1 | 2% |
| `edit` | 644 | 10 | 0 | 1.6% |
| `commit_and_push` | 635 | 64 | 4 | 10.1% |
| `merge_base_into_branch` | 494 | 63 | 9 | 12.8% |
| `create_pr` | 465 | 118 | 2 | 25.4% |
| `get_issue` | 460 | 5 | 0 | 1.1% |
| `get_pr` | 428 | 9 | 1 | 2.1% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `get_pr_diff` | 381 | 2 | 0 | 0.5% |
| `get_job_log` | 298 | 7 | 1 | 2.3% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `search_issues` | 269 | 0 | 0 | 0% |
| `request_close_issue` | 249 | 4 | 0 | 1.6% |
| `delegate` | 240 | 1 | 0 | 0.4% |
| `get_check_runs` | 216 | 13 | 0 | 6% |
| `update_pr` | 193 | 6 | 0 | 3.1% |
| `get_branch` | 190 | 5 | 1 | 2.6% |
| `fetch` | 183 | 11 | 0 | 6% |
| `merge_pr` | 183 | 2 | 0 | 1.1% |
| `write` | 143 | 3 | 0 | 2.1% |
| `create_sub_issue` | 141 | 8 | 1 | 5.7% |
| `search_code` | 126 | 0 | 0 | 0% |
| `glob` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 0 | 0 | 0% |
| `launch_sub_agent` | 95 | 15 | 1 | 15.8% |
| `delegate_readonly_large` | 88 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 79 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 23 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,846 | 67.6% |
| `edit` | 1,530 | 17.7% |
| `open` | 650 | 7.5% |
| `search` | 402 | 4.7% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 408 | 61.9% |
| `conventions` | 200 | 30.3% |
| `invariant-shape` | 26 | 3.9% |
| `testing` | 11 | 1.7% |
| `object-design` | 6 | 0.9% |
| `reference-repos` | 3 | 0.5% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,118 sessions.

**Ran to an end without a report:** 558 of 2,062 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,179,906,622 tokens** over 2,586 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,561 of 2,586 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,208 | 2,823,411 | 9,217,315 | 35,882,108 | 3,179,906,622 |
| messages per session | 85 | 219 | 337 | 598 | 217,834 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 771 | 36.4% |
| `engineer` | 719 | 33.9% |
| `atomaton` | 533 | 25.2% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,773 | 1,047 | 573 | 2.8% |
| `read` | 23,279 | 251 | 20 | 1.1% |
| `grep` | 12,043 | 378 | 26 | 3.1% |
| `edit` | 5,864 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,955 | 51 | 2 | 2.6% |
| `load_skill` | 1,949 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,711 | 17 | 4 | 1% |
| `fetch` | 1,512 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,460 | 122 | 5 | 8.4% |
| `get_pr` | 1,444 | 15 | 4 | 1% |
| `get_issue` | 1,314 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,252 | 52 | 0 | 4.2% |
| `create_pr` | 1,066 | 198 | 3 | 18.6% |
| `get_pr_diff` | 911 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 770 | 9 | 1 | 1.2% |
| `request_close_issue` | 664 | 8 | 0 | 1.2% |
| `glob` | 644 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 590 | 75 | 9 | 12.7% |
| `search_issues` | 569 | 1 | 0 | 0.2% |
| `merge_pr` | 552 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 435 | 20 | 1 | 4.6% |
| `update_pr` | 423 | 26 | 0 | 6.1% |
| `search_code` | 422 | 0 | 2 | 0% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `get_job_log` | 313 | 9 | 1 | 2.9% |
| `delegate` | 305 | 3 | 0 | 1% |
| `get_workflow_run` | 305 | 9 | 3 | 3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 208 | 17 | 1 | 8.2% |
| `list_prs` | 200 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 115 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 23 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 27,060 | 71.6% |
| `edit` | 4,612 | 12.2% |
| `search` | 2,991 | 7.9% |
| `open` | 1,865 | 4.9% |
| `verify` | 1,245 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 953 | 48.9% |
| `conventions` | 895 | 45.9% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `testing` | 11 | 0.6% |
| `object-design` | 6 | 0.3% |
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

2,441 sessions.

**Ran to an end without a report:** 620 of 2,372 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,314,351,714 tokens** over 2,995 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,968 of 2,995 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,287 | 3,221,104 | 11,424,370 | 73,718,100 | 4,314,351,714 |
| messages per session | 89 | 234 | 397 | 731 | 271,395 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 906 | 37.1% |
| `engineer` | 826 | 33.8% |
| `atomaton` | 613 | 25.1% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,350 | 1,219 | 696 | 2.6% |
| `read` | 29,771 | 285 | 20 | 1% |
| `grep` | 17,024 | 490 | 46 | 2.9% |
| `edit` | 8,097 | 179 | 1 | 2.2% |
| `fetch` | 2,573 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,177 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,073 | 17 | 14 | 0.8% |
| `load_skill` | 2,050 | 23 | 3 | 1.1% |
| `get_pr` | 1,809 | 24 | 4 | 1.3% |
| `get_issue` | 1,681 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,668 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,607 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,248 | 256 | 3 | 20.5% |
| `get_pr_diff` | 1,054 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 776 | 9 | 0 | 1.2% |
| `search_issues` | 703 | 1 | 3 | 0.1% |
| `merge_pr` | 623 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 595 | 75 | 9 | 12.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `search_code` | 474 | 0 | 2 | 0% |
| `list_workflow_runs` | 435 | 20 | 1 | 4.6% |
| `update_pr` | 423 | 26 | 0 | 6.1% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 313 | 9 | 1 | 2.9% |
| `get_workflow_run` | 305 | 9 | 3 | 3% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 19 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 144 | 0 | 0 | 0% |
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
| `get_issue_family` | 23 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 33,907 | 73.2% |
| `edit` | 5,285 | 11.4% |
| `search` | 3,528 | 7.6% |
| `open` | 2,138 | 4.6% |
| `verify` | 1,492 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 953 | 42.2% |
| `conventions` | 895 | 39.6% |
| `project/conventions` | 241 | 10.7% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `testing` | 11 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `object-design` | 6 | 0.3% |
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

2,575 sessions.

**Ran to an end without a report:** 620 of 2,372 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 134 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,314,351,714 tokens** over 2,995 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 2,968 of 2,995 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,287 | 3,221,104 | 11,424,370 | 73,718,100 | 4,314,351,714 |
| messages per session | 85 | 230 | 396 | 731 | 272,016 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 922 | 35.8% |
| `reviewer` | 919 | 35.7% |
| `atomaton` | 637 | 24.7% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,350 | 1,219 | 696 | 2.6% |
| `read` | 29,771 | 285 | 20 | 1% |
| `grep` | 17,024 | 490 | 46 | 2.9% |
| `edit` | 8,097 | 179 | 1 | 2.2% |
| `fetch` | 2,573 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,177 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,073 | 17 | 14 | 0.8% |
| `load_skill` | 2,050 | 23 | 3 | 1.1% |
| `get_pr` | 1,809 | 24 | 4 | 1.3% |
| `get_issue` | 1,681 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,668 | 132 | 5 | 7.9% |
| `get_check_runs` | 1,607 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,248 | 256 | 3 | 20.5% |
| `get_pr_diff` | 1,054 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 983 | 9 | 1 | 0.9% |
| `glob` | 976 | 4 | 2 | 0.4% |
| `request_close_issue` | 776 | 9 | 0 | 1.2% |
| `search_issues` | 703 | 1 | 3 | 0.1% |
| `merge_pr` | 623 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 595 | 75 | 9 | 12.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `search_code` | 474 | 0 | 2 | 0% |
| `list_workflow_runs` | 435 | 20 | 1 | 4.6% |
| `update_pr` | 423 | 26 | 0 | 6.1% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_job_log` | 313 | 9 | 1 | 2.9% |
| `get_workflow_run` | 305 | 9 | 3 | 3% |
| `list_prs` | 268 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 19 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 144 | 0 | 0 | 0% |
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
| `get_issue_family` | 23 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 33,907 | 73.2% |
| `edit` | 5,285 | 11.4% |
| `search` | 3,528 | 7.6% |
| `open` | 2,138 | 4.6% |
| `verify` | 1,492 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 953 | 42.2% |
| `conventions` | 895 | 39.6% |
| `project/conventions` | 241 | 10.7% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `testing` | 11 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `object-design` | 6 | 0.3% |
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
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Sub-Issue Closed** | (all) | 1840 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 1667 |
| Atomaton Sub-Issue Closed | `api graphql` | 97 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 38 |
| Atomaton Sub-Issue Closed | `pr list` | 20 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 8 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1867` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1888` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2234` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 1 |
| **Atomaton Runner** | (all) | 1583 |
| Atomaton Runner | `api graphql` | 382 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 369 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 168 |
| Atomaton Runner | `run list` | 167 |
| Atomaton Runner | `pr view` | 80 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 41 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 36 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api rate_limit` | 22 |
| Atomaton Runner | `workflow run` | 20 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 19 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |
| Atomaton Runner | `pr list` | 18 |
| Atomaton Runner | `api repos/:repo/collaborators` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/commits/410136727d0cf1e1a635d301dabdfd970fe135b5/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4a65c8a2dea2a29ce50c55126174fca9def91c1f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c65d60ea928e147e542d5ff93caf534fa2186584/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Runner | `issue comment` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...410136727d0cf1e1a635d301dabdfd970fe135b5` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4a65c8a2dea2a29ce50c55126174fca9def91c1f` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...c65d60ea928e147e542d5ff93caf534fa2186584` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...d57de8e58927ba2dbfea89c17aeef30fdbe96b34` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...aca5f7602887fb1b5b92c3fe7deaadca02bfeeec` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...cd72db9863bc8d4a05c211089a98c1d72a8688c5` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2299` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue edit` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/:n/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a939381a6e71160d27b0637d997e0ea4af0aad56/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/aec83de7f217e67790db1115a888cc9729ecc16d/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Patrol** | (all) | 529 |
| Atomaton Patrol | `api graphql` | 167 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 149 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 117 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 29 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/410136727d0cf1e1a635d301dabdfd970fe135b5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/75742ccb6c3959a06b79728e1505a495da532fc5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/aec83de7f217e67790db1115a888cc9729ecc16d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d80907a4141aba8cac13da2384fb9d5971d1bd43/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 414 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 60 |
| Atomaton Validate PR | `pr view` | 47 |
| Atomaton Validate PR | `api graphql` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 38 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `workflow run` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Validate PR | `workflow view` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/4a65c8a2dea2a29ce50c55126174fca9def91c1f/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/compare/aaef969a1a9ee09238785125c39e4bdf75a8ba08...4a65c8a2dea2a29ce50c55126174fca9def91c1f` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/410136727d0cf1e1a635d301dabdfd970fe135b5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/aec83de7f217e67790db1115a888cc9729ecc16d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c65d60ea928e147e542d5ff93caf534fa2186584/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/aaef969a1a9ee09238785125c39e4bdf75a8ba08...c65d60ea928e147e542d5ff93caf534fa2186584` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/75742ccb6c3959a06b79728e1505a495da532fc5/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/8c0f6abbea29f1af36faa9976e6abd98e3898b25/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a939381a6e71160d27b0637d997e0ea4af0aad56/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d80907a4141aba8cac13da2384fb9d5971d1bd43/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/ba6918b86c1f3462a39a2d0cde5cc14baf3ec1d2...a939381a6e71160d27b0637d997e0ea4af0aad56` | 2 |
| **Atomaton Manual Comment** | (all) | 208 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Manual Comment | `api graphql` | 37 |
| Atomaton Manual Comment | `run list` | 37 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 29 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 21 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 87 |
| Atomaton Entry | `api graphql` | 22 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 17 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2310` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Entry | `issue view` | 1 |
| Atomaton Entry | `pr list` | 1 |
| **Atomaton Merge Queue** | (all) | 69 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 20 |
| Atomaton Merge Queue | `api graphql` | 15 |
| Atomaton Merge Queue | `pr view` | 5 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Merge Queue | `workflow run` | 3 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/aec83de7f217e67790db1115a888cc9729ecc16d/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/d57de8e58927ba2dbfea89c17aeef30fdbe96b34/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...aec83de7f217e67790db1115a888cc9729ecc16d` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...d57de8e58927ba2dbfea89c17aeef30fdbe96b34` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2299` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `pr merge` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow view` | 1 |
| **Atomaton Check** | (all) | 66 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 12 |
| Atomaton Check | `pr view` | 12 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Check | `run list` | 7 |
| Atomaton Check | `workflow run` | 7 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Check | `api repos/:repo/commits/4a65c8a2dea2a29ce50c55126174fca9def91c1f/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/c65d60ea928e147e542d5ff93caf534fa2186584/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/410136727d0cf1e1a635d301dabdfd970fe135b5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/75742ccb6c3959a06b79728e1505a495da532fc5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8c0f6abbea29f1af36faa9976e6abd98e3898b25/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/aec83de7f217e67790db1115a888cc9729ecc16d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d80907a4141aba8cac13da2384fb9d5971d1bd43/check-runs` | 1 |
| **Atomaton PR Closed** | (all) | 63 |
| Atomaton PR Closed | `api graphql` | 46 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/410136727d0cf1e1a635d301dabdfd970fe135b5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/c901c768d495e8c9041c502c937f157644b1edb6...66519983c4db7682b9ab470caec560703a07a0e4` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 4869 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 12:00 | 50 | 5105 | 674 | Atomaton Validate PR: 285, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 940, Atomaton Deploy: 8, Atomaton Check: 2147, Atomaton Runner: 1275, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |
| 2026-12-24 13:00 | 62 | 5318 | 708 | Atomaton Validate PR: 400, Atomaton Manual Comment: 351, Atomaton Check: 2177, Atomaton Patrol: 910, Atomaton Runner: 1475, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-24 14:00 | 48 | 5737 | 693 | Atomaton Validate PR: 363, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 58, Atomaton Check: 2975, Atomaton Runner: 1314, Atomaton Patrol: 1023, Atomaton New Release: 2 |
| 2026-12-24 15:00 | 43 | 3922 | 625 | Atomaton Validate PR: 262, Atomaton PR Closed: 77, Atomaton Deploy: 18, Atomaton Deploy Entry: 2, Atomaton Runner: 1320, Atomaton New Release: 2, Atomaton Patrol: 823, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 151, Atomaton Check: 1265 |
| 2026-12-24 16:00 | 58 | 2711 | 622 | Atomaton Validate PR: 358, Atomaton Runner: 879, Atomaton Check: 43, Atomaton Patrol: 792, Atomaton Manual Comment: 299, Atomaton Entry: 177, Atomaton PR Closed: 7, Atomaton Sub-Issue Closed: 55, Atomaton Deploy: 6, Atomaton Deploy Entry: 1, Atomaton PR Entry: 5, Atomaton New Release: 3, Atomaton Update: 17, Atomaton Merge Queue: 69 |
| 2026-12-24 17:00 | 62 | 4059 | 1932 | Atomaton Validate PR: 252, Atomaton Manual Comment: 121, Atomaton Sub-Issue Closed: 1840, Atomaton Runner: 1202, Atomaton Check: 44, Atomaton Deploy: 5, Atomaton Patrol: 529, Atomaton PR Closed: 63, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 12:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 13:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 14:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 15:00 | unknown | unknown | unknown | unknown | unknown | unknown |
| 2026-12-24 16:00 | 4533 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 17:00 | 4297 / 5000 | 4590 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51629126288#1** |  |  | 176 | 30 | -346 | 230 |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 69 |  |  |  |
| 51629126288 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51629126288 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 8 |  |  |  |
| 51629126288 | Atomaton Runner / run | `workflow run` | 5 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51629126288 | Atomaton Runner / run | `pr list` | 4 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 3 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/compare/main...cd72db9863bc8d4a05c211089a98c1d72a8688c5` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51629126288 | Atomaton Runner / run | `api repos/:repo/commits/4a65c8a2dea2a29ce50c55126174fca9def91c1f/check-runs` | 1 |  |  |  |
| 51629126288 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51633954601#1** |  |  | 0 | 0 |  |  |
| **51633834470#1** |  |  | 7 | 1 |  |  |
| 51633834470 | Atomaton Validate PR / validate | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 2 |  |  |  |
| 51633834470 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51633834470 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51633834470 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51633834470 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51633834470 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51634330469#1** |  |  | 22 | 6 |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/commits/30cbfd376c8efc5c7cb620dd30d17dd9af275308/check-runs` | 2 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51634330469 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51634642559#1** |  |  | 260 | 231 |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 242 |  |  |  |
| 51634642559 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51634641419#1** |  |  | 2 | 0 |  |  |
| 51634641419 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634641419 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51634698427#1** |  |  | 2 | 0 |  |  |
| 51634698427 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634698427 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51634700161#1** |  |  | 284 | 255 |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 267 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634700161 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| **51634760671#1** |  |  | 350 | 270 |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 33 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 10 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 271 |  |  |  |
| 51634760671 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51634758381#1** |  |  | 2 | 0 |  |  |
| 51634758381 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634758381 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51634823578#1** |  |  | 2 | 0 |  |  |
| 51634823578 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634823578 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51634823474#1** |  |  | 289 | 258 |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 271 |  |  |  |
| 51634823474 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51634889540#1** |  |  | 2 | 0 |  |  |
| 51634889540 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634889540 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51634891180#1** |  |  | 300 | 262 |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 1 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 271 |  |  |  |
| 51634891180 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51634956440#1** |  |  | 301 | 258 |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1867` | 1 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 10 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 3 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 271 |  |  |  |
| 51634956440 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51634954814#1** |  |  | 2 | 0 |  |  |
| 51634954814 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51634954814 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51635510319#1** |  |  | 39 | 10 |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/commits/aca5f7602887fb1b5b92c3fe7deaadca02bfeeec/check-runs` | 2 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635510319 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51635665830#1** |  |  | 161 | 0 | 100 | 45 |
| 51635665830 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51635665830 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 55 |  |  |  |
| 51635665830 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51635665830 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51635665830 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51635665830 | Atomaton Patrol / dashboard | `api graphql` | 97 |  |  |  |
| 51635665830 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51635651655#1** |  |  | 29 | 5 |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/commits/7736198aa34b71459264811a5eb23c34483825ff/check-runs` | 2 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51635651655 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51635934228#1** |  |  | 40 | 10 |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/commits/cd72db9863bc8d4a05c211089a98c1d72a8688c5/check-runs` | 2 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51635934228 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
