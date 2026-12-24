# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,704 | 4.3% | 63 | 4,724 | 7 | 8.9 |
| Last 30 days | 5,423 | 4.2% | 96 | 5,108 | 9 | 10.1 |
| Last year | 6,257 | 4.8% | 116 | 10,246 | 9 | 11.1 |
| All time | 6,257 | 4.8% | 116 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,956 |
| `failed` | 185 |
| `context_limit` | 75 |
| `stopped` | 41 |

## Last 7 days

878 sessions.

**Ran to an end without a report:** 216 of 861 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**844,517,735 tokens** over 1,322 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 1,300 of 1,322 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 385,190 | 1,396,633 | 4,028,637 | 9,592,390 | 844,517,735 |
| messages per session | 59 | 150 | 283 | 345 | 65,524 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 308 | 35.1% |
| `engineer` | 304 | 34.6% |
| `atomaton` | 201 | 22.9% |
| `architect` | 65 | 7.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,559 | 380 | 134 | 4.4% |
| `read` | 4,886 | 100 | 3 | 2% |
| `grep` | 3,053 | 239 | 7 | 7.8% |
| `check_merge_readiness` | 1,039 | 41 | 2 | 3.9% |
| `edit` | 706 | 16 | 0 | 2.3% |
| `get_issue_comments` | 671 | 16 | 2 | 2.4% |
| `commit_and_push` | 632 | 65 | 4 | 10.3% |
| `load_skill` | 627 | 13 | 1 | 2.1% |
| `merge_base_into_branch` | 480 | 61 | 9 | 12.7% |
| `create_pr` | 473 | 124 | 2 | 26.2% |
| `get_issue` | 455 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 421 | 20 | 1 | 4.8% |
| `get_pr` | 416 | 9 | 1 | 2.2% |
| `get_pr_diff` | 383 | 2 | 0 | 0.5% |
| `get_workflow_run` | 281 | 9 | 3 | 3.2% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `request_close_issue` | 255 | 4 | 0 | 1.6% |
| `get_job_log` | 245 | 7 | 1 | 2.9% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 217 | 13 | 0 | 6% |
| `get_branch` | 192 | 5 | 1 | 2.6% |
| `merge_pr` | 191 | 2 | 0 | 1% |
| `update_pr` | 181 | 6 | 0 | 3.3% |
| `fetch` | 178 | 10 | 0 | 5.6% |
| `create_sub_issue` | 140 | 7 | 1 | 5% |
| `write` | 140 | 3 | 0 | 2.1% |
| `search_code` | 138 | 0 | 0 | 0% |
| `glob` | 119 | 3 | 0 | 2.5% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 95 | 15 | 1 | 15.8% |
| `delegate_readonly_large` | 92 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 78 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 22 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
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
| `other` | 5,829 | 68.1% |
| `edit` | 1,495 | 17.5% |
| `open` | 628 | 7.3% |
| `search` | 393 | 4.6% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 396 | 63.2% |
| `conventions` | 196 | 31.3% |
| `invariant-shape` | 26 | 4.1% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,076 sessions.

**Ran to an end without a report:** 548 of 2,020 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,124,408,424 tokens** over 2,544 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,519 of 2,544 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,999 | 2,803,923 | 9,217,315 | 35,882,108 | 3,124,408,424 |
| messages per session | 84 | 221 | 338 | 598 | 213,651 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 745 | 35.9% |
| `engineer` | 706 | 34% |
| `atomaton` | 530 | 25.5% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,448 | 1,034 | 568 | 2.8% |
| `read` | 22,663 | 250 | 20 | 1.1% |
| `grep` | 11,825 | 356 | 26 | 3% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,923 | 51 | 2 | 2.7% |
| `load_skill` | 1,899 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,694 | 17 | 4 | 1% |
| `fetch` | 1,505 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,435 | 122 | 5 | 8.5% |
| `get_pr` | 1,423 | 15 | 4 | 1.1% |
| `get_issue` | 1,306 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,248 | 52 | 0 | 4.2% |
| `create_pr` | 1,054 | 197 | 3 | 18.7% |
| `get_pr_diff` | 902 | 3 | 0 | 0.3% |
| `write` | 820 | 13 | 0 | 1.6% |
| `get_branch` | 767 | 9 | 1 | 1.2% |
| `request_close_issue` | 658 | 8 | 0 | 1.2% |
| `glob` | 640 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 574 | 73 | 9 | 12.7% |
| `search_issues` | 564 | 1 | 0 | 0.2% |
| `merge_pr` | 549 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 425 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 408 | 26 | 0 | 6.4% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 289 | 9 | 3 | 3.1% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 198 | 0 | 5 | 0% |
| `delegate_large` | 136 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 123 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 110 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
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
| `other` | 26,907 | 71.9% |
| `edit` | 4,524 | 12.1% |
| `search` | 2,961 | 7.9% |
| `open` | 1,821 | 4.9% |
| `verify` | 1,235 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 930 | 49% |
| `conventions` | 885 | 46.6% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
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

2,399 sessions.

**Ran to an end without a report:** 610 of 2,330 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,258,853,516 tokens** over 2,953 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,926 of 2,953 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,553 | 3,202,052 | 11,424,370 | 73,718,100 | 4,258,853,516 |
| messages per session | 89 | 234 | 398 | 731 | 267,212 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 880 | 36.7% |
| `engineer` | 813 | 33.9% |
| `atomaton` | 610 | 25.4% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,025 | 1,206 | 691 | 2.6% |
| `read` | 29,155 | 284 | 20 | 1% |
| `grep` | 16,806 | 468 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,566 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,145 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,056 | 17 | 14 | 0.8% |
| `load_skill` | 2,000 | 23 | 3 | 1.2% |
| `get_pr` | 1,788 | 24 | 4 | 1.3% |
| `get_issue` | 1,673 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,643 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,236 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,045 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 980 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 770 | 9 | 0 | 1.2% |
| `search_issues` | 698 | 1 | 3 | 0.1% |
| `merge_pr` | 620 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 579 | 73 | 9 | 12.6% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 425 | 20 | 1 | 4.7% |
| `update_pr` | 408 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 289 | 9 | 3 | 3.1% |
| `list_prs` | 266 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 70 | 2 | 0 | 2.9% |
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
| `get_issue_family` | 18 | 0 | 0 | 0% |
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
| `other` | 33,754 | 73.3% |
| `edit` | 5,197 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.5% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 930 | 42.1% |
| `conventions` | 885 | 40% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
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

2,531 sessions.

**Ran to an end without a report:** 610 of 2,330 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 132 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,258,853,516 tokens** over 2,953 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,926 of 2,953 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,553 | 3,202,052 | 11,424,370 | 73,718,100 | 4,258,853,516 |
| messages per session | 84 | 231 | 396 | 731 | 267,827 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 907 | 35.8% |
| `reviewer` | 893 | 35.3% |
| `atomaton` | 634 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,025 | 1,206 | 691 | 2.6% |
| `read` | 29,155 | 284 | 20 | 1% |
| `grep` | 16,806 | 468 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,566 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,145 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,056 | 17 | 14 | 0.8% |
| `load_skill` | 2,000 | 23 | 3 | 1.2% |
| `get_pr` | 1,788 | 24 | 4 | 1.3% |
| `get_issue` | 1,673 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,643 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,236 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,045 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 980 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 770 | 9 | 0 | 1.2% |
| `search_issues` | 698 | 1 | 3 | 0.1% |
| `merge_pr` | 620 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 579 | 73 | 9 | 12.6% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 425 | 20 | 1 | 4.7% |
| `update_pr` | 408 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 289 | 9 | 3 | 3.1% |
| `list_prs` | 266 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 70 | 2 | 0 | 2.9% |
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
| `get_issue_family` | 18 | 0 | 0 | 0% |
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
| `other` | 33,754 | 73.3% |
| `edit` | 5,197 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.5% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 930 | 42.1% |
| `conventions` | 885 | 40% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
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
| **Atomaton Check** | (all) | 1738 |
| Atomaton Check | `run list` | 648 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 436 |
| Atomaton Check | `api graphql` | 140 |
| Atomaton Check | `api repos/:repo/issues/:n` | 104 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 88 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 33 |
| Atomaton Check | `pr list` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `workflow run` | 14 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Check | `pr view` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `api rate_limit` | 4 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `api user` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| Atomaton Check | `release download` | 4 |
| Atomaton Check | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ad912bef24aedc57d94c258e5f64e6cc95fe0e50/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c3a62350f27fe8e43c6ca30c5176bfecfd974540/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1266 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 325 |
| Atomaton Runner | `api graphql` | 162 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 150 |
| Atomaton Runner | `run list` | 141 |
| Atomaton Runner | `pr view` | 97 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 40 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 34 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 29 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 26 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 23 |
| Atomaton Runner | `api rate_limit` | 20 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Runner | `pr list` | 14 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/commits/c3a62350f27fe8e43c6ca30c5176bfecfd974540/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/compare/main...c3a62350f27fe8e43c6ca30c5176bfecfd974540` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...f0d6034e2448fe8a28ff9286ea2e0e90ef249379` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...46089d5695827b855da06b320d8185246e837fa9` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...857e50ce3970a8f1dc8c44f77ef80f4142c66b24` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...8d68dd305053ba7d07b808a22815fb64f5de422e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...b47d3f677984881978fb13520ab642c1c599f9fd` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |
| Atomaton Runner | `api repos/:repo/issues` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2293` | 1 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2274` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue list` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 621 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 194 |
| Atomaton Patrol | `api graphql` | 191 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 110 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 35 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 25 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `pr view` | 8 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c3a62350f27fe8e43c6ca30c5176bfecfd974540/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `label create` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 330 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 52 |
| Atomaton Validate PR | `run list` | 40 |
| Atomaton Validate PR | `api graphql` | 36 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 29 |
| Atomaton Validate PR | `pr view` | 29 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Validate PR | `workflow run` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/c3a62350f27fe8e43c6ca30c5176bfecfd974540/check-runs` | 7 |
| Atomaton Validate PR | `workflow view` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 4 |
| Atomaton Validate PR | `release download` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4b59b4ea61cd1d7cc44e42240b0ef8a7a02bcbef/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Manual Comment** | (all) | 13 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...27fde70cf3a809941e90883648ab1af5cd55db4f` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 3985 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 15 | 893 | 74 | Atomaton Validate PR: 120, Atomaton Manual Comment: 13, Atomaton PR Closed: 9, Atomaton Patrol: 62, Atomaton Deploy: 4, Atomaton Check: 446, Atomaton Runner: 238, Atomaton Deploy Entry: 1 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51578014036#1** |  |  | 87 | 16 | 50 | 24 |
| 51578014036 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51578014036 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51578014036 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51579572814#1** |  |  | 8 | 1 |  |  |
| 51579572814 | Atomaton Validate PR / validate | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 2 |  |  |  |
| 51579572814 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51579572814 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51579572814 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51579572814 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51579572814 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51579572814 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51579543229#1** |  |  | 0 | 0 |  |  |
| **51578652759#1** |  |  | 128 | 28 | 33 | 9 |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51578652759 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51578652759 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 5 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 4 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/compare/main...46089d5695827b855da06b320d8185246e837fa9` | 3 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51578652759 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51578652759 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 1 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51578652759 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51579871983#1** |  |  | 439 | 0 |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `run list` | 171 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 106 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51579871983 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51579871983 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51579871983 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51579871983 | Atomaton Check / signal-validation | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 1 |  |  |  |
| 51579871983 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51579871983 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51579871983 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51579871983 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51579737634#1** |  |  | 8 | 1 |  |  |
| 51579737634 | Atomaton Validate PR / validate | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 2 |  |  |  |
| 51579737634 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51579737634 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51579737634 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51579737634 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51579737634 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51579737634 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51580107940#1** |  |  | 7 | 0 |  |  |
| 51580107940 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51580107940 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51580107940 | Atomaton Check / signal-validation | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 1 |  |  |  |
| 51580107940 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51580107940 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51580107940 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51580107940 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51580099128#1** |  |  | 22 | 5 |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 2 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51580099128 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51580541442#1** |  |  | 13 | 1 |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51580541442 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51580599673#1** |  |  | 20 | 6 |  |  |
| 51580599673 | Atomaton Validate PR / machinery | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |  |  |  |
| 51580599673 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 2 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51580599673 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51580974076#1** |  |  | 100 | 23 | 53 | 17 |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51580974076 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51580974076 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api graphql` | 5 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 5 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/compare/main...b47d3f677984881978fb13520ab642c1c599f9fd` | 3 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51580974076 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51580974076 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51580974076 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| **51581907641#1** |  |  | 9 | 0 |  |  |
| 51581907641 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51581907641 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51581907641 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51581907641 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51581907641 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 1 |  |  |  |
| 51581907641 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51581907641 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51581907641 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51581908290#1** |  |  | 1 | 0 |  |  |
| 51581908290 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51581945122#1** |  |  | 4 | 0 |  |  |
| 51581945122 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...27fde70cf3a809941e90883648ab1af5cd55db4f` | 1 |  |  |  |
| 51581945122 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51581945122 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51581945122 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51580506508#1** |  |  | 138 | 29 | 72 | 24 |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api graphql` | 27 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51580506508 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51580506508 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 5 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/compare/main...8d68dd305053ba7d07b808a22815fb64f5de422e` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51580506508 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51581846014#1** |  |  | 19 | 3 |  |  |
| 51581846014 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 2 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51581846014 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51582151386#1** |  |  | 37 | 5 |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 3 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51582151386 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51582503739#1** |  |  | 62 | 0 | 65 | 14 |
| 51582503739 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51582503739 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51582503739 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 51 |  |  |  |
| 51582503739 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51582503739 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51582503739 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51582503739 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51582703505#1** |  |  | 14 | 1 |  |  |
| 51582703505 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 2 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51582703505 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51582943293#1** |  |  | 8 | 1 |  |  |
| 51582943293 | Atomaton Validate PR / validate | `api repos/:repo/commits/4b59b4ea61cd1d7cc44e42240b0ef8a7a02bcbef/check-runs` | 2 |  |  |  |
| 51582943293 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51582943293 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51582943293 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51582943293 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51582943293 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51582943293 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
