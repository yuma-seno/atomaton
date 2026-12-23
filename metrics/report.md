# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,882 | 1.1% | 40 | 4,724 | 6 | 7.7 |
| Last 30 days | 4,432 | 3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,260 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,260 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,055 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

771 sessions.

**Ran to an end without a report:** 170 of 767 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**611,120,465 tokens** over 1,075 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 1,052 of 1,075 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 322,043 | 1,292,449 | 3,600,761 | 9,592,390 | 611,120,465 |
| messages per session | 47 | 131 | 258 | 345 | 48,116 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 258 | 33.5% |
| `reviewer` | 254 | 32.9% |
| `atomaton` | 193 | 25% |
| `architect` | 66 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,487 | 293 | 104 | 4.5% |
| `read` | 3,350 | 98 | 2 | 2.9% |
| `grep` | 2,262 | 197 | 7 | 8.7% |
| `edit` | 703 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 674 | 33 | 1 | 4.9% |
| `commit_and_push` | 498 | 57 | 1 | 11.4% |
| `create_pr` | 442 | 134 | 2 | 30.3% |
| `load_skill` | 406 | 14 | 2 | 3.4% |
| `get_issue_comments` | 392 | 14 | 2 | 3.6% |
| `get_issue` | 283 | 3 | 0 | 1.1% |
| `merge_base_into_branch` | 281 | 75 | 9 | 26.7% |
| `list_workflow_runs` | 280 | 12 | 0 | 4.3% |
| `get_pr` | 252 | 8 | 2 | 3.2% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `delegate` | 222 | 1 | 0 | 0.5% |
| `request_close_issue` | 221 | 4 | 0 | 1.8% |
| `get_pr_diff` | 217 | 2 | 0 | 0.9% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
| `search_issues` | 211 | 0 | 0 | 0% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 150 | 7 | 0 | 4.7% |
| `create_sub_issue` | 149 | 7 | 1 | 4.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `get_check_runs` | 142 | 11 | 0 | 7.7% |
| `get_branch` | 134 | 7 | 0 | 5.2% |
| `write` | 134 | 3 | 0 | 2.2% |
| `update_pr` | 106 | 6 | 0 | 5.7% |
| `glob` | 104 | 3 | 0 | 2.9% |
| `launch_sub_agent` | 102 | 16 | 1 | 15.7% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 1 | 0 | 1.5% |
| `delegate_readonly_large` | 65 | 0 | 0 | 0% |
| `list` | 62 | 3 | 0 | 4.8% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `reload_environment` | 30 | 6 | 0 | 20% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,509 | 69.5% |
| `edit` | 1,001 | 15.4% |
| `open` | 481 | 7.4% |
| `search` | 343 | 5.3% |
| `verify` | 153 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 245 | 60.3% |
| `conventions` | 141 | 34.7% |
| `invariant-shape` | 15 | 3.7% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,899 sessions.

**Ran to an end without a report:** 497 of 1,856 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,854,822,839 tokens** over 2,192 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,168 of 2,192 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,048,470 | 9,592,390 | 35,882,108 | 2,854,822,839 |
| messages per session | 79 | 223 | 340 | 598 | 193,561 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 668 | 35.2% |
| `engineer` | 640 | 33.7% |
| `atomaton` | 502 | 26.4% |
| `architect` | 81 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,122 | 940 | 532 | 2.7% |
| `read` | 20,932 | 243 | 19 | 1.2% |
| `grep` | 10,901 | 303 | 26 | 2.8% |
| `edit` | 5,836 | 141 | 1 | 2.4% |
| `load_skill` | 1,665 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,518 | 43 | 1 | 2.8% |
| `fetch` | 1,468 | 103 | 1 | 7% |
| `get_issue_comments` | 1,409 | 15 | 4 | 1.1% |
| `commit_and_push` | 1,272 | 114 | 2 | 9% |
| `get_pr` | 1,253 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,168 | 50 | 0 | 4.3% |
| `get_issue` | 1,127 | 4 | 2 | 0.4% |
| `create_pr` | 985 | 196 | 3 | 19.9% |
| `write` | 798 | 13 | 0 | 1.6% |
| `get_pr_diff` | 728 | 3 | 0 | 0.4% |
| `get_branch` | 704 | 11 | 0 | 1.6% |
| `list` | 625 | 7 | 0 | 1.1% |
| `glob` | 618 | 3 | 1 | 0.5% |
| `request_close_issue` | 602 | 8 | 0 | 1.3% |
| `merge_pr` | 523 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 482 | 1 | 0 | 0.2% |
| `search_issues` | 481 | 1 | 0 | 0.2% |
| `search_code` | 413 | 0 | 2 | 0% |
| `merge_base_into_branch` | 373 | 87 | 9 | 23.3% |
| `update_pr` | 331 | 26 | 0 | 7.9% |
| `create_sub_issue` | 316 | 12 | 2 | 3.8% |
| `delegate` | 285 | 3 | 0 | 1.1% |
| `list_workflow_runs` | 280 | 12 | 0 | 4.3% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
| `launch_sub_agent` | 200 | 18 | 1 | 9% |
| `list_prs` | 157 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly` | 105 | 0 | 0 | 0% |
| `delegate_readonly_large` | 93 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 42 | 2 | 0 | 4.8% |
| `reload_environment` | 36 | 6 | 0 | 16.7% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,439 | 72.4% |
| `edit` | 3,982 | 11.3% |
| `search` | 2,886 | 8.2% |
| `open` | 1,653 | 4.7% |
| `verify` | 1,162 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 823 | 49.4% |
| `japanese` | 772 | 46.4% |
| `invariant-shape` | 31 | 1.9% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,219 sessions.

**Ran to an end without a report:** 557 of 2,163 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,989,065,304 tokens** over 2,600 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,574 of 2,600 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,288 | 3,466,667 | 11,776,383 | 73,718,100 | 3,989,065,304 |
| messages per session | 85 | 237 | 400 | 731 | 246,768 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 802 | 36.1% |
| `engineer` | 745 | 33.6% |
| `atomaton` | 582 | 26.2% |
| `architect` | 82 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,595 | 1,111 | 654 | 2.5% |
| `read` | 27,396 | 277 | 19 | 1% |
| `grep` | 15,871 | 415 | 46 | 2.6% |
| `edit` | 8,050 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,770 | 15 | 14 | 0.8% |
| `load_skill` | 1,764 | 24 | 3 | 1.4% |
| `check_merge_readiness` | 1,739 | 43 | 1 | 2.5% |
| `get_pr` | 1,616 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,522 | 63 | 0 | 4.1% |
| `get_issue` | 1,492 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,478 | 124 | 2 | 8.4% |
| `create_pr` | 1,164 | 253 | 3 | 21.7% |
| `list` | 1,016 | 12 | 0 | 1.2% |
| `write` | 1,001 | 15 | 0 | 1.5% |
| `glob` | 949 | 4 | 2 | 0.4% |
| `get_branch` | 917 | 11 | 0 | 1.2% |
| `get_pr_diff` | 871 | 6 | 0 | 0.7% |
| `request_close_issue` | 712 | 9 | 0 | 1.3% |
| `search_issues` | 613 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 465 | 0 | 2 | 0% |
| `merge_base_into_branch` | 378 | 87 | 9 | 23% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 331 | 26 | 0 | 7.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 314 | 3 | 0 | 1% |
| `list_workflow_runs` | 280 | 12 | 0 | 4.3% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `list_prs` | 225 | 0 | 4 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 147 | 3 | 0 | 2% |
| `delegate_readonly` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 100 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 59 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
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
| `other` | 32,191 | 73.8% |
| `edit` | 4,648 | 10.7% |
| `search` | 3,422 | 7.8% |
| `open` | 1,925 | 4.4% |
| `verify` | 1,409 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 823 | 41.7% |
| `japanese` | 772 | 39.1% |
| `project/conventions` | 241 | 12.2% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 31 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

2,342 sessions.

**Ran to an end without a report:** 557 of 2,163 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,989,065,304 tokens** over 2,600 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,574 of 2,600 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,288 | 3,466,667 | 11,776,383 | 73,718,100 | 3,989,065,304 |
| messages per session | 80 | 234 | 398 | 731 | 247,280 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 834 | 35.6% |
| `reviewer` | 811 | 34.6% |
| `atomaton` | 606 | 25.9% |
| `architect` | 82 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,595 | 1,111 | 654 | 2.5% |
| `read` | 27,396 | 277 | 19 | 1% |
| `grep` | 15,871 | 415 | 46 | 2.6% |
| `edit` | 8,050 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,770 | 15 | 14 | 0.8% |
| `load_skill` | 1,764 | 24 | 3 | 1.4% |
| `check_merge_readiness` | 1,739 | 43 | 1 | 2.5% |
| `get_pr` | 1,616 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,522 | 63 | 0 | 4.1% |
| `get_issue` | 1,492 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,478 | 124 | 2 | 8.4% |
| `create_pr` | 1,164 | 253 | 3 | 21.7% |
| `list` | 1,016 | 12 | 0 | 1.2% |
| `write` | 1,001 | 15 | 0 | 1.5% |
| `glob` | 949 | 4 | 2 | 0.4% |
| `get_branch` | 917 | 11 | 0 | 1.2% |
| `get_pr_diff` | 871 | 6 | 0 | 0.7% |
| `request_close_issue` | 712 | 9 | 0 | 1.3% |
| `search_issues` | 613 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 465 | 0 | 2 | 0% |
| `merge_base_into_branch` | 378 | 87 | 9 | 23% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 331 | 26 | 0 | 7.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 314 | 3 | 0 | 1% |
| `list_workflow_runs` | 280 | 12 | 0 | 4.3% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `list_prs` | 225 | 0 | 4 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 215 | 6 | 3 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 147 | 3 | 0 | 2% |
| `delegate_readonly` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 100 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 59 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `report_to_owner` | 2 | 0 | 0 | 0% |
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
| `other` | 32,191 | 73.8% |
| `edit` | 4,648 | 10.7% |
| `search` | 3,422 | 7.8% |
| `open` | 1,925 | 4.4% |
| `verify` | 1,409 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 823 | 41.7% |
| `japanese` | 772 | 39.1% |
| `project/conventions` | 241 | 12.2% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 31 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 6487 |
| Atomaton Check | `run list` | 2358 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1701 |
| Atomaton Check | `api graphql` | 521 |
| Atomaton Check | `issue list` | 399 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 348 |
| Atomaton Check | `api repos/:repo/issues/:n` | 342 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 152 |
| Atomaton Check | `pr list` | 152 |
| Atomaton Check | `api repos/:repo/collaborators` | 133 |
| Atomaton Check | `issue create` | 133 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 38 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 38 |
| Atomaton Check | `workflow run` | 38 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 19 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 19 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 19 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 19 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 19 |
| Atomaton Check | `issue close` | 19 |
| Atomaton Check | `issue comment` | 19 |
| Atomaton Check | `api user` | 1 |
| **Atomaton Runner** | (all) | 3768 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 667 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 587 |
| Atomaton Runner | `api graphql` | 561 |
| Atomaton Runner | `run list` | 453 |
| Atomaton Runner | `pr view` | 304 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 128 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 121 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 76 |
| Atomaton Runner | `api rate_limit` | 74 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 72 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 67 |
| Atomaton Runner | `label create` | 67 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 63 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 54 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 54 |
| Atomaton Runner | `api repos/:repo/collaborators` | 37 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 36 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 36 |
| Atomaton Runner | `pr list` | 35 |
| Atomaton Runner | `workflow run` | 21 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 10 |
| Atomaton Runner | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/pulls` | 8 |
| Atomaton Runner | `api repos/:repo/commits/450568cde3c6205fe1fcf582e4dc63439cc1a83b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5c911272ea934dccac469cf76787a4315ecd2aca/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/735af86785b2b45faa1b1f0e2e530a1595163195/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/07246b7fc69e7f6c58762e6d6d771cba25a6a884/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4018746324fb5ce811dcbc71d99d99406683f778/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...062eb8f0e623ee00721b862a932fd6cfc29523bb` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...4745357903d42050309eaa6f2e6c7069d9404070` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...c25e8e131bb762643ececfb95dc00a966ac9f9ba` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...cbb53230b22007e80125b5dacb1755d324408837` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ed6a16bde3c9954f40189400959e9a8b165d2ff2` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...450568cde3c6205fe1fcf582e4dc63439cc1a83b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...012994b02d8a6d79bce2036b302f1d0bdc935ade` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...07246b7fc69e7f6c58762e6d6d771cba25a6a884` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4018746324fb5ce811dcbc71d99d99406683f778` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4fa59378fc467014cccf470a5ab95cf9d111a143` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...58e88e1f50e1265fdd1514cebd5317a6485d0e80` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5c911272ea934dccac469cf76787a4315ecd2aca` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...65d2f59630efcf5a297f137a8febdee1ef8e3568` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...735af86785b2b45faa1b1f0e2e530a1595163195` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...958bfacc10d09fcd92c7a02e5c6aba60d91450b1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...bdbffce0783c5b7f79100e4a9a2df59933452811` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c371753bae59db6843091a6561baa58b6b23eed3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d2e319b1d302c882dba040a5a901597aad7dbf6b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ad754195cd63f8a5bf7485540a25a38f80bcde11/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...14a7e194c90b30f9568e98984a9793dc9d31a43f` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2106` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2198` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2199` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Validate PR** | (all) | 1373 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 878 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 120 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 81 |
| Atomaton Validate PR | `pr view` | 63 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 38 |
| Atomaton Validate PR | `workflow run` | 25 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 15 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `release download` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/4018746324fb5ce811dcbc71d99d99406683f778/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...6553683f0ec972eecb5fbc2cf7a074a5109d2894` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/764b7dace2187b283a107d72986538330f2ce831...d1708c1b234a96ef45e8a60516ca1846d4455cf9` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/062eb8f0e623ee00721b862a932fd6cfc29523bb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/07246b7fc69e7f6c58762e6d6d771cba25a6a884/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/156b674cdd442dbedce1590dc9d861dfdbcf476d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4745357903d42050309eaa6f2e6c7069d9404070/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/55dd2c89e5c2310e1cba92457942c5472056ced4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c911272ea934dccac469cf76787a4315ecd2aca/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cbb53230b22007e80125b5dacb1755d324408837/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...76cbf18e74ca0645bd6297380ee76176a0e65104` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...9165511cab5ba8f4c50098ea36ee224bb70f52af` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Run Watch** | (all) | 368 |
| Atomaton Run Watch | `run list` | 120 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 60 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 45 |
| Atomaton Run Watch | `api graphql` | 34 |
| Atomaton Run Watch | `api rate_limit` | 30 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 15 |
| Atomaton Run Watch | `label create` | 15 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Run Watch | `pr view` | 13 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Run Watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/6553683f0ec972eecb5fbc2cf7a074a5109d2894/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 283 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 196 |
| Atomaton Patrol | `api graphql` | 68 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api rate_limit` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Manual Comment** | (all) | 225 |
| Atomaton Manual Comment | `run list` | 69 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 42 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Manual Comment | `pr view` | 13 |
| Atomaton Manual Comment | `workflow run` | 13 |
| Atomaton Manual Comment | `api graphql` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| **Atomaton Entry** | (all) | 184 |
| Atomaton Entry | `api graphql` | 50 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 38 |
| Atomaton Entry | `run list` | 24 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Entry | `label create` | 4 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| **Atomaton PR Closed** | (all) | 63 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 14 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/14a7e194c90b30f9568e98984a9793dc9d31a43f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/55dd2c89e5c2310e1cba92457942c5472056ced4/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton PR Entry** | (all) | 13 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton PR Entry | `pr view` | 3 |
| Atomaton PR Entry | `run list` | 3 |
| Atomaton PR Entry | `workflow run` | 3 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Deploy** | (all) | 12 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 6 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/11858aab89fc25532d1afd349e1520fefbb1c780...6e3c47c0d436fcc9e7bdd001cb5d6a6a2990c3f8` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/37d5c326f417af217024fd98c0d1f3c12e793295...44fefdaf75964bab3b6a340dd798cd0b17dc5302` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/44fefdaf75964bab3b6a340dd798cd0b17dc5302...11858aab89fc25532d1afd349e1520fefbb1c780` | 1 |
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 12781 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 117 | 9583 | Atomaton Validate PR: 1079, Atomaton Run Watch: 297, Atomaton Manual Comment: 195, Atomaton PR Closed: 41, Atomaton Check: 4762, Atomaton Runner: 2906, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 283, Atomaton Entry: 3, Atomaton PR Entry: 5, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51354876568#1** |  |  | 113 | 202 |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51354876568 | Atomaton Runner / run | `run list` | 16 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51354876568 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51354876568 | Atomaton Runner / run | `pr view` | 11 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 4 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51354876568 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/compare/main...58e88e1f50e1265fdd1514cebd5317a6485d0e80` | 2 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51354876568 | Atomaton Runner / run | `label create` | 2 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51354876568 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51354876568 | Atomaton Runner / run | `pr list` | 1 |  |
| 51354876568 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51355041928#1** |  |  | 138 | 189 |
| 51355041928 | Atomaton Runner / run | `api graphql` | 28 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51355041928 | Atomaton Runner / run | `run list` | 12 |  |
| 51355041928 | Atomaton Runner / run | `pr view` | 11 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 5 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51355041928 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/compare/main...c25e8e131bb762643ececfb95dc00a966ac9f9ba` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51355041928 | Atomaton Runner / run | `label create` | 2 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51355041928 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51355041928 | Atomaton Runner / run | `pr list` | 1 |  |
| 51355041928 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51356078949#1** |  |  | 5 |  |
| 51356078949 | Atomaton PR Entry / hand-off | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51356078949 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51356078949 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51356078949 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51356078949 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
| **51355691322#1** |  |  | 75 | 89 |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 10 |  |
| 51355691322 | Atomaton Runner / run | `api graphql` | 9 |  |
| 51355691322 | Atomaton Runner / run | `pr view` | 9 |  |
| 51355691322 | Atomaton Runner / run | `run list` | 8 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 4 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |
| 51355691322 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/compare/main...ed6a16bde3c9954f40189400959e9a8b165d2ff2` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51355691322 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51355691322 | Atomaton Runner / run | `pr list` | 1 |  |
| **51356001721#1** |  |  | 0 |  |
| **51356677640#1** |  |  | 0 |  |
| **51356069457#1** |  |  | 0 |  |
| **51356713242#1** |  |  | 0 |  |
| **51357063961#1** |  |  | 18 |  |
| 51357063961 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51357063961 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51357072556#1** |  |  | 16 |  |
| 51357072556 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51357072556 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51357345600#1** |  |  | 25 | 6 |
| 51357345600 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51357345600 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51357345600 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51357345600 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51357345600 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51357345600 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357345600 | Atomaton Run Watch / watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |  |
| 51357345600 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51357345600 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51357345600 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51357345600 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51357080388#1** |  |  | 18 |  |
| 51357080388 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51357080388 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51356477702#1** |  |  | 0 |  |
| **51356206790#1** |  |  | 71 | 72 |
| 51356206790 | Atomaton Runner / run | `api graphql` | 19 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51356206790 | Atomaton Runner / run | `run list` | 8 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51356206790 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 1 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51356206790 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51356206790 | Atomaton Runner / run | `label create` | 1 |  |
| 51356206790 | Atomaton Runner / run | `pr list` | 1 |  |
| **51357664216#1** |  |  | 25 | 6 |
| 51357664216 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51357664216 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51357664216 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51357664216 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51357664216 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51357664216 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357664216 | Atomaton Run Watch / watch | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |  |
| 51357664216 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51357664216 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51357664216 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51357664216 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51358390036#1** |  |  | 3 |  |
| 51358390036 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51358390036 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51357873318#1** |  |  | 25 | 8 |
| 51357873318 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51357873318 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51357873318 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51357873318 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51357873318 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51357873318 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51357873318 | Atomaton Run Watch / watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |  |
| 51357873318 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51357873318 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51357873318 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51357873318 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51357022645#1** |  |  | 0 |  |
| **51357684676#1** |  |  | 111 | 116 |
| 51357684676 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 103 |  |
| 51357684676 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |
| 51357684676 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51357684676 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| **51359079486#1** |  |  | 14 |  |
| 51359079486 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |
| 51359079486 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51359079486 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51359079486 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51359079486 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51359079486 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
